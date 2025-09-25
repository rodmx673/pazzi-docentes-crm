export const state = {
  section: 'inicio',
  theme: localStorage.getItem('theme') || 'dark',
  user: { name: 'Prof. Rod', initials: 'RP' },
  subjects: [
    { id:'mat', name:'Matemáticas', groups:['1A','2B'], students:28 },
    { id:'his', name:'Historia', groups:['1A'], students:28 },
    { id:'eng', name:'Inglés', groups:['2B'], students:26 }
  ],
  tasks: [
    { id:1, subject:'Matemáticas', title:'Ecuaciones lineales', due:'2025-10-01', submitted:18, total:28 },
    { id:2, subject:'Historia', title:'Independencia', due:'2025-10-03', submitted:12, total:28 }
  ],
  evaluations: [
    { student:'Ana López', group:'1A', subject:'Matemáticas', score:92 },
    { student:'Luis Pérez', group:'1A', subject:'Matemáticas', score:81 },
    { student:'María Cruz', group:'2B', subject:'Inglés', score:88 }
  ],
  notifications: [
    { id:1, text:'3 entregas nuevas en Matemáticas', time:'hace 5 min' },
    { id:2, text:'Recordatorio: Consejo técnico mañana', time:'hace 1 h' }
  ],
  schedule: [
    { day:1, time:'08:00', subject:'Matemáticas', group:'1A' },
    { day:2, time:'09:00', subject:'Historia', group:'1A' },
    { day:3, time:'10:00', subject:'Inglés', group:'2B' },
    { day:4, time:'12:00', subject:'Matemáticas', group:'2B' }
  ]
};