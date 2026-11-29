export type DifficultyLevel = 'mudah' | 'sedang' | 'sulit';

export type QuestionTopic =
  | 'Struktur Teks Prosedur'
  | 'Kebahasaan Teks Prosedur';

export interface ProcedureQuestion {
  id: string;
  level: DifficultyLevel;
  topic: QuestionTopic;
  subtopic: string;
  question: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

export interface LevelConfig {
  id: DifficultyLevel;
  label: string;
  stars: 1 | 2 | 3;
  description: string;
  timeSeconds: number;
  basePoints: number;
  policeAggression: number;
  headerGradient: string;
  borderColor: string;
  badgeColor: string;
}

export const LEVEL_CONFIGS: Record<DifficultyLevel, LevelConfig> = {
  mudah: {
    id: 'mudah',
    label: 'Mudah',
    stars: 1,
    description: 'Pertanyaan dasar tentang teks prosedur',
    timeSeconds: 90,
    basePoints: 1200,
    policeAggression: 0.85,
    headerGradient: 'from-emerald-500 to-green-700',
    borderColor: 'border-emerald-400',
    badgeColor: 'bg-emerald-600',
  },
  sedang: {
    id: 'sedang',
    label: 'Sedang',
    stars: 2,
    description: 'Pertanyaan menengah dengan variasi soal',
    timeSeconds: 90,
    basePoints: 1500,
    policeAggression: 1.0,
    headerGradient: 'from-amber-400 to-orange-600',
    borderColor: 'border-amber-400',
    badgeColor: 'bg-orange-600',
  },
  sulit: {
    id: 'sulit',
    label: 'Sulit',
    stars: 3,
    description: 'Pertanyaan kompleks dan analisis teks',
    timeSeconds: 80,
    basePoints: 1800,
    policeAggression: 1.2,
    headerGradient: 'from-rose-500 to-red-700',
    borderColor: 'border-rose-400',
    badgeColor: 'bg-red-600',
  },
};

export const QUESTION_BANK: ProcedureQuestion[] = [
  // ======================== MUDAH ========================
  {
    id: 'm1',
    level: 'mudah',
    topic: 'Struktur Teks Prosedur',
    subtopic: 'Pengertian Teks Prosedur',
    question: 'Apa yang dimaksud dengan teks prosedur?',
    options: [
      'Teks yang berisi langkah-langkah melakukan sesuatu',
      'Teks yang menceritakan pengalaman',
      'Teks yang berisi pendapat',
    ],
    correctIndex: 0,
    explanation:
      'Teks prosedur adalah teks yang menjelaskan langkah-langkah atau tahapan secara berurutan untuk melakukan atau membuat sesuatu hingga tuntas.',
  },
  {
    id: 'm2',
    level: 'mudah',
    topic: 'Struktur Teks Prosedur',
    subtopic: 'Tujuan Teks Prosedur',
    question: 'Apa tujuan utama dari penulisan teks prosedur?',
    options: [
      'Menghibur pembaca dengan kisah fiksi yang menarik',
      'Memandu pembaca melakukan kegiatan secara tepat dan urut',
      'Membujuk pembaca agar membeli suatu produk tertentu',
    ],
    correctIndex: 1,
    explanation:
      'Teks prosedur bertujuan memberikan panduan langkah demi langkah agar pembaca dapat melakukan atau membuat sesuatu dengan benar dan aman.',
  },
  {
    id: 'm3',
    level: 'mudah',
    topic: 'Struktur Teks Prosedur',
    subtopic: 'Struktur Utama',
    question: 'Bagian struktur teks prosedur yang berisi daftar keperluan disebut...',
    options: [
      'Tujuan',
      'Alat dan Bahan',
      'Penutup',
    ],
    correctIndex: 1,
    explanation:
      'Bagian Alat dan Bahan (atau Material) memuat rincian perlengkapan serta takaran bahan yang dibutuhkan sebelum memulai langkah-langkah.',
  },
  {
    id: 'm4',
    level: 'mudah',
    topic: 'Kebahasaan Teks Prosedur',
    subtopic: 'Kalimat Imperatif',
    question: 'Manakah yang merupakan contoh kalimat perintah (imperatif) dalam teks prosedur?',
    options: [
      'Air mineral sangat baik untuk kesehatan tubuh.',
      'Tuangkan air hangat ke dalam gelas secukupnya!',
      'Kemarin ibu membeli teh celup di pasar.',
    ],
    correctIndex: 1,
    explanation:
      'Kalimat imperatif berisi perintah atau instruksi langsung, ditandai kata kerja perintah seperti "tuangkan", "aduklah", atau "potong".',
  },
  {
    id: 'm5',
    level: 'mudah',
    topic: 'Kebahasaan Teks Prosedur',
    subtopic: 'Konjungsi Temporal',
    question: 'Kata penghubung yang menunjukkan urutan waktu dalam teks prosedur adalah...',
    options: [
      'Kemudian, lalu, setelah itu',
      'Karena, sebab, akibatnya',
      'Tetapi, melainkan, sedangkan',
    ],
    correctIndex: 0,
    explanation:
      'Konjungsi temporal seperti "pertama", "kemudian", "lalu", dan "setelah itu" menghubungkan urutan tahapan dari awal hingga akhir.',
  },
  {
    id: 'm6',
    level: 'mudah',
    topic: 'Struktur Teks Prosedur',
    subtopic: 'Bagian Penutup',
    question: 'Bagian akhir teks prosedur yang berisi ucapan selamat atau simpulan bersifat opsional disebut...',
    options: [
      'Judul',
      'Langkah-langkah',
      'Penutup',
    ],
    correctIndex: 2,
    explanation:
      'Penutup berada di bagian paling akhir teks prosedur, berisi penekanan keuntungan, ucapan selamat mencoba, atau simpulan hasil.',
  },

  // ======================== SEDANG ========================
  {
    id: 's1',
    level: 'sedang',
    topic: 'Struktur Teks Prosedur',
    subtopic: 'Urutan Struktur',
    question: 'Urutan struktur teks prosedur yang benar adalah...',
    options: [
      'Tujuan - Langkah-langkah - Alat/Bahan - Penutup',
      'Judul - Tujuan - Alat/Bahan - Langkah-langkah - Penutup',
      'Judul - Langkah-langkah - Penutup - Tujuan',
    ],
    correctIndex: 1,
    explanation:
      'Struktur teks prosedur yang sistematis diawali Judul, dilanjutkan Tujuan, Alat dan Bahan (jika ada), Langkah-langkah berurutan, dan diakhiri Penutup.',
  },
  {
    id: 's2',
    level: 'sedang',
    topic: 'Kebahasaan Teks Prosedur',
    subtopic: 'Kata Kerja Material',
    question: 'Kalimat manakah yang menggunakan kata kerja aktif (tindakan fisik)?',
    options: [
      'Adonan kue itu terlihat sangat lembut dan mengembang.',
      'Potong wortel berbentuk dadu kecil menggunakan pisau bersih.',
      'Panci tersebut adalah milik kakak yang baru dibeli.',
    ],
    correctIndex: 1,
    explanation:
      'Kata "potong" merupakan kata kerja tindakan (material) yang menunjukkan aktivitas fisik yang dapat diamati secara langsung.',
  },
  {
    id: 's3',
    level: 'sedang',
    topic: 'Kebahasaan Teks Prosedur',
    subtopic: 'Batasan Ukuran',
    question: 'Mengapa teks prosedur perlu menggunakan keterangan cara, alat, atau takaran yang tepat?',
    options: [
      'Agar tulisan menjadi lebih panjang dan puitis',
      'Agar hasil akhir sesuai harapan dan tidak menimbulkan kesalahan',
      'Agar pembaca bebas menebak ukuran sesuai selera pribadi',
    ],
    correctIndex: 1,
    explanation:
      'Keterangan ukuran (misal 200 ml, selama 5 menit) dan alat memastikan prosedur mudah diikuti dengan hasil yang akurat dan aman.',
  },
  {
    id: 's4',
    level: 'sedang',
    topic: 'Kebahasaan Teks Prosedur',
    subtopic: 'Kalimat Saran / Larangan',
    question: 'Perhatikan: "Sebaiknya gunakan api kecil agar bumbu tidak cepat gosong." Kalimat ini termasuk...',
    options: [
      'Kalimat tanya retoris',
      'Kalimat saran dengan keterangan akibat',
      'Kalimat deklaratif berita',
    ],
    correctIndex: 1,
    explanation:
      'Kata "sebaiknya" menandai kalimat saran dalam teks prosedur, diikuti alasan/akibat ("agar bumbu tidak cepat gosong") demi kualitas hasil.',
  },
  {
    id: 's5',
    level: 'sedang',
    topic: 'Struktur Teks Prosedur',
    subtopic: 'Jenis Teks Prosedur',
    question: 'Teks "Cara Menggunakan Mesin Cuci Dua Tabung" termasuk jenis teks prosedur...',
    options: [
      'Prosedur membuat sesuatu',
      'Prosedur memainkan atau mengoperasikan alat',
      'Prosedur melakukan kebiasaan hidup sehat',
    ],
    correctIndex: 1,
    explanation:
      'Panduan menyalakan, mengatur, dan mengoperasikan perangkat elektronik termasuk teks prosedur cara menggunakan/mengoperasikan suatu alat.',
  },
  {
    id: 's6',
    level: 'sedang',
    topic: 'Kebahasaan Teks Prosedur',
    subtopic: 'Partikel Penegas',
    question: 'Penggunaan akhiran "-lah" pada kata "Cucilah tangan sebelum makan" berfungsi untuk...',
    options: [
      'Menghaluskan sekaligus menegaskan kalimat perintah',
      'Mengubah kata kerja menjadi kata benda',
      'Menunjukkan peristiwa yang sudah lampau',
    ],
    correctIndex: 0,
    explanation:
      'Partikel "-lah" pada verba dasar ("cuci" -> "cucilah") membentuk kalimat imperatif yang terdengar lebih santun namun tegas.',
  },

  // ======================== SULIT ========================
  {
    id: 'h1',
    level: 'sulit',
    topic: 'Struktur Teks Prosedur',
    subtopic: 'Analisis Struktur Paragraf',
    question:
      'Bacalah: "Menjaga kebersihan layar ponsel penting agar bebas kuman dan tetap jernih. Berikut langkah aman membersihkannya." Penggalan ini termasuk bagian...',
    options: [
      'Langkah-langkah pelaksanaan',
      'Tujuan teks prosedur',
      'Penutup dan simpulan',
    ],
    correctIndex: 1,
    explanation:
      'Paragraf pengantar yang menjelaskan manfaat serta pengantar menuju tahap pelaksanaan adalah ciri khas bagian Tujuan dalam teks prosedur.',
  },
  {
    id: 'h2',
    level: 'sulit',
    topic: 'Kebahasaan Teks Prosedur',
    subtopic: 'Perbaikan Kalimat Tidak Efektif',
    question:
      'Perhatikan kalimat: "Setelah telur dikocok lepas, kemudian lalu masukkan ke wajan panas." Perbaikan yang tepat adalah...',
    options: [
      'Menghapus kata "kemudian lalu" agar tidak terjadi pemborosan konjungsi',
      'Mengganti kata "wajan" menjadi "kuali besar" agar lebih baku',
      'Menambahkan kata "sangat" di depan kata "panas"',
    ],
    correctIndex: 0,
    explanation:
      'Penggunaan "Setelah..., kemudian lalu..." bersifat pleonastis (pemborosan kata penghubung). Cukup gunakan satu penanda urutan, misalnya "Setelah telur dikocok lepas, masukkan ke wajan panas."',
  },
  {
    id: 'h3',
    level: 'sulit',
    topic: 'Kebahasaan Teks Prosedur',
    subtopic: 'Pelesapan (Elipsis)',
    question:
      'Manakah kalimat prosedur yang menerapkan pelesapan (penghilangan kata yang sama) secara efektif?',
    options: [
      'Kupas mangga, lalu potong mangga, lalu blender mangga sampai halus.',
      'Kupas mangga, potong dadu, lalu haluskan dengan blender.',
      'Mangga dikupas oleh kita, dan mangga itu dipotong oleh kita.',
    ],
    correctIndex: 1,
    explanation:
      'Pelesapan objek "mangga" pada klausa kedua dan ketiga ("potong dadu, lalu haluskan") membuat kalimat prosedur ringkas, jelas, dan tidak bertele-tele.',
  },
  {
    id: 'h4',
    level: 'sulit',
    topic: 'Struktur Teks Prosedur',
    subtopic: 'Koherensi Urutan Langkah',
    question:
      'Urutan acak: (1) Bilas dengan air bersih. (2) Basahi tangan. (3) Keringkan dengan handuk. (4) Gosok dengan sabun 20 detik. Urutan logisnya adalah...',
    options: [
      '(2) - (4) - (1) - (3)',
      '(4) - (2) - (1) - (3)',
      '(2) - (1) - (4) - (3)',
    ],
    correctIndex: 0,
    explanation:
      'Secara prosedural yang logis: basahi tangan (2), gosok sabun 20 detik (4), bilas air bersih (1), lalu keringkan dengan handuk (3).',
  },
  {
    id: 'h5',
    level: 'sulit',
    topic: 'Kebahasaan Teks Prosedur',
    subtopic: 'Keterangan Syarat vs Cara',
    question:
      'Pada kalimat "Tekan tombol daya selama tiga detik hingga lampu indikator berkedip biru", frasa "selama tiga detik" dan "hingga lampu indikator berkedip biru" menyatakan...',
    options: [
      'Keterangan alat dan keterangan tempat',
      'Keterangan durasi (cara) dan keterangan batas kondisi',
      'Keterangan sebab dan keterangan perbandingan',
    ],
    correctIndex: 1,
    explanation:
      '"Selama tiga detik" menerangkan durasi tindakan, sedangkan "hingga lampu indikator berkedip biru" memberi patokan batas keberhasilan langkah.',
  },
  {
    id: 'h6',
    level: 'sulit',
    topic: 'Struktur Teks Prosedur',
    subtopic: 'Evaluasi Kelengkapan Teks',
    question:
      'Sebuah teks berjudul "Cara Membuat Nasi Goreng Kampung" tidak mencantumkan takaran garam dan minyak. Dampak utamanya terhadap struktur & fungsi teks adalah...',
    options: [
      'Bagian Penutup menjadi tidak bermakna',
      'Pembaca kesulitan meniru prosedur secara konsisten karena kurang rincian takaran',
      'Judul teks otomatis berubah menjadi teks deskripsi',
    ],
    correctIndex: 1,
    explanation:
      'Kelengkapan rincian takaran pada bagian Bahan merupakan syarat kejelasan teks prosedur kompleks maupun sederhana agar hasilnya konsisten.',
  },
];

export function pickQuestionsForLevel(
  level: DifficultyLevel,
  count = 5
): ProcedureQuestion[] {
  const pool = QUESTION_BANK.filter((q) => q.level === level);
  if (pool.length <= count) return [...pool];

  // Keep the signature first question for 'mudah' so it matches the storyboard on Question 1
  if (level === 'mudah') {
    const first = pool[0];
    const rest = [...pool.slice(1)].sort(() => Math.random() - 0.5);
    return [first, ...rest.slice(0, count - 1)];
  }

  return [...pool].sort(() => Math.random() - 0.5).slice(0, count);
}
