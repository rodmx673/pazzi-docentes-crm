import { state } from '../state.js';
import { showToast, exportCSV } from '../utils.js';

export function renderEvaluaciones(content){
  const html = `
    <section class="section">
      <div class="toolbar">
        <select id="evalSubject" class="input">
          ${[...new Set(state.evaluations.map(e=>e.subject))].map(s=>`<option>${s}</option>`).join('')}
        </select>
        <button class="button" id="exportBtn">Exportar calificaciones</button>
      </div>
      <div class="glass panel">
        <table class="table" id="evalTable">
          <thead><tr><th>Alumno</th><th>Grupo</th><th>Materia</th><th>Calificación</th></tr></thead>
          <tbody>
            ${state.evaluations.map(e=>`
              <tr>
                <td>${e.student}</td>
                <td>${e.group}</td>
                <td>${e.subject}</td>
                <td contenteditable="true" data-stu="${e.student}">${e.score}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div class="glass panel">
        <h3>Rúbrica</h3>
        <textarea class="input" rows="4" placeholder="Describe criterios, niveles de desempeño y ponderaciones…"></textarea>
      </div>
    </section>
  `;
  content.insertAdjacentHTML('beforeend', html);
  document.getElementById('exportBtn').addEventListener('click', exportCSV);
  content.querySelectorAll('#evalTable td[contenteditable]').forEach(td=>{
    td.addEventListener('blur', ()=>{
      const name = td.dataset.stu;
      const rec = state.evaluations.find(e=>e.student===name);
      const val = parseFloat(td.textContent);
      if(!isNaN(val)){ rec.score = val; showToast('Calificación actualizada'); }
    });
  });
}