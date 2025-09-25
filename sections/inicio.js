import Chart from 'chart.js/auto';
import dayjs from 'dayjs';
import { state } from '../state.js';

export function renderInicio(content){
  const todayTasks = state.tasks.reduce((a,t)=>a+(t.total - t.submitted),0);
  const html = `
    <section class="section">
      <div class="cards">
        <div class="card glass">
          <h3>Bienvenido</h3>
          <div class="kpi">Hola, ${state.user.name.split(' ')[1] || state.user.name} 👋</div>
          <div class="sub">Resumen de tu actividad</div>
        </div>
        <div class="card glass">
          <h3>Clases de hoy</h3>
          <div class="kpi">${state.schedule.length}</div>
          <div class="sub">En tu horario semanal</div>
        </div>
        <div class="card glass">
          <h3>Tareas pendientes</h3>
          <div class="kpi">${todayTasks}</div>
          <div class="sub">Por revisar</div>
        </div>
        <div class="card large glass">
          <h3>Actividad reciente</h3>
          <div id="activityChartWrap"><canvas id="activityChart" height="90"></canvas></div>
        </div>
      </div>

      <div class="grid">
        <div class="panel glass" style="grid-column: span 7">
          <h3>Mensajes recientes</h3>
          <ul>
            ${state.notifications.map(n=>`<li class="sub">📩 ${n.text} — <span class="badge">${n.time}</span></li>`).join('')}
          </ul>
        </div>
        <div class="panel glass" style="grid-column: span 5">
          <h3>Próximas fechas</h3>
          <ul>
            ${state.tasks.slice(0,3).map(t=>`<li class="sub">⏰ ${t.title} • ${t.subject} — vence ${dayjs(t.due).format('DD/MM')}</li>`).join('')}
          </ul>
        </div>
      </div>
    </section>
  `;
  content.insertAdjacentHTML('beforeend', html);
  const ctx = document.getElementById('activityChart');
  new Chart(ctx, {
    type:'line',
    data:{ labels:['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'],
      datasets:[{ label:'Entregas', data:[5,7,4,9,6,3,2],
        borderColor:getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(),
        backgroundColor:'rgba(59,130,246,0.15)', tension:.35, fill:true, pointRadius:3 } ]},
    options:{ plugins:{ legend:{display:false}}, scales:{ x:{ grid:{display:false}}, y:{ grid:{color:'rgba(255,255,255,0.08)'}}}}
  });
}