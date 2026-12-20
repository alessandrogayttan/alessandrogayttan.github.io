import {initial,move,allowed,roster,days,tracks} from './flows.mjs';
const q=new URLSearchParams(location.search),en=q.get('lang')==='en',school=q.get('caso')==='escuela';
const tr=(es,eng)=>en?eng:es,local=a=>a[+en],el=id=>document.getElementById(id);
const set=(id,value)=>{el(id).textContent=value};
const price=n=>'$'+n.toLocaleString('en-US')+' MXN';
const row=(label,v)=>'<div class="row"><span>'+label+'</span><b>'+v+'</b></div>';
const badge=(value,ok)=>'<span class="badge '+(ok?'good':'')+'">'+value+'</span>';
document.documentElement.lang=tr('es-MX','en');
const title=school?tr('Dos días de taller, una sola inscripción.','Two workshop days, one enrollment.'):tr('Cambia de grupo sin perder el anticipo.','Move a booking and keep the deposit.');
document.title=title+' · Alessandro Gaytán';
set('title',title);
set('intro',school?tr('Elige grado, taller y dos días. Genera las listas que recibirían el taller, el comedor y el transporte.','Choose a grade, a workshop and two days. Generate the attendance lists for the class, lunch and bus teams.'):tr('Prueba el último lugar del sábado. El horario original sigue reservado hasta que apruebes el cambio.','Try the last seat on Saturday. The original booking stays in place until you approve the change.'));
set('kicker',(school?'02':'01')+tr(' / PROTOTIPO INTERACTIVO',' / INTERACTIVE PROTOTYPE'));
set('nav-a',tr('Cambio de grupo','Transfer a booking'));set('nav-b',tr('Talleres escolares','School workshops'));
el(school?'nav-b':'nav-a').setAttribute('aria-current','page');
for(const id of ['nav-a','nav-b'])if(en)el(id).href+='&lang=en';
set('lang',tr('English','Español'));el('lang').lang=tr('en','es');el('lang').href='?caso='+(school?'escuela':'grupos')+(en?'':'&lang=en');
set('contact',tr('Contacto ↗','Contact ↗'));set('source',tr('Código y pruebas ↗','Source & tests ↗'));set('back',tr('← Portafolio','← Portfolio'));
set('reset',tr('↺ Reiniciar','↺ Reset'));set('disclose',tr('Datos ficticios. Todo ocurre en tu navegador. No se realizan cobros ni se envían mensajes.','Sample data only. Everything runs in your browser. No charges or messages are sent.'));
set('who','Alessandro Gaytán  /  '+tr('Ingeniero de software','Software engineer'));
set('cta',school?tr('¿Cómo inscriben a sus alumnos?','How do families sign up today?'):tr('¿Cómo registran los anticipos?','How do you track deposits?'));
set('detail',tr('Cuéntame qué herramienta utilizan y qué paso hacen a mano. Con eso puedo plantear una primera entrega y cómo probarla.','Tell me what tool you use and which step is manual. I can then propose a first milestone and a way to test it.'));
set('ask',tr('Hablar del proyecto ↗','Discuss a project ↗'));
el('ask').href=el('contact').href+'?subject='+encodeURIComponent(tr('Proyecto de ','Project for ')+el(school?'nav-b':'nav-a').textContent)+'&body='+encodeURIComponent(tr('Hola, Alessandro. Hoy usamos … y hacemos a mano …','Hi Alessandro, we use … and handle … manually.'));
let booking,grade,track,selected,meal,bus,confirmed;
const form=el('inputs'),receipt=el('receipt');
function bookingView(){
 const current=booking.rows.find(c=>c.id===booking.group),done=booking.log.length>0;
 const time=c=>local(c.name)+' · '+c.hour;
 const b=booking.rows[1];
 form.innerHTML='<small>'+tr('Taller de fotografía','Photography workshop')+'</small><h3>'+tr('Horario de destino','New time')+'</h3>'+
 booking.rows.map(c=>'<label class="option '+(c.id!=='B'||done?'dim':'')+'"><input type="radio" name="group" value="'+c.id+'" '+(c.id==='B'?'checked ':'')+(c.id!=='B'||done?'disabled':'')+'><b>'+time(c)+'</b><span>'+(c.id===current.id?tr('Actual','Current'):c.used===c.seats?tr('Sin cupo','Full'):(c.seats-c.used)+tr(' disp.',' open'))+'</span></label>').join('')+
 '<p id="status">'+(done?tr('Se liberó el lugar del martes. Se conserva el folio original.','The Tuesday seat was released. The original reference is unchanged.'):tr('Solo se moverá la reserva R-0142. El grupo del jueves está lleno.','Only booking R-0142 will move. The Thursday class is full.'))+'</p>'+
 '<button class="go" id="approve" '+(done?'disabled':'')+'>'+(done?tr('Cambio aplicado ✓','Transfer complete ✓'):tr('Aprobar cambio al sábado →','Approve Saturday transfer →'))+'</button>';
 receipt.innerHTML='<div class="rail"><small>'+tr('Reserva','Booking')+' / '+booking.ref+'</small><span>01</span></div><h3>'+time(current)+'</h3>'+
 badge(done?tr('Cambio aprobado','Transfer approved'):tr('Reserva original','Original booking'),done)+
 row(tr('Precio del taller','Class price'),price(booking.price))+row(tr('Anticipo registrado','Deposit received'),price(booking.deposit))+
 '<div class="balance"><small>'+tr('Saldo pendiente','Balance due')+'</small><div class="amount">'+price(booking.price-booking.deposit)+'</div></div>'+
 '<p class="note">'+tr('Lugares ocupados','Booked seats')+' · '+local(booking.rows[0].name)+' '+booking.rows[0].used+'/10 · '+local(b.name)+' '+b.used+'/12</p>'+
 (done?'<p class="note">'+tr('Historial · Martes → Sábado. Sin cobro adicional.','History · Tuesday → Saturday. No extra charge.')+'</p>':'');
 el('approve').onclick=()=>{booking=move(booking,'B');bookingView();receipt.tabIndex=-1;receipt.focus()};
}
function drawLists(){
 const ready=selected.length===2,results=confirmed?roster(grade,track,selected,meal,bus):[];
 const heads={class:local(track.name),lunch:tr('Comedor','Lunch'),ride:tr('Transporte','Bus')};
 el('generate').disabled=!ready;el('generate').textContent=tr('Generar listas →','Generate lists →');
 set('status',ready?tr('Dos días elegidos. Puedes generar las listas.','Two days selected. Generate your lists.'):tr('Elige dos días distintos','Pick two different days')+' · '+selected.length+'/2');
 receipt.innerHTML='<div class="rail"><small>'+tr('Inscripción','Enrollment')+' / DEMO-07</small><span>02</span></div><h3>'+local(track.name)+' · '+tr(grade+'° de primaria','Grade '+grade)+'</h3>'+badge(results.length?tr('Listas generadas','Lists generated'):tr('Vista previa','Preview'),results.length>0)+
 row(tr('Lugares disponibles','Remaining seats'),track.open-Number(!!results.length))+
 (results.length?Object.entries(heads).map(([key,label])=>{const r=results.filter(i=>i.list===key);return r.length?row(label,r.map(i=>local(days[i.day])).join(' · ')):''}).join('')+
 '<p class="note">'+tr('El folio DEMO-07 aparece una vez en cada lista por día.','DEMO-07 appears once on each selected list per day.')+'</p><button class="go" id="export">'+tr('Descargar CSV ↓','Download CSV ↓')+'</button>':
 row(tr('Asistencia','Attendance'),selected.map(i=>local(days[i])).join(' · ')||'—')+'<p class="note">'+tr('Cada lista incluye solo las actividades seleccionadas. Cambiar el grado actualiza los talleres disponibles.','Only selected services are listed. Changing the grade refreshes the available workshops.')+'</p>');
 if(results.length) el('export').onclick=()=>{
 const csv=[tr('Folio,Grado,Lista,Día','ID,Grade,List,Day'),...results.map(r=>[r.student,r.grade,heads[r.list],local(days[r.day])].join(','))].join('\r\n');
 const url=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8;'}));
 const a=document.createElement('a');a.download='demo-07.csv';a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
 };
}
function schoolView(focus){
 const items=allowed(grade);
 form.innerHTML='<small>'+tr('Programa escolar','After school')+'</small><h3>'+tr('Registro semestral','Semester registration')+'</h3><div class="pair"><label>'+tr('Grado','Grade')+'<select id="grade">'+[1,2,3,4,5,6].map(g=>'<option value="'+g+'" '+(grade===g?'selected':'')+'>'+tr(g+'°','Grade '+g)+'</option>').join('')+'</select></label><label>'+tr('Taller','Workshop')+'<select id="track">'+items.map(t=>'<option value="'+tracks.indexOf(t)+'" '+(t===track?'selected ':'')+(!t.open?'disabled':'')+'>'+local(t.name)+(t.open?'':tr(' · Agotado',' · Full'))+'</option>').join('')+'</select></label></div>'+
 '<fieldset><legend>'+tr('Días de asistencia','Attendance days')+'</legend><div class="days">'+track.days.map(i=>'<label><input type="checkbox" name="day" value="'+i+'">'+local(days[i])+'</label>').join('')+'</div></fieldset>'+
 '<div class="extras"><label><input id="meal" type="checkbox" '+(meal?'checked':'')+'>'+tr('Comedor','Lunch')+'</label><label><input id="bus" type="checkbox" '+(bus?'checked':'')+'>'+tr('Transporte','Bus')+'</label></div><p id="status" role="status"></p><button class="go" id="generate"></button>';
 const refresh=()=>{confirmed=false;drawLists()};
 el('grade').onchange=e=>{grade=Number(e.target.value);track=allowed(grade).find(t=>t.open);selected=[];confirmed=false;schoolView('grade')};
 el('track').onchange=e=>{track=tracks[Number(e.target.value)];selected=[];confirmed=false;schoolView('track')};
 const checks=[...form.querySelectorAll('[name=day]')];
 for(const c of checks)c.onchange=()=>{selected=checks.filter(v=>v.checked).map(v=>Number(v.value));for(const v of checks)v.disabled=selected.length===2&&!v.checked;refresh()};
 el('meal').onchange=e=>{meal=e.target.checked;refresh()};el('bus').onchange=e=>{bus=e.target.checked;refresh()};
 el('generate').onclick=()=>{confirmed=true;drawLists();receipt.tabIndex=-1;receipt.focus()};
 drawLists();if(focus)el(focus).focus();
}
function reset(){booking=initial();grade=4;track=tracks[1];selected=[];meal=bus=true;confirmed=false;school?schoolView():bookingView()}
el('reset').onclick=()=>{reset();el('title').tabIndex=-1;el('title').focus()};reset();
