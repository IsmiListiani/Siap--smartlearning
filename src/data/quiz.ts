import { QuizQuestion } from '../types/app';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Modul 1: Kesiapan Kehidupan Berkeluarga (5 soal)
  {
    id: 'q1',
    moduleId: 'modul-1',
    moduleNumber: 1,
    question: 'Apa tujuan utama remaja mempelajari materi kesiapan kehidupan berkeluarga di bangku sekolah?',
    options: [
      'Sebagai ajakan untuk segera menikah sebelum lulus sekolah',
      'Sebagai bekal pengetahuan dan perencanaan masa depan yang matang',
      'Agar bisa menggantikan peran orang tua dalam mencari nafkah',
      'Supaya dapat menentukan pekerjaan hanya berdasarkan tren teman',
    ],
    correctIndex: 1,
    explanation:
      'Materi kesiapan berkeluarga diberikan sebagai pendidikan untuk merancang masa depan secara sadar, bukan untuk mendorong pernikahan di usia sekolah.',
  },
  {
    id: 'q2',
    moduleId: 'modul-1',
    moduleNumber: 1,
    question: 'Menurut UU No. 16 Tahun 2019 di Indonesia, berapa batas usia minimal menikah bagi laki-laki dan perempuan?',
    options: [
      '16 tahun bagi perempuan dan 19 tahun bagi laki-laki',
      '18 tahun bagi keduanya',
      '19 tahun bagi laki-laki dan perempuan',
      '21 tahun bagi laki-laki dan perempuan',
    ],
    correctIndex: 2,
    explanation:
      'UU No. 16 Tahun 2019 menyamakan batas usia minimal menikah secara hukum menjadi 19 tahun bagi perempuan maupun laki-laki.',
  },
  {
    id: 'q3',
    moduleId: 'modul-1',
    moduleNumber: 1,
    question: 'Berapa usia ideal menikah yang direkomendasikan BKKBN dari aspek kematangan kesehatan dan psikologis?',
    options: [
      'Minimal 18 tahun bagi perempuan dan 20 tahun bagi laki-laki',
      'Minimal 21 tahun bagi perempuan dan 25 tahun bagi laki-laki',
      'Minimal 19 tahun bagi perempuan dan 21 tahun bagi laki-laki',
      'Tidak ada rekomendasi usia selama sudah memiliki ponsel sendiri',
    ],
    correctIndex: 1,
    explanation:
      'Dalam program Pendewasaan Usia Perkawinan (PUP), BKKBN merekomendasikan usia ideal minimal 21 tahun bagi perempuan dan 25 tahun bagi laki-laki.',
  },
  {
    id: 'q4',
    moduleId: 'modul-1',
    moduleNumber: 1,
    question: 'Konsep kesiapan berkeluarga pada referensi Siap Nikah (BKKBN & FEMA IPB) mencakup berapa dimensi?',
    options: ['3 dimensi', '5 dimensi', '8 dimensi', '10 dimensi'],
    correctIndex: 3,
    explanation:
      'Siap Nikah menggunakan konsep 10 Dimensi Kesiapan Berkeluarga yang mencakup usia, fisik, finansial, mental, emosional, sosial, moral, interpersonal, intelektual, dan keterampilan hidup.',
  },
  {
    id: 'q5',
    moduleId: 'modul-1',
    moduleNumber: 1,
    question: 'Manakah pernyataan yang paling tepat menggambarkan arti kedewasaan?',
    options: [
      'Sekadar bertambahnya angka usia di kartu identitas',
      'Selalu ingin menang dalam setiap perbedaan pendapat',
      'Mampu menimbang akibat dari pilihan dan bertanggung jawab atas keputusan',
      'Menghindari semua nasihat dari orang tua maupun guru',
    ],
    correctIndex: 2,
    explanation:
      'Kedewasaan ditandai kemampuan berpikir jangka panjang, mengendalikan diri, dan siap menanggung konsekuensi dari keputusan yang diambil.',
  },

  // Modul 2: Kesiapan Diri dan Kesehatan (5 soal)
  {
    id: 'q6',
    moduleId: 'modul-2',
    moduleNumber: 2,
    question: 'Panduan porsi makan seimbang untuk remaja yang dikenalkan Kementerian Kesehatan RI adalah…',
    options: ['Diet tanpa karbohidrat', 'Isi Piringku', 'Puasa seharian setiap hari', 'Mengonsumsi satu jenis makanan saja'],
    correctIndex: 1,
    explanation:
      'Isi Piringku menekankan keseimbangan antara makanan pokok, lauk pauk, sayuran, dan buah-buahan dalam satu porsi makan.',
  },
  {
    id: 'q7',
    moduleId: 'modul-2',
    moduleNumber: 2,
    question: 'Berapa lama durasi tidur ideal yang direkomendasikan bagi remaja setiap malam untuk menjaga konsentrasi?',
    options: ['3–4 jam', '5–6 jam', '7–9 jam', 'Lebih dari 13 jam setiap hari'],
    correctIndex: 2,
    explanation:
      'Tidur sekitar 7–9 jam setiap malam membantu pemulihan fisik, kestabilan emosi, serta daya ingat selama belajar.',
  },
  {
    id: 'q8',
    moduleId: 'modul-2',
    moduleNumber: 2,
    question: 'Mengapa remaja perlu menjaga kebersihan organ reproduksi secara rutin?',
    options: [
      'Hanya untuk mengikuti tren kecantikan di media sosial',
      'Agar tubuh tetap bersih, nyaman, dan terhindar dari risiko infeksi',
      'Karena organ reproduksi tidak memerlukan perawatan saat masa pubertas',
      'Supaya tidak perlu lagi berkonsultasi ke dokter seumur hidup',
    ],
    correctIndex: 1,
    explanation:
      'Menjaga kebersihan diri seperti mengganti pakaian dalam katun bersih serta mengganti pembalut secara berkala membantu mencegah iritasi dan infeksi.',
  },
  {
    id: 'q9',
    moduleId: 'modul-2',
    moduleNumber: 2,
    question: 'Tanda seseorang memiliki kesehatan mental yang baik adalah…',
    options: [
      'Tidak pernah merasakan sedih atau lelah sama sekali',
      'Memendam seluruh masalah agar terlihat kuat di depan teman',
      'Mampu mengenali perasaan, mengelola stres secara positif, dan berani mencari bantuan',
      'Selalu membandingkan pencapaian diri dengan orang lain di internet',
    ],
    correctIndex: 2,
    explanation:
      'Kesehatan mental bukan berarti bebas dari emosi negatif, melainkan kemampuan mengelolanya serta meminta bantuan saat merasa kewalahan.',
  },
  {
    id: 'q10',
    moduleId: 'modul-2',
    moduleNumber: 2,
    question: 'Ke mana remaja sebaiknya berkonsultasi apabila mengalami keluhan kesehatan fisik maupun reproduksi yang menetap?',
    options: [
      'Kolom komentar akun hiburan di media sosial',
      'Teman yang tidak memiliki latar belakang kesehatan',
      'Tenaga kesehatan profesional seperti dokter, bidan, atau layanan PKPR Puskesmas',
      'Situs web anonim tanpa sumber medis jelas',
    ],
    correctIndex: 2,
    explanation:
      'Tenaga kesehatan di fasilitas resmi seperti Puskesmas/PKPR memberikan informasi akurat dan pemeriksaan sesuai kondisi medis masing-masing.',
  },

  // Modul 3: Kematangan Mental dan Emosional (5 soal)
  {
    id: 'q11',
    moduleId: 'modul-3',
    moduleNumber: 3,
    question: 'Langkah pertama yang paling efektif dilakukan saat rasa marah sedang memuncak adalah…',
    options: [
      'Langsung menulis sindiran di media sosial',
      'Memberi jeda sejenak dan mengatur napas sebelum merespons',
      'Menaikkan suara agar lawan bicara segera terdiam',
      'Menyalahkan keadaan tanpa mau mendengar penjelasan',
    ],
    correctIndex: 1,
    explanation:
      'Memberi jeda dan mengatur napas memberi waktu agar pikiran rasional kembali tenang sehingga tidak mengambil tindakan yang disesali.',
  },
  {
    id: 'q12',
    moduleId: 'modul-3',
    moduleNumber: 3,
    question: 'Manakah ciri penyelesaian konflik yang sehat?',
    options: [
      'Mengungkit kesalahan masa lalu untuk menjatuhkan lawan bicara',
      'Menghindari pembicaraan selamanya tanpa kejelasan',
      'Fokus mencari solusi atas masalah sambil saling menghormati',
      'Memaksakan pendapat sendiri dengan ancaman',
    ],
    correctIndex: 2,
    explanation:
      'Konflik sehat diarahkan untuk menyelesaikan persoalan bersama, bukan menyerang pribadi seseorang.',
  },
  {
    id: 'q13',
    moduleId: 'modul-3',
    moduleNumber: 3,
    question: 'Penggunaan pernyataan "Saya merasa…" saat menyampaikan keluhan bertujuan untuk…',
    options: [
      'Menyalahkan pihak lain secara halus',
      'Menceritakan dampak perasaan diri secara jujur tanpa memicu sikap defensif',
      'Menutup kesempatan orang lain untuk berbicara',
      'Membuat suasana diskusi menjadi lebih tegang',
    ],
    correctIndex: 1,
    explanation:
      'Pernyataan berbasis "Saya merasa…" membantu lawan bicara memahami perasaan kita tanpa merasa diserang atau dihakimi.',
  },
  {
    id: 'q14',
    moduleId: 'modul-3',
    moduleNumber: 3,
    question: 'Apa contoh sikap bertanggung jawab setelah melakukan kesalahan?',
    options: [
      'Berpura-pura tidak tahu agar terhindar dari teguran',
      'Menunjuk teman lain sebagai penyebab utama',
      'Mengakui kesalahan dengan jujur dan berusaha memperbaikinya',
      'Menghapus bukti kesalahan lalu menyalahkan situasi',
    ],
    correctIndex: 2,
    explanation:
      'Mengakui kesalahan dan mencari langkah perbaikan merupakan wujud nyata kedewasaan dan integritas diri.',
  },
  {
    id: 'q15',
    moduleId: 'modul-3',
    moduleNumber: 3,
    question: 'Sebelum mengambil keputusan penting, pertimbangan apa yang perlu diutamakan?',
    options: [
      'Apakah keputusan tersebut membuat terlihat keren hari ini',
      'Pilihan yang tersedia beserta dampak jangka pendek dan jangka panjangnya',
      'Dorongan emosi sesaat ketika sedang lelah',
      'Opini acak dari orang yang tidak mengenal situasi kita',
    ],
    correctIndex: 1,
    explanation:
      'Menimbang berbagai opsi dan konsekuensi jangka panjang membantu kita memilih jalan terbaik secara objektif.',
  },

  // Modul 4: Kesiapan Finansial dan Keterampilan Hidup (5 soal)
  {
    id: 'q16',
    moduleId: 'modul-4',
    moduleNumber: 4,
    question: 'Manakah yang termasuk kategori kebutuhan pokok bagi seorang pelajar?',
    options: [
      'Pembelian aksesoris tren terbaru setiap minggu',
      'Makanan bergizi, transportasi sekolah, dan perlengkapan belajar',
      'Top-up item gim daring secara impulsif',
      'Langganan lima layanan hiburan sekaligus',
    ],
    correctIndex: 1,
    explanation:
      'Kebutuhan adalah hal esensial yang menunjang kesehatan dan aktivitas utama seperti belajar serta transportasi.',
  },
  {
    id: 'q17',
    moduleId: 'modul-4',
    moduleNumber: 4,
    question: 'Dalam metode alokasi keuangan sederhana 50/30/20, porsi 20% umumnya diperuntukkan bagi…',
    options: [
      'Hiburan dan jajanan harian',
      'Tabungan dan persiapan dana darurat',
      'Belanja barang viral tanpa rencana',
      'Dipinjamkan seluruhnya tanpa catatan',
    ],
    correctIndex: 1,
    explanation:
      'Alokasi 50/30/20 secara umum membagi 50% kebutuhan, 30% keinginan, dan 20% tabungan atau dana masa depan (fleksibel sesuai kondisi).',
  },
  {
    id: 'q18',
    moduleId: 'modul-4',
    moduleNumber: 4,
    question: 'Kebiasaan menabung yang paling efektif bagi pemula adalah…',
    options: [
      'Menunggu sisa uang di akhir bulan meski tidak pernah tersisa',
      'Menyisihkan jumlah tabungan di awal segera setelah menerima uang',
      'Menabung hanya saat mendapatkan hadiah besar',
      'Meminjam uang agar terlihat memiliki tabungan banyak',
    ],
    correctIndex: 1,
    explanation:
      'Menyisihkan tabungan di awal (pay yourself first) memastikan target tabungan tetap berjalan disiplin.',
  },
  {
    id: 'q19',
    moduleId: 'modul-4',
    moduleNumber: 4,
    question: 'Apa manfaat utama mencatat pengeluaran harian selama minimal satu minggu?',
    options: [
      'Membuat uang otomatis bertambah dua kali lipat',
      'Mengenali pola belanja dan kebocoran kecil yang sering tidak disadari',
      'Menghilangkan kebutuhan akan makanan sehari-hari',
      'Supaya bisa pamer jumlah belanja kepada teman',
    ],
    correctIndex: 1,
    explanation:
      'Catatan pengeluaran membantu kita mengevaluasi ke mana uang pergi dan menyesuaikan prioritas bulan berikutnya.',
  },
  {
    id: 'q20',
    moduleId: 'modul-4',
    moduleNumber: 4,
    question: 'Jika melihat tawaran investasi cepat kaya dengan janji untung besar tanpa risiko, langkah paling bijak adalah…',
    options: [
      'Segera mengirim uang tabungan sebelum kehabisan slot',
      'Mengajak seluruh teman ikut mendaftar',
      'Bersikap waspada dan memverifikasi legalitasnya melalui sumber resmi seperti OJK',
      'Mengambil pinjaman daring ilegal agar modal lebih besar',
    ],
    correctIndex: 2,
    explanation:
      'Tidak ada investasi sah yang menjanjikan untung sangat tinggi tanpa risiko. Cek selalu legalitas lembaga keuangan di kanal resmi OJK.',
  },

  // Modul 5: Komunikasi, Hubungan Sosial, dan Parenting (5 soal)
  {
    id: 'q21',
    moduleId: 'modul-5',
    moduleNumber: 5,
    question: 'Pengertian komunikasi asertif yang paling tepat adalah…',
    options: [
      'Selalu diam dan menuruti semua keinginan orang lain agar tidak ribut',
      'Menyampaikan pendapat dan batasan secara jujur sekaligus tetap menghargai lawan bicara',
      'Memaksakan pendapat dengan suara keras supaya didengar',
      'Menyindir lewat status media sosial agar orang lain menebak maksud kita',
    ],
    correctIndex: 1,
    explanation:
      'Komunikasi asertif menyeimbangkan keterbukaan terhadap diri sendiri dengan rasa hormat kepada orang lain.',
  },
  {
    id: 'q22',
    moduleId: 'modul-5',
    moduleNumber: 5,
    question: 'Manakah indikator hubungan sosial yang sehat?',
    options: [
      'Membatasi teman dekat agar tidak boleh bergaul dengan siapa pun',
      'Rasa saling percaya, menghargai batasan, dan mendukung perkembangan diri',
      'Sering mengejek kekurangan fisik di depan umum',
      'Memaksa salah satu pihak melakukan hal yang membuatnya tidak nyaman',
    ],
    correctIndex: 1,
    explanation:
      'Hubungan sehat selalu memberikan rasa aman, saling menghargai ruang pribadi, dan mendorong pertumbuhan positif.',
  },
  {
    id: 'q23',
    moduleId: 'modul-5',
    moduleNumber: 5,
    question: 'Siapa yang memikul tanggung jawab menjaga keharmonisan dan kebersihan di dalam keluarga?',
    options: [
      'Hanya satu orang anggota keluarga saja',
      'Hanya anggota keluarga yang paling muda',
      'Seluruh anggota keluarga melalui kerja sama dan pembagian peran yang adil',
      'Tetangga di sekitar lingkungan rumah',
    ],
    correctIndex: 2,
    explanation:
      'Keluarga harmonis dibangun bersama seperti tim, di mana setiap anggota mengambil peran sesuai kemampuan dan usianya.',
  },
  {
    id: 'q24',
    moduleId: 'modul-5',
    moduleNumber: 5,
    question: 'Prinsip utama pola asuh positif (positive parenting) adalah…',
    options: [
      'Menerapkan kasih sayang, komunikasi hangat, keteladanan, dan disiplin tanpa kekerasan',
      'Membiarkan anak tanpa arahan atau aturan sama sekali',
      'Mengandalkan ancaman dan bentakan agar anak patuh',
      'Membandingkan prestasi anak setiap hari dengan anak orang lain',
    ],
    correctIndex: 0,
    explanation:
      'Pengasuhan positif memadukan kehangatan kasih sayang dan batasan jelas tanpa kekerasan fisik maupun verbal.',
  },
  {
    id: 'q25',
    moduleId: 'modul-5',
    moduleNumber: 5,
    question: 'Periode 1.000 Hari Pertama Kehidupan (1.000 HPK) mencakup rentang waktu…',
    options: [
      'Sejak anak masuk sekolah dasar hingga kelas tiga',
      'Sejak awal masa kehamilan hingga anak berusia 2 tahun',
      'Sejak anak berusia 5 tahun hingga 8 tahun',
      'Selama masa sekolah menengah pertama saja',
    ],
    correctIndex: 1,
    explanation:
      '1.000 HPK terdiri atas sekitar 270 hari selama kehamilan dan 730 hari pertama setelah lahir (usia 0–2 tahun), masa emas pencegahan stunting.',
  },
];
