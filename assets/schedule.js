
export const C={fr:['Culture générale et expression','Dero A.','6228','#e8a4c4'],math:['Mathématiques','Thines P.','6228','#739cff'],eng:['Anglais','Marchal F.','6228','#47c9de'],sisr:['SISR','Lekbouri H.','6232','#78d7a2'],cyber:['Cybersécurité et services informatiques','Lekbouri H.','6232','#c1c6d9'],cejm:['CEJM','Andreux M.','6228','#8caedb'],app:['CEJM appliquée','Andreux M.','6128','#edce82'],atelier:['Atelier professionnel SISR','Lekbouri H.','6228','#ee947a'],sup:['Support et mise à disposition de services informatiques','Gehin F.','6228','#b9becf']};
export const rawSchedule=[[[540,600,'fr'],[600,660,'math'],[660,720,'math'],[780,840,'eng'],[840,960,'sisr'],[960,1020,'cyber']],[[600,660,'app'],[660,720,'math'],[810,930,'sisr'],[930,990,'cyber']],[[540,720,'sisr'],[810,1050,'atelier']],[[480,600,'sup'],[600,720,'cejm','Poly BAT7'],[810,930,'sisr'],[930,1050,'cyber']],[[480,540,'fr'],[540,660,'cejm'],[660,720,'eng']]];

export const recesses=[[595,610],[890,905]];
export function splitLessons(lessons){
  return lessons.flatMap(l=>recesses.reduce((segments,[a,b])=>segments.flatMap(s=>s[1]<=a||s[0]>=b?[s]:[[s[0],Math.min(a,s[1]),...s.slice(2)],[Math.max(b,s[0]),s[1],...s.slice(2)]].filter(x=>x[1]>x[0])),[l]));
}
export const schedule=rawSchedule.map(splitLessons);
export function totals(week,day,sec){
 const duration=l=>(l[1]-l[0])*60;
 const total=ls=>ls.reduce((n,l)=>n+duration(l),0);
 const elapsed=ls=>ls.reduce((n,l)=>n+Math.max(0,Math.min(duration(l),sec-l[0]*60)),0);
 const daily=total(week[day]||[]),done=elapsed(week[day]||[]);
 const weekly=week.reduce((n,ls)=>n+total(ls),0);
 const completed=week.reduce((n,ls,i)=>n+(i<day?total(ls):i===day?elapsed(ls):0),0);
 return {daily,done,weekly,completed,dayRemaining:daily-done,weekRemaining:weekly-completed};
}
export function pauseName(a,b){return recesses.some(([x,y])=>a>=x&&b<=y)?'Récréation':'Pause repas';}
