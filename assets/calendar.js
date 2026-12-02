import {schedule} from './schedule.js';
export const periods=[
{kind:'vacances',name:'Toussaint',start:'2026-10-17',end:'2026-11-02'},
{kind:'vacances',name:'Noël',start:'2026-12-19',end:'2027-01-04'},
{kind:'stage',name:'Stage',start:'2027-01-18',end:'2027-02-20'},
{kind:'vacances',name:'Hiver',start:'2027-02-20',end:'2027-03-08'},
{kind:'vacances',name:'Printemps',start:'2027-04-17',end:'2027-05-03'},
{kind:'vacances',name:'Été',start:'2027-07-03',end:'2027-09-01'}];
export const holidays=['2026-11-11','2027-03-26','2027-03-29','2027-05-01','2027-05-06','2027-05-07','2027-05-08','2027-05-17'];
const date=x=>new Date(x+'T00:00:00Z');
export const shift=(key,n)=>{let d=date(key);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
export const weekday=key=>(date(key).getUTCDay()+6)%7;
export const periodAt=key=>periods.find(p=>p.start<=key&&key<p.end);
export const lessonsAt=key=>periodAt(key)||holidays.includes(key)||key<'2026-09-01'||key>'2027-07-02'?[]:schedule[weekday(key)]||[];
export function remaining(key,sec,end){let sum=0;for(let k=key;k<end;k=shift(k,1)){for(const l of lessonsAt(k))sum+=Math.max(0,l[1]*60-Math.max(l[0]*60,k===key?sec:0));}return sum;}
export function nextLesson(key,sec){for(let o=0;o<=240;o++){let k=shift(key,o),l=lessonsAt(k).find(l=>o>0||l[0]*60>sec);if(l)return {l,k:weekday(k),date:k,o,delta:o*86400+l[0]*60-sec};}return null;}
export function nextPeriod(key,sec,kind){return periods.find(p=>p.kind===kind&&(p.end>key)&&(p.start>key||periodAt(key)===p));}
export const dateLabel=k=>date(k).toLocaleDateString('fr-FR',{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'});
