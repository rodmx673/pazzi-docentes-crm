import { state } from './state.js';
import { renderInicio } from './sections/inicio.js';
import { renderHorario } from './sections/horario.js';
import { renderMaterias } from './sections/materias.js';
import { renderEvaluaciones } from './sections/evaluaciones.js';
import { renderSeguimiento } from './sections/seguimiento.js';
import { renderTareas } from './sections/tareas.js';
import { renderEstadisticas } from './sections/estadisticas.js';
import { renderAjustes } from './sections/ajustes.js';

export function render(){
  const content = document.getElementById('content');
  const routes = {
    inicio: renderInicio,
    horario: renderHorario,
    materias: renderMaterias,
    evaluaciones: renderEvaluaciones,
    seguimiento: renderSeguimiento,
    tareas: renderTareas,
    estadisticas: renderEstadisticas,
    ajustes: renderAjustes
  };
  content.innerHTML = '';
  routes[state.section]?.(content);
}

