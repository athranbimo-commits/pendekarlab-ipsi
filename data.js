// Data Spesialisasi 5 Kategori IPSI & Tokoh Inspirasi Pencak Silat

window.SILAT_DATA = {
  categories: {
    tanding: {
      id: 'tanding',
      name: 'Fighter / Tanding',
      shortName: 'Tanding',
      tagline: 'Kategori Laga — Duel 3 Babak Penuh Strategi, Kecepatan & Bantingan',
      description:
        'Kategori Tanding mempertemukan dua pesilat dalam 3 babak (masing-masing 2 menit bersih). Penilaian berfokus pada serangan masuk ke bidang sasaran (togok), teknik jatuhan (bantingan/guntingan), serta kepatuhan pada aturan IPSI terbaru.',
      scoring: [
        'Pukulan masuk ke sasaran sah: 1 Poin',
        'Tendangan masuk ke sasaran sah: 2 Poin',
        'Jatuhan sah (bantingan / guntingan / sapuan): 3 Poin',
        'Pelanggaran ringan/sedang/berat: Teguran hingga Peringatan (-1 s.d. -10 poin)'
      ],
      keyFocus: [
        'Footwork & Pola Langkah 8 Penjuru Mata Angin',
        'Kombinasi Pukulan-Tendangan (Sabit, Lurus, T) dengan recovery cepat',
        'Teknik Tangkapan Tendangan & Bantingan Aman (1-2 detik eksekusi)',
        'Daya tahan anaerobik (HIIT 3 ronde x 2 menit dengan jeda 1 menit)',
        'Pertahanan rapat: elakan, tangkisan, dan antisipasi guntingan'
      ],
      sessions: [
        {
          title: 'Kecepatan Langkah & Kombinasi Serangan',
          type: 'Teknik & Taktik',
          drills: [
            'Shadow boxing pola langkah 8 penjuru (3 x 3 menit)',
            'Drill pad: Pukulan lurus + Tendangan Sabit + Cekik/Hindar (5 set x 10 repetisi/sisi)',
            'Reaksi peluit: Ledakan tendangan T dan tendangan samping cepat'
          ]
        },
        {
          title: 'Daya Tahan Anaerobik & Fisik Laga',
          type: 'Fisik Spesifik',
          drills: [
            'Interval sprint 30 detik kerja / 30 detik istirahat (8 set)',
            'Plyometric box jump & agility ladder untuk ledakan kuda-kuda',
            'Core & grip strength (plank variasi, medicine ball slam) untuk kekuatan bantingan'
          ]
        },
        {
          title: 'Teknik Bantingan, Sapuan & Guntingan',
          type: 'Teknik Jatuhan',
          drills: [
            'Drill tangkapan tendangan sabit lalu sapuan/ungkitan berpasangan',
            'Teknik jatuhan (ukemi/roll) agar aman saat dibanting lawan',
            'Simulasi situasi poin kritis: eksekusi jatuhan bernilai 3 poin'
          ]
        },
        {
          title: 'Sparring Taktis & Manajemen Babak',
          type: 'Simulasi Laga',
          drills: [
            'Sparring terkontrol 3 babak x 2 menit (jeda 1 menit) sesuai regulasi IPSI',
            'Evaluasi video/catatan: akurasi sasaran togok & hindari pelanggaran area terlarang',
            'Latihan kontrol emosi dan pernapasan antar babak'
          ]
        },
        {
          title: 'Pertahanan, Counter-Attack & Fleksibilitas',
          type: 'Taktik Bertahan',
          drills: [
            'Drill elakan bawah & samping dilanjutkan counter pukulan 1 poin',
            'Antisipasi guntingan bawah dan lepas kuncian cepat',
            'Stretching dinamis & PNF hamstring/pinggul untuk jangkauan tendangan atas'
          ]
        },
        {
          title: 'Pemulihan Aktif & Review Strategi Lawan',
          type: 'Recovery & Mental',
          drills: [
            'Jogging ringan zona 2 (20 menit) + foam rolling',
            'Visualisasi pertandingan & simulasi baca gaya lawan (tipe agresif vs counter)',
            'Cek berat badan & hidrasi agar tetap ideal di kelas tanding'
          ]
        }
      ]
    },

    tunggal: {
      id: 'tunggal',
      name: 'Seni Tunggal Baku',
      shortName: 'Seni Tunggal',
      tagline: '14 Jurus Baku IPSI — Kemantapan, Penghayatan & Ketepatan 3 Menit',
      description:
        'Seni Tunggal menampilkan satu pesilat memperagakan Jurus Tunggal Baku IPSI yang terdiri dari tangan kosong (7 jurus), golok (3 jurus), dan toya (4 jurus) dalam waktu tepat 3 menit (toleransi ±5 detik).',
      scoring: [
        'Kebenaran gerak & urutan jurus (Tangan Kosong, Golok, Toya)',
        'Kemantapan, ketegasan tenaga & keseimbangan kuda-kuda',
        'Penghayatan, ekspresi wajah & irama gerak (tidak terburu-buru)',
        'Ketepatan waktu tampil: ideal 3 menit 00 detik (di luar toleransi kena penalti)'
      ],
      keyFocus: [
        'Hafalan presisi 14 Jurus Tunggal Baku tanpa salah urutan/arah',
        'Power & ketajaman kuda-kuda tengah, depan, dan samping',
        'Penguasaan senjata Golok & Toya (putaran, tangkisan, tusukan bersih)',
        'Manajemen napas dan tempo agar tetap bertenaga hingga menit ke-3',
        'Tatapan mata (wirasa) dan ekspresi pendekar yang berwibawa'
      ],
      sessions: [
        {
          title: 'Pemantapan 7 Jurus Tangan Kosong',
          type: 'Teknik Baku',
          drills: [
            'Bedah detail kuda-kuda & sudut tangan pada jurus 1–4',
            'Transisi mulus dan ledakan tenaga pada jurus 5–7',
            'Hold kuda-kuda rendah 45 detik per posisi untuk stabilitas'
          ]
        },
        {
          title: 'Penguasaan Senjata Golok (3 Jurus) & Toya (4 Jurus)',
          type: 'Senjata Baku',
          drills: [
            'Drill pergelangan tangan & akurasi tebasan/tangkisan Golok',
            'Kontrol putaran dan tusukan Toya tanpa menyentuh tubuh secara tidak sah',
            'Simulasi pergantian senjata cepat & rapi di sisi gelanggang'
          ]
        },
        {
          title: 'Stamina Statis, Keseimbangan & Power Otot',
          type: 'Fisik Spesifik',
          drills: [
            'Isometric squat hold, lunge hold & calf raise untuk kekokohan kaki',
            'Latihan bahu & lengan (push-up eksplosif, wrist curl) untuk kontrol senjata',
            'Latihan keseimbangan satu kaki dengan mata terpejam (30 detik/sisi)'
          ]
        },
        {
          title: 'Run-Through Full 3 Menit dengan Stopwatch',
          type: 'Simulasi Waktu',
          drills: [
            'Peragaan penuh Jurus 1–14 dengan target waktu 02:58 – 03:02',
            'Rekam video dari sudut juri untuk koreksi kemantapan & pandangan mata',
            'Evaluasi titik kelelahan di menit 02:15 (bagian Toya)'
          ]
        },
        {
          title: 'Penghayatan (Wirasa), Ekspresi & Irama Gerak',
          type: 'Artistik & Mental',
          drills: [
            'Latihan kontrol napas diafragma agar ekspresi wajah tetap tenang namun tajam',
            'Penerapan dinamika tempo (lambat-mengalir vs cepat-eksplosif)',
            'Simulasi tampil di hadapan rekan tim/pelatih sebagai juri'
          ]
        },
        {
          title: 'Mobilitas Sendi & Pemulihan Aktif',
          type: 'Recovery',
          drills: [
            'Mobilitas bahu, pergelangan tangan, dan pinggul (20 menit)',
            'Review catatan koreksi gerakan kecil (jari, sudut kaki, arah pandangan)',
            'Visualisasi urutan jurus sambil memejamkan mata'
          ]
        }
      ]
    },

    ganda: {
      id: 'ganda',
      name: 'Seni Ganda',
      shortName: 'Seni Ganda',
      tagline: 'Koreografi Serang-Bela Berpasangan — Kekompakan, Keberanian & Senjata',
      description:
        'Seni Ganda menampilkan dua pesilat dari kubu yang sama memperagakan kekayaan teknik serang-bela pencak silat (tangan kosong dan bersenjata) secara realistis, cepat, aman, dan memukau dalam durasi 3 menit.',
      scoring: [
        'Teknik serang-bela: kualitas serangan, hindaran, tangkapan & bantingan',
        'Kemantapan & kekompakan pasangan (timing aksi-reaksi tanpa jeda canggung)',
        'Penghayatan, keberanian & variasi senjata Nusantara',
        'Ketepatan durasi 3 menit & keselamatan eksekusi'
      ],
      keyFocus: [
        'Chemistry dan timing sepersekian detik antar dua pesilat',
        'Variasi bantingan, kuncian, sapuan, dan akrobatik aman',
        'Penguasaan senjata wajib & pilihan (Golok, Toya, Pisau/Trisula/Celurit)',
        'Alur cerita pertarungan (tempo naik-turun agar tidak monoton)',
        'Teknik jatuh (ukemi) berulang tanpa cedera'
      ],
      sessions: [
        {
          title: 'Sinkronisasi Timing Aksi-Reaksi Tangan Kosong',
          type: 'Kekompakan',
          drills: [
            'Drill 50% speed untuk kalibrasi jarak pukulan & tendangan agar realistis namun aman',
            'Rangkaian serangan beruntun 5–8 gerakan tanpa putus',
            'Latihan kontak mata dan isyarat napas antar pasangan'
          ]
        },
        {
          title: 'Koreografi Bantingan, Kuncian & Jatuhan Dinamis',
          type: 'Teknik Laga Seni',
          drills: [
            'Latihan ukemi/jatuhan keras di matras dengan kontrol penuh',
            'Kombinasi guntingan + bantingan + kuncian transisi cepat',
            'Eksplorasi teknik khas perguruan yang unik dan bernilai jual tinggi'
          ]
        },
        {
          title: 'Koreografi Senjata (Golok, Toya & Senjata Pilihan)',
          type: 'Senjata Ganda',
          drills: [
            'Drill duel senjata jarak aman dengan kecepatan tinggi (80–90%)',
            'Teknik pelucutan senjata (disarming) yang bersih dan meyakinkan',
            'Transisi mulus dari tangan kosong ke senjata tanpa momen kosong'
          ]
        },
        {
          title: 'Fisik Eksplosif & Ketahanan Pasangan',
          type: 'Fisik Spesifik',
          drills: [
            'Sirkuit latihan berpasangan: burpees, partner plank, sprint bolak-balik',
            'Penguatan bahu & punggung untuk angkatan/bantingan berulang',
            'Latihan pernapasan cepat di antara segmen intensitas tinggi'
          ]
        },
        {
          title: 'Run-Through Penuh 3 Menit & Evaluasi Juri',
          type: 'Simulasi Tampil',
          drills: [
            'Tampil penuh 3 menit dengan kostum/senjata lengkap',
            'Cek titik klimaks di menit 01:30 dan penutup di menit 02:50',
            'Review keamanan alat dan ekspresi drama pertarungan'
          ]
        },
        {
          title: 'Pemulihan Otot & Perbaikan Detail Koreografi',
          type: 'Recovery',
          drills: [
            'Peregangan berpasangan & pemulihan sendi lutut/bahu',
            'Diskusi evaluasi klip video gerakan yang masih terlihat ragu',
            'Visualisasi alur koreografi bersama pasangan'
          ]
        }
      ]
    },

    beregu: {
      id: 'beregu',
      name: 'Seni Beregu',
      shortName: 'Seni Beregu',
      tagline: 'Harmoni 3 Pesilat — Jurus Wajib Beregu IPSI Serempak & Berwibawa',
      description:
        'Seni Beregu menampilkan 3 pesilat memperagakan Jurus Wajib Beregu IPSI (12 jurus tangan kosong) secara serempak, dengan kekompakan sudut, ketinggian kuda-kuda, dan kekuatan irama yang menyatu.',
      scoring: [
        'Kekompakan & keserempakan gerak ketiga pesilat (kunci utama)',
        'Kebenaran 12 Jurus Wajib Beregu IPSI',
        'Kemantapan, power seragam & formasi rapi di gelanggang',
        'Ketepatan waktu tampil 3 menit'
      ],
      keyFocus: [
        'Kesamaan sudut tangan, ketinggian kuda-kuda, dan tempo 3 atlet',
        'Isyarat napas/ketukan internal tanpa suara keras yang mengganggu',
        'Kekuatan hentakan suara seragam (hentakan kaki & pukulan bersamaan)',
        'Stamina seragam agar tidak ada satu atlet yang tertinggal di menit akhir'
      ],
      sessions: [
        {
          title: 'Kalibrasi Kuda-Kuda & Sudut Gerak 3 Pesilat',
          type: 'Sinkronisasi',
          drills: [
            'Latihan di depan cermin/kamera: samakan tinggi pinggul dan sudut siku',
            'Bedah Jurus 1–6 dengan hitungan tempo lambat (slow-motion sync)',
            'Rotasi posisi (depan, kiri, kanan) untuk melatih kepekaan ruang'
          ]
        },
        {
          title: 'Pemantapan Jurus 7–12 & Hentakan Serempak',
          type: 'Teknik Baku',
          drills: [
            'Drill jurus 7–12 dengan fokus suara hentakan kaki & pukulan menyatu',
            'Latihan transisi hadap dan langkah bersama tanpa melirik rekan',
            'Penyesuaian irama napas tim pada setiap jeda jurus'
          ]
        },
        {
          title: 'Daya Tahan Otot Kaki & Core Tim',
          type: 'Fisik Spesifik',
          drills: [
            'Wall-sit / kuda-kuda tengah serempak 3 x 60 detik',
            'Push-up & squat jump dengan tempo komando bersama',
            'Lari interval 12 menit menjaga ritme tim'
          ]
        },
        {
          title: 'Simulasi Penuh 3 Menit (Format Pertandingan)',
          type: 'Simulasi Waktu',
          drills: [
            'Tampil penuh 12 Jurus Beregu dengan stopwatch (target 03:00)',
            'Evaluasi rekaman dari 3 sudut (depan, samping kiri, samping kanan)',
            'Koreksi selisih sepersekian detik pada gerakan akhir'
          ]
        },
        {
          title: 'Ekspresi Wibawa & Kekompakan Mental',
          type: 'Artistik & Mental',
          drills: [
            'Latihan tatapan tajam dan penghayatan kolektif',
            'Simulasi gangguan suara penonton agar fokus tim tidak pecah',
            'Pemanasan tim terstruktur 15 menit sebelum tampil'
          ]
        },
        {
          title: 'Recovery & Review Video Tim',
          type: 'Recovery',
          drills: [
            'Mobilitas & peregangan ringan bersama',
            'Nonton bareng video latihan untuk menandai 3 detail perbaikan',
            'Penguatan chemistry dan komunikasi positif antar 3 pesilat'
          ]
        }
      ]
    },

    solo_kreatif: {
      id: 'solo_kreatif',
      name: 'Solo Kreatif',
      shortName: 'Solo Kreatif',
      tagline: 'Koreografi Individu Inovatif — Memadukan Tradisi Silat, Senjata & Musik',
      description:
        'Solo Kreatif adalah nomor seni perorangan yang membebaskan pesilat berkreasi menampilkan rangkaian jurus pencak silat tradisi dan inovatif (tangan kosong &/atau senjata Nusantara) selama 1–3 menit dengan iringan musik.',
      scoring: [
        'Kreativitas & orisinalitas koreografi yang tetap berakar pada kaidah Pencak Silat',
        'Kualitas teknik (kuda-kuda, serangan, belaan, akrobatik aman)',
        'Penghayatan, kesesuaian dengan ketukan musik & penguasaan panggung',
        'Kemantapan & ketepatan durasi tampil sesuai regulasi'
      ],
      keyFocus: [
        'Konsep cerita & identitas silat Nusantara yang kuat',
        'Sinkronisasi gerakan dengan aksen musik tradisional/modern',
        'Penguasaan teknik khas (bunga silat, langkah tari perang, teknik senjata kreatif)',
        'Transisi dinamis antar level (rendah, sedang, lompatan/udara)'
      ],
      sessions: [
        {
          title: 'Eksplorasi Konsep, Bunga Silat & Alur Koreografi',
          type: 'Kreativitas',
          drills: [
            'Menyusun kerangka 3 babak penampilan: Pembuka (Wibawa), Klimaks (Dinamis), Penutup',
            'Eksplorasi gerak khas silat daerah (Minang, Sunda, Betawi, Jawa, Melayu)',
            'Pemetaan titik henti dan aksen gerak mengikuti beat musik'
          ]
        },
        {
          title: 'Teknik Senjata Kreatif & Transisi Level',
          type: 'Teknik & Senjata',
          drills: [
            'Latihan penguasaan senjata pilihan (kipas, kerambit/pisau tumpul, trisula, golok, toya)',
            'Kombinasi gerak bawah (sapuan/jongkok) ke lompatan eksplosif',
            'Penguncian kuda-kuda yang bersih setelah putaran cepat'
          ]
        },
        {
          title: 'Fleksibilitas, Kelincahan & Power Eksplosif',
          type: 'Fisik Spesifik',
          drills: [
            'Dynamic stretching & split progression untuk tendangan tinggi/ekspresif',
            'Plyometric jump & core rotation untuk stabilitas putaran udara',
            'Daya tahan kardio 3 menit intensitas tinggi'
          ]
        },
        {
          title: 'Sinkronisasi Penuh dengan Musik Pengiring',
          type: 'Simulasi Musik',
          drills: [
            'Run-through penuh mengikuti trek musik resmi tanpa jeda',
            'Penyesuaian ekspresi wajah dan sorot mata di setiap perubahan tempo musik',
            'Antisipasi jika volume musik di gelanggang berbeda'
          ]
        },
        {
          title: 'Penguasaan Panggung & Simulasi Penilaian Juri',
          type: 'Performa',
          drills: [
            'Pemetaan area gelanggang agar seluruh sudut juri mendapat sudut pandang terbaik',
            'Tampil penuh di depan penonton/pelatih untuk uji mental panggung',
            'Evaluasi orisinalitas agar tidak sekadar meniru Jurus Tunggal Baku'
          ]
        },
        {
          title: 'Pemulihan & Polishing Detail Gerak',
          type: 'Recovery',
          drills: [
            'Peregangan menyeluruh & perawatan sendi pergelangan',
            'Review rekaman untuk memoles detail jari, ujung kaki, dan pose akhir',
            'Visualisasi penampilan sempurna mengikuti irama musik'
          ]
        }
      ]
    }
  },

  legends: [
    {
      id: 'hanifan',
      name: 'Hanifan Yudani Kusumah',
      gender: 'putra',
      category: 'tanding',
      role: 'Juara Asian Games 2018 • Kelas C Putra (55-60 kg)',
      era: '2016 – Sekarang',
      achievements: [
        'Medali Emas Asian Games 2018 Jakarta-Palembang',
        'Juara Dunia Pencak Silat & Peraih Medali SEA Games',
        'Ikon sportivitas dan persatuan Nusantara'
      ],
      signature: 'Kecepatan tangkapan tendangan, bantingan eksplosif, dan ketenangan di poin kritis.',
      quote: 'Pencak silat bukan hanya soal menjatuhkan lawan, tapi menjaga kehormatan budaya dan persaudaraan.',
      lesson: 'Latih refleks tangkapan + eksekusi jatuhan dalam 1 detik agar lawan tak sempat mengunci kuda-kuda.'
    },
    {
      id: 'iqbal',
      name: 'Iqbal Candra Pratama',
      gender: 'putra',
      category: 'tanding',
      role: 'Juara Asian Games 2018 • Kelas D Putra (60-65 kg)',
      era: '2017 – Sekarang',
      achievements: [
        'Medali Emas Asian Games 2018 Jakarta-Palembang',
        'Medali Emas SEA Games & Kejuaraan Dunia Pencak Silat',
        'Dikenal sebagai salah satu petarung paling taktis di kelasnya'
      ],
      signature: 'Akurasi tendangan sabit dan T, manajemen jarak, serta kecerdasan membaca ritme lawan.',
      quote: 'Kemenangan lahir dari ribuan repetisi teknik dasar saat orang lain memilih beristirahat.',
      lesson: 'Jangan boros tenaga di babak pertama; kuasai jarak dan pilih serangan yang pasti bernilai poin.'
    },
    {
      id: 'denny',
      name: 'Denny Aprisani',
      gender: 'putra',
      category: 'tanding',
      role: 'Pesilat Tanding Nasional & Pembina Generasi Muda',
      era: '2010-an – Sekarang',
      achievements: [
        'Pesilat andalan Indonesia di berbagai kejuaraan nasional & internasional',
        'Dikenal dengan gaya bertarung agresif, tangguh, dan pantang menyerah',
        'Aktif menginspirasi dan melatih pesilat muda di Tanah Air'
      ],
      signature: 'Mental baja di gelanggang, daya juang tinggi, dan tekanan konstan terhadap lawan.',
      quote: 'Di atas matras, yang paling siap mentalnya dan paling kuat tekadnya yang akan keluar sebagai pemenang.',
      lesson: 'Bangun ketangguhan mental melalui simulasi sparring saat kondisi fisik sudah lelah.'
    },
    {
      id: 'pipiet',
      name: 'Pipiet Kamelia',
      gender: 'putri',
      category: 'tanding',
      role: 'Juara Asian Games 2018 & Juara Dunia • Kelas D Putri',
      era: '2015 – Sekarang',
      achievements: [
        'Medali Emas Asian Games 2018 Jakarta-Palembang (Kelas D Putri 60-65 kg)',
        'Juara Dunia Pencak Silat & Peraih Medali SEA Games',
        'Salah satu pesilat putri tersukses Indonesia'
      ],
      signature: 'Pertahanan rapat, kombinasi pukulan-tendangan bertenaga, dan ketenangan menghadapi tekanan.',
      quote: 'Pesilat putri harus lembut dalam adab, namun sekeras baja saat membela kehormatan di gelanggang.',
      lesson: 'Pertahanan yang disiplin membuat lawan frustrasi dan membuka celah serangan balik yang bersih.'
    },
    {
      id: 'wewey',
      name: 'Wewey Wita',
      gender: 'putri',
      category: 'tanding',
      role: 'Juara Asian Games 2018 • Kelas B Putri (50-55 kg)',
      era: '2013 – Sekarang',
      achievements: [
        'Medali Emas Asian Games 2018 Jakarta-Palembang',
        'Medali Emas SEA Games 2017 & Berbagai Kejuaraan Dunia',
        'Simbol kecepatan dan kelincahan pesilat putri Indonesia'
      ],
      signature: 'Footwork super lincah, serangan masuk-keluar cepat, dan akurasi tendangan.',
      quote: 'Kecepatan tanpa kendali hanya membuang tenaga; latih langkahmu hingga setiap gerakan punya tujuan.',
      lesson: 'Latih kelincahan langkah setiap hari untuk mendominasi sudut gelanggang.'
    },
    {
      id: 'puspa',
      name: 'Puspa Arumsari',
      gender: 'putri',
      category: 'seni',
      role: 'Ratu Seni Tunggal • Juara Asian Games 2018 & Juara Dunia',
      era: '2014 – Sekarang',
      achievements: [
        'Medali Emas Asian Games 2018 (Seni Tunggal Putri)',
        'Juara Dunia Pencak Silat & Peraih Emas SEA Games',
        'Tolok ukur kemantapan dan ketepatan waktu Jurus Tunggal Baku'
      ],
      signature: 'Kuda-kuda kokoh, tatapan mata berwibawa, dan presisi waktu mendekati 3 menit 00 detik.',
      quote: 'Dalam seni tunggal, lawan terbesarmu adalah dirimu sendiri—jaga fokus dari detik pertama hingga salam penutup.',
      lesson: 'Rekam setiap sesi latihan 3 menit dan koreksi detail kecil agar kemantapan gerak konsisten.'
    },
    {
      id: 'sarah',
      name: 'Sarah Tria Monita',
      gender: 'putri',
      category: 'tanding',
      role: 'Juara Asian Games 2018 • Kelas C Putri (55-60 kg)',
      era: '2015 – Sekarang',
      achievements: [
        'Medali Emas Asian Games 2018 Jakarta-Palembang',
        'Peraih Medali Emas Kejuaraan Dunia & SEA Games',
        'Dikenal dengan kecerdasan taktis dan ketahanan fisik prima'
      ],
      signature: 'Sabar membaca celah lawan, lalu mengeksekusi serangan beruntun yang efektif.',
      quote: 'Jangan terburu-buru; ketenangan membuat kita melihat celah yang tidak dilihat lawan.',
      lesson: 'Latih kesabaran taktis di menit awal untuk memetakan kebiasaan tendangan lawan.'
    },
    {
      id: 'yola_hendy',
      name: 'Yola Primadona Jampil & Hendy',
      gender: 'putra',
      category: 'seni',
      role: 'Juara Asian Games 2018 • Seni Ganda Putra',
      era: '2014 – Sekarang',
      achievements: [
        'Medali Emas Asian Games 2018 (Seni Ganda Putra)',
        'Juara Dunia Pencak Silat Kategori Seni Ganda',
        'Ikon kekompakan dan inovasi koreografi senjata Nusantara'
      ],
      signature: 'Kecepatan aksi-reaksi ekstrem, akrobatik aman, dan duel senjata yang memukau.',
      quote: 'Seni ganda menuntut dua tubuh bergerak dengan satu irama napas dan rasa percaya penuh.',
      lesson: 'Bangun kepercayaan dengan pasangan melalui pengulangan drill lambat sebelum menaikkan kecepatan ke 100%.'
    },
    {
      id: 'luis',
      name: 'Luis Andriano',
      gender: 'putra',
      category: 'tanding',
      role: 'Pesilat Tanding DKI Jakarta (PSHT) • Peraih Medali Pomnas XVII 2022',
      era: 'Generasi Baru • Aktif',
      achievements: [
        'Medali Perunggu Tanding Kelas C Putra pada Pomnas XVII 2022',
        'Atlet binaan PPOP / PPLM DKI Jakarta yang aktif di kejuaraan nasional & regional',
        'Tampil kompetitif di berbagai kejuaraan bergengsi termasuk UNJ Open, Seleksi PON, hingga turnamen di Melaka'
      ],
      signature: 'Gaya tanding eksplosif generasi baru, ketahanan fisik tinggi, dan keberanian duel jarak rapat.',
      quote: 'Terus bertumbuh dari setiap matras pertandingan—karena jam terbang membentuk ketenangan juara.',
      lesson: 'Manfaatkan setiap kejuaraan daerah maupun nasional sebagai panggung evaluasi teknik dan mental.'
    },
    {
      id: 'khoirudin',
      name: 'Khoirudin Mustakim',
      gender: 'putra',
      category: 'tanding',
      role: 'Juara Emas SEA Games 2023 • Kelas A Putra (45-50 kg)',
      era: 'Generasi Baru • Aktif',
      achievements: [
        'Medali Emas SEA Games 2023 Kamboja (Tanding Kelas A Putra)',
        'Bagian dari generasi emas baru pencak silat Indonesia',
        'Kecepatan transisi serangan dan pertahanan di kelas ringan'
      ],
      signature: 'Kelincahan kaki luar biasa, serangan masuk-keluar kilat, dan disiplin poin.',
      quote: 'Di kelas ringan, siapa yang paling cepat membaca momen dan menjaga fokus dialah yang menang.',
      lesson: 'Latih reaksi kecepatan langkah dan pukulan-tendangan beruntun tanpa kehilangan keseimbangan.'
    },
    {
      id: 'jeni',
      name: 'Jeni Elvis Kause',
      gender: 'putri',
      category: 'tanding',
      role: 'Juara Emas SEA Games 2023 • Kelas C Putri (55-60 kg)',
      era: 'Generasi Baru • Aktif',
      achievements: [
        'Medali Emas SEA Games 2023 Kamboja (Tanding Kelas C Putri)',
        'Sukses menaklukkan wakil Vietnam di partai final',
        'Inspirasi pesilat putri generasi baru Indonesia'
      ],
      signature: 'Tekanan konstan, variasi tendangan tepat sasaran, dan mental tangguh di laga final.',
      quote: 'Keyakinan pada proses latihan membuat kita siap menghadapi lawan terberat sekalipun.',
      lesson: 'Jangan ragu mengambil inisiatif serangan lebih dulu dengan pengamanan kuda-kuda yang rapi.'
    },
    {
      id: 'atifa',
      name: 'Atifa Fismawati',
      gender: 'putri',
      category: 'tanding',
      role: 'Juara Emas SEA Games 2023 • Kelas D Putri (60-65 kg)',
      era: 'Generasi Baru • Aktif',
      achievements: [
        'Medali Emas SEA Games 2023 Kamboja (Tanding Kelas D Putri)',
        'Membantu Indonesia keluar sebagai Juara Umum Pencak Silat SEA Games 2023',
        'Konsistensi performa di level nasional dan Asia Tenggara'
      ],
      signature: 'Keseimbangan serangan dan tangkisan yang solid serta kontrol emosi di babak penentuan.',
      quote: 'Disiplin kecil setiap hari di tempat latihan akan terbayar lunas di podium tertinggi.',
      lesson: 'Jaga konsistensi akurasi teknik dari babak pertama hingga detik terakhir babak ketiga.'
    }
  ],

  ipsiHistory: {
    summary:
      'Ikatan Pencak Silat Indonesia (IPSI) didirikan pada 18 Mei 1948 di Surakarta (Solo), Jawa Tengah, untuk menyatukan berbagai aliran pencak silat Nusantara ke dalam satu wadah resmi nasional. Pada masa awal kemerdekaan, pencak silat juga berperan sebagai bagian dari perjuangan mempertahankan kedaulatan RI.',
    founderNote:
      'Panitia Persiapan Persatuan Pencak Silat Indonesia menginisiasi berdirinya IPSI dan menetapkan Mr. Wongsonegoro (saat itu Menteri Pendidikan, Pengajaran, dan Kebudayaan) sebagai Ketua Pengurus Besar (PB) IPSI yang pertama.',
    milestones: [
      {
        year: '18 Mei 1948',
        title: 'Kelahiran IPSI di Surakarta',
        desc: 'Para tokoh dan perwakilan perguruan silat berkumpul di Solo menyepakati terbentuknya IPSI dengan Mr. Wongsonegoro sebagai Ketua Umum pertama.'
      },
      {
        year: '10 Perguruan Historis',
        title: 'Pendiri & Anggota Khusus IPSI',
        desc: 'Dalam AD/ART IPSI, 10 perguruan tua yang membidani dan memperkuat fondasi IPSI ditetapkan sebagai Anggota Khusus (Perguruan Historis).'
      },
      {
        year: '1973 – Kini',
        title: 'Standarisasi & Prestasi Dunia',
        desc: 'IPSI membakukan kategori Tanding, Tunggal, Ganda, Beregu, dan Solo Kreatif serta membawa Pencak Silat berjaya di SEA Games, Asian Games, dan Kejuaraan Dunia.'
      },
      {
        year: '12 Desember 2019',
        title: 'Pengakuan Warisan Budaya UNESCO',
        desc: 'Tradisi Pencak Silat Indonesia resmi ditetapkan sebagai Warisan Budaya Takbenda Kemanusiaan oleh UNESCO.'
      }
    ]
  },

  perguruan: [
    { name: 'IPSI (Ikatan Pencak Silat Indonesia)', short: 'IPSI', motif: 'star', scale: 'organisasi', origin: 'Surakarta (1948)', founder: 'Mr. Wongsonegoro', desc: 'Organisasi induk yang menaungi pembinaan dan perkembangan pencak silat Indonesia.' },

    // 10 Perguruan Historis IPSI
    { name: 'Persaudaraan Setia Hati (PSH)', short: 'PSH', motif: 'lotus', scale: 'historis', origin: 'Surabaya / Madiun (1903)', founder: 'Ki Ngabehi Soerodiwirjo (Eyang Suro)', desc: 'Salah satu perguruan tertua di Indonesia; berawal dari Sedoeloer Toenggal Ketjer dan menjadi akar ajaran Setia Hati.' },
    { name: 'Persaudaraan Setia Hati Terate (PSHT)', short: 'PSHT', motif: 'lotus', scale: 'historis', origin: 'Madiun, Jawa Timur (1922)', founder: 'Ki Hadjar Hardjo Oetomo', desc: 'Perguruan historis beranggotakan sangat luas di Nusantara hingga mancanegara, memadukan persaudaraan dan prestasi.' },
    { name: 'Keluarga Silat Nasional Indonesia Perisai Diri', short: 'PD', motif: 'shield', scale: 'historis', origin: 'Surabaya, Jawa Timur (1955)', founder: 'RM Soebandiman Dirdjoatmodjo', desc: 'Terkenal dengan teknik silat cepat, langkah burung/harimau/naga, serta sistem tingkatan ilmiah.' },
    { name: 'Perisai Putih', short: 'PP', motif: 'shield', scale: 'historis', origin: 'Indonesia (Historis IPSI)', founder: 'Tokoh Pelestari Silat Nusantara', desc: 'Perguruan historis yang fokus melestarikan aliran silat tradisional serta membina atlet prestasi IPSI.' },
    { name: 'Tapak Suci Putera Muhammadiyah', short: 'TS', motif: 'sun', scale: 'historis', origin: 'Yogyakarta (1963 / berakar Kauman)', founder: 'Barie Irsyad & Tokoh Kauman', desc: 'Perguruan historis bernapaskan Islam dan keilmuan silat modern dengan jurus khas seperti Mawar, Katak, dan Naga.' },
    { name: 'Phashadja Mataram', short: 'PM', motif: 'star', scale: 'historis', origin: 'Yogyakarta (Mataram)', founder: 'Lingkungan Budaya Mataram', desc: 'Perguruan historis berakar dari tradisi keraton dan masyarakat Mataram yang menjunjung tinggi budi pekerti.' },
    { name: 'PERPI Harimurti', short: 'PERPI', motif: 'sun', scale: 'historis', origin: 'Yogyakarta', founder: 'Sukowinadi / Tokoh Yogyakarta', desc: 'Salah satu perguruan tertua di Yogyakarta yang aktif dalam konsolidasi awal organisasi IPSI.' },
    { name: 'Persatuan Pencak Silat Indonesia (PPSI)', short: 'PPSI', motif: 'kujang', scale: 'historis', origin: 'Jawa Barat', founder: 'Tokoh Silat Jawa Barat', desc: 'Wadah pelestari aliran pencak silat tradisional Sunda seperti Cimande, Cikalong, dan Sabandar.' },
    { name: 'PPS Putra Betawi', short: 'PB', motif: 'shield', scale: 'historis', origin: 'DKI Jakarta', founder: 'Tokoh Maen Po Betawi', desc: 'Perguruan historis yang menghimpun dan melestarikan silat tradisi Betawi (maen po dan permainan golok).' },
    { name: 'Keluarga Pencak Silat (KPS) Nusantara', short: 'KPSN', motif: 'trident', scale: 'historis', origin: 'Indonesia', founder: 'M. Hadimulyo dkk.', desc: 'Perguruan historis yang mensinergikan berbagai jurus tradisional Nusantara dengan metode kepelatihan modern.' },

    // Perguruan Besar Nasional (Anggota Biasa)
    { name: 'Merpati Putih', short: 'MP', motif: 'dove', scale: 'nasional', origin: 'Yogyakarta / Jakarta (1963)', founder: 'Saring Hadi Poernomo, Poerwoto & Budi Santoso', desc: 'Terkenal dengan olah pernapasan tenaga dalam, pematahan benda keras, dan pembinaan atlet nasional.' },
    { name: 'Pagar Nusa (PSNU)', short: 'PN', motif: 'trident', scale: 'nasional', origin: 'Kediri, Jawa Timur (1986)', founder: 'KH. Maksum Jauhari (Gus Maksum)', desc: 'Badan otonom pencak silat di bawah Nahdlatul Ulama yang berkembang pesat di pesantren dan gelanggang IPSI.' },
    { name: 'Persinas ASAD', short: 'ASAD', motif: 'star', scale: 'nasional', origin: 'Jakarta / Nasional (1993)', founder: 'Tokoh Nasional ASAD', desc: 'Perguruan besar nasional yang aktif membina pesilat berprestasi di kategori Tanding maupun Seni IPSI.' },
    { name: 'IKS.PI Kera Sakti', short: 'IKSPI', motif: 'star', scale: 'nasional', origin: 'Madiun, Jawa Timur (1980)', founder: 'R. Totong Kiemdarto', desc: 'Memadukan pencak silat dengan unsur kungfu kera/tenaga dalam, memiliki cabang luas di seluruh Indonesia.' },
    { name: 'Satria Muda Indonesia (PPS SMI)', short: 'SMI', motif: 'shield', scale: 'nasional', origin: 'Indonesia (1987)', founder: 'Tokoh Silat Nasional', desc: 'Perguruan besar yang dikenal mencetak banyak juara nasional dan internasional di cabang Tanding & Seni.' },
    { name: 'Bakti Negara', short: 'BN', motif: 'trident', scale: 'nasional', origin: 'Bali (1955)', founder: 'Bagus Made Rai Keplag dkk.', desc: 'Perguruan besar kebanggaan Bali yang memadukan falsafah Tri Hita Karana dan teknik silat tangguh.' },
    { name: 'Pencak Silat PAMUR', short: 'PAMUR', motif: 'star', scale: 'nasional', origin: 'Pamekasan, Madura (1951)', founder: 'R. Hasan Habudin', desc: 'Perguruan Angkatan Muda Rasional yang memiliki basis kuat di Jawa Timur dan berbagai daerah.' },
    { name: 'PS Walet Puti', short: 'WP', motif: 'dove', scale: 'nasional', origin: 'Sumatera / Nasional (1970)', founder: 'Sutan Malaka', desc: 'Perguruan nasional yang menonjolkan kelincahan gerak dan pembinaan generasi muda.' },
    { name: 'Pencak Silat Cempaka Putih', short: 'CP', motif: 'lotus', scale: 'nasional', origin: 'Magetan, Jawa Timur (1974)', founder: 'Wagiman (Eyang Wagiman)', desc: 'Perguruan bela diri yang berkembang luas di Jawa dan luar Jawa dengan fokus persaudaraan dan prestasi.' },
    { name: 'Pencak Silat Sinar Putih', short: 'SP', motif: 'sun', scale: 'nasional', origin: 'Jawa Timur / Nasional', founder: 'Tokoh Silat Sinar Putih', desc: 'Perguruan aktif di berbagai Pengprov/Pengcab IPSI dengan pembinaan atlet usia dini hingga dewasa.' },

    // Perguruan Tradisional / Daerah & Perguruan Kecil/Lokal
    { name: 'Aliran Cimande', short: 'CMD', motif: 'kujang', scale: 'daerah', origin: 'Bogor, Jawa Barat (Abad 18)', founder: 'Abah Kahir (Eyang Kahir)', desc: 'Salah satu aliran tertua di Tanah Sunda, terkenal dengan kekuatan tulang, tangkisan keras, dan pengobatan patah tulang.' },
    { name: 'Maenpo Cikalong', short: 'CKL', motif: 'kujang', scale: 'daerah', origin: 'Cianjur, Jawa Barat (Abad 19)', founder: 'H. Ibrahim (R. Djajakusumah)', desc: 'Aliran halus yang mengutamakan kepekaan rasa (olah rasa), patahan, dan pengendalian tenaga lawan.' },
    { name: 'Aliran Sabandar', short: 'SBD', motif: 'kujang', scale: 'daerah', origin: 'Cianjur / Sabandar, Jawa Barat', founder: 'Mama Sabandar (Moh. Kosim)', desc: 'Mengutamakan kelenturan gerak, langkah memutar, dan teknik kuncian cepat.' },
    { name: 'Silek Harimau Minangkabau', short: 'SHM', motif: 'trident', scale: 'daerah', origin: 'Sumatera Barat', founder: 'Tradisi Ninik Mamak Minang', desc: 'Aliran khas Minangkabau dengan kuda-kuda rendah, serangan cakar cepat, dan permainan senjata kerambit.' },
    { name: 'Silat Beksi', short: 'BEKSI', motif: 'shield', scale: 'daerah', origin: 'Tangerang / Betawi', founder: 'Lie Cheng Hok & H. Hasbullah', desc: 'Silat tradisional Betawi-Tangerang yang terkenal dengan pertahanan jarak dekat dan pukulan beruntun cepat.' },
    { name: 'Silat Cingkrik', short: 'CNK', motif: 'star', scale: 'daerah', origin: 'Rawa Belong, Jakarta', founder: 'Kong Maing', desc: 'Aliran Betawi yang terinspirasi kelincahan kera dengan fokus elakan gesit dan serangan balik.' },
    { name: 'PS Tiga Berantai', short: '3B', motif: 'shield', scale: 'daerah', origin: 'Jakarta / Jawa Barat', founder: 'H. Achmad Bunawar', desc: 'Perguruan tradisional berakar budaya Betawi yang aktif melestarikan maen po di ibu kota.' },
    { name: 'PS Bunga Islam', short: 'BI', motif: 'lotus', scale: 'daerah', origin: 'Madiun / Jawa Timur', founder: 'KH. Djauhari', desc: 'Perguruan daerah yang berkembang di lingkungan pesantren Jawa Timur dengan fokus ketahanan fisik & akhlak.' }
  ],

  // Klasifikasi Kelas Tanding Resmi IPSI (Remaja 39+ kg vs Dewasa 45+ kg)
  weightClasses: {
    remaja: {
      label: 'Remaja (14–17 Tahun)',
      putra: [
        { code: 'Kelas A', min: 39, max: 43 },
        { code: 'Kelas B', min: 43.01, max: 47 },
        { code: 'Kelas C', min: 47.01, max: 51 },
        { code: 'Kelas D', min: 51.01, max: 55 },
        { code: 'Kelas E', min: 55.01, max: 59 },
        { code: 'Kelas F', min: 59.01, max: 63 },
        { code: 'Kelas G', min: 63.01, max: 67 },
        { code: 'Kelas H', min: 67.01, max: 71 },
        { code: 'Kelas I', min: 71.01, max: 75 },
        { code: 'Kelas J', min: 75.01, max: 79 },
        { code: 'Kelas Bebas', min: 79.01, max: 95 }
      ],
      putri: [
        { code: 'Kelas A', min: 39, max: 43 },
        { code: 'Kelas B', min: 43.01, max: 47 },
        { code: 'Kelas C', min: 47.01, max: 51 },
        { code: 'Kelas D', min: 51.01, max: 55 },
        { code: 'Kelas E', min: 55.01, max: 59 },
        { code: 'Kelas F', min: 59.01, max: 63 },
        { code: 'Kelas G', min: 63.01, max: 67 },
        { code: 'Kelas H', min: 67.01, max: 71 },
        { code: 'Kelas Bebas', min: 71.01, max: 85 }
      ]
    },
    dewasa: {
      label: 'Dewasa (17–35 Tahun)',
      putra: [
        { code: 'Kelas A', min: 45, max: 50 },
        { code: 'Kelas B', min: 50.01, max: 55 },
        { code: 'Kelas C', min: 55.01, max: 60 },
        { code: 'Kelas D', min: 60.01, max: 65 },
        { code: 'Kelas E', min: 65.01, max: 70 },
        { code: 'Kelas F', min: 70.01, max: 75 },
        { code: 'Kelas G', min: 75.01, max: 80 },
        { code: 'Kelas H', min: 80.01, max: 85 },
        { code: 'Kelas I', min: 85.01, max: 90 },
        { code: 'Kelas J', min: 90.01, max: 95 },
        { code: 'Kelas Bebas', min: 95.01, max: 130 }
      ],
      putri: [
        { code: 'Kelas A', min: 45, max: 50 },
        { code: 'Kelas B', min: 50.01, max: 55 },
        { code: 'Kelas C', min: 55.01, max: 60 },
        { code: 'Kelas D', min: 60.01, max: 65 },
        { code: 'Kelas E', min: 65.01, max: 70 },
        { code: 'Kelas F', min: 70.01, max: 75 },
        { code: 'Kelas Bebas', min: 75.01, max: 110 }
      ]
    }
  }
};
