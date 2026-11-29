export type ModuleId = 1 | 2 | 3 | 4;

export interface ModuleInfo {
  id: ModuleId;
  shortTitle: string;
  title: string;
  subtitle: string;
  description: string;
  stemFocus: string;
  estimatedMinutes: number;
}

export const MODULES: ModuleInfo[] = [
  {
    id: 1,
    shortTitle: 'Bagian 1',
    title: 'Investigasi Peta Sungai & Lensa Mikroskop',
    subtitle: 'Identifikasi Pencemaran Air Belakang Sekolah',
    description:
      'Amati kualitas fisik dan biologis air di empat titik sepanjang sungai belakang sekolah menggunakan sensor air dan lensa mikroskop.',
    stemFocus: 'Sains · Observasi Lapangan',
    estimatedMinutes: 7,
  },
  {
    id: 2,
    shortTitle: 'Bagian 2',
    title: 'Eksplorasi Penampang Pori 6 Bahan Murah',
    subtitle: 'Analisis Struktur Media Penyaring',
    description:
      'Bandingkan ukuran pori, daya tahan aliran, dan mekanisme adsorpsi enam bahan ramah kantong untuk menyaring air keruh dan berbau.',
    stemFocus: 'Teknologi & Sains Material',
    estimatedMinutes: 8,
  },
  {
    id: 3,
    shortTitle: 'Bagian 3',
    title: 'Laboratorium Perakitan Filter Botol 5 Lapisan',
    subtitle: 'Rancang & Uji Purwarupa Filter Air',
    description:
      'Susun 5 lapisan media penyaring di dalam botol plastik bekas, lalu jalankan simulasi aliran air sungai untuk menguji kejernihan dan baunya.',
    stemFocus: 'Rekayasa Teknik & Matematika',
    estimatedMinutes: 10,
  },
  {
    id: 4,
    shortTitle: 'Bagian 4',
    title: 'Evaluasi Konsep & Kuis Interaktif',
    subtitle: '8 Soal Analisis Berumpan Balik',
    description:
      'Uji pemahamanmu mengenai pencemaran air, prinsip filtrasi bertingkat, adsorpsi arang aktif, dan kelayakan air bersih dengan umpan balik langsung.',
    stemFocus: 'Evaluasi Pemahaman STEM',
    estimatedMinutes: 6,
  },
];

export type WaterStatus = 'Baik' | 'Waspada' | 'Tercemar Berat';

export interface RiverStation {
  id: 'A' | 'B' | 'C' | 'D';
  code: string;
  name: string;
  locationDesc: string;
  mapX: number;
  mapY: number;
  turbidityNTU: number;
  ph: number;
  dissolvedOxygen: number;
  odor: string;
  colorDesc: string;
  waterHex: string;
  status: WaterStatus;
  pollutantSource: string;
  microscopeFindings: {
    sedimentDensity: 'Rendah' | 'Sedang' | 'Tinggi';
    organicDebris: boolean;
    soapOilFilm: boolean;
    algaeCount: number;
    microbeCount: number;
    summary: string;
  };
}

export const RIVER_STATIONS: RiverStation[] = [
  {
    id: 'A',
    code: 'Titik A',
    name: 'Hulu Dekat Kebun Sekolah',
    locationDesc: 'Aliran awal sebelum melewati saluran bangunan sekolah.',
    mapX: 118,
    mapY: 96,
    turbidityNTU: 14,
    ph: 7.1,
    dissolvedOxygen: 7.4,
    odor: 'Segar alami (tanpa bau menyengat)',
    colorDesc: 'Agak jernih kekuningan tipis',
    waterHex: '#7DD3FC',
    status: 'Baik',
    pollutantSource: 'Guguran daun kering dan sedikit tanah kebun.',
    microscopeFindings: {
      sedimentDensity: 'Rendah',
      organicDebris: false,
      soapOilFilm: false,
      algaeCount: 2,
      microbeCount: 1,
      summary: 'Terlihat sedikit butiran tanah halus dan fitoplankton hijau alami.',
    },
  },
  {
    id: 'B',
    code: 'Titik B',
    name: 'Pertemuan Saluran Kantin',
    locationDesc: 'Titik tempat air buangan cucian piring dan wastafel kantin masuk ke sungai.',
    mapX: 280,
    mapY: 162,
    turbidityNTU: 68,
    ph: 8.4,
    dissolvedOxygen: 4.1,
    odor: 'Bau sisa makanan dan deterjen',
    colorDesc: 'Keruh keabu-abuan dengan buih tipis',
    waterHex: '#94A3B8',
    status: 'Waspada',
    pollutantSource: 'Air cucian berlemak, sisa minyak goreng, dan busa sabun kantin.',
    microscopeFindings: {
      sedimentDensity: 'Sedang',
      organicDebris: true,
      soapOilFilm: true,
      algaeCount: 4,
      microbeCount: 6,
      summary: 'Tampak tetesan minyak/sabun emulsi, serat sisa organik, serta koloni bakteri meningkat.',
    },
  },
  {
    id: 'C',
    code: 'Titik C',
    name: 'Drainase Lapangan & Selokan',
    locationDesc: 'Air limpasan tanah lapangan sekolah bercampur sampah plastik kecil.',
    mapX: 432,
    mapY: 114,
    turbidityNTU: 82,
    ph: 6.7,
    dissolvedOxygen: 3.6,
    odor: 'Bau tanah basah dan lumut membusuk',
    colorDesc: 'Cokelat lumpur keruh',
    waterHex: '#A1805B',
    status: 'Tercemar Berat',
    pollutantSource: 'Erosi lumpur lapangan saat hujan dan pembusukan daun di selokan.',
    microscopeFindings: {
      sedimentDensity: 'Tinggi',
      organicDebris: true,
      soapOilFilm: false,
      algaeCount: 6,
      microbeCount: 7,
      summary: 'Padat dengan partikel lempung/lumpur tersuspensi dan mikroorganisme pengurai.',
    },
  },
  {
    id: 'D',
    code: 'Titik D',
    name: 'Hilir Belakang Sekolah (Lokasi Sampel)',
    locationDesc: 'Gabungan seluruh aliran dari kebun, kantin, dan drainase belakang sekolah.',
    mapX: 584,
    mapY: 196,
    turbidityNTU: 96,
    ph: 8.1,
    dissolvedOxygen: 2.8,
    odor: 'Bau amis, busuk organik, dan sisa sabun menyengat',
    colorDesc: 'Cokelat kehijauan pekat dan keruh',
    waterHex: '#786145',
    status: 'Tercemar Berat',
    pollutantSource: 'Akumulasi lumpur, limbah organik kantin, deterjen, dan mikroba pengurai.',
    microscopeFindings: {
      sedimentDensity: 'Tinggi',
      organicDebris: true,
      soapOilFilm: true,
      algaeCount: 8,
      microbeCount: 11,
      summary:
        'Kepadatan tinggi lumpur tersuspensi, lapisan minyak/sabun, serpihan organik, dan mikroorganisme aktif (Paramecium & bakteri).',
    },
  },
];

export type MaterialId =
  | 'kerikil'
  | 'pasir-kasar'
  | 'pasir-halus'
  | 'arang-aktif'
  | 'ijuk'
  | 'kapas';

export interface FilterMaterial {
  id: MaterialId;
  name: string;
  shortName: string;
  poreSizeLabel: string;
  poreCategory: 'Besar' | 'Sedang' | 'Kecil' | 'Mikropori (Adsorpsi)' | 'Serat Rapat';
  mechanism: 'Penyaringan Mekanis' | 'Adsorpsi Kimiawi & Fisik' | 'Penahan Media & Poles Akhir';
  costRupiah: number;
  costUnitNote: string;
  colorHex: string;
  secondaryHex: string;
  roleSummary: string;
  detailDesc: string;
  trapTarget: string;
  cautionNote: string;
  trapsCoarse: boolean;
  trapsSilt: boolean;
  trapsFine: boolean;
  adsorbsOdorColor: boolean;
}

export const FILTER_MATERIALS: FilterMaterial[] = [
  {
    id: 'kerikil',
    name: 'Batu Kerikil Bersih',
    shortName: 'Kerikil',
    poreSizeLabel: '2,0 – 10,0 mm',
    poreCategory: 'Besar',
    mechanism: 'Penyaringan Mekanis',
    costRupiah: 1000,
    costUnitNote: '±1 gelas dari halaman/toko bangunan',
    colorHex: '#94A3B8',
    secondaryHex: '#64748B',
    roleSummary: 'Menyaring sampah kasar, daun, dan meratakan aliran air masuk.',
    detailDesc:
      'Celah antar batu kerikil cukup lebar sehingga air mengalir lancar tanpa cepat tersumbat. Lapisan ini melindungi lapisan pasir halus di bawahnya dari hantaman aliran air langsung.',
    trapTarget: 'Daun, ranting kecil, serpihan sampah kasar',
    cautionNote: 'Tidak mampu menahan lumpur halus maupun menghilangkan bau.',
    trapsCoarse: true,
    trapsSilt: false,
    trapsFine: false,
    adsorbsOdorColor: false,
  },
  {
    id: 'pasir-kasar',
    name: 'Pasir Kasar (Pasir Bangunan)',
    shortName: 'Pasir Kasar',
    poreSizeLabel: '0,5 – 1,5 mm',
    poreCategory: 'Sedang',
    mechanism: 'Penyaringan Mekanis',
    costRupiah: 1000,
    costUnitNote: '±1 gelas dicuci bersih',
    colorHex: '#D6B88D',
    secondaryHex: '#B69464',
    roleSummary: 'Menahan partikel lumpur berukuran sedang dan serpihan organik.',
    detailDesc:
      'Butiran pasir yang lebih seragam menciptakan celah-celah menengah yang memerangkap kotoran yang lolos dari batu kerikil.',
    trapTarget: 'Butiran tanah, lumpur kasar, serpihan lumut',
    cautionNote: 'Harus dicuci terlebih dahulu agar debu bawaan pasir tidak mengotori air.',
    trapsCoarse: true,
    trapsSilt: true,
    trapsFine: false,
    adsorbsOdorColor: false,
  },
  {
    id: 'pasir-halus',
    name: 'Pasir Halus (Pasir Kuarsa/Silika)',
    shortName: 'Pasir Halus',
    poreSizeLabel: '0,1 – 0,4 mm',
    poreCategory: 'Kecil',
    mechanism: 'Penyaringan Mekanis',
    costRupiah: 1500,
    costUnitNote: '±1 gelas pasir halus bersih',
    colorHex: '#E8D5B5',
    secondaryHex: '#C7AE85',
    roleSummary: 'Menjebak partikel lumpur halus penyebab kekeruhan air.',
    detailDesc:
      'Susunan butir yang rapat membuat celah pori sangat sempit. Partikel tersuspensi kecil tidak mudah melewatinya sehingga kekeruhan (NTU) turun drastis.',
    trapTarget: 'Lumpur halus, koloid tanah, partikel tersuspensi kecil',
    cautionNote: 'Jika diletakkan paling atas tanpa kerikil, porinya sangat cepat tersumbat. Jika di paling bawah tanpa penahan, pasir bisa ikut hanyut.',
    trapsCoarse: true,
    trapsSilt: true,
    trapsFine: true,
    adsorbsOdorColor: false,
  },
  {
    id: 'arang-aktif',
    name: 'Arang Aktif / Arang Batok Kelapa',
    shortName: 'Arang Aktif',
    poreSizeLabel: '< 0,002 mm (Mikropori)',
    poreCategory: 'Mikropori (Adsorpsi)',
    mechanism: 'Adsorpsi Kimiawi & Fisik',
    costRupiah: 2500,
    costUnitNote: '±1 bungkus kecil pecahan arang kayu/batok',
    colorHex: '#334155',
    secondaryHex: '#0F172A',
    roleSummary: 'Menyerap bau menyengat, warna keruh terlarut, dan sisa zat kimia.',
    detailDesc:
      'Arang memiliki jutaan pori mikroskopis dengan luas permukaan sangat besar. Melalui proses adsorpsi, molekul penyebab bau, sisa sabun, dan pewarna menempel kuat pada permukaan arang.',
    trapTarget: 'Molekul bau busuk, zat warna terlarut, sisa deterjen/klorin',
    cautionNote: 'Serbuk arang yang terlalu halus dapat menghitamkan air jika tidak ditahan oleh lapisan kapas atau ijuk di bawahnya.',
    trapsCoarse: true,
    trapsSilt: true,
    trapsFine: false,
    adsorbsOdorColor: true,
  },
  {
    id: 'ijuk',
    name: 'Ijuk (Serat Pohon Aren)',
    shortName: 'Ijuk',
    poreSizeLabel: '0,3 – 1,2 mm (Anyaman Serat)',
    poreCategory: 'Sedang',
    mechanism: 'Penahan Media & Poles Akhir',
    costRupiah: 1500,
    costUnitNote: '±1 genggam serat ijuk',
    colorHex: '#473D35',
    secondaryHex: '#29221D',
    roleSummary: 'Menahan lapisan pasir/arang agar tidak turun bercampur dan tidak cepat busuk.',
    detailDesc:
      'Serat alami aren yang lentur, kuat, dan tidak mudah lapuk di dalam air. Ijuk sangat efektif sebagai pemisah antar lapisan atau penyaring awal kotoran berserat.',
    trapTarget: 'Serpihan lumut, kotoran berserat, sekaligus menahan butiran pasir',
    cautionNote: 'Perlu dipadatkan secukupnya agar air tidak langsung menerobos tanpa tersaring.',
    trapsCoarse: true,
    trapsSilt: true,
    trapsFine: false,
    adsorbsOdorColor: false,
  },
  {
    id: 'kapas',
    name: 'Kapas / Kain Kasa Bersih',
    shortName: 'Kapas / Kasa',
    poreSizeLabel: '0,02 – 0,08 mm (Serat Rapat)',
    poreCategory: 'Serat Rapat',
    mechanism: 'Penahan Media & Poles Akhir',
    costRupiah: 1000,
    costUnitNote: '±1 gulung kecil kapas bersih / spons',
    colorHex: '#F1F5F9',
    secondaryHex: '#CBD5E1',
    roleSummary: 'Penyaring akhir di leher botol agar debu arang, pasir halus, dan sisa kekeruhan tertahan.',
    detailDesc:
      'Anyaman mikro-serat kapas yang padat bekerja sebagai penyaring tahap akhir (polishing) tepat sebelum air menetes ke gelas penampung.',
    trapTarget: 'Partikel mikro tersisa, debu serbuk arang, dan butiran pasir halus',
    cautionNote: 'Jangan dipasang di lapisan paling atas karena akan langsung tersumbat oleh lumpur kasar!',
    trapsCoarse: true,
    trapsSilt: true,
    trapsFine: true,
    adsorbsOdorColor: false,
  },
];

export interface QuizQuestion {
  id: number;
  conceptTag: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    conceptTag: 'Identifikasi Pencemar Air',
    question:
      'Saat mengamati sampel air sungai di Titik D (hilir belakang sekolah) dengan lensa mikroskop, ditemukan butiran lumpur, tetesan sabun, dan banyak Paramecium. Manakah pengelompokan jenis pencemar yang tepat?',
    options: [
      'Lumpur adalah pencemar fisik, sabun adalah pencemar kimia, dan Paramecium/bakteri adalah pencemar biologi.',
      'Lumpur adalah pencemar kimia, sabun adalah pencemar biologi, dan Paramecium adalah pencemar fisik.',
      'Semua bahan tersebut hanya tergolong pencemar fisik karena dapat dilihat mata.',
      'Sabun dan lumpur keduanya merupakan pencemar biologi karena berasal dari kantin.',
    ],
    correctIndex: 0,
    explanation:
      'Tepat! Lumpur memengaruhi sifat fisik air (kekeruhan), deterjen/sabun merupakan zat kimia terlarut, sedangkan mikroorganisme seperti bakteri dan Paramecium adalah pencemar biologis.',
  },
  {
    id: 2,
    conceptTag: 'Indikator Kualitas Air',
    question:
      'Berdasarkan data investigasi sungai, Titik D memiliki kadar Oksigen Terlarut (DO) terendah (2,8 mg/L) dibandingkan Titik A (7,4 mg/L). Mengapa hal ini berbahaya bagi ikan di sungai?',
    options: [
      'Karena ikan menjadi terlalu cepat berenang akibat air keruh.',
      'Karena rendahnya oksigen terlarut membuat ikan dan biota air sulit bernapas sehingga berisiko mati.',
      'Karena oksigen rendah menaikkan suhu air hingga mendidih.',
      'Karena kadar DO rendah membuat batu kerikil di dasar sungai larut.',
    ],
    correctIndex: 1,
    explanation:
      'Limbah organik yang membusuk memicu pertumbuhan bakteri pengurai yang mengonsumsi oksigen terlarut. Akibatnya kadar DO turun drastis dan biota air seperti ikan kekurangan oksigen.',
  },
  {
    id: 3,
    conceptTag: 'Prinsip Pori Bertingkat',
    question:
      'Dalam merancang filter botol 5 lapisan, mengapa batu kerikil harus ditempatkan di bagian paling atas (dekat air kotor masuk) daripada kapas?',
    options: [
      'Agar batu kerikil langsung melarutkan bau busuk air sungai.',
      'Agar kotoran berukuran besar tersaring terlebih dahulu sehingga lapisan berpori rapat di bawah tidak cepat tersumbat.',
      'Agar air dapat mengalir secepat mungkin tanpa menyentuh bahan lain.',
      'Karena batu kerikil memiliki ukuran pori paling kecil dibandingkan kapas.',
    ],
    correctIndex: 1,
    explanation:
      'Prinsip filtrasi bertingkat menyusun media dari pori besar ke pori kecil (kasar ke halus). Jika kapas diletakkan paling atas, lumpur kasar langsung menutup pori kapas sehingga aliran air macet.',
  },
  {
    id: 4,
    conceptTag: 'Mekanisme Adsorpsi Arang',
    question:
      'Sebuah kelompok siswa menyusun filter berisi kerikil, pasir kasar, pasir halus, ijuk, dan kapas tanpa arang aktif. Air hasil saringan tampak jernih, tetapi masih berbau sabun dan agak berwarna. Bahan apa yang kurang dan bagaimana cara kerjanya?',
    options: [
      'Kurang batu kerikil, karena kerikil menyerap bau secara kimia.',
      'Kurang arang aktif, karena mikropori arang melakukan adsorpsi untuk mengikat molekul bau dan zat warna.',
      'Kurang pasir kasar, karena pasir kasar bereaksi menetralkan sabun.',
      'Tidak ada yang kurang, air hanya perlu diaduk lebih kencang.',
    ],
    correctIndex: 1,
    explanation:
      'Penyaringan mekanis oleh pasir dan kapas hanya menahan padatan tersuspensi. Untuk menghilangkan bau dan warna terlarut, diperlukan arang aktif melalui proses adsorpsi (penempelan molekul pada permukaan mikropori arang).',
  },
  {
    id: 5,
    conceptTag: 'Fungsi Penahan Media',
    question:
      'Apa akibatnya jika siswa meletakkan pasir halus atau serbuk arang di lapisan paling bawah (Lapisan 5) tepat di mulut botol tanpa alas kapas atau ijuk?',
    options: [
      'Air akan menjadi lebih manis dan jernih.',
      'Butiran pasir halus dan debu arang akan ikut terbawa aliran air keluar ke gelas penampung.',
      'Batu kerikil di lapisan atas akan mengapung ke permukaan.',
      'Bau air hilang dua kali lebih cepat.',
    ],
    correctIndex: 1,
    explanation:
      'Kapas, kain kasa, atau ijuk di bagian leher botol berfungsi sebagai penahan media agar butiran halus pasir dan arang tidak hanyut keluar bersama air hasil saringan.',
  },
  {
    id: 6,
    conceptTag: 'Analisis Efisiensi Biaya STEM',
    question:
      'Salah satu tantangan rumusan masalah kita adalah membuat filter air dari bahan murah. Jika total biaya bahan filter botol adalah Rp 8.500 dan dapat menyaring 20 liter air kotor menjadi jernih, bagaimana nilai ekonomisnya?',
    options: [
      'Biaya penyaringan sangat terjangkau, sekitar Rp 425 per liter air.',
      'Biaya penyaringan terlalu mahal karena mencapai Rp 85.000 per liter.',
      'Filter botol tidak bisa dipakai ulang sehingga tidak hemat.',
      'Lebih mahal daripada membeli air kemasan galon setiap hari.',
    ],
    correctIndex: 0,
    explanation:
      'Rp 8.500 dibagi 20 liter menghasilkan biaya sekitar Rp 425 per liter! Ini menunjukkan solusi rekayasa tepat guna yang ramah biaya dengan bahan mudah ditemukan di lingkungan sekitar.',
  },
  {
    id: 7,
    conceptTag: 'Diagnosis Masalah Filter',
    question:
      'Ketika air sungai dituangkan ke dalam filter botol buatan Dani, air menggenang di bagian atas selama lebih dari 5 menit dan tidak menetes sama sekali ke gelas penampung. Dugaan penyebab paling tepat adalah...',
    options: [
      'Lapisan kerikil terlalu sedikit di bagian tengah.',
      'Lapisan berpori sangat rapat (seperti kapas atau pasir halus) terpasang di urutan paling atas atau terlalu padat sehingga langsung tersumbat lumpur.',
      'Botol plastik tidak ditutup rapat bagian atasnya.',
      'Arang aktif menyerap seluruh air hingga kering.',
    ],
    correctIndex: 1,
    explanation:
      'Aliran macet (clogging) di bagian atas hampir selalu terjadi bila media berpori sempit seperti kapas atau pasir halus langsung menerima air keruh penuh lumpur tanpa penyaring kasar di atasnya.',
  },
  {
    id: 8,
    conceptTag: 'Batas Kemampuan Filter Sederhana',
    question:
      'Setelah air sungai berhasil disaring menggunakan filter 5 lapisan hingga bening (kekeruhan < 5 NTU) dan tidak berbau, apakah air tersebut boleh langsung diminum mentah?',
    options: [
      'Ya, karena air yang sudah jernih dan tidak berbau pasti bebas kuman.',
      'Belum boleh, karena filter sederhana tidak membunuh semua bakteri/virus mikroskopis sehingga air harus direbus hingga mendidih atau didisinfeksi terlebih dahulu.',
      'Ya, asalkan dicampur sedikit batu kerikil di dalam gelas.',
      'Tidak boleh sama sekali digunakan bahkan untuk menyiram tanaman.',
    ],
    correctIndex: 1,
    explanation:
      'Sangat penting diingat dalam IPA: filter fisik-adsorpsi sederhana mampu menjernihkan air dan menghilangkan bau untuk keperluan bersih (cuci/siram), namun mikroorganisme patogen berukuran sub-mikron masih bisa lolos sehingga air minum wajib direbus hingga mendidih (100°C).',
  },
];
