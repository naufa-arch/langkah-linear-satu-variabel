// Ilustrasi SVG buatan sendiri (ringan, offline, tanpa gambar dari internet).
// Warna mengikuti bahasa visual DESIGN §3: balok x = biru, kubus konstanta = ungu, tumpuan/tanda = oranye,
// sehingga gambar ikut mengingatkan konsep. DESIGN P5: HANYA dipakai di layar ringkasan/sambutan,
// tidak di layar belajar. Semua gambar bersifat dekoratif (aria-hidden).

const svg = (vb, body, cls = '') => `<svg class="il ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${body}</svg>`;
const xBlock = (x, y) => `<rect class="il-var" x="${x}" y="${y}" width="11" height="22" rx="2"/><text class="il-var-t" x="${x + 5.5}" y="${y + 14.5}">x</text>`;
const cube = (x, y) => `<rect class="il-const" x="${x}" y="${y}" width="9" height="9" rx="1.5"/>`;

// Timbangan seimbang: 2 balok x + 3 kubus di kiri, 7 kubus di kanan (2x + 3 = 7, x = 2).
export function scaleArt(cls = '') {
  return svg('0 0 200 140', `
    <ellipse class="il-shadow" cx="100" cy="131" rx="62" ry="6"/>
    <rect class="il-metal" x="74" y="118" width="52" height="10" rx="3"/>
    <rect class="il-metal" x="96" y="50" width="8" height="70" rx="2"/>
    <path class="il-line" d="M50 52 32 86M50 52 68 86M150 52 132 86M150 52 168 86"/>
    <rect class="il-metal" x="30" y="45" width="140" height="7" rx="3.5"/>
    <circle class="il-sign" cx="100" cy="48.5" r="7"/>
    <path class="il-metal" d="M24 86h52q-4 12-26 12T24 86z"/>
    <path class="il-metal" d="M124 86h52q-4 12-26 12t-26-12z"/>
    ${xBlock(28, 64)}${xBlock(41, 64)}${cube(56, 77)}${cube(66, 77)}${cube(61, 67)}
    ${cube(131, 77)}${cube(141, 77)}${cube(151, 77)}${cube(161, 77)}${cube(136, 67)}${cube(146, 67)}${cube(156, 67)}`, cls);
}

// Garis bilangan x > 1: bulatan kosong di 1 (tidak termasuk), arsiran ke kanan.
export function numberLineArt(cls = '') {
  const ticks = [-2, -1, 0, 1, 2, 3, 4, 5].map((n, i) => {
    const x = 22 + i * 22;
    return `<path class="il-line" d="M${x} 52v8"/><text class="il-num" x="${x}" y="74">${n < 0 ? '−' + -n : n}</text>`;
  }).join('');
  return svg('0 0 200 84', `
    <rect class="il-pill" x="62" y="6" width="76" height="24" rx="12"/>
    <text class="il-eq" x="100" y="23"><tspan class="il-v">x</tspan> <tspan class="il-s">&gt;</tspan> <tspan class="il-k">1</tspan></text>
    <path class="il-axis" d="M8 56h184"/>${ticks}
    <path class="il-ray" d="M88 56h92"/><path class="il-var" d="M192 56l-12-6v12z"/>
    <circle class="il-open" cx="88" cy="56" r="6"/>`, cls);
}

// Dua gelembung percakapan: soal dari siswa dan pertanyaan pemandu dari tutor.
export function tutorArt(cls = '') {
  return svg('0 0 200 130', `
    <rect class="il-card" x="10" y="14" width="124" height="42" rx="16"/><path class="il-card" d="M30 54l-6 14 18-12z"/>
    <text class="il-eq" x="72" y="41"><tspan class="il-k">2</tspan><tspan class="il-v">x</tspan> + <tspan class="il-k">3</tspan> <tspan class="il-s">=</tspan> <tspan class="il-k">11</tspan></text>
    <rect class="il-grad" x="36" y="72" width="158" height="42" rx="16"/><path class="il-grad" d="M174 112l8 12-20-10z"/>
    <text class="il-light" x="115" y="97">Apa langkah pertamamu?</text>
    <path class="il-spark" d="M168 14l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path class="il-spark s2" d="M150 38l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>`, cls);
}

// Piala dengan bintang dan konfeti: untuk hasil belajar.
export function trophyArt(cls = '') {
  return svg('0 0 160 130', `
    <path class="il-gold-d" d="M50 26c-18 0-22 28 4 34M110 26c18 0 22 28-4 34" fill="none" stroke-width="7" stroke-linecap="round"/>
    <path class="il-gold" d="M48 18h64v22c0 20-14 34-32 34S48 60 48 40z"/>
    <rect class="il-gold-d" x="74" y="72" width="12" height="16"/><rect class="il-gold" x="58" y="88" width="44" height="12" rx="3"/>
    <rect class="il-metal" x="50" y="100" width="60" height="10" rx="3"/>
    <path class="il-star" d="M80 30l5 10 11 1.5-8 7.5 2 11-10-5.5-10 5.5 2-11-8-7.5 11-1.5z"/>
    <rect class="c1" x="18" y="22" width="8" height="8" rx="2" transform="rotate(20 22 26)"/><rect class="c2" x="134" y="16" width="7" height="7" rx="2" transform="rotate(-15 137 19)"/>
    <circle class="c3" cx="28" cy="70" r="4"/><circle class="c4" cx="136" cy="64" r="4"/><rect class="c5" x="128" y="92" width="7" height="7" rx="2" transform="rotate(30 131 95)"/>`, cls);
}

// Buku terbuka berisi simbol: untuk daftar materi.
export function bookArt(cls = '') {
  return svg('0 0 200 120', `
    <ellipse class="il-shadow" cx="100" cy="112" rx="78" ry="6"/>
    <path class="il-card" d="M100 26c-22-12-52-14-80-8v84c28-6 58-4 80 8z"/><path class="il-card" d="M100 26c22-12 52-14 80-8v84c-28-6-58-4-80 8z"/>
    <path class="il-line" d="M100 26v84"/>
    <rect class="il-var" x="36" y="38" width="20" height="24" rx="4"/><text class="il-var-t big" x="46" y="55">x</text>
    <path class="il-soft-l" d="M64 44h22M64 54h18M34 74h52M34 84h44"/>
    <circle class="il-sign" cx="132" cy="50" r="13"/><text class="il-sign-t" x="132" y="55.5">≤</text>
    <path class="il-axis" d="M116 82h50"/><circle class="il-dot" cx="132" cy="82" r="4"/><path class="il-ray" d="M132 82h-14"/>
    <path class="il-spark" d="M176 8l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z"/>`, cls);
}
