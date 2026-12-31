export const QUEST_ASSETS = {
  portalHero: '/src/assets/images/quest_portal_hero_1798644466200.jpg',
  adventurer: '/src/assets/images/quest_adventurer_1798644466495.jpg',
  doubtMonster: '/src/assets/images/monster_doubt_1798644466887.jpg',
  virusShadow: '/src/assets/images/monster_virus_shadow_1798644465912.jpg',
  chaosEmotion: '/src/assets/images/monster_chaos_emotion_1798644466217.jpg',
  moneyEater: '/src/assets/images/monster_money_eater_1798644468511.jpg',
  darkConflict: '/src/assets/images/monster_dark_conflict_1798644467491.jpg',
};

export interface QuestQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  worldTag?: string;
}

export interface QuestBriefingContent {
  title: string;
  illustration: string;
  illustrationAlt: string;
  summaryText: string;
  keyPoints: string[];
  funFact: string;
  dailyExample: string;
}

export interface QuestBadge {
  id: string;
  name: string;
  worldNumber: number;
  description: string;
  color: string;
}

export interface QuestWorld {
  world: number;
  id: string;
  moduleId: string;
  code: string;
  title: string;
  subtitle: string;
  monsterName: string;
  monsterTitle: string;
  monsterImage: string;
  monsterMaxHp: number;
  playerMaxHp: number;
  playerAttackDamage: number;
  monsterAttackDamage: number;
  isFinalBoss?: boolean;
  accent: string;
  glowClass: string;
  badge: QuestBadge;
  rewards: {
    expBase: number;
    coinsBase: number;
    scorePerHit: number;
  };
  mapX: number;
  mapY: number;
  briefing: QuestBriefingContent;
  knowledgeTakeaways: string[];
  questions: QuestQuestion[];
}

export const QUEST_WORLDS: QuestWorld[] = [
  {
    world: 1,
    id: 'world-1',
    moduleId: 'modul-1',
    code: 'WORLD 1',
    title: 'SELF DISCOVERY',
    subtitle: 'Mengenal Diri & Kesiapan Kehidupan Berkeluarga',
    monsterName: 'Doubt Monster',
    monsterTitle: 'Awan Keraguan',
    monsterImage: QUEST_ASSETS.doubtMonster,
    monsterMaxHp: 100,
    playerMaxHp: 100,
    playerAttackDamage: 25,
    monsterAttackDamage: 25,
    accent: '#38BDF8',
    glowClass: 'shadow-[0_0_28px_rgba(56,189,248,0.28)]',
    badge: {
      id: 'self-discovery',
      name: 'Self Discovery Master',
      worldNumber: 1,
      description: 'Menguasai fondasi pengenalan diri dan perencanaan masa depan.',
      color: '#38BDF8',
    },
    rewards: {
      expBase: 160,
      coinsBase: 100,
      scorePerHit: 100,
    },
    mapX: 11,
    mapY: 70,
    briefing: {
      title: 'Mengenal Kesiapan Kehidupan Berkeluarga',
      illustration: '/src/assets/images/module_1_family_1798642646879.jpg',
      illustrationAlt: 'Ilustrasi fondasi kesiapan kehidupan berkeluarga',
      summaryText:
        'Keluarga adalah ruang pertama kita belajar kasih sayang, tanggung jawab, dan kerja sama. Mempelajari kesiapan berkeluarga sejak remaja bukan ajakan menikah dini, melainkan bekal untuk merancang pendidikan, keterampilan, dan kedewasaan diri sebelum mengambil keputusan besar.',
      keyPoints: [
        'Batas usia minimal hukum menikah di Indonesia (UU No. 16/2019) adalah 19 tahun.',
        'Rekomendasi usia ideal BKKBN adalah minimal 21 tahun bagi perempuan dan 25 tahun bagi laki-laki.',
        'Kedewasaan berarti mampu menimbang konsekuensi pilihan dan mengenali potensi diri.',
      ],
      funFact:
        'Konsep Siap Nikah (BKKBN & FEMA IPB) membagi kesiapan berkeluarga menjadi 10 dimensi sekaligus: usia, fisik, finansial, mental, emosional, sosial, moral, interpersonal, intelektual, dan keterampilan hidup!',
      dailyExample:
        'Saat bingung memilih jurusan atau kegiatan sekolah, kamu berdiskusi dengan orang tua/guru BK dan menilai minat pribadimu sendiri—bukan sekadar ikut-ikutan tren teman.',
    },
    knowledgeTakeaways: [
      'Persiapan keluarga dimulai dari fokus menyelesaikan pendidikan dan mengenal potensi diri.',
      'Usia minimal hukum (19 tahun) berbeda dengan usia ideal kesiapan BKKBN (21 & 25 tahun).',
      'Ada 10 dimensi kesiapan yang perlu bertumbuh seimbang menuju masa depan.',
    ],
    questions: [
      {
        id: 'w1-q1',
        question:
          'Menurut UU No. 16 Tahun 2019 dan anjuran BKKBN, perbandingan usia menikah yang tepat di Indonesia adalah…',
        options: [
          'Batas hukum 17 tahun; ideal 18 tahun untuk semua',
          'Batas hukum 19 tahun; ideal BKKBN minimal 21 tahun (perempuan) dan 25 tahun (laki-laki)',
          'Batas hukum 21 tahun; ideal 21 tahun untuk laki-laki dan 25 tahun untuk perempuan',
          'Tidak ada batas usia hukum maupun rekomendasi kesehatan',
        ],
        correctIndex: 1,
        explanation:
          'Hukum menetapkan minimal 19 tahun, sedangkan dari sisi kematangan fisik, mental, dan sosial BKKBN merekomendasikan 21 tahun bagi perempuan dan 25 tahun bagi laki-laki.',
      },
      {
        id: 'w1-q2',
        question:
          'Mengapa remaja dianjurkan mempelajari konsep kesiapan berkeluarga meskipun belum waktunya menikah?',
        options: [
          'Agar segera mencari pasangan di bangku sekolah',
          'Supaya tidak perlu melanjutkan pendidikan tinggi',
          'Sebagai bekal perencanaan masa depan agar mampu mengambil keputusan secara sadar dan matang',
          'Karena semua remaja wajib menikah setelah lulus SMP',
        ],
        correctIndex: 2,
        explanation:
          'Edukasi ini bertujuan menyiapkan pengetahuan dan pola pikir dewasa untuk masa depan, bukan mendorong pernikahan usia sekolah.',
      },
      {
        id: 'w1-q3',
        question:
          'Seorang teman mengejekmu karena memilih ikut kursus bahasa dan organisasi sekolah daripada langsung memikirkan pernikahan. Sikap terbaik yang mencerminkan kesiapan diri adalah…',
        options: [
          'Berhenti mengikuti kursus karena malu diejek',
          'Memahami bahwa pendidikan dan keterampilan memperkuat kemandirian serta kualitas masa depan',
          'Membalas ejekan dengan kata-kata merendahkan',
          'Ikut menyebarkan anggapan bahwa pendidikan tidak penting',
        ],
        correctIndex: 1,
        explanation:
          'Mengasah pendidikan dan kemampuan diri adalah investasi utama sebelum menghadapi tanggung jawab besar di masa dewasa.',
      },
      {
        id: 'w1-q4',
        question:
          'Tanda paling nyata seseorang mulai memiliki kedewasaan dan tanggung jawab adalah…',
        options: [
          'Selalu ingin menuruti kemauan sesaat tanpa memikirkan risiko',
          'Menyalahkan keadaan setiap kali rencana gagal',
          'Hanya dilihat dari semakin tingginya angka umur',
          'Mampu mengenali batas kemampuan diri dan menanggung konsekuensi dari setiap pilihan',
        ],
        correctIndex: 3,
        explanation:
          'Kedewasaan tidak semata soal usia, melainkan cara berpikir rasional, pengendalian diri, dan kesediaan bertanggung jawab.',
      },
      {
        id: 'w1-q5',
        question:
          'Manakah yang termasuk bagian dari 10 dimensi kesiapan berkeluarga menurut konsep Siap Nikah?',
        options: [
          'Hanya kesiapan usia dan jumlah pengikut media sosial',
          'Kesiapan fisik, finansial, mental, emosional, sosial, moral, intelektual, dan keterampilan hidup',
          'Popularitas di lingkungan sekolah dan koleksi barang mahal',
          'Kemampuan mengikuti tren viral tanpa pertimbangan',
        ],
        correctIndex: 1,
        explanation:
          'Keberhasilan hidup berkeluarga membutuhkan keseimbangan sepuluh dimensi kesiapan, bukan satu aspek saja.',
      },
      {
        id: 'w1-q6',
        question:
          'Dalam program Pendewasaan Usia Perkawinan (PUP), fokus utama pelajar saat ini adalah…',
        options: [
          'Menuntaskan pendidikan, mengasah keterampilan hidup, dan menjaga kesehatan diri',
          'Berhenti sekolah untuk segera bekerja tanpa rencana karier',
          'Menghindari semua aktivitas sosial dan diskusi dengan orang tua',
          'Menyerahkan seluruh keputusan hidup kepada pendapat orang asing di internet',
        ],
        correctIndex: 0,
        explanation:
          'PUP mengajak remaja menunda keputusan menikah hingga benar-benar siap melalui pendidikan, kesehatan, dan kemandirian.',
      },
    ],
  },
  {
    world: 2,
    id: 'world-2',
    moduleId: 'modul-2',
    code: 'WORLD 2',
    title: 'HEALTH GUARDIAN',
    subtitle: 'Kesehatan Fisik, Mental & Reproduksi',
    monsterName: 'Virus Shadow',
    monsterTitle: 'Bayangan Kebiasaan Buruk',
    monsterImage: QUEST_ASSETS.virusShadow,
    monsterMaxHp: 120,
    playerMaxHp: 100,
    playerAttackDamage: 30,
    monsterAttackDamage: 25,
    accent: '#2DD4BF',
    glowClass: 'shadow-[0_0_28px_rgba(45,212,191,0.28)]',
    badge: {
      id: 'health-guardian',
      name: 'Health Guardian',
      worldNumber: 2,
      description: 'Penjaga pola hidup sehat, keseimbangan mental, dan fakta medis.',
      color: '#2DD4BF',
    },
    rewards: {
      expBase: 190,
      coinsBase: 120,
      scorePerHit: 110,
    },
    mapX: 30,
    mapY: 34,
    briefing: {
      title: 'Kesiapan Diri dan Kesehatan',
      illustration: '/src/assets/images/module_2_health_1798642645423.jpg',
      illustrationAlt: 'Ilustrasi gaya hidup sehat fisik dan mental remaja',
      summaryText:
        'Kesehatan fisik dan mental adalah bahan bakar utama untuk meraih mimpi. Mengonsumsi gizi seimbang, tidur cukup, berolahraga, menjaga kebersihan reproduksi secara ilmiah, dan berani berkonsultasi ke tenaga kesehatan membantu tubuh tetap kuat menghadapi tantangan masa depan.',
      keyPoints: [
        'Panduan Isi Piringku: makanan pokok, lauk pauk, sayur, dan buah + cukup air putih.',
        'Tidur berkualitas 7–9 jam per malam dan aktivitas fisik minimal 30 menit sehari.',
        'Kesehatan mental sama pentingnya: kelola stres dan cari bantuan bila kewalahan.',
      ],
      funFact:
        'Tahukah kamu? Di Indonesia ada layanan ramah remaja resmi bernama PKPR di Puskesmas dan PIK-R (Pusat Informasi dan Konseling Remaja) yang didukung BKKBN untuk bertanya seputar kesehatan secara aman dan ilmiah!',
      dailyExample:
        'Saat melihat tips kesehatan ekstrem di media sosial tanpa sumber dokter, kamu mengecek kebenarannya ke laman resmi Kemenkes RI atau bertanya langsung ke tenaga medis.',
    },
    knowledgeTakeaways: [
      'Gizi seimbang, air putih, olahraga 30 menit, dan tidur 7–9 jam menjaga fokus belajar.',
      'Merawat kebersihan organ reproduksi dilakukan dengan ilmu medis, bukan mitos.',
      'PKPR di Puskesmas dan PIK-R adalah ruang konsultasi tepercaya bagi remaja.',
    ],
    questions: [
      {
        id: 'w2-q1',
        question:
          'Agar daya ingat dan konsentrasi belajar optimal, durasi tidur malam dan aktivitas fisik harian yang dianjurkan bagi remaja adalah…',
        options: [
          'Tidur 4 jam dan bermain gawai sepanjang sore',
          'Tidur 7–9 jam per malam dan aktivitas fisik minimal 30 menit per hari',
          'Tidur 12 jam penuh tanpa bergerak sepanjang hari',
          'Hanya tidur siang dan tidak perlu sarapan pagi',
        ],
        correctIndex: 1,
        explanation:
          'Tidur 7–9 jam membantu pemulihan otak, sedangkan olahraga minimal 30 menit menjaga kebugaran dan suasana hati.',
      },
      {
        id: 'w2-q2',
        question:
          'Manakah penerapan panduan gizi seimbang "Isi Piringku" saat menyiapkan bekal makan siang?',
        options: [
          'Nasi putih dobel dengan mi instan tanpa sayur atau buah',
          'Minuman manis kemasan ditambah camilan keripik asin',
          'Kombinasi makanan pokok, lauk pauk berprotein, sayuran, dan buah-buahan disertai air putih',
          'Melewatkan makan siang lalu makan larut malam',
        ],
        correctIndex: 2,
        explanation:
          'Isi Piringku menyeimbangkan energi, protein, vitamin, mineral, dan serat agar pertumbuhan remaja optimal.',
      },
      {
        id: 'w2-q3',
        question:
          'Pernyataan paling tepat mengenai kesehatan mental seorang pelajar adalah…',
        options: [
          'Orang yang sehat mental tidak pernah merasa sedih atau khawatir',
          'Bercerita kepada konselor atau orang tua adalah tanda kelemahan',
          'Mampu mengenali perasaan, mengelola stres secara positif, dan berani meminta bantuan saat kewalahan',
          'Memendam semua masalah sendiri agar terlihat kuat',
        ],
        correctIndex: 2,
        explanation:
          'Kesehatan mental bukan berarti bebas dari emosi negatif, melainkan kemampuan mengelolanya dan mencari dukungan tepat.',
      },
      {
        id: 'w2-q4',
        question:
          'Langkah kebersihan kesehatan reproduksi yang benar sesuai anjuran medis untuk remaja putri saat menstruasi adalah…',
        options: [
          'Mengganti pembalut secara berkala setiap 4–6 jam dan menjaga area tetap bersih serta kering',
          'Memakai satu pembalut yang sama seharian penuh agar hemat',
          'Membeli ramuan pembersih tanpa izin edar dari media sosial',
          'Mengurangi minum air putih agar tidak sering ke toilet',
        ],
        correctIndex: 0,
        explanation:
          'Mengganti pembalut tiap 4–6 jam dan menjaga kelembapan mencegah infeksi dan menjaga kenyamanan.',
      },
      {
        id: 'w2-q5',
        question:
          'Kamu menemukan video viral tentang cara instan menghadapi perubahan pubertas yang tidak jelas sumber medisnya. Apa tindakan paling bijak?',
        options: [
          'Langsung mempraktikkannya karena banyak yang menyukai video tersebut',
          'Membagikannya ulang ke grup kelas agar teman-teman ikut mencoba',
          'Memverifikasi informasi tersebut di sumber resmi seperti Kemenkes RI atau bertanya pada tenaga kesehatan',
          'Mencari komentar acak lain sebagai dasar keputusan medis',
        ],
        correctIndex: 2,
        explanation:
          'Tubuhmu layak dilindungi dengan fakta ilmiah dari tenaga kesehatan terpercaya, bukan mitos internet.',
      },
      {
        id: 'w2-q6',
        question:
          'Fasilitas resmi di Indonesia tempat remaja dapat memperoleh edukasi dan konseling kesehatan ramah remaja adalah…',
        options: [
          'Akun anonim tanpa identitas di kolom komentar',
          'Layanan PKPR di Puskesmas dan PIK-R yang didukung BKKBN',
          'Forum ramalan daring yang viral',
          'Grup pesan berantai tanpa tenaga profesional',
        ],
        correctIndex: 1,
        explanation:
          'PKPR (Pelayanan Kesehatan Peduli Remaja) dan PIK-R dirancang khusus agar remaja mendapat informasi akurat dan aman.',
      },
    ],
  },
  {
    world: 3,
    id: 'world-3',
    moduleId: 'modul-3',
    code: 'WORLD 3',
    title: 'EMOTION CONTROL',
    subtitle: 'Kematangan Mental & Emosional',
    monsterName: 'Chaos Emotion',
    monsterTitle: 'Prisma Gejolak Rasa',
    monsterImage: QUEST_ASSETS.chaosEmotion,
    monsterMaxHp: 125,
    playerMaxHp: 100,
    playerAttackDamage: 25,
    monsterAttackDamage: 25,
    accent: '#A78BFA',
    glowClass: 'shadow-[0_0_28px_rgba(167,139,250,0.28)]',
    badge: {
      id: 'emotion-controller',
      name: 'Emotion Controller',
      worldNumber: 3,
      description: 'Ahli memberi jeda, mengelola konflik sehat, dan keputusan bijak.',
      color: '#A78BFA',
    },
    rewards: {
      expBase: 220,
      coinsBase: 140,
      scorePerHit: 120,
    },
    mapX: 50,
    mapY: 68,
    briefing: {
      title: 'Kematangan Mental dan Emosional',
      illustration: '/src/assets/images/module_3_emotion_1798642646454.jpg',
      illustrationAlt: 'Ilustrasi keseimbangan emosi dan pengambilan keputusan bijak',
      summaryText:
        'Semua emosi—senang, marah, sedih, maupun kecewa—adalah sinyal alami manusia. Kematangan emosional terlihat dari bagaimana kita memberi jeda sebelum bereaksi, mengelola konflik tanpa menyakiti, mengakui kesalahan, dan menimbang dampak jangka panjang saat memutuskan sesuatu.',
      keyPoints: [
        'Beri jeda 10–30 detik (tarik napas perlahan) sebelum merespons saat emosi memuncak.',
        'Fokus pada solusi atas masalah saat berkonflik, bukan menyerang pribadi seseorang.',
        'Gunakan kalimat sudut pandang diri ("Saya merasa…") agar lawan bicara mau mendengar.',
      ],
      funFact:
        'Saat emosi memuncak, bagian otak rasional butuh beberapa detik untuk "menyala kembali". Teknik jeda napas sederhana terbukti mencegah penyesalan akibat pesan atau ucapan impulsif!',
      dailyExample:
        'Ketika tugas kelompok molor karena satu anggota terkendala, kamu tidak menyindirnya di grup kelas, melainkan mengajaknya berdiskusi pribadi dengan tenang untuk membagi ulang tugas.',
    },
    knowledgeTakeaways: [
      'Emosi itu wajar; yang terpenting adalah mengelola cara mengekspresikannya.',
      'Konflik sehat diselesaikan lewat mendengarkan aktif, kalimat "Saya merasa…", dan solusi adil.',
      'Keputusan bijak menimbang dampak jangka pendek dan jangka panjang.',
    ],
    questions: [
      {
        id: 'w3-q1',
        question:
          'Saat kamu membaca pesan yang membuatmu sangat kesal, langkah pertama terbaik agar tidak bereaksi secara impulsif adalah…',
        options: [
          'Langsung membalas dengan huruf kapital dan nada tinggi',
          'Mengambil jeda 10–30 detik untuk menarik napas dan menenangkan pikiran sebelum merespons',
          'Menyebarkan tangkapan layar ke grup lain untuk menyindir',
          'Memblokir semua orang tanpa mencari kejelasan',
        ],
        correctIndex: 1,
        explanation:
          'Memberi jeda memberi waktu bagi bagian otak rasional untuk berpikir jernih sebelum mengambil tindakan.',
      },
      {
        id: 'w3-q2',
        question:
          'Kalimat mana yang paling mencerminkan penyampaian perasaan secara sehat saat berkonflik dengan teman?',
        options: [
          '"Kamu memang selalu egois dan tidak pernah peduli!"',
          '"Sudahlah, terserah kamu saja, aku tidak mau bicara lagi selamanya!"',
          '"Saya merasa kecewa ketika jadwal diubah tanpa kabar. Bisakah kita sepakati ulang bersama?"',
          '"Semua orang juga tahu kalau kamu yang paling salah di sini."',
        ],
        correctIndex: 2,
        explanation:
          'Menggunakan kalimat "Saya merasa…" mengurangi sikap defensif dan membuka ruang penyelesaian masalah.',
      },
      {
        id: 'w3-q3',
        question:
          'Dalam proyek kelompok, saranmu dikritik oleh anggota lain karena dianggap kurang sesuai tema. Respons dewasa adalah…',
        options: [
          'Menganggap kritik tersebut sebagai serangan pribadi lalu mengundurkan diri',
          'Mendengarkan masukan secara terbuka dan mencari penyesuaian ide demi hasil terbaik tim',
          'Membalas dengan mengkritik semua ide teman lain',
          'Berhenti berkontribusi sampai tugas selesai',
        ],
        correctIndex: 1,
        explanation:
          'Kematangan emosional membedakan antara evaluasi atas sebuah ide dengan penilaian terhadap harga diri.',
      },
      {
        id: 'w3-q4',
        question:
          'Empat pertanyaan sederhana yang membantu kita mengambil keputusan secara bijak adalah…',
        options: [
          'Apa yang paling viral, paling mahal, paling cepat, dan paling disukai teman?',
          'Apa masalah sebenarnya, apa pilihannya, apa dampak jangka pendek/panjangnya, dan apakah sesuai nilai kebaikan?',
          'Siapa yang paling keras suaranya, siapa yang marah, siapa yang menyerah, dan siapa yang untung?',
          'Apakah saya bisa menghindar, menyembunyikan, menunda, atau menyalahkan orang lain?',
        ],
        correctIndex: 1,
        explanation:
          'Kerangka berpikir ini mencegah kita membuat keputusan berdasarkan dorongan sesaat semata.',
      },
      {
        id: 'w3-q5',
        question:
          'Ketika kamu tidak sengaja menghilangkan buku catatan milik teman, tindakan paling bertanggung jawab adalah…',
        options: [
          'Berpura-pura tidak pernah meminjam buku tersebut',
          'Meminta maaf dengan jujur, mengakui kesalahan, dan menawarkan solusi seperti menyalin ulang atau menggantinya',
          'Menyalahkan teman lain yang duduk di sebelahmu',
          'Menghindari teman tersebut sampai akhir semester',
        ],
        correctIndex: 1,
        explanation:
          'Keberanian mengakui kesalahan dan memperbaiki dampak membangun kepercayaan jangka panjang.',
      },
      {
        id: 'w3-q6',
        question:
          'Perbedaan utama antara konflik yang sehat dan konflik yang tidak sehat terletak pada…',
        options: [
          'Konflik sehat tidak pernah memiliki perbedaan pendapat sama sekali',
          'Konflik sehat berfokus mencari solusi adil tanpa hinaan atau kekerasan, sedangkan yang tidak sehat menjatuhkan pribadi',
          'Konflik sehat selalu dimenangkan oleh orang yang berteriak paling keras',
          'Konflik tidak sehat hanya terjadi di antara orang asing',
        ],
        correctIndex: 1,
        explanation:
          'Perbedaan pendapat adalah hal normal; cara mengelolanyalah yang menentukan apakah relasi bertambah kuat atau rusak.',
      },
    ],
  },
  {
    world: 4,
    id: 'world-4',
    moduleId: 'modul-4',
    code: 'WORLD 4',
    title: 'FINANCIAL MASTER',
    subtitle: 'Kesiapan Finansial & Keterampilan Hidup',
    monsterName: 'Money Eater',
    monsterTitle: 'Robot Pemakan Koin',
    monsterImage: QUEST_ASSETS.moneyEater,
    monsterMaxHp: 150,
    playerMaxHp: 100,
    playerAttackDamage: 30,
    monsterAttackDamage: 25,
    accent: '#FBBF24',
    glowClass: 'shadow-[0_0_28px_rgba(251,191,36,0.28)]',
    badge: {
      id: 'financial-genius',
      name: 'Financial Genius',
      worldNumber: 4,
      description: 'Cerdas mengatur anggaran, menabung di awal, dan waspada jebakan digital.',
      color: '#FBBF24',
    },
    rewards: {
      expBase: 250,
      coinsBase: 180,
      scorePerHit: 130,
    },
    mapX: 70,
    mapY: 34,
    briefing: {
      title: 'Kesiapan Finansial dan Keterampilan Hidup',
      illustration: '/src/assets/images/module_4_finance_1798642647761.jpg',
      illustrationAlt: 'Ilustrasi perencanaan keuangan dan tabungan remaja',
      summaryText:
        'Kebiasaan mengatur uang dimulai dari hal kecil seperti uang saku mingguan. Bedakan kebutuhan pokok dengan keinginan sementara, sisihkan tabungan di awal, catat pengeluaran, dan kenali risiko investasi bodong atau pinjaman ilegal. Keterampilan hidup sehari-hari pun melengkapi kemandirianmu.',
      keyPoints: [
        'Contoh alokasi 50/30/20: 50% kebutuhan utama, 30% keinginan terukur, 20% tabungan/dana darurat.',
        'Sisihkan tabungan di hari pertama menerima uang, bukan menunggu sisa akhir minggu.',
        'Terapkan jeda tunggu 24–72 jam sebelum membeli barang non-esensial agar terhindar dari impulsif.',
      ],
      funFact:
        'Mencatat setiap pengeluaran kecil selama 7 hari saja sering membuka mata bahwa jajan receh harian bisa melebihi anggaran transportasi satu bulan!',
      dailyExample:
        'Saat melihat promo diskon sepatu yang sebenarnya belum mendesak, kamu menahan diri 48 jam dan tetap mendahulukan tabungan tujuan serta biaya sekolah.',
    },
    knowledgeTakeaways: [
      'Prinsip 50/30/20 membantu menyeimbangkan kebutuhan, keinginan, dan tabungan.',
      'Menabung di awal dan jeda 24–72 jam mencegah perilaku konsumtif impulsif.',
      'Waspadai imbal hasil cepat kaya, judi daring, dan pinjol ilegal—cek legalitas di OJK.',
    ],
    questions: [
      {
        id: 'w4-q1',
        question:
          'Kamu menerima uang saku Rp100.000 per minggu. Jika memakai prinsip alokasi sederhana 50 / 30 / 20, pembagian yang tepat adalah…',
        options: [
          'Rp50.000 hiburan, Rp30.000 tabungan, Rp20.000 makan',
          'Rp50.000 kebutuhan utama, Rp30.000 keinginan terukur, Rp20.000 tabungan',
          'Rp80.000 jajanan viral, Rp20.000 disimpan bila tersisa',
          'Rp100.000 langsung dipakai membeli item gim di hari pertama',
        ],
        correctIndex: 1,
        explanation:
          'Aturan 50/30/20 mengamankan kebutuhan utama terlebih dulu, membatasi keinginan, dan memastikan tabungan disisihkan di awal.',
      },
      {
        id: 'w4-q2',
        question:
          'Manakah kelompok yang seluruhnya termasuk "kebutuhan pokok" seorang pelajar?',
        options: [
          'Makan bergizi, transportasi sekolah, alat tulis, dan kuota belajar',
          'Item skin gim daring, aksesori viral, dan minuman boba harian',
          'Tiket konser, stiker koleksi, dan sepatu edisi terbatas',
          'Langganan hiburan berbayar ganda yang jarang ditonton',
        ],
        correctIndex: 0,
        explanation:
          'Kebutuhan adalah hal esensial agar aktivitas belajar dan kesehatan berjalan lancar.',
      },
      {
        id: 'w4-q3',
        question:
          'Tujuan menerapkan "jeda tunggu 24–72 jam" sebelum membeli barang non-esensial adalah…',
        options: [
          'Supaya barang tersebut pasti kehabisan stok',
          'Memberi waktu membedakan kebutuhan nyata dengan godaan impulsif sesaat',
          'Agar bisa meminjam uang lebih banyak kepada teman',
          'Supaya harga barang naik terlebih dulu',
        ],
        correctIndex: 1,
        explanation:
          'Setelah 1–3 hari, dorongan emosional akibat promo atau tren biasanya mereda sehingga keputusan belanja lebih rasional.',
      },
      {
        id: 'w4-q4',
        question:
          'Waktu paling efektif untuk menyisihkan uang tabungan atau dana darurat adalah…',
        options: [
          'Menunggu sisa uang di akhir bulan meski sering habis',
          'Di awal saat menerima uang saku atau penghasilan',
          'Hanya ketika mendapat hadiah ulang tahun',
          'Setelah seluruh keinginan terbeli terlebih dulu',
        ],
        correctIndex: 1,
        explanation:
          'Membayar diri sendiri (menabung) di awal memastikan tujuan finansial berjalan konsisten.',
      },
      {
        id: 'w4-q5',
        question:
          'Sebuah akun media sosial menawarkan "titip dana, untung 200% dalam 2 hari tanpa risiko". Menurut literasi keuangan OJK, ini termasuk…',
        options: [
          'Peluang emas yang wajib dicoba dengan uang tabungan sekolah',
          'Indikasi kuat penipuan investasi ilegal yang harus dihindari',
          'Program tabungan pelajar resmi dari bank pemerintah',
          'Cara aman menggandakan uang sebelum ujian',
        ],
        correctIndex: 1,
        explanation:
          'Prinsip emas keamanan finansial: janji untung tinggi dalam waktu singkat tanpa risiko hampir pasti penipuan ilegal.',
      },
      {
        id: 'w4-q6',
        question:
          'Mengapa keterampilan hidup sehari-hari (memasak sederhana, merapikan rumah, manajemen waktu) penting bagi kesiapan finansial?',
        options: [
          'Karena membuat seseorang tidak perlu lagi bekerja di masa depan',
          'Karena mendukung kemandirian, menghemat pengeluaran rutin, dan memudahkan pengelolaan rumah tangga kelak',
          'Hanya penting bagi siswa jurusan tata boga',
          'Tidak ada hubungan sama sekali dengan pengeluaran harian',
        ],
        correctIndex: 1,
        explanation:
          'Mampu melakukan kebutuhan dasar sendiri (seperti memasak hemat dan mengatur waktu) sangat menghemat biaya hidup.',
      },
    ],
  },
  {
    world: 5,
    id: 'world-5',
    moduleId: 'modul-5',
    code: 'WORLD 5',
    title: 'HARMONY KINGDOM',
    subtitle: 'Final Boss · Komunikasi, Relasi Sehat & Parenting',
    monsterName: 'Dark Conflict',
    monsterTitle: 'Final Boss · Penjaga Harmoni Teruji',
    monsterImage: QUEST_ASSETS.darkConflict,
    monsterMaxHp: 180,
    playerMaxHp: 120,
    playerAttackDamage: 30,
    monsterAttackDamage: 25,
    isFinalBoss: true,
    accent: '#F472B6',
    glowClass: 'shadow-[0_0_32px_rgba(244,114,182,0.34)]',
    badge: {
      id: 'harmony-champion',
      name: 'Harmony Champion',
      worldNumber: 5,
      description: 'Penakluk Final Boss yang menguasai 5 dunia kesiapan masa depan!',
      color: '#F472B6',
    },
    rewards: {
      expBase: 360,
      coinsBase: 300,
      scorePerHit: 150,
    },
    mapX: 89,
    mapY: 62,
    briefing: {
      title: 'Komunikasi, Hubungan Sosial, dan Parenting',
      illustration: '/src/assets/images/module_5_communication_1798642646768.jpg',
      illustrationAlt: 'Ilustrasi komunikasi hangat dan kerja sama keluarga',
      summaryText:
        'Pertempuran terakhir menguji perpaduan ilmu dari kelima dunia! Fokus utamanya adalah komunikasi asertif, menjaga batasan hubungan sehat, berbagi tanggung jawab keluarga secara setara, serta mengenal pola asuh positif dan masa emas 1.000 Hari Pertama Kehidupan (1.000 HPK).',
      keyPoints: [
        'Komunikasi asertif: jujur menyampaikan perasaan dan batasan dengan tetap menghormati lawan bicara.',
        'Hubungan sehat menjaga rasa aman, kepercayaan, privasi, dan dukungan meraih cita-cita.',
        '1.000 HPK (masa kehamilan ±270 hari + usia 0–2 tahun ±730 hari) adalah kunci pencegahan stunting.',
      ],
      funFact:
        'Dalam keluarga harmonis, peran rumah tangga dan pengasuhan berjalan seperti satu tim yang kompak—saling mendukung dan berbagi tugas sesuai kemampuan, bukan dibebankan pada satu pihak saja.',
      dailyExample:
        'Saat diajak membolos oleh teman dekat, kamu menolak dengan tenang dan tegas: "Terima kasih sudah mengajak, tetapi saya memilih tetap masuk kelas karena ada materi penting hari ini."',
    },
    knowledgeTakeaways: [
      'Komunikasi asertif melindungi batasan diri tanpa bersikap kasar atau merendahkan.',
      'Relasi tidak sehat ditandai kontrol berlebih, ancaman, atau pelanggaran privasi.',
      'Pola asuh positif dan 1.000 HPK adalah fondasi generasi sehat bebas stunting.',
      'Seluruh 5 dunia kesiapan diri saling melengkapi untuk masa depan yang berkualitas.',
    ],
    questions: [
      {
        id: 'w5-q1',
        question:
          'Seorang teman mengajakmu berbohong kepada orang tua agar bisa ikut nongkrong larut malam. Jawaban asertif terbaik adalah…',
        options: [
          'Ikut saja karena takut kehilangan teman',
          '"Terima kasih ajakannya, tetapi saya memilih tidak ikut karena ingin menjaga kepercayaan orang tua dan besok ada kelas pagi."',
          'Memarahi teman tersebut dengan kata-kata kasar di depan umum',
          'Diam saja lalu diam-diam pulang malam tanpa memberi kabar',
        ],
        correctIndex: 1,
        explanation:
          'Komunikasi asertif menyatakan batasan secara jelas, sopan, dan tegas tanpa menyakiti pihak lain.',
      },
      {
        id: 'w5-q2',
        question:
          'Tanda bahaya sebuah hubungan sosial atau pertemanan mulai tidak sehat adalah…',
        options: [
          'Saling mendukung untuk fokus belajar dan meraih cita-cita',
          'Mengontrol siapa saja yang boleh kamu temani, merendahkan perasaan, atau memaksa membuka kata sandi pribadi',
          'Menghargai waktu istirahat dan privasi masing-masing',
          'Mau mendengarkan pendapat yang berbeda dengan tenang',
        ],
        correctIndex: 1,
        explanation:
          'Kontrol berlebih, ancaman, dan pemaksaan privasi merupakan ciri hubungan tidak sehat yang perlu diwaspadai.',
      },
      {
        id: 'w5-q3',
        question:
          'Periode 1.000 Hari Pertama Kehidupan (1.000 HPK) yang sangat penting untuk pertumbuhan otak anak dan pencegahan stunting meliputi…',
        options: [
          'Usia 10 tahun sampai 13 tahun',
          'Masa kehamilan (±270 hari) hingga anak berusia 2 tahun (±730 hari)',
          'Hanya 30 hari pertama setelah bayi lahir',
          'Usia remaja SMA sampai masuk kuliah',
        ],
        correctIndex: 1,
        explanation:
          'Gizi seimbang, kesehatan, dan stimulasi kasih sayang selama 1.000 HPK membentuk pondasi tubuh dan kecerdasan anak.',
      },
      {
        id: 'w5-q4',
        question:
          '[Gabungan Dunia 1 & 5] Mengapa menuntaskan pendidikan dan menjaga komunikasi sehat penting sebelum kelak menjadi orang tua?',
        options: [
          'Agar tidak perlu lagi belajar hal baru setelah dewasa',
          'Karena mendukung literasi kesehatan, kemampuan finansial, pola asuh positif, dan kerja sama tim dalam keluarga',
          'Supaya semua tugas rumah tangga bisa diserahkan kepada satu pihak saja',
          'Tidak berpengaruh pada tumbuh kembang generasi berikutnya',
        ],
        correctIndex: 1,
        explanation:
          'Kesiapan intelektual, komunikasi, dan kolaborasi memperkuat kualitas pengasuhan di masa depan.',
      },
      {
        id: 'w5-q5',
        question:
          '[Gabungan Dunia 2 & 3] Saat kamu merasa sangat stres karena jadwal padat dan mulai berselisih dengan adik di rumah, kombinasi tindakan paling bijak adalah…',
        options: [
          'Begadang sambil melampiaskan amarah kepada adik',
          'Menenangkan diri dengan napas perlahan, istirahat cukup, lalu berdiskusi dengan nada lembut untuk menyelesaikan masalah',
          'Mengurung diri tanpa makan sepanjang hari',
          'Menyebarkan keluhan emosional di media sosial',
        ],
        correctIndex: 1,
        explanation:
          'Kesehatan fisik-mental dan kendali emosi berjalan beriringan untuk menjaga keharmonisan rumah.',
      },
      {
        id: 'w5-q6',
        question:
          '[Gabungan Dunia 4 & 5] Dalam sebuah keluarga harmonis, pengelolaan keuangan dan pembagian tugas rumah tangga sebaiknya dilakukan dengan cara…',
        options: [
          'Disembunyikan satu sama lain agar tidak ada diskusi',
          'Dijalankan bersama secara terbuka, adil, dan musyawarah layaknya satu tim',
          'Dibebankan seluruhnya pada anggota keluarga yang paling muda',
          'Mengikuti gaya hidup gengsi walau melebihi pemasukan',
        ],
        correctIndex: 1,
        explanation:
          'Keterbukaan dan kerja sama tim membangun rasa memiliki serta kepercayaan yang kuat.',
      },
      {
        id: 'w5-q7',
        question:
          'Prinsip utama pengasuhan positif (positive parenting) dalam mendidik anak adalah…',
        options: [
          'Menggunakan teriakan atau hukuman fisik agar anak cepat patuh karena takut',
          'Menuruti seluruh keinginan anak tanpa batasan apa pun',
          'Kasih sayang hangat, keteladanan baik, komunikasi dua arah, dan disiplin yang mendidik tanpa kekerasan',
          'Menyerahkan pengasuhan sepenuhnya pada gawai sejak bayi',
        ],
        correctIndex: 2,
        explanation:
          'Pola asuh positif menumbuhkan rasa aman, karakter mandiri, dan kepercayaan diri jangka panjang.',
      },
      {
        id: 'w5-q8',
        question:
          '[Ujian Akhir] Ketika kamu menghadapi tekanan lingkungan untuk membuat keputusan besar di usia sekolah, langkah paling tepat adalah…',
        options: [
          'Mengikutinya segera karena takut dianggap berbeda',
          'Berhenti berpikir panjang dan membiarkan orang lain memilihkan',
          'Menilai risiko jangka panjang, menjaga batasan asertif, fokus pada kesiapan diri, dan berdiskusi dengan orang tua/guru BK',
          'Menyembunyikan masalah dari semua orang dewasa yang bisa membantu',
        ],
        correctIndex: 2,
        explanation:
          'Perpaduan pengenalan diri, kesehatan, kendali emosi, perencanaan finansial, dan komunikasi asertif melindungimu meraih masa depan gemilang.',
      },
    ],
  },
];

// Bonus Mini-Mission A: Knowledge Challenge
export interface KnowledgeChallengeItem {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const KNOWLEDGE_CHALLENGE_ITEMS: KnowledgeChallengeItem[] = [
  {
    id: 'kc-1',
    question: 'Apa kepanjangan dari PUP dalam program kesiapan remaja BKKBN?',
    options: [
      'Pendewasaan Usia Perkawinan',
      'Pelatihan Ujian Pelajar',
      'Panduan Urusan Pendidikan',
      'Pusat Usaha Pemuda',
    ],
    correctIndex: 0,
    explanation: 'PUP mendorong remaja menyiapkan pendidikan, kesehatan, dan kemandirian sebelum menikah.',
  },
  {
    id: 'kc-2',
    question: 'Berapa jumlah dimensi kesiapan berkeluarga dalam konsep Siap Nikah?',
    options: ['5 dimensi', '7 dimensi', '10 dimensi', '12 dimensi'],
    correctIndex: 2,
    explanation: 'Terdapat 10 dimensi kesiapan mulai dari usia, fisik, finansial, mental, hingga life skills.',
  },
  {
    id: 'kc-3',
    question: 'Berapa porsi tabungan pada contoh aturan anggaran sederhana 50/30/20?',
    options: ['50%', '30%', '20%', '5%'],
    correctIndex: 2,
    explanation: '20% disisihkan di awal untuk tabungan atau dana darurat.',
  },
  {
    id: 'kc-4',
    question: 'Berapa jam rekomendasi tidur malam bagi remaja menurut panduan kesehatan?',
    options: ['4–5 jam', '5–6 jam', '7–9 jam', '11–13 jam'],
    correctIndex: 2,
    explanation: 'Tidur 7–9 jam menopang daya ingat, imunitas, dan kestabilan emosi.',
  },
  {
    id: 'kc-5',
    question: 'Gaya komunikasi yang jujur, tegas, namun tetap menghormati orang lain disebut…',
    options: ['Agresif', 'Pasif', 'Asertif', 'Defensif'],
    correctIndex: 2,
    explanation: 'Komunikasi asertif menjaga batasan pribadi sekaligus menghormati lawan bicara.',
  },
];

// Bonus Mini-Mission B: Decision Mission
export interface DecisionMissionItem {
  id: string;
  tag: string;
  scenario: string;
  options: [string, string, string];
  correctIndex: number;
  feedbackGood: string;
  feedbackBad: string;
}

export const DECISION_MISSION_ITEMS: DecisionMissionItem[] = [
  {
    id: 'dm-1',
    tag: 'Kendali Emosi',
    scenario:
      'Komentar kurang menyenangkan muncul di postingan tugas sekolahmu tepat saat kamu sedang lelah sepulang les.',
    options: [
      'Membalas dengan sindiran lebih tajam agar tidak terlihat kalah',
      'Meletakkan ponsel sejenak, menarik napas, lalu memutuskan apakah perlu ditanggapi dengan sopan atau diabaikan',
      'Membuat akun palsu untuk menyerang balik pengirim komentar',
    ],
    correctIndex: 1,
    feedbackGood: 'Tepat! Memberi jeda melindungi kesehatan mentalmu dan mencegah drama tak perlu.',
    feedbackBad: 'Membalas emosi saat lelah hanya memperpanjang konflik dan menguras energimu.',
  },
  {
    id: 'dm-2',
    tag: 'Keputusan Finansial',
    scenario:
      'Saldo uang sakumu tersisa Rp40.000 untuk 3 hari sekolah, sementara teman mengajak patungan jajan viral Rp35.000.',
    options: [
      'Menolak dengan sopan dan menyimpan uang untuk makan serta transportasi sekolah',
      'Ikut patungan lalu berjalan kaki lapar keesokan hari',
      'Meminjam uang diam-diam tanpa rencana mengembalikan',
    ],
    correctIndex: 0,
    feedbackGood: 'Hebat! Kebutuhan pokok selalu menjadi prioritas utama di atas tren sesaat.',
    feedbackBad: 'Mengutamakan keinginan di atas kebutuhan harian bisa menyulitkan aktivitas sekolahmu.',
  },
  {
    id: 'dm-3',
    tag: 'Kesehatan',
    scenario:
      'Menjelang presentasi besar, sahabatmu mengaku tidak tidur semalaman dan ingin meminum dua kaleng minuman berenergi.',
    options: [
      'Menyuruhnya minum lebih banyak agar tidak mengantuk',
      'Menyemangatinya minum air putih, makan bergizi, dan beristirahat cukup setelah presentasi agar tidak membebani tubuh',
      'Ikut begadang supaya terasa kompak',
    ],
    correctIndex: 1,
    feedbackGood: 'Kepedulian yang tepat! Tubuh tetap membutuhkan cairan sehat dan istirahat, bukan kafein berlebih.',
    feedbackBad: 'Minuman berenergi berlebih saat kurang tidur berisiko menimbulkan jantung berdebar dan kelelahan berat.',
  },
  {
    id: 'dm-4',
    tag: 'Relasi Sehat',
    scenario:
      'Dalam pertemanan, salah satu teman mulai melarangmu bergabung dengan kelompok belajar lain.',
    options: [
      'Menuruti larangan itu agar ia tidak marah',
      'Menyampaikan dengan tenang bahwa berteman sehat berarti tetap memberi ruang berkembang dan belajar bersama siapa saja',
      'Menghindari semua orang di kelas tanpa penjelasan',
    ],
    correctIndex: 1,
    feedbackGood: 'Keren! Menjaga batasan asertif menjaga kesehatan ruang sosialmu.',
    feedbackBad: 'Hubungan sehat tidak seharusnya membatasi ruang tumbuh maupun kesempatan belajarmu.',
  },
];

// Bonus Mini-Mission C: Memory Challenge (Term Matching)
export interface MemoryPair {
  id: string;
  term: string;
  definition: string;
}

export const MEMORY_MATCH_PAIRS: MemoryPair[] = [
  {
    id: 'pair-1',
    term: 'PUP',
    definition: 'Program Pendewasaan Usia Perkawinan agar remaja siap sebelum menikah',
  },
  {
    id: 'pair-2',
    term: '1.000 HPK',
    definition: 'Masa emas kehamilan hingga usia 2 tahun untuk cegah stunting',
  },
  {
    id: 'pair-3',
    term: 'Isi Piringku',
    definition: 'Panduan gizi seimbang: pokok, lauk, sayur, dan buah',
  },
  {
    id: 'pair-4',
    term: 'Asertif',
    definition: 'Menyampaikan batasan jujur dan tegas namun tetap sopan',
  },
  {
    id: 'pair-5',
    term: '50 / 30 / 20',
    definition: 'Prinsip bagi kebutuhan, keinginan, dan tabungan di awal',
  },
  {
    id: 'pair-6',
    term: 'PKPR',
    definition: 'Layanan kesehatan ramah remaja di Puskesmas',
  },
];

// Bonus Mini-Mission D: Financial Challenge (Interactive Weekly Budget Simulator)
export interface FinancialScenario {
  id: string;
  title: string;
  story: string;
  allowance: number;
  targets: {
    needsMin: number;
    savingsMin: number;
    wantsMax: number;
    emergencyMin: number;
  };
  tip: string;
}

export const FINANCIAL_SCENARIOS: FinancialScenario[] = [
  {
    id: 'fin-1',
    title: 'Uang Saku Mingguan Pelajar',
    story:
      'Kamu menerima Rp100.000 untuk satu minggu sekolah. Atur pembagian anggaran agar kebutuhan makan & transport aman, ada tabungan, dan tetap punya hiburan wajar.',
    allowance: 100000,
    targets: {
      needsMin: 45,
      savingsMin: 15,
      wantsMax: 30,
      emergencyMin: 5,
    },
    tip: 'Ideal menurut prinsip literasi keuangan: Kebutuhan ~50%, Tabungan + Darurat ≥20%, dan Keinginan ≤30%.',
  },
  {
    id: 'fin-2',
    title: 'Bonus Hadiah Lomba Kreatif',
    story:
      'Kamu memenangkan hadiah Rp200.000! Rencanakan pembagiannya untuk kebutuhan belajar, tabungan target masa depan, dana darurat, dan apresiasi diri yang sehat.',
    allowance: 200000,
    targets: {
      needsMin: 30,
      savingsMin: 30,
      wantsMax: 25,
      emergencyMin: 10,
    },
    tip: 'Saat menerima uang tambahan, perbesar porsi Tabungan dan Dana Darurat sambil menjaga Apresiasi Diri tetap terkendali.',
  },
];

export const ALL_QUEST_BADGES: QuestBadge[] = QUEST_WORLDS.map((w) => w.badge);
