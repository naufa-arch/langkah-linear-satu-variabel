// Pesan motivasi singkat di beranda (satu pesan per hari). Fokus pada PROSES berpikir, bukan nilai,
// sesuai RMT: menghargai usaha, ketelitian, dan memeriksa jawaban. Kalimat pendek, satu ide.
export const MOTIVASI = [
  'Salah itu bagian dari belajar. Yang penting, kamu tahu bagian mana yang perlu diperbaiki.',
  'Matematika bukan soal cepat, tetapi soal teliti. Kerjakan selangkah demi selangkah.',
  'Sebelum menjawab, tanyakan: apa yang diketahui dan apa yang ditanyakan?',
  'Jawaban yang baik bisa dicek. Masukkan nilai x ke soal awal, lalu lihat hasilnya.',
  'Ingat timbangan: apa pun yang kamu lakukan di ruas kiri, lakukan juga di ruas kanan.',
  'Bingung itu tanda otakmu sedang bekerja. Coba ulangi pelan-pelan dari langkah pertama.',
  'Setiap soal cerita punya kata kunci. Temukan, lalu ubah menjadi tanda matematika.',
  'Lima belas menit belajar setiap hari lebih baik daripada dua jam sekali seminggu.',
  'Kalau kamu bisa menjelaskan alasannya, berarti kamu benar-benar paham.',
  'Tanda hanya dibalik saat mengali atau membagi dengan bilangan negatif. Kamu pasti ingat!',
];

// Pesan untuk hari tertentu (berganti setiap hari, sama sepanjang hari itu).
export function motivasiHariIni(date = new Date()) {
  const start = Date.UTC(date.getFullYear(), 0, 0);
  const day = Math.floor((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - start) / 86400000);
  return MOTIVASI[day % MOTIVASI.length];
}
