import {C,splitLessons} from './schedule.js';
import {shift,weekday,lessonsAt,originalLessons,hasException} from './calendar.js?v=10.1';
export const START='2026-09-01',END='2027-07-03';
const sum=ls=>ls.reduce((n,l)=>n+(l[1]-l[0])*60,0);
export function rangeFor(mode,key){if(mode==='week'){const s=shift(key,-weekday(key));return [s,shift(s,7)]}if(mode==='month'){const s=key.slice(0,7)+'-01',d=new Date(s+'T00:00:00Z');d.setUTCMonth(d.getUTCMonth()+1);return [s,d.toISOString().slice(0,10)]}return [START,END]}
export function statistics(start,end,key,sec){
 const out={total:0,done:0,left:0,original:0,removed:0,added:0,days:0,daysLeft:0,modified:0,subjects:{},teachers:{},daily:[]};
 for(let k=start>START?start:START;k<(end<END?end:END);k=shift(k,1)){
  const ls=lessonsAt(k),normal=splitLessons(originalLessons(k)),total=sum(ls),original=sum(normal);let done=0;
  for(const l of ls){const t=(l[1]-l[0])*60,d=k<key?t:k>key?0:Math.max(0,Math.min(t,sec-l[0]*60));done+=d;
   for(const [group,id] of [[out.subjects,l[2]],[out.teachers,C[l[2]][1]]]){const r=group[id]??={total:0,done:0,left:0};r.total+=t;r.done+=d;r.left+=t-d}}
  let overlap=0;for(const a of normal)for(const b of ls)if(a[2]===b[2])overlap+=Math.max(0,Math.min(a[1],b[1])-Math.max(a[0],b[0]))*60;
  const modified=hasException(k);out.total+=total;out.original+=original;out.done+=done;out.left+=total-done;out.removed+=original-overlap;out.added+=total-overlap;out.days+=Number(total>0);out.daysLeft+=Number(total>done);out.modified+=Number(modified);out.daily.push({key:k,total,done,modified});
 }return out
}
