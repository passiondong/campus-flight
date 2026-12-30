"""Reproduce the small map extracts read by skyline.py (offline build only).

Usage: python src/overture_clip.py CACHE
The published map already contains the derived geometry. No Overture client,
account or network service is needed to play. Input is pinned to the Overture
2026-12-16.0 release, because partition IDs vary from one release to another.
The data terms and upstream attribution are in docs/SOURCES.md.
"""

import argparse
from concurrent.futures import ThreadPoolExecutor
import io
import json
from pathlib import Path
import threading
import time

import pyarrow as pa
import pyarrow.parquet as pq
import requests

RELEASE = '2026-12-16.0'
CATALOG = f'https://stac.overturemaps.org/{RELEASE}'
SG = (103.612, 1.226, 103.879, 1.421)
XA = (108.665, 33.973, 108.921, 34.196)
NJ = (118.698, 31.793, 118.935, 31.988)
# All intersecting partitions with at least one overlapping row group.
LAYERS = {
    'footprint': ('buildings/building', {339: SG, 467: XA, 484: NJ, 486: NJ},
                  ['id', 'geometry', 'height', 'num_floors', 'class', 'subtype',
                   'bbox', 'sources', 'is_underground']),
    'roads': ('transportation/segment', {96: SG, 108: SG, 118: XA, 120: NJ},
              ['geometry', 'class', 'subtype', 'bbox', 'sources'])
}
thread = threading.local()


def read_range(file, url, start=None, stop=None):
    if file.is_file():
        data = file.read_bytes()
        if start is None or len(data) == stop - start:
            return data
        raise IOError(f'Invalid cached byte count in {file}')
    if not hasattr(thread, 'session'):
        thread.session = requests.Session()
    headers = {} if start is None else {'Range': f'bytes={start}-{stop - 1}'}
    for attempt in range(3):
        try:
            with thread.session.get(url, headers=headers, stream=True, timeout=65) as r:
                r.raise_for_status()
                if start is not None:
                    cr = r.headers.get('Content-Range', '')
                    if r.status_code != 206 or not cr.startswith(f'bytes {start}-{stop - 1}/'):
                        raise IOError(f'Server did not return requested range for {file.name}')
                data = r.content
                if start is not None and len(data) != stop - start:
                    raise IOError(f'Short read on {file.name}')
                temp = file.with_suffix(file.suffix + '.part')
                temp.write_bytes(data)
                temp.replace(file)
                return data
        except requests.RequestException:
            if attempt == 2:
                raise
            time.sleep(1 + attempt)


class Part(io.RawIOBase):
    """Expose selected column chunks in their original Parquet file offsets."""

    def __init__(self, size, chunks):
        super().__init__()
        self.size, self.chunks, self.cursor = size, chunks, 0

    def tell(self):
        return self.cursor

    def readable(self):
        return True

    def seekable(self):
        return True

    def seek(self, offset, whence=0):
        cursor = (0, self.cursor, self.size)[whence] + offset
        if not 0 <= cursor <= self.size:
            raise ValueError('Seek outside partition')
        self.cursor = cursor
        return cursor

    def read(self, size=-1):
        if size < 0:
            size = self.size - self.cursor
        if size == 0:
            return b''
        for offset, buf in self.chunks:
            at = self.cursor - offset
            if 0 <= at and at + size <= len(buf):
                self.cursor += size
                return buf[at:at+size]
        raise IOError(f'Missing Parquet bytes {self.cursor}, length {size}')


def groups(metadata, bounds):
    x, y, X, Y = bounds
    for j in range(metadata.num_row_groups):
        group = metadata.row_group(j)
        cols = (group.column(i) for i in range(group.num_columns))
        box = {c.path_in_schema[5:]: c.statistics for c in cols if c.path_in_schema.startswith('bbox.')}
        if (box['xmin'].min < X and box['ymin'].min < Y and
                box['xmax'].max > x and box['ymax'].max > y):
            yield j


def clip(cache, target, layer, number, bounds, pool):
    path, _, fields = LAYERS[layer]
    code = f'{number:05}'
    road = layer == 'roads'
    prefix = 'seg-' if road else 'item-'
    index = read_range(cache / f'{prefix}{code}.json', f'{CATALOG}/{path}/{code}/{code}.json')
    item = json.loads(index)['assets']['aws']
    url, size = item['href'], item['file:size']
    if not url.startswith('https://') or f'/release/{RELEASE}/' not in url:
        raise ValueError('Unexpected source URL or release')

    def span(start, stop):
        key = ('line-' if road else '') + f'{number}.{start}-{stop}'
        return read_range(cache / key, url, start, stop)

    tail = span(size - 8192, size)
    if tail[-4:] != b'PAR1':
        raise ValueError(f'Bad Parquet file for {code}')
    length = int.from_bytes(tail[-8:-4], 'little') + 8
    if length > len(tail):
        tail = span(size - length, size - len(tail)) + tail
    metadata = pq.read_metadata(pa.BufferReader(b'PAR1' + tail[-length:]))

    def read(j):
        g = metadata.row_group(j)
        last = g.num_columns - 1
        # Skip large routing attributes and unused names on the road layer.
        picks = [(11, 12), (81, last)] if road else [(0, last)]
        chunks = []
        for i, end in picks:
            head, foot = g.column(i), g.column(end)
            start = head.dictionary_page_offset or head.data_page_offset
            stop = (foot.dictionary_page_offset or foot.data_page_offset) + foot.total_compressed_size
            chunks.append((start, span(start, stop)))
        with Part(size, chunks) as src:
            table = pq.ParquetFile(src, metadata=metadata).read_row_group(j, columns=fields)
        if set(table.column_names) != set(fields):
            raise ValueError(f'Schema mismatch for {path}/{code}')
        x, y, X, Y = bounds
        box = table['bbox'].combine_chunks()
        keep = ((box.field('xmin').to_numpy() < X) & (box.field('ymin').to_numpy() < Y) &
                (box.field('xmax').to_numpy() > x) & (box.field('ymax').to_numpy() > y))
        return table.filter(keep)

    tables = list(pool.map(read, groups(metadata, bounds)))
    result = pa.concat_tables(tables)
    name = target / f'{layer}-{number}.parquet'
    temp = name.with_suffix('.part')
    pq.write_table(result, temp, compression='zstd')
    temp.replace(name)
    print(name.name, result.num_rows, flush=True)


def run(root, target=None):
    cache = root / 'blocks'
    if target is None:
        target = cache
    cache.mkdir(exist_ok=True, parents=True)
    target.mkdir(exist_ok=True, parents=True)
    with ThreadPoolExecutor(max_workers=4) as pool:
        for layer, (_, windows, _) in LAYERS.items():
            for number, bounds in windows.items():
                clip(cache, target, layer, number, bounds, pool)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('cache', type=Path)
    run(parser.parse_args().cache)
