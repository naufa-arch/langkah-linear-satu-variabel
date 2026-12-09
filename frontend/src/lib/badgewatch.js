// Memberi tahu siswa saat lencana baru terbuka. Diperiksa setiap kali ada kejadian belajar tercatat
// (store.log). Lencana yang sudah diberitahukan disimpan per siswa (draft 'lencana-dilihat'),
// jadi pemberitahuan tidak berulang dan tidak tertukar antarsiswa. Tanpa suara (aturan pedagogis 4).
import * as store from './store.js';
import { badges, newBadges } from '../math/progress.js';
import { badgeContext } from '../features/home.js';
import { esc } from './dom.js';
import { icon } from '../components/icons.js';

const KEY = 'lencana-dilihat';
let timer = null;

function earnedIds(list) { return list.filter((b) => b.earned).map((b) => b.id); }

export function check({ announce = true } = {}) {
  if (!store.get().studentCode) return [];
  const list = badges(badgeContext());
  const seen = store.getDraft(KEY);
  if (!seen) { store.setDraft(KEY, earnedIds(list)); return []; } // pertama kali: catat diam-diam
  const fresh = newBadges(list, seen);
  if (!fresh.length) return [];
  store.setDraft(KEY, [...seen, ...fresh.map((b) => b.id)]);
  if (announce) show(fresh);
  return fresh;
}

function show(list) {
  document.querySelector('.badge-toast')?.remove();
  const t = document.createElement('a');
  t.className = 'badge-toast';
  t.href = '#/hasil';
  t.setAttribute('role', 'status');
  const names = list.map((b) => b.title).join(', ');
  t.innerHTML = `<span class="b-ic">${icon(list[0].icon, 22)}</span><span><small>${list.length > 1 ? `${list.length} lencana baru!` : 'Lencana baru!'}</small><b>${esc(names)}</b></span>`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 4500);
}

// Siapkan catatan untuk siswa yang belum punya (siswa baru / ganti siswa / progres dihapus),
// sebelum ia mulai belajar, agar lencana pertamanya tetap diberitahukan.
function init() {
  if (store.get().studentCode && !store.getDraft(KEY)) store.setDraft(KEY, earnedIds(badges(badgeContext())));
}

export function start() {
  init();
  window.addEventListener('hashchange', init);
  window.addEventListener('langkah:logged', () => { clearTimeout(timer); timer = setTimeout(check, 400); });
}
