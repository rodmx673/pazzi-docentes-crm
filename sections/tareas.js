import dayjs from 'dayjs';
import { state } from '../state.js';
import { showToast } from '../utils.js';

export function renderTareas(content){
  const html = `
    <section class="section">
      <div class="glass panel">
        <h3>Crear tarea</h3>
        <div class="grid">
          <div style="grid-column: span 4">
            <label class="sub">Materia</label>
            <select id="taskSubject" class="input">
              ${state.subjects.map(s=>`<option>${s.name}</option>`).join('')}
            </select>
          </div>
          <div style="grid-column: span 5">
            <label class="sub">Título</label>
            <input id="taskTitle" class="input" placeholder="Ej. Problemas de ecuaciones" />
          </div>
          <div style="grid-column: span 3">
            <label class="sub">Fecha límite</label>
            <input id="taskDue" type="date" class="input" />
          </div>
          <div style="grid-column: span 12">
            <label class="sub">Descripción</label>
            <textarea id="taskDesc" rows="3" class="input" placeholder="Instrucciones, rúbrica, adjuntos…"></textarea>
          </div>
          <div style="grid-column: span 12">
            <button class="button" id="createTask">Asignar tarea</button>
          </div>
        </div>
      </div>

      <div class="glass panel">
        <h3>Tareas</h3>
        <table class="table">
          <thead><tr><th>Título</th><th>Materia</th><th>Vence</th><th>Entregas</th></tr></thead>
          <tbody id="taskList">
            ${state.tasks.map(t=>taskRow(t)).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
  content.insertAdjacentHTML('beforeend', html);
  document.getElementById('createTask').addEventListener('click', ()=>{
    const t = {
      id: Date.now(),
      subject: document.getElementById('taskSubject').value,
      title: document.getElementById('taskTitle').value || 'Nueva tarea',
      due: document.getElementById('taskDue').value || dayjs().add(7,'day').format('YYYY-MM-DD'),
      submitted:0, total:28
    };
    state.tasks.unshift(t);
    document.getElementById('taskList').insertAdjacentHTML('afterbegin', taskRow(t));
    showToast('Tarea asignada');
  });
  function taskRow(t){
    return `<tr>
      <td>${t.title}</td>
      <td>${t.subject}</td>
      <td>${dayjs(t.due).format('DD/MM/YYYY')}</td>
      <td><span class="badge">${t.submitted}/${t.total}</span></td>
    </tr>`;
  }
}

