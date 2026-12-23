// node lam-anh.mjs <chrome> <out dir>: paints la.html and saves the raw sheets
import {chromium} from 'playwright-core';import fs from 'fs';import {fileURLToPath} from 'url';
const [,,exe,out]=process.argv,b=await chromium.launch({executablePath:exe,args:['--no-sandbox']}),p=await b.newPage();p.on('pageerror',e=>console.log(e));
await p.goto('file://'+fileURLToPath(new URL('./la.html',import.meta.url)));
for(const [i,n] of ['la','co'].entries()){const u=await p.evaluate(i=>window.out[i].toDataURL('image/png'),i);fs.writeFileSync(`${out}/${n}.png`,Buffer.from(u.split(',')[1],'base64'))}
await b.close();
