import express from 'express';
import {C,schedule,totals} from './assets/schedule.js';
const app=express();app.disable('x-powered-by');
app.get('/api/schedule',(req,res)=>res.set('Cache-Control','no-store').json({timezone:'Europe/Paris',subjects:C,schedule}));
app.get('/api/health',(req,res)=>res.json({status:'ok',serverTime:new Date().toISOString()}));
app.get('/api/status',(req,res)=>{const now=new Date();const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',weekday:'short',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]));const day=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(parts.weekday);const sec=Number(parts.hour)*3600+Number(parts.minute)*60+Number(parts.second);const lessons=schedule[day]||[];const current=lessons.find(l=>l[0]*60<=sec&&sec<l[1]*60)||null;const next=lessons.find(l=>l[0]*60>sec)||null;res.set('Cache-Control','no-store').json({serverTime:now.toISOString(),day,current,next,secondsUntilCourseEnd:current?current[1]*60-sec:null,secondsUntilDayEnd:totals(schedule,day,sec).dayRemaining,secondsUntilWeekend:totals(schedule,day,sec).weekRemaining});});
app.use('/assets',express.static(new URL('./assets',import.meta.url).pathname));app.get('/',(req,res)=>res.sendFile(new URL('./index.html',import.meta.url).pathname));app.listen(process.env.PORT||3000,'0.0.0.0');
