// Mengubah LaTeX sederhana di jawaban Tutor AI menjadi teks dengan simbol Unicode yang benar.
// DESIGN §2.2: tanpa KaTeX/MathJax (terlalu berat untuk HP kelas bawah). Fungsi murni tanpa DOM,
// diuji pytest lewat V8 (backend/tests/test_math_engine.py).

const END = '(?![A-Za-z])'; // \le tidak boleh cocok dengan awal \left
const SYMBOLS = [
  ['(?:leqslant|leq|le)', '≤'], ['(?:geqslant|geq|ge)', '≥'], ['(?:neq|ne)', '≠'],
  ['times', '×'], ['div', '÷'], ['cdot', '·'], ['pm', '±'], ['infty', '∞'],
  ['in', '∈'], ['notin', '∉'], ['mid', '|'], ['(?:Rightarrow|implies)', '⇒'], ['(?:rightarrow|to)', '→'],
  ['Leftrightarrow', '⇔'], ['ldots', '…'], ['dots', '…'], ['circ', '°'],
].map(([cmd, sym]) => [new RegExp(`\\\\${cmd}${END}`, 'g'), sym]);

// Isi kurung kurawal pertama mulai dari posisi i (menangani kurung bersarang).
function group(s, i) {
  if (s[i] !== '{') return null;
  let depth = 0;
  for (let j = i; j < s.length; j++) {
    if (s[j] === '{') depth++;
    else if (s[j] === '}' && --depth === 0) return { body: s.slice(i + 1, j), end: j + 1 };
  }
  return null;
}

const simple = (x) => /^[\w.−-]+$/.test(x.trim());
const wrap = (x) => (simple(x) ? x.trim() : `(${x.trim()})`);

function replaceFrac(s) {
  for (let guard = 0; guard < 20; guard++) {
    const k = s.search(/\\[dt]?frac(?![A-Za-z])/);
    if (k < 0) break;
    const start = s.indexOf('{', k);
    const a = group(s, start);
    const b = a && group(s, a.end);
    if (!a || !b) { s = s.slice(0, k) + s.slice(k).replace(/\\[dt]?frac/, ''); continue; }
    s = s.slice(0, k) + `${wrap(a.body)}/${wrap(b.body)}` + s.slice(b.end);
  }
  return s;
}

export function latexToText(input) {
  let s = String(input ?? '');
  if (/[\\$]/.test(s)) {
    s = s.replace(/\$+/g, '').replace(/\\[()[\]]/g, '');
    s = s.replace(/\\textbf\{([^{}]*)\}/g, '**$1**').replace(/\\(?:text|mathrm|mathit|operatorname)\{([^{}]*)\}/g, '$1');
    s = s.replace(/\\mathbb\{([A-Z])\}/g, '$1');
    s = replaceFrac(s);
    s = s.replace(/\\sqrt\{([^{}]*)\}/g, (m, x) => `√${wrap(x)}`);
    s = s.replace(/\\(?:left|right|big|Big)(?![A-Za-z])/g, '');
    s = s.replace(/\\[{}]/g, (m) => m[1]);
    s = s.replace(/\\\\/g, '\n').replace(/\\[,;:!]|\\q?quad(?![A-Za-z])/g, ' ');
    for (const [re, sym] of SYMBOLS) s = s.replace(re, sym);
  }
  s = s.replace(/\^\{?2\}?(?![\d])/g, '²').replace(/\^\{?3\}?(?![\d])/g, '³').replace(/\^\{([^{}]*)\}/g, '^$1');
  s = s.replace(/<=/g, '≤').replace(/>=/g, '≥').replace(/!=/g, '≠');
  // tanda minus matematika (U+2212): "x - 3", "(-2)", "= -5"; bukan "kata-kata" dan bukan "- " di awal baris (daftar)
  s = s.replace(/([ \t(=<>≤≥+×÷·:])-(?=\s?[\dxX(])/g, '$1−');
  return s.replace(/[ \t]{2,}/g, ' ').trim();
}
