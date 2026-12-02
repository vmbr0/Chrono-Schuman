export function formatDuration(seconds){
 const n=Math.max(0,Math.floor(seconds)),d=86400,w=7*d,m=28*d,p=x=>String(x).padStart(2,'0');
 if(n>=m)return Math.floor(n/m)+' mois '+Math.floor(n%m/w)+' sem. '+Math.floor(n%w/d)+' j';
 if(n>=w)return Math.floor(n/w)+' sem. '+Math.floor(n%w/d)+' j';
 if(n>=2*d)return Math.floor(n/d)+' j '+Math.floor(n%d/3600)+' h';
 return p(Math.floor(n/3600))+':'+p(Math.floor(n%3600/60))+':'+p(n%60);
}
