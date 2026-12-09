// Beranda / dasbor siswa: sapaan + progres, lanjutkan belajar, rekomendasi berikutnya, akses cepat,
// statistik, Peta Belajar (modul bisa dibuka-tutup agar layar tidak panjang), dan pencapaian.
// HP: satu kolom. Laptop (body.wide): dua kolom (DESIGN §2.3).
import * as store from '../lib/store.js';
import { esc } from '../lib/dom.js';
import { MODULES } from '../content/modules.js';
import { motivasiHariIni } from '../content/motivasi.js';
import { icon } from '../components/icons.js';
import { scaleArt } from '../components/illustrations.js';
import { ring, minibar, badgeCard } from '../components/ui.js';
import { practiceStats, overallProgress, streakDays, badges, recommend, moduleProgress } from '../math/progress.js';

export const title = 'Langkah Linear';
export const tab = 'beranda';

function findAct(route) {
  if (!route) return null;
  for (const m of MODULES) for (const a of m.acts) {
    if (a.route && (route === a.route || route.startsWith(a.route + '/') || (a.match || []).includes(route))) {
      return { ...a, route }; // lanjutkan tepat di halaman terakhir
    }
  }
  return null;
}
function nextAct() {
  for (const m of MODULES) for (const a of m.acts) if (a.route && !store.isDone(a.id)) return a;
  return null;
}

function greeting() {
  const h = new Date().getHours();
  return h < 11 ? 'Selamat pagi' : h < 15 ? 'Selamat siang' : h < 18 ? 'Selamat sore' : 'Selamat malam';
}

export function badgeContext() {
  const s = store.get();
  const hist = store.history();
  return {
    progress: s.progress, stats: practiceStats(hist), streak: streakDays(hist, new Date().toISOString().slice(0, 10)),
    attempts: store.attempts().filter((a) => a.submittedAt).length,
    aiCount: hist.filter((e) => e.kind.startsWith('ai.')).length,
    rmtDone: hist.filter((e) => e.kind === 'rmt.selesai').length,
  };
}

function reasonText(rec, stats) {
  if (rec.reason === 'ulang') return `Ketepatan latihanmu ${stats.accuracy}%. Ulangi contoh bertahap agar lebih yakin.`;
  if (rec.reason === 'latihan') return 'Semua aktivitas selesai. Perkuat dengan latihan angka acak.';
  return `Langkah berikutnya di peta belajar: ${rec.module.title}.`;
}

function moduleCard(m, i, openId) {
  const ready = m.acts.filter((a) => a.route);
  const doneCount = ready.filter((a) => store.isDone(a.id)).length;
  const done = ready.length > 0 && doneCount === ready.length;
  const acts = m.acts.map((a) => {
    const isDone = store.isDone(a.id);
    if (!a.route) return `<li><span class="act soon"><span class="dot"></span><span class="lbl">${esc(a.label)}</span><span class="badge">segera</span></span></li>`;
    return `<li><a class="act${isDone ? ' done' : ''}" href="${a.route}"><span class="dot">${isDone ? '✓' : ''}</span><span class="lbl">${esc(a.label)}</span><span aria-hidden="true">›</span></a></li>`;
  }).join('');
  return `<li><details class="module tone-${(i % 8) + 1}${done ? ' done' : ''}"${m.id === openId ? ' open' : ''}>
    <summary><div class="module-head"><span class="m-ic">${done ? icon('check', 18) : icon(m.icon || 'book', 18)}</span><h3>${i + 1}. ${esc(m.title)}</h3><span class="module-state">${doneCount}/${ready.length}${done ? ' · selesai' : ''}</span></div>
      ${minibar(ready.length ? Math.round((100 * doneCount) / ready.length) : 0)}</summary>
    <ul class="acts">${acts}</ul></details></li>`;
}

export function mount(el) {
  const s = store.get();
  const last = findAct(s.last);
  const resume = last || nextAct();
  const resumeMod = resume ? moduleProgress(MODULES, s.progress, resume.id) : null;
  const prog = overallProgress(MODULES, s.progress);
  const ctx = badgeContext();
  const rec = recommend(MODULES, s.progress, ctx.stats, resume ? resume.id : null);
  const bs = badges(ctx);
  const earned = bs.filter((b) => b.earned).length;
  const ordered = [...bs.filter((b) => b.earned), ...bs.filter((b) => !b.earned)];
  const openId = resumeMod ? resumeMod.id : (MODULES.find((m) => m.acts.some((a) => a.route && !store.isDone(a.id))) || {}).id;

  const continueCard = resume ? `<a class="continue" href="${resume.route}">
      <span class="t"><small>${last ? 'Terakhir dipelajari' : 'Mulai dari sini'}</small><b>${esc(resume.label)}</b>
        ${resumeMod ? `<span class="mod">${esc(resumeMod.title)} · ${resumeMod.done}/${resumeMod.total} aktivitas</span>${minibar(resumeMod.pct)}` : ''}</span>
      <span class="arrow" aria-hidden="true">${icon('play', 18)}</span></a>` : '';

  const recCard = rec ? `<a class="next-card" href="${rec.act.route}">
      <span class="n-ic">${icon(rec.reason === 'ulang' ? 'refresh' : rec.reason === 'latihan' ? 'target' : 'flag', 20)}</span>
      <span class="t"><small>Rekomendasi berikutnya</small><b>${esc(rec.act.label)}</b><span class="why">${esc(reasonText(rec, ctx.stats))}</span></span>
      <span class="chev" aria-hidden="true">›</span></a>` : '';

  el.innerHTML = `<div class="screen home">
    <section class="hero">
      <div><p class="eyebrow">${greeting()} · ${esc(s.studentCode)}${s.classCode ? ' · ' + esc(s.classCode) : ''}</p>
        <h2>${prog.pct === 0 ? 'Yuk, mulai langkah pertamamu!' : prog.pct === 100 ? 'Hebat, semua aktivitas selesai!' : 'Lanjutkan belajarmu, ya!'}</h2>
        <p>${prog.done} dari ${prog.total} aktivitas selesai · ${earned} lencana</p></div>
      <div class="hero-art">${scaleArt('on-dark')}</div>
      ${ring(prog.pct, { label: 'selesai' })}
      <p class="quote">${icon('bulb', 16)}<span>${esc(motivasiHariIni())}</span></p>
    </section>

    <div class="home-grid">
      <div class="home-main">
        ${continueCard}
        ${recCard}
        <div class="section-title"><h3>Akses cepat</h3></div>
        <div class="tiles">
          <a class="tile c2" href="#/latihan"><span class="t-ic">${icon('target')}</span><div><b>Latihan Soal</b><small>Angka acak, 3 tingkat</small></div></a>
          <a class="tile c4" href="#/tutor"><span class="tag">AI</span><span class="t-ic">${icon('spark')}</span><div><b>Tutor AI</b><small>Tanya & minta petunjuk</small></div></a>
          <a class="tile c5" href="#/rmt"><span class="t-ic">${icon('brain')}</span><div><b>6 Langkah Berpikir</b><small>Soal cerita model RMT</small></div></a>
          <a class="tile c3" href="#/evaluasi"><span class="t-ic">${icon('clipboard')}</span><div><b>Evaluasi</b><small>Tes literasi matematika</small></div></a>
        </div>
        <div class="stats">
          <div class="stat">${icon('target', 20)}<b>${ctx.stats.accuracy === null ? '–' : ctx.stats.accuracy + '%'}</b><span>ketepatan latihan</span></div>
          <div class="stat">${icon('flame', 20)}<b>${ctx.streak}</b><span>hari beruntun</span></div>
          <div class="stat">${icon('trophy', 20)}<b>${ctx.stats.firstOk}</b><span>soal benar</span></div>
        </div>
        <div class="section-title"><h3>Pencapaian</h3><a href="#/hasil">Lihat semua</a></div>
        <div class="badges row">${ordered.slice(0, 8).map(badgeCard).join('')}</div>
      </div>

      <div class="home-side">
        <div class="section-title"><h3>Peta belajar</h3><span class="muted small">${prog.done}/${prog.total}</span></div>
        <p class="note">Urutan yang disarankan. Ketuk modul untuk melihat aktivitasnya.</p>
        <ul class="map">${MODULES.map((m, i) => moduleCard(m, i, openId)).join('')}</ul>
      </div>
    </div>
  </div>`;
}
