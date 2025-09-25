import { state } from '../state.js';
import { showToast } from '../utils.js';

export function renderMaterias(content){
  const html = `
    <section class="section">
      <div class="grid">
        ${state.subjects.map(s=>`
          <div class="glass panel" style="grid-column: span 6">
            <div class="toolbar" style="justify-content:space-between">
              <div>
                <h3>${s.name}</h3>
                <div class="sub">${s.groups.join(', ')} • ${s.students} alumnos</div>
              </div>
              <button class="button" data-open="${s.id}">Abrir</button>
            </div>
            <ul class="sub">
              <li>• Temario actualizado</li>
              <li>• Recursos digitales</li>
              <li>• Lista de alumnos</li>
            </ul>
          </div>
        `).join('')}
      </div>
    </section>
  `;
  content.insertAdjacentHTML('beforeend', html);
  content.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click', ()=>{
    showToast(`Abriendo ${b.dataset.open}…`);
  }));
}

