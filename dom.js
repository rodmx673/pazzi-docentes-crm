import { state } from './state.js';
import { onSearch, showToast, initTheme, startRealtimeNotifications } from './utils.js';
import { render } from './router.js';

export function bindNav(){
  const sidebar = document.getElementById('sidebar');
  document.querySelectorAll('.nav-item').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      state.section = btn.dataset.section;
      render();
      if (window.innerWidth < 768) sidebar.classList.add('hidden');
    });
  });
  document.getElementById('toggleSidebar').addEventListener('click', ()=>{
    sidebar.classList.toggle('collapsed');
  });
  document.getElementById('openSidebar').addEventListener('click', ()=>{
    sidebar.classList.remove('hidden');
  });
}

export function bindTopbar(){
  const body = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const searchInput = document.getElementById('globalSearch');
  const notifyDot = document.getElementById('notifyDot');
  const searchResults = document.getElementById('searchResults');

  initTheme();
  themeToggle.addEventListener('click', ()=>{
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    body.setAttribute('data-theme', state.theme);
    localStorage.setItem('theme', state.theme);
  });
  document.getElementById('notifyBtn').addEventListener('click', ()=>{
    showToast(state.notifications.map(n=>`• ${n.text}`).join(' | '));
    notifyDot.style.display='none';
  });
  searchInput.addEventListener('input', onSearch);
  document.addEventListener('click', (e)=>{
    if(!searchResults.contains(e.target) && e.target!==searchInput){
      searchResults.classList.remove('show');
    }
  });
  startRealtimeNotifications();
}

