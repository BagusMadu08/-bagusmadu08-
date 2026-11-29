export type SectionId = 'home' | 'misteri' | 'lapisan' | 'rancang' | 'kuis';
export type MissionPartId = 'misteri' | 'lapisan' | 'rancang' | 'kuis';

export interface MissionSectionMeta {
  id: MissionPartId;
  number: string;
  title: string;
  shortNav: string;
  subtitle: string;
  stemFocus: string;
  duration: string;
}

export const MISSION_SECTIONS: MissionSectionMeta[] = [
  {
    id: 'misteri',
    number: '01',
    title: 'Misteri Air Keruh',
    shortNav: '1. Misteri',
    subtitle: 'Investigasi sampel air sungai belakang sekolah dan identifikasi jenis polutan fisika, kimia, serta biologi.',
    stemFocus: 'Sains · Pengamatan & Uji Kualitas Air',
    duration: '8 menit',
  },
  {
    id: 'lapisan',
    number: '02',
    title: 'Kenali Lapisan Filter',
    shortNav: '2. Lapisan',
    subtitle: 'Eksplorasi fungsi bahan penyaring murah seperti kerikil, ijuk, pasir, arang aktif, dan kapas.',
    stemFocus: 'Sains & Teknologi · Filtrasi & Adsorpsi',
    duration: '8 menit',
  },
  {
    id: 'rancang',
    number: '03',
    title: 'Rancang Filtermu',
    shortNav: '3. Rancang',
    subtitle: 'Susun urutan lapisan filter botol plastik bekas, hitung biaya bahan, dan uji kejernihan hasil saringan.',
    stemFocus: 'Rekayasa & Matematika · Desain Uji Coba',
    duration: '12 menit',
  },
  {
    id: 'kuis',
    number: '04',
    title: 'Kuis Air Jernih',
    shortNav: '4. Kuis',
    subtitle: 'Uji pemahaman konsep pencemaran air dan evaluasi rancangan filter sederhana dengan umpan balik langsung.',
    stemFocus: 'Evaluasi Konsep IPA Kelas VII',
    duration: '7 menit',
  },
];

export interface WaterSample {
  id: 'sungai' | 'selokan' | 'bersih';
  name: string;
  location: string;
  turbidityNtu: number;
  ph: number;
  tdsMgL: number;
  odor: string;
  colorDesc: string;
  liquidHex: string;
  sedimentDensity: 'high' | 'medium' | 'none';
  statusLabel: string;
  statusType: 'danger' | 'warning' | 'nominal';
  particles: {
    physical: string;
    chemical: string;
    biological: string;
  };
  summary: string;
}

export const WATER_SAMPLES: WaterSample[] = [
  {
    id: 'sungai',
    name: 'Air Sungai Belakang Sekolah',
    location: 'Titik Pengambilan: Tepi Sungai SMP',
    turbidityNtu: 185,
    ph: 5.9,
    tdsMgL: 490,
    odor: 'Bau lumpur & pembusukan organik',
    colorDesc: 'Cokelat keruh pekat',
    liquidHex: '#9A7146',
    sedimentDensity: 'high',
    statusLabel: 'Tercemar Berat (Keruh & Berbau)',
    statusType: 'danger',
    particles: {
      physical: 'Butiran tanah liat, pasir halus, serpihan daun membusuk, dan potongan plastik mikro.',
      chemical: 'Zat organik terlarut pembentuk bau (amonia/humus) dan sisa limbah rumah tangga sekitar.',
      biological: 'Alga hijau mikroskopis dan bakteri pengurai yang berkembang di air stagnan.',
    },
    summary:
      'Tingkat kekeruhan sangat jauh di atas batas baku mutu air bersih (maksimal 5 NTU). Kekeruhan disebabkan padatan tersuspensi, sedangkan bau muncul akibat pembusukan organik dan zat kimia terlarut.',
  },
  {
    id: 'selokan',
    name: 'Air Saluran Kantin & Warga',
    location: 'Titik Pengambilan: Drainase Samping',
    turbidityNtu: 124,
    ph: 8.8,
    tdsMgL: 640,
    odor: 'Bau menyengat deterjen & sisa minyak',
    colorDesc: 'Abu-abu keruh sedikit berbusa',
    liquidHex: '#7A838A',
    sedimentDensity: 'medium',
    statusLabel: 'Tercemar Kimia (Basa)',
    statusType: 'warning',
    particles: {
      physical: 'Partikel sisa makanan halus, kerak lemak mengapung, dan debu endapan.',
      chemical: 'Surfaktan deterjen yang menaikkan pH menjadi basa (8,8) serta meningkatkan TDS terlarut.',
      biological: 'Koloni bakteri pembusuk lemak pada permukaan saluran air.',
    },
    summary:
      'Kandungan deterjen menaikkan pH hingga basa dan menghasilkan busa. Zat terlarut (TDS) tinggi membutuhkan media adsorpsi seperti arang aktif, tidak cukup hanya disaring dengan kerikil.',
  },
  {
    id: 'bersih',
    name: 'Air Bersih Kontrol (Pembanding)',
    location: 'Titik Pengambilan: Keran Lab IPA',
    turbidityNtu: 2,
    ph: 7.0,
    tdsMgL: 115,
    odor: 'Tidak berbau',
    colorDesc: 'Jernih tidak berwarna',
    liquidHex: '#BAE6FD',
    sedimentDensity: 'none',
    statusLabel: 'Memenuhi Syarat Fisik',
    statusType: 'nominal',
    particles: {
      physical: 'Hampir tidak ada partikel tersuspensi kasat mata.',
      chemical: 'pH netral (7,0) dan kadar mineral terlarut aman.',
      biological: 'Bebas pertumbuhan alga dan mikroorganisme pembusuk.',
    },
    summary:
      'Digunakan sebagai acuan target kejernihan. Menurut standar Permenkes air keperluan higiene sanitasi, kekeruhan ideal berada di bawah 5 NTU, pH netral 6,5–8,5, tidak berwarna, dan tidak berbau.',
  },
];

export interface MysteryCheckQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const MYSTERY_QUESTIONS: MysteryCheckQuestion[] = [
  {
    id: 'm1',
    question:
      'Berdasarkan uji sampel Air Sungai Belakang Sekolah (185 NTU, cokelat keruh, berbau busuk), indikator pencemaran apa yang paling jelas terlihat secara fisik?',
    options: [
      'Air terasa lebih dingin dari air keran',
      'Tingginya kekeruhan (NTU), perubahan warna cokelat, dan timbulnya bau menyengat',
      'Kadar pH yang berada tepat di angka netral 7,0',
      'Tidak adanya partikel padat sama sekali di dalam gelas ukur',
    ],
    correctIndex: 1,
    explanation:
      'Pencemaran air secara fisik dapat diamati langsung dari kekeruhan tinggi (185 NTU), warna cokelat keruh, dan bau tidak sedap akibat kotoran serta pembusukan bahan organik.',
  },
  {
    id: 'm2',
    question:
      'Jika di dalam sampel ditemukan butiran lumpur dan serpihan daun, polutan tersebut tergolong ke dalam kelompok polutan...',
    options: [
      'Polutan fisika (padatan tersuspensi)',
      'Polutan termal (suhu panas)',
      'Polutan radioaktif',
      'Polutan gas mulia',
    ],
    correctIndex: 0,
    explanation:
      'Lumpur, pasir halus, dan serpihan daun merupakan padatan tersuspensi (polutan fisika) yang membuat cahaya terhalang sehingga air tampak keruh.',
  },
  {
    id: 'm3',
    question:
      'Mengapa filter sederhana TIDAK boleh hanya menggunakan batu kerikil saja untuk menjernihkan air sungai yang bau dan mengandung zat warna?',
    options: [
      'Karena batu kerikil membuat air menjadi beku',
      'Karena celah antar batu kerikil terlalu besar sehingga partikel halus dan molekul bau tetap lolos',
      'Karena batu kerikil mahal dan sulit ditemukan di sekitar sekolah',
      'Karena batu kerikil menaikkan suhu air menjadi mendidih',
    ],
    correctIndex: 1,
    explanation:
      'Kerikil memiliki pori besar yang hanya menahan kotoran besar (daun/ranting). Partikel lumpur halus dan molekul bau tetap lolos melewati celah kerikil.',
  },
];

export type MaterialId =
  | 'kerikil'
  | 'ijuk'
  | 'pasir_kasar'
  | 'pasir_halus'
  | 'arang'
  | 'kapas';

export interface FilterMaterial {
  id: MaterialId;
  name: string;
  costRp: number;
  poreSize: string;
  mechanism: string;
  colorHex: string;
  accentHex: string;
  patternType: 'pebbles' | 'fibers' | 'coarse_sand' | 'fine_sand' | 'charcoal' | 'cotton';
  roleSummary: string;
  trappedTarget: string;
  idealPosition: string;
  scienceFact: string;
}

export const FILTER_MATERIALS: FilterMaterial[] = [
  {
    id: 'kerikil',
    name: 'Batu Kerikil',
    costRp: 1500,
    poreSize: '5 – 15 mm (Celah Besar)',
    mechanism: 'Filtrasi Mekanis Kasar',
    colorHex: '#948B7E',
    accentHex: '#645E55',
    patternType: 'pebbles',
    roleSummary: 'Menahan kotoran berukuran besar seperti daun, ranting, dan gumpalan sampah agar lapisan di bawahnya tidak cepat tersumbat.',
    trappedTarget: 'Serpihan daun, ranting, & kerikil kecil',
    idealPosition: 'Lapisan Atas (Paling Awal)',
    scienceFact: 'Gradien ukuran butiran besar di atas mencegah penyumbatan dini (clogging) pada media berpori kecil di bawahnya.',
  },
  {
    id: 'ijuk',
    name: 'Ijuk / Sabut Kelapa',
    costRp: 1000,
    poreSize: '1 – 4 mm (Serat Acak)',
    mechanism: 'Penyaring Serat & Penahan Lapisan',
    colorHex: '#6E4C30',
    accentHex: '#4A321F',
    patternType: 'fibers',
    roleSummary: 'Menyaring gumpalan lumpur kasar sekaligus menjadi penyekat agar butiran pasir tidak turun bercampur ke lapisan lain.',
    trappedTarget: 'Gumpalan lumpur & serat organik kasar',
    idealPosition: 'Lapisan Atas – Tengah',
    scienceFact: 'Serat alami ijuk tahan lama terhadap pembusukan di dalam air dan menciptakan jaring tiga dimensi penangkap kotoran.',
  },
  {
    id: 'pasir_kasar',
    name: 'Pasir Kasar',
    costRp: 1500,
    poreSize: '0,8 – 2 mm (Sedang)',
    mechanism: 'Filtrasi Mekanis Bertingkat',
    colorHex: '#C2B280',
    accentHex: '#9C8B5B',
    patternType: 'coarse_sand',
    roleSummary: 'Menyaring partikel padat berukuran sedang yang masih berhasil melewati lapisan batu kerikil dan ijuk.',
    trappedTarget: 'Partikel tanah & endapan sedang',
    idealPosition: 'Lapisan Tengah Atas',
    scienceFact: 'Celah antar butiran pasir kasar mulai memperlambat aliran air sehingga partikel tersuspensi menempel pada permukaan butiran.',
  },
  {
    id: 'pasir_halus',
    name: 'Pasir Halus',
    costRp: 1500,
    poreSize: '0,1 – 0,5 mm (Rapat)',
    mechanism: 'Filtrasi Mekanis Halus',
    colorHex: '#E6D8B4',
    accentHex: '#BFA97A',
    patternType: 'fine_sand',
    roleSummary: 'Menjebak partikel lumpur mikroskopis yang menyebabkan air berwarna keruh agar air keluar tampak bening.',
    trappedTarget: 'Lumpur halus & sedimen penyebab keruh',
    idealPosition: 'Lapisan Tengah Bawah',
    scienceFact: 'Semakin kecil ukuran butiran, semakin sempit pori di antaranya sehingga tingkat kekeruhan (NTU) turun drastis.',
  },
  {
    id: 'arang',
    name: 'Arang Aktif',
    costRp: 2500,
    poreSize: '< 0,01 mm (Mikro-pori)',
    mechanism: 'Adsorpsi Kimia',
    colorHex: '#27272A',
    accentHex: '#09090B',
    patternType: 'charcoal',
    roleSummary: 'Menyerap molekul penyebab bau busuk, warna cokelat/kuning terlarut, serta sisa bahan kimia seperti deterjen.',
    trappedTarget: 'Molekul bau, zat warna & sisa deterjen',
    idealPosition: 'Lapisan Bawah (Sebelum Kapas)',
    scienceFact: 'Arang aktif memiliki jutaan pori mikro yang luas permukaannya sangat besar untuk mengikat molekul bau melalui proses adsorpsi.',
  },
  {
    id: 'kapas',
    name: 'Kapas / Kain Kasa',
    costRp: 1000,
    poreSize: 'Sangat Rapat (Serat Halus)',
    mechanism: 'Filtrasi Akhir & Penyumbat',
    colorHex: '#F1F5F9',
    accentHex: '#CBD5E1',
    patternType: 'cotton',
    roleSummary: 'Berfungsi sebagai saringan terakhir di mulut botol untuk menahan serbuk arang halus dan pasir agar tidak ikut menetes keluar.',
    trappedTarget: 'Serbuk arang & partikel mikro tersisa',
    idealPosition: 'Lapisan Paling Bawah (Dekat Corong)',
    scienceFact: 'Tanpa lapisan penahan kapas/kasa di dasar, serbuk halus arang dan pasir akan terbawa turun ke wadah penampung.',
  },
];

export interface LayerMatchChallenge {
  id: string;
  clue: string;
  targetMaterialId: MaterialId;
}

export const LAYER_MATCH_CHALLENGES: LayerMatchChallenge[] = [
  {
    id: 'c1',
    clue: 'Menyerap bau menyengat dan warna terlarut melalui mekanisme adsorpsi kimia.',
    targetMaterialId: 'arang',
  },
  {
    id: 'c2',
    clue: 'Ditempatkan paling atas untuk menahan daun, ranting, dan kotoran kasar pertama kali.',
    targetMaterialId: 'kerikil',
  },
  {
    id: 'c3',
    clue: 'Menjernihkan air dari partikel lumpur mikroskopis karena celah antar butirannya sangat kecil.',
    targetMaterialId: 'pasir_halus',
  },
  {
    id: 'c4',
    clue: 'Diletakkan paling bawah dekat mulut botol untuk menahan serbuk arang agar tidak ikut menetes.',
    targetMaterialId: 'kapas',
  },
];

export interface SimulationResult {
  turbidityNtu: number;
  clarityPercent: number;
  odorStatus: 'Tidak Berbau' | 'Sedikit Berbau' | 'Masih Berbau Menyengat';
  flowRate: 'Lancar' | 'Lambat (Tersumbat)' | 'Terlalu Cepat (Kurang Tersaring)';
  totalCostRp: number;
  isSuccess: boolean;
  headline: string;
  feedbackPoints: string[];
  waterOutputColor: string;
}

export function evaluateFilterDesign(slots: (MaterialId | null)[]): SimulationResult {
  const filled = slots.filter((s): s is MaterialId => s !== null);
  const totalCostRp = filled.reduce((sum, id) => {
    const mat = FILTER_MATERIALS.find((m) => m.id === id);
    return sum + (mat ? mat.costRp : 0);
  }, 0);

  if (filled.length < 3) {
    return {
      turbidityNtu: 165,
      clarityPercent: 12,
      odorStatus: 'Masih Berbau Menyengat',
      flowRate: 'Terlalu Cepat (Kurang Tersaring)',
      totalCostRp,
      isSuccess: false,
      headline: 'Lapisan Terlalu Sedikit',
      feedbackPoints: [
        'Minimal pasang 3 hingga 5 lapisan media agar air keruh melewati penyaringan bertingkat.',
        'Tambahkan kombinasi penyaring kasar, penyaring halus, dan penyerap bau.',
      ],
      waterOutputColor: '#8B653E',
    };
  }

  const hasKerikil = filled.includes('kerikil');
  const hasIjuk = filled.includes('ijuk');
  const hasPasirKasar = filled.includes('pasir_kasar');
  const hasPasirHalus = filled.includes('pasir_halus');
  const hasArang = filled.includes('arang');
  const hasKapas = filled.includes('kapas');

  const idxOf = (id: MaterialId) => slots.indexOf(id);
  const lastIdxOf = (id: MaterialId) => slots.lastIndexOf(id);

  const feedbackPoints: string[] = [];
  let penalty = 0;

  // Check clogging: fine materials placed ABOVE coarse materials
  const topFineIndex = Math.min(
    ...[idxOf('pasir_halus'), idxOf('kapas')].filter((i) => i !== -1)
  );
  const bottomCoarseIndex = Math.max(
    ...[lastIdxOf('kerikil'), lastIdxOf('pasir_kasar')].filter((i) => i !== -1)
  );

  let isClogged = false;
  if (
    topFineIndex !== Infinity &&
    bottomCoarseIndex !== -Infinity &&
    topFineIndex < bottomCoarseIndex
  ) {
    isClogged = true;
    penalty += 32;
    feedbackPoints.push(
      'Urutan pori terbalik! Pasir halus atau kapas berada di atas kerikil/pasir kasar sehingga cepat tersumbat lumpur.'
    );
  }

  // Check if coarse pre-filter exists at top (slot 0 or 1)
  const topHasCoarse =
    slots[0] === 'kerikil' ||
    slots[0] === 'ijuk' ||
    slots[1] === 'kerikil';
  if (!hasKerikil && !hasIjuk) {
    penalty += 18;
    feedbackPoints.push(
      'Tidak ada lapisan penyaring kasar (kerikil/ijuk) di bagian atas untuk menahan sampah dan lumpur besar.'
    );
  } else if (!topHasCoarse) {
    penalty += 12;
    feedbackPoints.push(
      'Letakkan batu kerikil atau ijuk di posisi paling atas (Lapisan 1) agar kotoran besar tertahan lebih dulu.'
    );
  }

  // Check fine sand for turbidity reduction
  if (!hasPasirHalus && !hasPasirKasar) {
    penalty += 35;
    feedbackPoints.push(
      'Belum ada lapisan pasir! Lumpur halus masih lolos sehingga air tetap keruh kecokelatan.'
    );
  } else if (!hasPasirHalus) {
    penalty += 16;
    feedbackPoints.push(
      'Tambahkan pasir halus di bawah pasir kasar agar partikel lumpur mikro tersaring lebih maksimal.'
    );
  }

  // Check activated charcoal for odor & color
  let odorStatus: SimulationResult['odorStatus'] = 'Tidak Berbau';
  if (!hasArang) {
    penalty += 25;
    odorStatus = 'Masih Berbau Menyengat';
    feedbackPoints.push(
      'Tidak ada Arang Aktif! Air masih berbau busuk dan berwarna kusam karena tidak terjadi proses adsorpsi.'
    );
  } else {
    const arangIdx = idxOf('arang');
    if (arangIdx === 0) {
      penalty += 12;
      odorStatus = 'Sedikit Berbau';
      feedbackPoints.push(
        'Arang aktif terlalu di atas; permukaannya akan tertutup lumpur kasar sehingga daya serap baunya menurun.'
      );
    }
  }

  // Check cotton/gauze at bottom to trap charcoal dust
  const lastFilledIdx = slots.reduce((acc, val, i) => (val !== null ? i : acc), -1);
  const bottomMaterial = lastFilledIdx >= 0 ? slots[lastFilledIdx] : null;
  let charcoalLeak = false;
  if (!hasKapas) {
    penalty += 15;
    if (hasArang) {
      charcoalLeak = true;
      feedbackPoints.push(
        'Tambahkan kapas/kain kasa di lapisan paling bawah agar serbuk hitam arang dan pasir tidak ikut menetes keluar.'
      );
    } else {
      feedbackPoints.push(
        'Pasang kapas/kain kasa di posisi paling dasar untuk penyaringan tahap akhir.'
      );
    }
  } else if (bottomMaterial !== 'kapas') {
    penalty += 14;
    if (hasArang && lastIdxOf('arang') > lastIdxOf('kapas')) {
      charcoalLeak = true;
      feedbackPoints.push(
        'Kapas harus berada di paling bawah (di bawah arang dan pasir) agar serbuk arang tidak lolos ke wadah penampung.'
      );
    }
  }

  // Budget check
  if (totalCostRp > 10000) {
    penalty += 8;
    feedbackPoints.push(
      `Total biaya Rp ${totalCostRp.toLocaleString('id-ID')} melebihi target hemat Rp 10.000.`
    );
  }

  const clarityPercent = Math.max(15, Math.min(98, 98 - penalty));
  const turbidityNtu = Math.max(2, Math.round(185 * (1 - clarityPercent / 100) + (charcoalLeak ? 8 : 0)));

  let flowRate: SimulationResult['flowRate'] = 'Lancar';
  if (isClogged) {
    flowRate = 'Lambat (Tersumbat)';
  } else if (!hasPasirHalus && !hasKapas) {
    flowRate = 'Terlalu Cepat (Kurang Tersaring)';
  }

  let waterOutputColor = '#BAE6FD';
  if (charcoalLeak) {
    waterOutputColor = '#94A3B8';
  } else if (clarityPercent < 55) {
    waterOutputColor = '#A17C52';
  } else if (clarityPercent < 85) {
    waterOutputColor = '#CBD5C0';
  } else {
    waterOutputColor = '#E0F2FE';
  }

  const isSuccess =
    clarityPercent >= 85 &&
    odorStatus === 'Tidak Berbau' &&
    !isClogged &&
    !charcoalLeak &&
    totalCostRp <= 10000;

  let headline = 'Perlu Perbaikan Desain';
  if (isSuccess) {
    headline = 'Filter Optimal: Air Jernih & Tidak Berbau!';
    if (feedbackPoints.length === 0) {
      feedbackPoints.push(
        'Urutan pori mengecil dari atas ke bawah bekerja sangat efektif tanpa menyumbat lapisan bawah.',
        'Arang aktif berhasil mengadsorpsi bau dan warna, sedangkan kapas di dasar menahan sisa serbuk halus.',
        `Total biaya Rp ${totalCostRp.toLocaleString('id-ID')} memenuhi syarat filter murah ramah lingkungan.`
      );
    }
  } else if (clarityPercent >= 70) {
    headline = 'Hampir Berhasil, Sempurnakan Lapisan';
  }

  return {
    turbidityNtu,
    clarityPercent,
    odorStatus,
    flowRate,
    totalCostRp,
    isSuccess,
    headline,
    feedbackPoints,
    waterOutputColor,
  };
}

export interface QuizQuestion {
  id: number;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Indikator Pencemaran Air',
    question:
      'Air sungai di belakang sekolah tampak cokelat keruh, berbau menyengat, dan memiliki pH 5,8. Manakah yang termasuk parameter FISIKA dari pencemaran air tersebut?',
    options: [
      'Kekeruhan (NTU), warna cokelat, dan bau menyengat',
      'Nilai pH asam 5,8 dan kadar oksigen terlarut',
      'Keberadaan bakteri E. coli di dalam air',
      'Kandungan logam berat terlarut',
    ],
    correctIndex: 0,
    explanation:
      'Parameter fisika kualitas air meliputi kekeruhan, warna, bau, rasa, dan suhu yang dapat diamati atau diukur secara fisik.',
  },
  {
    id: 2,
    topic: 'Jenis Polutan Air',
    question:
      'Limbah deterjen dari saluran rumah tangga yang menyebabkan air berbusa dan pH menjadi basa (8,9) termasuk kategori...',
    options: [
      'Polutan fisika',
      'Polutan kimia',
      'Polutan biologi',
      'Polutan mekanis',
    ],
    correctIndex: 1,
    explanation:
      'Deterjen mengandung senyawa kimia surfaktan dan fosfat yang mengubah sifat kimia air (menaikkan pH dan TDS), sehingga disebut polutan kimia.',
  },
  {
    id: 3,
    topic: 'Prinsip Filtrasi Bertingkat',
    question:
      'Mengapa dalam rancangan filter botol plastik, batu kerikil diletakkan di bagian paling atas dan pasir halus di bagian bawah?',
    options: [
      'Agar batu kerikil tidak jatuh ke bawah karena lebih ringan',
      'Agar kotoran besar tertahan lebih dulu di atas sehingga pori pasir halus di bawah tidak cepat tersumbat',
      'Agar air mengalir secepat mungkin tanpa menyentuh pasir',
      'Karena batu kerikil hanya bekerja jika terkena cahaya matahari langsung',
    ],
    correctIndex: 1,
    explanation:
      'Penyaringan bertingkat dari ukuran pori besar ke kecil mencegah penyumbatan dini (clogging) dan memaksimalkan kejernihan air.',
  },
  {
    id: 4,
    topic: 'Mekanisme Adsorpsi',
    question:
      'Setelah disaring dengan kerikil dan pasir, air sudah tampak lebih jernih tetapi masih berbau busuk. Bahan murah apa yang paling tepat ditambahkan untuk mengatasi masalah bau tersebut?',
    options: [
      'Tambahan batu kerikil ukuran lebih besar',
      'Arang aktif atau arang batok kelapa',
      'Potongan plastik bekas',
      'Pasir pantai yang masih basah',
    ],
    correctIndex: 1,
    explanation:
      'Arang aktif memiliki mikro-pori yang sangat banyak dan bekerja secara adsorpsi untuk mengikat molekul penyebab bau serta warna terlarut.',
  },
  {
    id: 5,
    topic: 'Analisis Masalah Desain',
    question:
      'Kelompok Ani memasang kapas di lapisan paling atas, lalu pasir halus, lalu kerikil di paling bawah. Apa masalah utama yang akan terjadi saat air sungai keruh dituangkan?',
    options: [
      'Air langsung menetes sangat deras dan jernih sempurna',
      'Kapas di lapisan paling atas langsung tertutup lumpur kasar sehingga aliran air tersumbat',
      'Batu kerikil berubah menjadi arang aktif secara alami',
      'Bau busuk air sungai hilang seketika oleh kapas',
    ],
    correctIndex: 1,
    explanation:
      'Meletakkan kapas berpori rapat di paling atas menyebabkan seluruh kotoran kasar langsung menumpuk di permukaan kapas dan menyumbat aliran.',
  },
  {
    id: 6,
    topic: 'Fungsi Lapisan Penahan',
    question:
      'Apa fungsi utama menempatkan kapas atau kain kasa bersih di lapisan paling bawah dekat mulut botol filter?',
    options: [
      'Menambah mineral kalsium ke dalam air hasil saringan',
      'Menahan serbuk halus arang dan butiran pasir agar tidak ikut terbawa menetes ke wadah penampung',
      'Mempercepat pelarutan deterjen di dalam air',
      'Mengubah pH air menjadi sangat asam',
    ],
    correctIndex: 1,
    explanation:
      'Kapas atau kain kasa di dasar berfungsi sebagai penahan akhir agar partikel media filter (serbuk arang dan pasir halus) tidak ikut keluar bersama air jernih.',
  },
  {
    id: 7,
    topic: 'Keamanan Air Hasil Filter',
    question:
      'Air sungai yang telah melewati filter sederhana (kerikil–ijuk–pasir–arang–kapas) menjadi jernih dan tidak berbau. Apakah air tersebut sudah aman langsung diminum tanpa proses lanjutan?',
    options: [
      'Ya, karena jernih berarti bebas 100% dari segala jenis bakteri dan virus',
      'Belum, karena filter sederhana tidak membunuh mikroorganisme patogen; air masih perlu direbus hingga mendidih atau didisinfeksi sebelum diminum',
      'Ya, asalkan botol filternya berwarna biru',
      'Belum, karena air hasil saringan harus dicampur pasir lagi',
    ],
    correctIndex: 1,
    explanation:
      'Filter fisik-adsorpsi sederhana efektif untuk keperluan air bersih non-minum (mencuci/menyiram). Untuk air minum, bakteri/virus mikroskopis tetap harus dimatikan dengan perebusan (100°C) atau disinfeksi.',
  },
  {
    id: 8,
    topic: 'Rekayasa STEM & Efisiensi Biaya',
    question:
      'Dalam tantangan STEM membuat filter air murah untuk sekolah, kriteria desain manakah yang menunjukkan solusi rekayasa terbaik?',
    options: [
      'Menggunakan bahan paling mahal agar terlihat mewah meskipun urutan lapisannya terbalik',
      'Menggunakan bahan lokal terjangkau (≤ Rp10.000) dengan urutan pori besar ke kecil + arang aktif sehingga menghasilkan air jernih dan tidak berbau',
      'Hanya memakai satu lapisan kapas tebal saja tanpa bahan lain',
      'Membuat filter yang tidak meloloskan air sama sekali',
    ],
    correctIndex: 1,
    explanation:
      'Rekayasa STEM menilai keseimbangan antara efektivitas kinerja (air jernih & bebas bau), ketepatan prinsip sains, dan efisiensi biaya bahan lokal.',
  },
];
