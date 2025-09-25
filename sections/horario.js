import dayjs from 'dayjs';
import { state } from '../state.js';
import { showToast } from '../utils.js';

export function renderHorario(content){
  const times = ['08:00','09:00','10:00','11:00','12:00','13:00'];
  const days = ['','Lun','Mar','Mié','Jue','Vie'];
  const grid = `
    <section class="section">
      <div class="toolbar">
        <button class="button" id="addEvent">Agregar evento</button>
        <span class="badge">Semana ${dayjs().week?.() || ''}</span>
      </div>
      <div class="glass panel">
        <div class="calendar">
          ${days.map(d=>`<div class="day">${d}</div>`).join('')}
          ${times.map(t=>`<div class="day">${t}</div>`).join('')}
          ${Array.from({length: times.length}).map((_,r)=>
            days.slice(1).map((_,c)=>`<div class="slot" data-row="${r}" data-col="${c}"></div>`).join('')
          ).join('')}
        </div>
      </div>
    </section>
  `;
  content.insertAdjacentHTML('beforeend', grid);
  const dayToCol = {1:0,2:1,3:2,4:3,5:4};
  state.schedule.forEach(e=>{
    const r = times.indexOf(e.time);
    const c = dayToCol[e.day];
    if(r>=0 && c>=0){
      const idx = r*5 + c;
      const slot = content.querySelectorAll('.slot')[idx];
      if(slot){
        slot.innerHTML = `<div class="event">${e.subject} • ${e.group}<br><span class="sub">${e.time}</span></div>`;
      }
    }
  });
  document.getElementById('addEvent').addEventListener('click', ()=>{
    showToast('Editor de horario próximamente');
  });
}