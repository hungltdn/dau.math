// Lists the word groups of the lessons that the recorded voice cannot say whole yet, for tools/giong/doc.py.   node giong.mjs words.json
import { serve, browser } from './lib.mjs';import fs from 'fs';
const srv=await serve(),br=await browser(),p=await(await br.newContext({serviceWorkers:'block'})).newPage();await p.goto(srv.url);await p.waitForFunction('!!window.__t');
const u=await p.evaluate(()=>{const{G}=window.__t,S=new Set(),A=t=>t&&S.add(t);for(const k of ddBai.ds()){const d=ddBai.get(k);for(let i=0;i<1200;i++){const q=G[k](),P=ddBai.parts(q);A(P.xem.say);A(P.dau&&P.dau.say);P.giai.forEach(s=>A(s.say));if(typeof q.ans==='number')for(const v of [q.ans+1,q.ans+10,q.ans-10,...((String(q.expr).match(/\d+/g)||[]).slice(0,2).length===2?[(x=>x[0]+x[1])((q.expr.match(/\d+/g)||[0,0]).map(Number)),(x=>Math.abs(x[0]-x[1]))((q.expr.match(/\d+/g)||[0,0]).map(Number))]:[])])if(v!==q.ans)A(ddBai.loi(q,v));A(q.say);A(q.story);A(q.hoi)}
 if(typeof d.day==='function')d.day(d.vd?d.vd():null).forEach(s=>{A(s.say);if(s.hoi)A(s.hoi.say);for(let i=1;i<=(s.cham||0);i++)A(s.dem?s.dem(i):String(i))})}
 ddBai.LO.forEach(u=>{A('Trạm 3. '+u.t+'.');A('Con bắt đầu từ bài: '+u.t)});
 ['Chưa đúng rồi. Con thử lại nhé!','Chưa đúng. Con nhìn hình rồi thử lại nhé!','Mình sang câu khác nhé!','Đúng rồi!','Mình luyện một bài dễ hơn trước nhé!','Mình cùng xem cách làm nhé.','Con đã cố gắng!'].forEach(A);
 const m={};S.forEach(t=>{for(const[x]of __ddVO.split(t))if(!__ddVO.has(x)){(m[x]=m[x]||[]).push(t)}});return Object.entries(m).map(([k,v])=>[k,v.length,v[0]])});
fs.writeFileSync(process.argv[2]||'words.json',JSON.stringify(u.map(x=>x[0])));console.log(u.length+' word groups to record');await br.close();srv.close();
