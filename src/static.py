def export_model(k):
 load(k)
 page.evaluate("()=>{stopTour();winter=false;lights='day';weather();reset(false);step(0);renderer.render(scene,camera)}")
 with page.expect_download(timeout=120000) as pending:
  result=page.evaluate(Path('export.js').read_text(encoding='utf8'))
 download=pending.value
 download.save_as('release/models/'+k+'.glb')
 print(k,result,flush=True)

