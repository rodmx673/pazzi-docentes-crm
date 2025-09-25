export function renderSeguimiento(content){
  const students = [
    { name:'Ana López', group:'1A', asistencia:'96%', promedio:92, notas:'Participa activamente' },
    { name:'Luis Pérez', group:'1A', asistencia:'89%', promedio:81, notas:'Reforzar fracciones' },
  ];
  const html = `
    <section class="section">
      <div class="glass panel">
        <div class="toolbar">
          <input class="input" id="segSearch" placeholder="Buscar alumno…" />
        </div>
        <table class="table">
          <thead><tr><th>Alumno</th><th>Grupo</th><th>Asistencia</th><th>Promedio</th><th>Observaciones</th></tr></thead>
          <tbody id="segBody">
            ${students.map(s=>rowSeg(s)).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
  content.insertAdjacentHTML('beforeend', html);
  document.getElementById('segSearch').addEventListener('input', (e)=>{
    const q = e.target.value.toLowerCase();
    document.getElementById('segBody').innerHTML = students.filter(s=>s.name.toLowerCase().includes(q)).map(rowSeg).join('');
  });
  function rowSeg(s){
    return `<tr>
      <td>${s.name}</td><td>${s.group}</td>
      <td><span class="badge">${s.asistencia}</span></td>
      <td><span class="badge">${s.promedio}</span></td>
      <td contenteditable="true">${s.notas}</td>
    </tr>`;
  }
}

