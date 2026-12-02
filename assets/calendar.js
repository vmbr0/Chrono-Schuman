import {schedule,rawSchedule,splitLessons,C} from './schedule.js';
export const periods=[
{kind:'vacances',name:'Toussaint',start:'2026-10-17',end:'2026-11-02'},
{kind:'vacances',name:'Noël',start:'2026-12-19',end:'2027-01-04'},
{kind:'stage',name:'Stage',start:'2027-01-18',end:'2027-02-20'},
{kind:'vacances',name:'Hiver',start:'2027-02-20',end:'2027-03-08'},
{kind:'vacances',name:'Printemps',start:'2027-04-17',end:'2027-05-03'},
{kind:'vacances',name:'Été',start:'2027-07-03',end:'2027-09-01'}];
export const holidayNames={
  "2026-11-01": "Toussaint (férié)",
  "2026-11-11": "Armistice de 1918",
  "2026-12-25": "Noël",
  "2026-12-26": "Saint-Étienne",
  "2027-01-01": "Jour de l’an",
  "2027-03-26": "Vendredi saint",
  "2027-03-29": "Lundi de Pâques",
  "2027-05-01": "Fête du Travail",
  "2027-05-06": "Ascension",
  "2027-05-08": "Victoire de 1945",
  "2027-05-17": "Lundi de Pentecôte",
  "2027-07-14": "Fête nationale",
  "2027-08-15": "Assomption"
};
export const schoolClosures={'2027-05-07':'Pont de l’Ascension','2027-05-08':'Pont de l’Ascension'};
export const holidays=[...new Set([...Object.keys(holidayNames),...Object.keys(schoolClosures)])];
const date=x=>new Date(x+'T00:00:00Z');
export const shift=(key,n)=>{let d=date(key);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
export const weekday=key=>(date(key).getUTCDay()+6)%7;
export const periodAt=key=>periods.find(p=>p.start<=key&&key<p.end);
export const STORAGE_KEY='chrono-exceptions-v10';
export const isSchoolDate=key=>!periodAt(key)&&!holidays.includes(key)&&key>='2026-09-01'&&key<='2027-07-02'&&weekday(key)<5;
export const originalLessons=key=>isSchoolDate(key)?(rawSchedule[weekday(key)]||[]).map(l=>[...l]):[];
let overrides={};
export function readExceptions(){try{return JSON.parse(globalThis.localStorage?.getItem(STORAGE_KEY)||'{}')||{}}catch{return {}}}
overrides=readExceptions();
export function validateLessons(key,rows){
 if(!isSchoolDate(key))throw Error('Cette date est hors période de cours.');
 if(!Array.isArray(rows))throw Error('Créneaux invalides.');
 const sorted=rows.map(l=>{if(!Array.isArray(l)||!Number.isInteger(l[0])||!Number.isInteger(l[1])||l[0]<0||l[1]>1440||l[0]>=l[1]||!Object.hasOwn(C,l[2]))throw Error('Vérifie les heures et la matière.');return [l[0],l[1],l[2],...(l[3]?[String(l[3]).slice(0,40)]:[])];}).sort((a,b)=>a[0]-b[0]);
 if(sorted.some((l,i)=>i>0&&sorted[i-1][1]>l[0]))throw Error('Deux cours se chevauchent.');
 return sorted;
}
export function replaceExceptions(data){overrides={};for(const [key,rows] of Object.entries(data||{})){try{overrides[key]=validateLessons(key,rows)}catch{}}}
replaceExceptions(overrides);
export function hasException(key){return Object.hasOwn(overrides,key)}
export function editableLessons(key){return (hasException(key)?overrides[key]:originalLessons(key)).map(l=>[...l])}
export function saveDay(key,rows){const valid=validateLessons(key,rows),next={...readExceptions(),[key]:valid};globalThis.localStorage.setItem(STORAGE_KEY,JSON.stringify(next));replaceExceptions(next)}
export function resetDay(key){const next=readExceptions();delete next[key];globalThis.localStorage.setItem(STORAGE_KEY,JSON.stringify(next));replaceExceptions(next)}
export function moveLesson(from,index,to,start,end,subject,room){
 const source=editableLessons(from);if(!source[index])throw Error('Cours introuvable.');
 if(from===to){source[index]=[start,end,subject,room];saveDay(from,source);return}
 const target=editableLessons(to);source.splice(index,1);target.push([start,end,subject,room]);
 const next={...readExceptions(),[from]:validateLessons(from,source),[to]:validateLessons(to,target)};
 globalThis.localStorage.setItem(STORAGE_KEY,JSON.stringify(next));replaceExceptions(next)
}
if(typeof window!=='undefined')window.addEventListener('storage',e=>{if(e.key===STORAGE_KEY||e.key===null)replaceExceptions(readExceptions())});
export const lessonsAt=key=>!isSchoolDate(key)?[]:hasException(key)?splitLessons(overrides[key]):schedule[weekday(key)]||[];
export function remaining(key,sec,end){let sum=0;for(let k=key;k<end;k=shift(k,1)){for(const l of lessonsAt(k))sum+=Math.max(0,l[1]*60-Math.max(l[0]*60,k===key?sec:0));}return sum;}
export function nextLesson(key,sec){for(let o=0;o<=240;o++){let k=shift(key,o),l=lessonsAt(k).find(l=>o>0||l[0]*60>sec);if(l)return {l,k:weekday(k),date:k,o,delta:o*86400+l[0]*60-sec};}return null;}
export function nextPeriod(key,sec,kind){return periods.find(p=>p.kind===kind&&(p.end>key)&&(p.start>key||periodAt(key)===p));}
export const dateLabel=k=>date(k).toLocaleDateString('fr-FR',{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'});
