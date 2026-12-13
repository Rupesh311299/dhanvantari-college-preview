import fs from 'node:fs';
import path from 'node:path';
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist',{recursive:true});
for(const item of ['index.html','src','public']){const source=item==='public'?'public':item;const dest=item==='public'?'dist':`dist/${item}`;fs.cpSync(source,dest,{recursive:true});}
console.log('Production website built in ./dist');
