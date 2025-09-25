import { state } from '../state.js';
import { showToast } from '../utils.js';

export function renderAjustes(content){
  const html = `
    <section class="section">
      <div class="glass panel">
        <h3>Cuenta</h3>
        <div class="grid">
          <div style="grid-column: span 6">
            <label class="sub">Nombre</label>
            <input id="name" class="input" value="${state.user.name}" />
          </div>
          <div style="grid-column: span 3">
            <label class="sub">Nueva contraseña</label>
            <input id="pass" type="password" class="input" placeholder="••••••••" />
          </div>
          <div style="grid-column: span 3">
            <label class="sub">Confirmar</label>
            <input id="pass2" type="password" class="input" placeholder="••••••••" />
          </div>
          <div style="grid-column: span 12">
            <button class="button" id="saveSettings">Guardar</button>
          </div>
        </div>
      </div>
      <div class="glass panel">
        <h3>Preferencias</h3>
        <div class="toolbar">
          <label><input type="checkbox" id="notifPref" checked /> Notificaciones push</label>
          <label><input type="checkbox" id="langPref" /> Multilingüe (beta)</label>
        </div>
      </div>
    </section>
  `;
  content.insertAdjacentHTML('beforeend', html);
  document.getElementById('saveSettings').addEventListener('click', ()=>{
    state.user.name = document.getElementById('name').value || state.user.name;
    showToast('Preferencias guardadas');
    document.querySelector('.meta .name').textContent = state.user.name;
  });
}

