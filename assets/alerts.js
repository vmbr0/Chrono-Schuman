import {lessonsAt} from './calendar.js?v=10.1';
import {C,pauseName} from './schedule.js';
export function eventsFor(key){
 const lessons=lessonsAt(key);
 return lessons.map((lesson,i)=>{
 const next=lessons[i+1],end=lesson[1],subject=C[lesson[2]][0];
 if(!next)return {minute:end,kind:'day',title:'Fin de journée',body:'Dernière ligne droite avant la sortie !'};
 if(next[0]>end){const name=pauseName(end,next[0]);return {minute:end,kind:'break',title:name+' bientôt',body:'Reprise à '+String(Math.floor(next[0]/60)).padStart(2,'0')+':'+String(next[0]%60).padStart(2,'0')};}
 return {minute:end,kind:'course',title:'Fin du cours bientôt',body:subject+' se termine.'};
 });
}
export function dueEvents(key,sec,prefs){if(!prefs.enabled)return [];return eventsFor(key).filter(e=>prefs[e.kind]&&sec>=e.minute*60-prefs.lead*60&&sec<e.minute*60)}
