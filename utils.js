import { state } from './state.js';

export function showToast(msg){
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(()=>toast.classList.remove('show'), 2200);
}

export function exportCSV(){
  const rows = [['Alumno','Grupo','Materia','Calificación'], ...state.evaluations.map(e=>[e.student,e.group,e.subject,e.score])];
  const csv = rows.map(r=>r.map(v=>`\"${String(v).replace(/\"/g,'\"\"')}\"`).join(',')).join('\\n');
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'calificaciones.csv'; a.click();
  URL.revokeObjectURL(url);
  showToast('Exportado calificaciones.csv');
}

export function onSearch(e){
  const q = e.target.value.trim().toLowerCase();
  const searchResults = document.getElementById('searchResults');
  if(!q){ searchResults.classList.remove('show'); return; }
  const students = [...new Set(state.evaluations.map(e=>e.student))];
  const matches = [
    ...students.filter(s=>s.toLowerCase().includes(q)).map(s=>({type:'Alumno', text:s})),
    ...state.subjects.filter(s=>s.name.toLowerCase().includes(q)).map(s=>({type:'Materia', text:s.name})),
    ...state.tasks.filter(t=>t.title.toLowerCase().includes(q)).map(t=>({type:'Tarea', text:t.title}))
  ].slice(0,6);
  searchResults.innerHTML = matches.length
    ? matches.map(m=>`<div class=\"toolbar\" style=\"padding:6px 4px\"><span class=\"badge\">${m.type}</span> ${m.text}</div>`).join('')
    : `<div class=\"sub\">Sin resultados</div>`;
  searchResults.classList.add('show');
}

export function initTheme(){
  document.documentElement.setAttribute('data-theme', state.theme);
}

export function startRealtimeNotifications(){
  const notifyDot = document.getElementById('notifyDot');
  setInterval(()=>{
    if(Math.random()<0.08){
      state.notifications.unshift({ id:Date.now(), text:'Nueva entrega recibida', time:'ahora' });
      notifyDot.style.display='inline-block';
    }
  }, 5000);
}