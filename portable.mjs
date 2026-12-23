import fs from 'node:fs'
const read = name => fs.readFileSync('dist/'+name,'utf8')
const pdf = fs.readFileSync('dist/Jai_Chakkarwar.pdf').toString('base64')
const html = read('index.html')
 .replace(/<link rel="stylesheet" crossorigin href="(.+?)">/,(_,path)=>'<style>'+read(path)+'</style>')
 .replace(/<script type="module" crossorigin src="(.+?)"><\/script>/,(_,path)=>{
   const js = read(path).replaceAll('./dispatch.png','data:image/png;base64,'+fs.readFileSync('dist/dispatch.png').toString('base64')).replaceAll('</script>', '<\\/script>')
   if(!js.includes('./Jai_Chakkarwar.pdf')) throw Error('Missing resume link')
   return '<script type="module">const pdfURL=URL.createObjectURL(new Blob([Uint8Array.from(atob("'+pdf+'"),c=>c.charCodeAt(0))],{type:"application/pdf"}));'+js.replaceAll(/["'`].\/Jai_Chakkarwar\.pdf["'`]/g,'pdfURL')+'</script>'
 })
fs.writeFileSync('Portfolio.html',html)


