// Estado compartido entre el panel (control.html) y el overlay (overlay.html).
// Se guarda en localStorage: funciona cuando ambos se abren en el mismo navegador/perfil
// (por ejemplo: overlay como "Fuente de navegador" y panel como "Dock de navegador" en OBS).
const KEY = 'overlayFutbol_v1';

const DEFAULT_STATE = {
  team1: { name: 'ANFA QUILLOTA', abbr: 'QUI', score: 0, logo: 'logos/quillota.png' },
  team2: { name: 'AFLP', abbr: 'AFLP', score: 0, logo: 'logos/aflp.png' },
  leagueLogo: 'logos/arfa.png',
  subtitle: 'FINAL REGIONAL DE SELECCIONES · SUB 17',
  introTitle: 'FINAL REGIONAL DE SELECCIONES',
  introSub: 'SUB 17',
  resultTitle: 'RESULTADO FINAL',
  period: '1T',
  colors: { main: '#0E4F22', dark: '#082812', accent: '#F9DF19' },
  clock: { running: false, startedAt: 0, baseMs: 0 },
  show: { bug: true, intro: false, result: false },
  goal: { team: 0, id: 0 }
};

function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s) return deepMerge(structuredClone(DEFAULT_STATE), s);
  } catch (e) {}
  return structuredClone(DEFAULT_STATE);
}
function saveState(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { console.warn('No se pudo guardar', e); }
}
function deepMerge(a, b) {
  for (const k in b) {
    if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object') deepMerge(a[k], b[k]);
    else a[k] = b[k];
  }
  return a;
}
function clockMs(c) {
  return c.baseMs + (c.running ? Date.now() - c.startedAt : 0);
}
function fmtClock(ms) {
  const t = Math.max(0, Math.floor(ms / 1000));
  return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
}
// Avisa cuando otro panel cambia el estado
function onStateChange(cb) {
  let last = localStorage.getItem(KEY);
  window.addEventListener('storage', e => { if (e.key === KEY) { last = e.newValue; cb(loadState()); } });
  setInterval(() => { const now = localStorage.getItem(KEY); if (now !== last) { last = now; cb(loadState()); } }, 300);
}
