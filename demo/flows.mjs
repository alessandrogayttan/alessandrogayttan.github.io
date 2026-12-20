export const classes = [
  {id:'A', name:['Martes','Tuesday'],hour:'17:00',seats:10,used:9},
  {id:'B', name:['Sábado','Saturday'],hour:'10:00',seats:12,used:11},
  {id:'C', name:['Jueves','Thursday'],hour:'18:00',seats:8,used:8}
];
export const initial=()=>({group:'A',deposit:800,price:2400,ref:'R-0142',log:[],rows:classes.map(v=>({...v}))});
export function move(s,to){
  const dest=s.rows.find(x=>x.id===to);
  if(!dest||s.group===to||dest.used>=dest.seats||s.log.length)return s;
  return {...s,group:to,rows:s.rows.map(x=>({...x,used:x.used+(x.id===to?1:x.id===s.group?-1:0)})),
    log:[...s.log,{from:s.group,to,ref:s.ref,deposit:s.deposit}]};
}
export const days=[['Lunes','Monday'],['Martes','Tuesday'],['Miércoles','Wednesday'],['Jueves','Thursday'],['Viernes','Friday']];
export const tracks=[
  {name:['Arte','Art'],grades:[1,2,3],days:[0,1,3],open:4},
  {name:['Robótica','Robotics'],grades:[3,4,5,6],days:[0,2,4],open:2},
  {name:['Ajedrez','Chess'],grades:[1,2,3,4,5,6],days:[1,2,3,4],open:3},
  {name:['Teatro','Drama'],grades:[4,5,6],days:[0,2,4],open:0}
];
export function allowed(grade){return tracks.filter(t=>t.grades.includes(grade))}
export function roster(grade,t,selected,lunch,ride){
 if(!allowed(grade).includes(t)||t.open<1||selected.length!==2||new Set(selected).size!==2||selected.some(d=>!t.days.includes(d)))return [];
 return [...selected].sort((a,b)=>a-b).flatMap(day=>['class',...(lunch?['lunch']:[]),...(ride?['ride']:[])].map(list=>({day,list,grade,student:'DEMO-07'})));
}
