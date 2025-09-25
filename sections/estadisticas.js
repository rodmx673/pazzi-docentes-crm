import Chart from 'chart.js/auto';

export function renderEstadisticas(content){
  const html = `
    <section class="section">
      <div class="grid">
        <div class="glass panel" style="grid-column: span 6">
          <h3>Promedio por grupo</h3>
          <canvas id="barGroups" height="140"></canvas>
        </div>
        <div class="glass panel" style="grid-column: span 6">
          <h3>Distribución de calificaciones</h3>
          <canvas id="pieGrades" height="140"></canvas>
        </div>
        <div class="glass panel" style="grid-column: span 12">
          <h3>Tendencia por materia</h3>
          <canvas id="lineSubjects" height="120"></canvas>
        </div>
      </div>
    </section>
  `;
  content.insertAdjacentHTML('beforeend', html);
  const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
  new Chart(document.getElementById('barGroups'), {
    type:'bar',
    data:{ labels:['1A','2B','3C'], datasets:[{ label:'Promedio', data:[84,78,88], backgroundColor:'rgba(59,130,246,0.35)', borderColor:accent, borderWidth:1 }] },
    options:{ plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true}}}
  });
  new Chart(document.getElementById('pieGrades'), {
    type:'doughnut',
    data:{ labels:['<70','70-79','80-89','90-100'], datasets:[{ data:[6,12,18,9], backgroundColor:['#1e293b','#334155','rgba(59,130,246,0.35)',accent]}] },
    options:{ plugins:{legend:{position:'bottom'}}}
  });
  new Chart(document.getElementById('lineSubjects'), {
    type:'line',
    data:{ labels:['Bim1','Bim2','Bim3'],
      datasets:[
        { label:'Matemáticas', data:[78,82,85], borderColor:accent, tension:.35 },
        { label:'Historia', data:[80,77,83], borderColor:'#94a3b8', tension:.35 }
      ]},
    options:{ plugins:{legend:{position:'bottom'}}, scales:{x:{grid:{display:false}}}}
  });
}