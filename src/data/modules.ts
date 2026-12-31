import { LearningModule } from '../types/app';

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: 'modul-1',
    number: 1,
    title: 'Mengenal Kesiapan Kehidupan Berkeluarga',
    shortTitle: 'Kesiapan Berkeluarga',
    description:
      'Memahami arti keluarga sebagai ruang bertumbuh, pentingnya pendidikan serta kematangan usia, dan alasan mengapa masa depan perlu direncanakan sejak dini.',
    estimatedRead: '6 menit baca',
    image: '/src/assets/images/module_1_family_1798642646879.jpg',
    imageAlt:
      'Ilustrasi langkah membangun pondasi keluarga harmonis melalui pendidikan, kedewasaan, rumah, dan dukungan sosial',
    accentColor: '#2563EB',
    objectives: [
      'Menjelaskan pengertian keluarga dan perannya dalam kehidupan individu maupun masyarakat.',
      'Memahami pentingnya menyelesaikan pendidikan serta mematangkan diri sebelum mengambil keputusan besar.',
      'Mengenali gambaran umum 10 dimensi kesiapan berkeluarga dari referensi Siap Nikah dan BKKBN.',
      'Menyusun cara pandang bahwa persiapan keluarga adalah bagian dari perencanaan masa depan, bukan ajakan menikah dini.',
    ],
    sections: [
      {
        heading: 'Apa Itu Kehidupan Berkeluarga?',
        paragraphs: [
          'Keluarga adalah unit terkecil dalam masyarakat sekaligus tempat pertama seseorang belajar nilai kasih sayang, tanggung jawab, sopan santun, dan kerja sama. Di dalam keluarga yang sehat, setiap anggota merasa aman untuk bertumbuh, berpendapat, dan saling mendukung.',
          'Mempelajari kehidupan berkeluarga saat masih remaja bukan berarti harus segera menikah di usia sekolah. Sebaliknya, pengetahuan ini menjadi bekal agar kamu mampu merancang masa depan secara sadar, rasional, dan bertanggung jawab.',
        ],
      },
      {
        heading: 'Mengapa Masa Depan Perlu Dipersiapkan?',
        paragraphs: [
          'Setiap keputusan besar dalam hidup—seperti memilih jurusan kuliah, pekerjaan, hingga kelak membangun rumah tangga—membutuhkan kesiapan yang matang. Ketika seseorang mengambil keputusan hanya karena dorongan sesaat atau tekanan lingkungan, risiko menghadapi kesulitan jangka panjang menjadi lebih besar.',
          'Melalui program Pendewasaan Usia Perkawinan (PUP), remaja diajak untuk fokus menyelesaikan pendidikan, mengasah keterampilan hidup, membangun kemandirian, dan menjaga kesehatan hingga benar-benar siap secara fisik, mental, serta sosial.',
        ],
        bullets: [
          'Berdasarkan Undang-Undang Perkawinan di Indonesia (UU No. 16 Tahun 2019), batas usia minimal menikah adalah 19 tahun bagi laki-laki maupun perempuan.',
          'Dari sudut pandang kesiapan kesehatan dan kematangan diri, BKKBN menganjurkan usia ideal menikah minimal 21 tahun bagi perempuan dan 25 tahun bagi laki-laki.',
          'Pendidikan yang tuntas membantu membuka peluang karier yang lebih baik dan pola pikir yang lebih matang dalam memecahkan masalah.',
        ],
      },
      {
        heading: 'Tujuan Membangun Keluarga yang Harmonis',
        paragraphs: [
          'Keluarga yang harmonis tidak terbentuk karena keberuntungan semata, melainkan karena usaha sadar untuk saling menghargai, berkomunikasi secara jujur, dan berbagi tanggung jawab. Keluarga yang berkualitas memiliki kemampuan memenuhi kebutuhan fisik, emosional, pendidikan, serta sosial seluruh anggotanya.',
        ],
        callout: {
          title: 'Gambaran 10 Dimensi Kesiapan Berkeluarga',
          body: 'Merujuk pada konsep Siap Nikah (kolaborasi BKKBN dan FEMA IPB), kesiapan berkeluarga mencakup sepuluh aspek yang saling berkaitan: kesiapan usia, fisik, finansial, mental, emosional, sosial, moral, interpersonal, intelektual, dan keterampilan hidup (life skills).',
        },
      },
      {
        heading: 'Pendidikan dan Kedewasaan Sebelum Keputusan Besar',
        paragraphs: [
          'Kedewasaan bukan hanya soal bertambahnya angka usia. Seseorang yang dewasa mampu menimbang akibat dari setiap pilihan, mengenali batas kemampuan diri, serta siap menanggung konsekuensi dengan sikap tenang. Karena itu, masa remaja adalah waktu terbaik untuk memperbanyak belajar, berkarya, berorganisasi, dan membangun kebiasaan positif.',
        ],
      },
    ],
    examples: [
      {
        situation:
          'Seorang siswa kelas 12 diminta menentukan pilihan antara mengikuti tren teman atau fokus mengejar rencana studi dan karier sendiri.',
        response:
          'Ia berdiskusi dengan orang tua serta guru BK, mengevaluasi minat dan kemampuannya, lalu menetapkan target pendidikan lima tahun ke depan.',
        lesson:
          'Keputusan besar sebaiknya didasari perencanaan matang dan pertimbangan jangka panjang, bukan ikut-ikutan.',
      },
      {
        situation:
          'Di lingkungan sekitar muncul anggapan bahwa pendidikan tinggi tidak penting jika kelak ingin berkeluarga.',
        response:
          'Kamu memahami bahwa pendidikan melatih cara berpikir kritis, literasi kesehatan, kemampuan finansial, dan kualitas pengasuhan di masa depan.',
        lesson:
          'Pendidikan justru memperkuat pondasi kemandirian pribadi dan ketahanan keluarga kelak.',
      },
    ],
    summary: [
      'Belajar tentang kesiapan berkeluarga adalah bekal masa depan untuk remaja, bukan ajakan menikah pada usia sekolah.',
      'Batas usia minimal hukum menikah di Indonesia adalah 19 tahun, sedangkan rekomendasi usia ideal BKKBN adalah minimal 21 tahun (perempuan) dan 25 tahun (laki-laki).',
      'Kesiapan mencakup banyak aspek sekaligus—bukan hanya usia, tetapi juga fisik, mental, emosional, finansial, sosial, moral, intelektual, interpersonal, dan keterampilan hidup.',
      'Menyelesaikan pendidikan dan melatih kedewasaan merupakan investasi penting sebelum mengambil keputusan besar.',
    ],
    sources: [
      {
        label: 'Konsep 10 Dimensi Kesiapan Berkeluarga',
        organization: 'Siap Nikah (BKKBN & FEMA IPB)',
        url: 'https://siapnikah.org/',
      },
      {
        label: 'Program Pendewasaan Usia Perkawinan (PUP)',
        organization: 'Kemendukbangga / BKKBN',
        url: 'https://www.bkkbn.go.id/',
      },
    ],
  },
  {
    id: 'modul-2',
    number: 2,
    title: 'Kesiapan Diri dan Kesehatan',
    shortTitle: 'Diri & Kesehatan',
    description:
      'Menjaga tubuh tetap bugar, memahami kesehatan mental secara jujur, menerapkan pola hidup sehat, serta mengenal kesehatan reproduksi secara ilmiah dan sopan.',
    estimatedRead: '7 menit baca',
    image: '/src/assets/images/module_2_health_1798642645423.jpg',
    imageAlt:
      'Ilustrasi remaja berolahraga dengan gizi seimbang, hidrasi cukup, dan simbol perlindungan kesehatan ilmiah',
    accentColor: '#0284C7',
    objectives: [
      'Menerapkan kebiasaan dasar menjaga kesehatan fisik dan pola hidup sehat sehari-hari.',
      'Memahami bahwa kesehatan mental sama pentingnya dengan kesehatan fisik.',
      'Mengenal dasar kesehatan reproduksi remaja secara ilmiah, bersih, dan bertanggung jawab.',
      'Mengetahui kapan dan bagaimana berkonsultasi dengan tenaga kesehatan terpercaya.',
    ],
    sections: [
      {
        heading: 'Menjaga Kesehatan Fisik Sejak Remaja',
        paragraphs: [
          'Kesehatan fisik adalah modal utama untuk belajar, berkarya, dan meraih cita-cita. Pada masa remaja, tubuh sedang mengalami pertumbuhan pesat sehingga membutuhkan asupan nutrisi seimbang, istirahat cukup, serta aktivitas fisik teratur.',
          'Kebiasaan kecil yang dilakukan secara konsisten akan membawa dampak besar hingga usia dewasa. Misalnya, mengurangi minuman tinggi gula, membiasakan sarapan bergizi, serta berolahraga ringan seperti berjalan kaki, bersepeda, atau peregangan setiap hari.',
        ],
        bullets: [
          'Konsumsi gizi seimbang mengacu pada panduan Isi Piringku: makanan pokok, lauk pauk, sayuran, dan buah-buahan.',
          'Penuhi kebutuhan air putih harian dan usahakan tidur cukup 7–9 jam setiap malam untuk mendukung konsentrasi belajar.',
          'Lakukan aktivitas fisik minimal 30 menit sehari serta hindari rokok dan zat berbahaya.',
        ],
      },
      {
        heading: 'Mengenal Kesehatan Mental',
        paragraphs: [
          'Kesehatan mental bukan berarti tidak pernah merasa sedih, lelah, atau khawatir. Seseorang yang sehat secara mental mampu mengenali kondisi dirinya, mengelola tekanan sehari-hari secara positif, tetap produktif, serta berani meminta bantuan ketika merasa kewalahan.',
          'Menjaga keseimbangan waktu belajar, istirahat, hobi, dan penggunaan media sosial membantu mengurangi stres berlebih maupun kebiasaan membandingkan diri dengan orang lain.',
        ],
      },
      {
        heading: 'Pengenalan Kesehatan Reproduksi secara Ilmiah',
        paragraphs: [
          'Kesehatan reproduksi adalah keadaan sejahtera secara fisik, mental, dan sosial yang berkaitan dengan sistem serta fungsi reproduksi—bukan sekadar bebas dari penyakit. Memahaminya sejak remaja secara ilmiah membantu kamu merawat kebersihan diri, memahami perubahan tubuh saat pubertas, dan melindungi diri dari informasi keliru.',
        ],
        bullets: [
          'Menjaga kebersihan organ reproduksi dengan mengganti pakaian dalam berbahan katun yang menyerap keringat secara rutin dan mengeringkan area tubuh dengan bersih.',
          'Pada remaja putri, penting menjaga kebersihan selama menstruasi dengan mengganti pembalut secara berkala setiap 4–6 jam.',
          'Menghindari perilaku berisiko dan selalu mencari informasi kesehatan dari sumber ilmiah yang kredibel, bukan dari mitos.',
        ],
      },
      {
        heading: 'Pentingnya Konsultasi kepada Tenaga Kesehatan',
        paragraphs: [
          'Tidak semua keluhan fisik maupun mental dapat diselesaikan hanya dengan membaca komentar di media sosial. Apabila mengalami keluhan kesehatan yang menetap, perubahan suasana hati berat, atau kebingungan seputar masa pubertas, berkonsultasilah dengan dokter, bidan, perawat, psikolog, atau layanan kesehatan remaja di Puskesmas terdekat.',
        ],
        callout: {
          title: 'Layanan Resmi Ramah Remaja',
          body: 'Di Indonesia, remaja dapat mengakses edukasi dan konsultasi di PKPR (Pelayanan Kesehatan Peduli Remaja) di Puskesmas, serta fasilitas konseling sebaya seperti PIK-R (Pusat Informasi dan Konseling Remaja) yang didukung BKKBN.',
        },
      },
    ],
    examples: [
      {
        situation:
          'Menjelang ujian sekolah, seorang siswa sering begadang hingga dini hari dan merasa cepat pusing serta mudah tersinggung.',
        response:
          'Ia menyusun ulang jadwal belajar sore hari, membatasi layar ponsel sebelum tidur, dan minum cukup air putih.',
        lesson:
          'Istirahat yang cukup langsung memengaruhi daya ingat, kestabilan emosi, dan kebugaran tubuh.',
      },
      {
        situation:
          'Remaja menemukan tips kesehatan reproduksi ekstrem di media sosial tanpa dasar medis.',
        response:
          'Ia memverifikasi informasi tersebut melalui laman resmi Kementerian Kesehatan, buku edukasi, atau bertanya kepada tenaga kesehatan.',
        lesson:
          'Informasi kesehatan harus selalu dicek keakuratannya agar tidak membahayakan tubuh sendiri.',
      },
    ],
    summary: [
      'Kesehatan fisik dibangun dari gizi seimbang, olahraga teratur, hidrasi cukup, tidur berkualitas, dan menjauhi zat berbahaya.',
      'Kesehatan mental memungkinkan kita mengelola stres dengan wajar dan meminta bantuan di saat tepat.',
      'Kesehatan reproduksi mencakup kebersihan diri dan pemahaman ilmiah atas perubahan pubertas, bebas dari mitos.',
      'Tenaga kesehatan di Puskesmas/PKPR dan konselor terpercaya merupakan rujukan terbaik untuk konsultasi.',
    ],
    sources: [
      {
        label: 'Kesiapan Fisik & Kesehatan Reproduksi',
        organization: 'Siap Nikah (BKKBN & FEMA IPB)',
        url: 'https://siapnikah.org/',
      },
      {
        label: 'Edukasi Gizi, Isi Piringku & Kesehatan Remaja',
        organization: 'Ayo Sehat – Kementerian Kesehatan RI',
        url: 'https://ayosehat.kemkes.go.id/',
      },
    ],
  },
  {
    id: 'modul-3',
    number: 3,
    title: 'Kematangan Mental dan Emosional',
    shortTitle: 'Mental & Emosional',
    description:
      'Belajar mengenali emosi secara sehat, membangun kedewasaan diri, menyelesaikan konflik tanpa kekerasan, menumbuhkan tanggung jawab, dan mengambil keputusan bijak.',
    estimatedRead: '6 menit baca',
    image: '/src/assets/images/module_3_emotion_1798642646454.jpg',
    imageAlt:
      'Ilustrasi ketenangan batin, timbangan keseimbangan emosi, dan kompas pengambilan keputusan bijak',
    accentColor: '#6D28D9',
    objectives: [
      'Mengenali ragam emosi dasar dan membedakan perasaan dengan perilaku reaktif.',
      'Menerapkan teknik sederhana untuk meredakan amarah, cemas, atau kecewa.',
      'Memahami langkah penyelesaian konflik secara tenang dan saling menghormati.',
      'Mengembangkan rasa tanggung jawab serta pola pikir sistematis saat mengambil keputusan.',
    ],
    sections: [
      {
        heading: 'Mengenali dan Mengelola Emosi',
        paragraphs: [
          'Semua emosi—baik senang, marah, takut, sedih, maupun kecewa—adalah sinyal alami manusia. Yang menentukan apakah emosi berdampak positif atau merugikan bukanlah rasa itu sendiri, melainkan bagaimana kita mengekspresikannya.',
          'Saat emosi sedang memuncak, berikan jeda sebelum bereaksi. Teknik sederhana seperti menarik napas perlahan, menghitung dalam hati, menulis jurnal, atau berdiskusi dengan orang yang dipercaya membantu otak rasional kembali bekerja.',
        ],
        bullets: [
          'Kenali nama perasaanmu: apakah sebenarnya sedang marah, lelah, merasa tidak dihargai, atau cemas?',
          'Berikan jeda 10–30 detik atau ambil waktu menenangkan diri sebelum membalas pesan atau ucapan yang memicu emosi.',
          'Salurkan emosi secara aman melalui aktivitas fisik, seni, menulis, atau berbicara jujur dengan tenang.',
        ],
      },
      {
        heading: 'Mengembangkan Kedewasaan Diri',
        paragraphs: [
          'Kedewasaan emosional terlihat dari kemampuan menerima kritik secara terbuka, mengakui kesalahan tanpa menyalahkan orang lain, dan memahami bahwa setiap orang memiliki sudut pandang berbeda. Kedewasaan tumbuh melalui latihan sehari-hari dan refleksi diri.',
        ],
      },
      {
        heading: 'Menghadapi Konflik secara Sehat',
        paragraphs: [
          'Perbedaan pendapat dengan teman, saudara, atau anggota keluarga adalah hal wajar. Konflik menjadi tidak sehat ketika diselesaikan dengan teriakan, hinaan, diam berkepanjangan tanpa kejelasan, atau kekerasan. Sebaliknya, konflik sehat berfokus pada mencari solusi atas masalah, bukan menjatuhkan pribadi seseorang.',
        ],
        callout: {
          title: 'Prinsip Dasar Mengelola Konflik',
          body: 'Tunggu hingga suasana hati mereda, dengarkan sudut pandang pihak lain tanpa memotong pembicaraan, sampaikan perasaan menggunakan sudut pandang diri ("Saya merasa…"), lalu sepakati solusi yang adil bagi kedua belah pihak.',
        },
      },
      {
        heading: 'Tanggung Jawab dan Pengambilan Keputusan Bijak',
        paragraphs: [
          'Mengambil keputusan secara bijak berarti tidak hanya mengikuti keinginan jangka pendek. Biasakan menanyakan empat hal sederhana: apa masalah sebenarnya, pilihan apa saja yang tersedia, apa dampak jangka pendek dan jangka panjangnya, serta apakah keputusan ini sesuai dengan nilai kebaikan yang saya pegang.',
        ],
      },
    ],
    examples: [
      {
        situation:
          'Kelompok tugas sekolah mengalami keterlambatan karena satu anggota belum menyelesaikan bagiannya sehingga membuatmu kesal.',
        response:
          'Alih-alih menyindir di grup kelas, kamu mengambil napas, lalu mengajak anggota tersebut berbicara secara pribadi untuk mengetahui kendalanya dan membagi ulang tugas secara jelas.',
        lesson:
          'Mengelola emosi mencegah masalah kecil berubah menjadi permusuhan dan mempercepat solusi.',
      },
      {
        situation:
          'Kamu tidak sengaja merusak barang pinjaman teman.',
        response:
          'Kamu segera memberi tahu dengan jujur, meminta maaf tanpa mencari alasan, dan berusaha memperbaikinya atau menggantinya sesuai kemampuan.',
        lesson:
          'Mengakui kesalahan adalah tanda keberanian sekaligus pondasi kepercayaan jangka panjang.',
      },
    ],
    summary: [
      'Setiap emosi itu wajar; kuncinya adalah memberi jeda agar tidak bereaksi secara merugikan.',
      'Kedewasaan diri tumbuh dari keterbukaan terhadap masukan, refleksi, dan keberanian mengakui kesalahan.',
      'Konflik sehat diselesaikan dengan fokus pada masalah dan solusi bersama, bukan saling menyalahkan.',
      'Keputusan bijak mempertimbangkan pilihan yang ada serta dampak jangka panjangnya.',
    ],
    sources: [
      {
        label: 'Kesiapan Mental, Emosional & Pengelolaan Konflik',
        organization: 'Siap Nikah (BKKBN & FEMA IPB)',
        url: 'https://siapnikah.org/',
      },
      {
        label: 'Panduan Kesehatan Jiwa & Pengelolaan Stres Remaja',
        organization: 'Kementerian Kesehatan RI',
        url: 'https://ayosehat.kemkes.go.id/',
      },
    ],
  },
  {
    id: 'modul-4',
    number: 4,
    title: 'Kesiapan Finansial dan Keterampilan Hidup',
    shortTitle: 'Finansial & Life Skills',
    description:
      'Membangun literasi keuangan sejak bangku sekolah, menyusun anggaran sederhana, membedakan kebutuhan dan keinginan, serta menguasai keterampilan hidup sehari-hari.',
    estimatedRead: '7 menit baca',
    image: '/src/assets/images/module_4_finance_1798642647761.jpg',
    imageAlt:
      'Ilustrasi literasi keuangan remaja, tabungan, catatan anggaran, dompet, dan grafik perencanaan prioritas',
    accentColor: '#1D4ED8',
    objectives: [
      'Memahami dasar literasi keuangan serta perbedaan kebutuhan dan keinginan.',
      'Menyusun pencatatan pemasukan dan pengeluaran sederhana menggunakan prinsip alokasi.',
      'Membangun kebiasaan menabung serta mengenali risiko transaksi digital yang tidak aman.',
      'Menghubungkan pengelolaan uang dengan keterampilan hidup sehari-hari seperti manajemen waktu dan kemandirian.',
    ],
    sections: [
      {
        heading: 'Mengenal Literasi Keuangan sejak Dini',
        paragraphs: [
          'Literasi keuangan adalah pengetahuan dan keterampilan mengelola uang agar bermanfaat bagi kehidupan sekarang maupun masa depan. Remaja yang terbiasa mengatur uang saku dengan sadar akan jauh lebih siap mengelola penghasilan sendiri ketika sudah dewasa dan bekerja.',
        ],
      },
      {
        heading: 'Membedakan Kebutuhan dan Keinginan',
        paragraphs: [
          'Langkah pertama perencanaan keuangan adalah mampu membedakan mana kebutuhan dan mana keinginan. Kebutuhan adalah hal pokok yang harus dipenuhi agar aktivitas berjalan dengan baik, seperti makan, transportasi sekolah, alat tulis, atau kuota belajar. Keinginan adalah hal tambahan yang menyenangkan tetapi masih dapat ditunda, seperti jajanan viral, aksesori tren, atau item gim.',
        ],
        callout: {
          title: 'Contoh Sederhana Aturan Alokasi 50 / 30 / 20',
          body: 'Sebagai latihan awal, setiap pemasukan (uang saku atau hasil usaha sampingan) dapat dibagi fleksibel: sekitar 50% untuk kebutuhan utama, 30% untuk keinginan atau hiburan terukur, dan 20% disisihkan di awal untuk tabungan atau dana darurat. Persentase ini boleh disesuaikan dengan kondisi masing-masing.',
        },
      },
      {
        heading: 'Mengelola Pemasukan, Pengeluaran, dan Kebiasaan Menabung',
        paragraphs: [
          'Kebiasaan kecil seperti mencatat pengeluaran harian selama satu minggu saja sering membuka mata tentang adanya pengeluaran kecil berulang yang sebenarnya tidak terlalu penting. Usahakan menyisihkan tabungan terlebih dahulu saat menerima uang, bukan menunggu sisa di akhir bulan.',
        ],
        bullets: [
          'Tetapkan tujuan menabung yang jelas, misalnya membeli buku belajar, perlengkapan sekolah, atau dana darurat.',
          'Terapkan jeda tunggu 24–72 jam sebelum membeli barang non-esensial agar terhindar dari belanja impulsif.',
          'Waspadai penawaran cepat kaya, judi daring, atau pinjaman daring ilegal yang dapat merusak masa depan finansial.',
        ],
      },
      {
        heading: 'Keterampilan Hidup Sehari-hari (Life Skills)',
        paragraphs: [
          'Kesiapan finansial berjalan beriringan dengan keterampilan hidup dasar. Mampu merapikan kamar, memasak makanan sederhana yang bergizi, mencuci pakaian sendiri, mengatur jadwal waktu, serta berkomunikasi sopan adalah modal kemandirian yang sangat berguna saat merantau, kuliah, maupun kelak mengelola rumah tangga.',
        ],
      },
    ],
    examples: [
      {
        situation:
          'Kamu menerima uang saku mingguan Rp100.000 dan ingin membeli sepatu olahraga baru dalam beberapa bulan mendatang.',
        response:
          'Kamu menyisihkan Rp20.000 di hari pertama ke celengan atau rekening pelajar, mengalokasikan Rp50.000 untuk makan dan transportasi, serta membatasi jajan hiburan maksimal Rp30.000.',
        lesson:
          'Menabung di awal dan membatasi pos keinginan membuat tujuan finansial lebih realistis tercapai.',
      },
      {
        situation:
          'Sebuah akun media sosial menawarkan keuntungan berlipat dalam semalam jika mentransfer uang.',
        response:
          'Kamu menolaknya karena memahami prinsip dasar keamanan finansial: imbal hasil tinggi tanpa risiko tidak masuk akal dan harus selalu dicek legalitasnya melalui OJK.',
        lesson:
          'Kewaspadaan terhadap jebakan keuangan digital melindungi hasil kerja kerasmu.',
      },
    ],
    summary: [
      'Literasi keuangan melatih kebiasaan bijak sejak masa sekolah sebelum mengelola penghasilan besar.',
      'Selalu dahulukan kebutuhan pokok daripada keinginan yang bersifat sementara.',
      'Catat pemasukan dan pengeluaran sederhana serta sisihkan tabungan di awal.',
      'Kemandirian sehari-hari seperti manajemen waktu dan pekerjaan rumah tangga melengkapi kesiapan masa depan.',
    ],
    sources: [
      {
        label: 'Kesiapan Finansial & Perencanaan Rumah Tangga',
        organization: 'Siap Nikah (BKKBN & FEMA IPB)',
        url: 'https://siapnikah.org/',
      },
      {
        label: 'Panduan Literasi Keuangan Pelajar & Keamanan Digital',
        organization: 'SikapiUangmu – Otoritas Jasa Keuangan (OJK)',
        url: 'https://sikapiuangmu.ojk.go.id/',
      },
    ],
  },
  {
    id: 'modul-5',
    number: 5,
    title: 'Komunikasi, Hubungan Sosial, dan Parenting',
    shortTitle: 'Komunikasi & Parenting',
    description:
      'Membangun komunikasi asertif yang saling menghargai, menjaga relasi sosial yang sehat, mengenali tanda hubungan tidak sehat, dan mengenal dasar pola asuh positif.',
    estimatedRead: '7 menit baca',
    image: '/src/assets/images/module_5_communication_1798642646768.jpg',
    imageAlt:
      'Ilustrasi dialog terbuka dan saling menghormati antaranggota keluarga serta orang tua yang mendengarkan anak',
    accentColor: '#5B21B6',
    objectives: [
      'Mempraktikkan komunikasi asertif yang jujur, santun, dan saling menghargai.',
      'Membedakan ciri hubungan sosial yang sehat dengan hubungan yang tidak sehat.',
      'Memahami pembagian peran dan tanggung jawab yang setara di dalam keluarga.',
      'Mengenal prinsip dasar pola asuh positif dan pentingnya 1.000 Hari Pertama Kehidupan (1.000 HPK).',
    ],
    sections: [
      {
        heading: 'Komunikasi yang Baik dan Saling Menghargai',
        paragraphs: [
          'Komunikasi bukan hanya berbicara, melainkan juga kemampuan mendengarkan secara penuh perhatian. Salah satu gaya komunikasi paling sehat adalah komunikasi asertif: menyampaikan pikiran, perasaan, dan batasan diri dengan jujur namun tetap menghormati orang lain.',
          'Gunakan kalimat yang berfokus pada perasaan pribadi ("Saya merasa kurang nyaman ketika…") dibanding menuduh secara langsung ("Kamu selalu…"). Cara ini mengurangi sikap defensif dan membuka ruang dialog.',
        ],
      },
      {
        heading: 'Hubungan Sehat vs Hubungan Tidak Sehat',
        paragraphs: [
          'Dalam pertemanan, lingkungan sekolah, maupun relasi sosial apa pun, hubungan yang sehat membuat kedua pihak merasa aman, dihargai, dan tetap bisa berkembang menjadi versi terbaik dirinya. Sebaliknya, hubungan yang tidak sehat ditandai oleh rasa takut, tekanan, atau kehilangan kebebasan pribadi.',
        ],
        bullets: [
          'Ciri hubungan sehat: adanya rasa saling percaya, keterbukaan berdiskusi, menghormati batasan pribadi, dan dukungan untuk meraih pendidikan maupun cita-cita.',
          'Ciri hubungan tidak sehat: sering mengontrol gerak-gerik atau pertemanan, merendahkan perasaan, mengancam, memaksa melakukan hal yang tidak nyaman, atau melakukan kekerasan verbal maupun fisik.',
          'Jika mengalami tekanan atau perlakuan tidak sehat, segera bercerita kepada orang tua, guru BK, wali terpercaya, atau layanan pendampingan resmi.',
        ],
      },
      {
        heading: 'Tanggung Jawab Bersama dalam Keluarga',
        paragraphs: [
          'Rumah tangga yang harmonis berjalan seperti sebuah tim. Seluruh anggota keluarga memiliki peran dan tanggung jawab yang saling melengkapi—termasuk menjaga kebersihan rumah, mengatur kebutuhan, saling merawat saat sakit, serta mengambil keputusan bersama secara musyawarah.',
        ],
      },
      {
        heading: 'Pengenalan Dasar Pola Asuh dan Tumbuh Kembang Anak',
        paragraphs: [
          'Pengasuhan positif (positive parenting) menekankan kasih sayang, keteladanan, komunikasi hangat, dan disiplin yang mendidik tanpa kekerasan. Tujuannya adalah menumbuhkan rasa aman, kepercayaan diri, serta karakter baik pada anak.',
        ],
        callout: {
          title: 'Mengenal 1.000 Hari Pertama Kehidupan (1.000 HPK)',
          body: 'Periode 1.000 HPK—sejak awal masa kehamilan (sekitar 270 hari) hingga anak berusia 2 tahun (730 hari)—merupakan masa emas tumbuh kembang otak dan fisik. Gizi yang cukup, stimulasi kasih sayang, dan perawatan kesehatan pada fase ini menjadi kunci utama pencegahan stunting bagi generasi masa depan.',
        },
      },
    ],
    examples: [
      {
        situation:
          'Seorang teman mengajakmu membolos sekolah dan menyindir jika kamu menolak.',
        response:
          'Dengan tenang namun tegas kamu berkata, "Terima kasih sudah mengajak, tetapi saya memilih tetap masuk kelas karena ada materi penting hari ini."',
        lesson:
          'Komunikasi asertif menjaga batasan diri tanpa perlu berkata kasar atau merasa bersalah.',
      },
      {
        situation:
          'Di rumah terjadi pembagian tugas menjaga kebersihan agar tidak membebani satu orang saja.',
        response:
          'Seluruh anggota keluarga berdiskusi menyusun jadwal sesuai usia dan kesibukan masing-masing.',
        lesson:
          'Kerja sama tim yang adil menumbuhkan rasa memiliki dan keharmonisan keluarga.',
      },
    ],
    summary: [
      'Komunikasi asertif memadukan kejujuran menyampaikan perasaan dengan sikap saling menghormati.',
      'Hubungan sehat selalu menghargai batasan, kepercayaan, dan ruang berkembang masing-masing individu.',
      'Tanggung jawab keluarga dijalankan bersama sebagai tim, bukan dibebankan pada satu pihak.',
      'Pola asuh positif dan perhatian sejak 1.000 HPK berperan besar dalam tumbuh kembang anak dan pencegahan stunting.',
    ],
    sources: [
      {
        label: 'Komunikasi, Relasi Sehat & Kesiapan Pengasuhan',
        organization: 'Siap Nikah (BKKBN & FEMA IPB)',
        url: 'https://siapnikah.org/',
      },
      {
        label: 'Bina Keluarga Balita & Edukasi 1.000 HPK',
        organization: 'Kemendukbangga / BKKBN',
        url: 'https://www.bkkbn.go.id/',
      },
    ],
  },
];
