// Pelatih AI Pencak Silat (Pendekar AI) — Peka Konteks IPSI & Periodisasi

window.SilatAICoach = {
  geminiProxyUrl: '',

  quickPrompts: [
    'Bagaimana aturan poin Tanding IPSI terbaru?',
    'Tips jaga stamina agar kuat sampai menit ke-3 Seni Tunggal/Beregu',
    'Strategi menghadapi lawan yang lebih tinggi di kelas Tanding',
    'Cara mengatasi grogi/demam panggung sebelum naik gelanggang',
    'Menu latihan fisik aman tanpa overtraining menjelang kejuaraan',
    'Tips koreografi Solo Kreatif & Seni Ganda agar memukau juri'
  ],

  async getReply(userText, context, accessCode, attachment) {
    if (accessCode && accessCode.trim()) {
      if (!this.geminiProxyUrl) {
        throw new Error('URL Cloudflare Worker belum dikonfigurasi.');
      }
      return this.callGeminiProxy(userText, context, accessCode.trim(), attachment);
    }
    return this.generateLocalSilatReply(userText, context, attachment);
  },

  async callGeminiProxy(userText, context, accessCode, attachment) {
    const requestBody = {
      text: userText,
      context,
      attachment: attachment ? {
        name: attachment.name,
        mimeType: attachment.mimeType,
        base64: attachment.base64,
        textSnippet: attachment.textSnippet
      } : null
    };
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch(this.geminiProxyUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessCode}`
        },
        signal: controller.signal,
        body: JSON.stringify(requestBody)
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(data && data.error ? data.error : `Layanan AI gagal (HTTP ${response.status}).`);
      }
      if (!data || typeof data.text !== 'string' || !data.text.trim()) {
        throw new Error('Layanan AI tidak mengembalikan jawaban teks.');
      }
      return data.text;
    } catch (error) {
      if (error && error.name === 'AbortError') {
        throw new Error('Permintaan AI melewati batas waktu 25 detik.');
      }
      throw error;
    } finally {
      clearTimeout(timeoutId);
    }
  },

  generateLocalSilatReply(rawInput, ctx, attachment) {
    const q = (rawInput || '').toLowerCase();
    const cat = ctx.categoryId;
    const header = '';

    let attachmentNote = '';
    if (attachment) {
      attachmentNote = attachment.mimeType && attachment.mimeType.startsWith('image/')
        ? `📸 **Lampiran Foto Diterima (${attachment.name}):** Untuk evaluasi pose/teknik dari foto, pastikan sudut kamera sejajar pinggul agar kuda-kuda, tinggi bahu, dan arah pandangan terlihat jelas.\n\n`
        : `📄 **Lampiran Dokumen Diterima (${attachment.name}):** Data referensi Anda sudah dicatat bersama konteks jadwal latihan ini.\n\n`;
    }

    // 0. Sejarah IPSI & Perguruan
    if (q.includes('ipsi') && (q.includes('sejarah') || q.includes('bentuk') || q.includes('berdiri') || q.includes('perguruan') || q.includes('historis'))) {
      return (
        header + attachmentNote +
        `IPSI (Ikatan Pencak Silat Indonesia) berdiri pada **18 Mei 1948 di Surakarta (Solo)** dengan **Mr. Wongsonegoro** sebagai Ketua PB IPSI pertama.\n` +
        `Terdapat **10 Perguruan Historis** (Anggota Khusus) yang membidani IPSI: PSH, PSHT, Perisai Diri, Perisai Putih, Tapak Suci, Phashadja Mataram, PERPI Harimurti, PPSI, PPS Putra Betawi, dan KPS Nusantara—ditambah ratusan perguruan Anggota Biasa & daerah di seluruh Indonesia.\n` +
        `Anda bisa melihat daftar lengkapnya di tab **🏛️ Sejarah & Perguruan IPSI**!`
      );
    }

    // 1. Aturan Poin & Regulasi IPSI
    if (q.includes('poin') || q.includes('aturan') || q.includes('regulasi') || q.includes('nilai') || q.includes('juri')) {
      if (cat === 'tanding' || q.includes('tanding') || q.includes('laga')) {
        return (
          header +
          `Berikut ringkasan sistem poin Tanding IPSI terbaru:\n` +
          `• Pukulan sah masuk ke sasaran togok (dada, perut, rusuk, punggung): +1 poin.\n` +
          `• Tendangan sah masuk ke sasaran togok: +2 poin.\n` +
          `• Jatuhan sah (bantingan, sapuan, guntingan yang membuat lawan jatuh menyentuh matras selain telapak kaki): +3 poin.\n\n` +
          `⚠️ Waspadai pelanggaran: menyerang wajah/kemaluan, mendorong tanpa teknik, atau keluar gelanggang berulang bisa memicu Teguran (-1/-2) hingga Peringatan (-5/-10).\n` +
          `💡 Saran latihan: Fokuskan kombinasi pukulan 1-2 lalu tutup dengan tendangan sabit atau tangkapan bantingan 3 poin.`
        );
      }
      return (
        header +
        `Untuk kategori Seni (${ctx.categoryName}), fokus penilaian dewan juri IPSI meliputi:\n` +
        `1. Kebenaran Gerak / Orisinalitas: Tidak ada jurus yang terlewat (Tunggal 14 jurus, Beregu 12 jurus) atau tetap berakar pada kaidah Silat untuk Ganda & Solo Kreatif.\n` +
        `2. Kemantapan & Stamina: Kuda-kuda kokoh dari detik 00:00 hingga salam penutup.\n` +
        `3. Penghayatan (Wirasa) & Kekompakan: Tatapan mata fokus, irama napas, dan ketepatan durasi 3 menit (toleransi ±5 detik untuk Tunggal/Ganda/Beregu; 1–3 menit untuk Solo Kreatif).`
      );
    }

    // 2. Stamina, Fisik & Napas
    if (q.includes('stamina') || q.includes('napas') || q.includes('fisik') || q.includes('lelah') || q.includes('overtraining')) {
      return (
        header +
        `Menuju ${ctx.eventName} (${ctx.daysLeft} hari lagi), manajemen fisik harus sesuai fase ${ctx.phaseName}:\n` +
        `• Untuk Tanding: Gunakan interval HIIT 2 menit kerja intensitas tinggi / 1 menit istirahat (menyerupai 3 babak laga) 2x seminggu.\n` +
        `• Untuk Seni (Tunggal/Ganda/Beregu/Solo): Latih isometric hold kuda-kuda tengah 45–60 detik dan run-through penuh 3 menit dengan kontrol napas hidung saat jeda jurus.\n` +
        `• Cegah Overtraining: Jika hari ini latihan beban/sparring berat, pastikan sesi besok adalah teknik ringan atau recovery. Tidur minimal 7–8 jam dan cukupi hidrasi elektrolit.`
      );
    }

    // 3. Strategi Lawan Lebih Tinggi / Tanding
    if (q.includes('tinggi') || q.includes('strategi') || q.includes('taktik') || q.includes('banting') || q.includes('lawan')) {
      return (
        header +
        `Taktik menghadapi lawan bertubuh lebih tinggi di kelas Tanding (terinspirasi gaya taktis Iqbal Candra & Hanifan Y.K.):\n` +
        `1. Jangan beradu jarak jauh terus-menerus — jangkauan kaki lawan lebih panjang.\n` +
        `2. Masuk ke jarak rapat (in-fighting) setelah memancing tendangan depan/sabit lawan dengan step-back atau elakan samping.\n` +
        `3. Manfaatkan tangkapan tendangan lalu eksekusi sapuan/bantingan cepat (3 poin) dalam 1–2 detik.\n` +
        `4. Variasikan serangan ke arah rusuk dan perut dengan pukulan cepat sebelum keluar sudut agar tidak terkunci.`
      );
    }

    // 4. Mental, Grogi, Demam Panggung
    if (q.includes('grogi') || q.includes('mental') || q.includes('takut') || q.includes('gugup') || q.includes('percaya diri')) {
      return (
        header +
        `Mengatasi grogi sebelum naik gelanggang adalah kunci juara:\n` +
        `• Teknik Pernapasan Kotak (4-4-4-4): Tarik napas 4 detik, tahan 4 detik, hembuskan 4 detik, tahan 4 detik sebelum dipanggil ke arena.\n` +
        `• Rutinitas Pemanasan Tetap: Lakukan pola pemanasan yang sama persis seperti saat latihan harian agar otak merasa familiar.\n` +
        `• Visualisasi 3 Menit: Bayangkan dirimu mengeksekusi teknik terbaik dengan tenang—seperti Puspa Arumsari yang menjaga fokus dari detik pertama hingga salam penutup.`
      );
    }

    // 5. Koreografi, Solo Kreatif, Seni Ganda, Beregu
    if (q.includes('solo') || q.includes('kreatif') || q.includes('ganda') || q.includes('beregu') || q.includes('seni') || q.includes('koreografi')) {
      return (
        header +
        `Tips memaksimalkan nilai di kategori Seni:\n` +
        `• Seni Tunggal: Pastikan akurasi pergantian Golok ke Toya rapi dan jaga waktu di rentang 02:58–03:02.\n` +
        `• Seni Ganda: Buat 2–3 momen klimaks (duel cepat + bantingan bersih + pelucutan senjata) dan hindari jeda kosong antar rangkaian.\n` +
        `• Seni Beregu: Rekam latihan dari 3 sudut kamera untuk menyamakan tinggi kuda-kuda dan sudut siku ketiga pesilat.\n` +
        `• Solo Kreatif: Padukan bunga silat tradisi Nusantara dengan aksen musik yang pas—jangan hanya akrobatik tanpa kaidah silat!`
      );
    }

    // 6. Berat Badan / Cedera / Pemulihan
    if (q.includes('berat') || q.includes('diet') || q.includes('timbang') || q.includes('cedera') || q.includes('sakit')) {
      return (
        header +
        `Panduan aman berat badan & pencegahan cedera:\n` +
        `• Turun Berat Badan (Tanding): Hindari dehidrasi ekstrem mendadak. Pangkas gula & gorengan 3–4 minggu sebelum timbang badan, perbanyak protein tanpa lemak dan serat.\n` +
        `• Pencegahan Cedera: Wajib pemanasan dinamis 12–15 menit (fokus pergelangan kaki, lutut, pinggul, dan bahu) sebelum menendang tinggi atau melakukan bantingan.\n` +
        `• Jika ada nyeri sendi tajam (bukan pegal otot biasa), segera hentikan sparring/lompatan dan lakukan protokol R.I.C.E + konsultasi fisioterapis.`
      );
    }

    // Default Contextual Response
    return (
      header +
      attachmentNote +
      `Salam Pencak Silat${ctx.username ? ', ' + ctx.username : ''}! Saya siap mendampingi persiapanmu di kategori **${ctx.categoryName}**${ctx.weightClass ? ` (${ctx.weightClass})` : ''}.\n\n` +
      `Dengan sisa waktu **${ctx.daysLeft} hari** menuju **${ctx.eventName}**, saat ini kamu berada di fase **${ctx.phaseName}**.\n` +
      `Kamu bisa bertanya lebih spesifik tentang:\n` +
      `• Strategi & teknik khusus ${ctx.categoryName}\n` +
      `• Aturan poin & penilaian dewan juri IPSI\n` +
      `• Pengaturan intensitas fisik agar puncak performa tepat di hari-H\n` +
      `• Mental bertanding & manajemen berat badan`
    );
  },

  // Voice AI Bahasa Indonesia yang natural (Web Speech API)
  speakIndonesian(text, onStart, onEnd) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    // Bersihkan simbol markdown, tag konteks [..], dan emoji agar terdengar natural
    const cleanText = String(text)
      .replace(/\[.*?\]/g, '')
      .replace(/[*_`#•▸📸📄ℹ️⚠️💡🥋⚔️🏛️]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 750);

    if (!cleanText) return;

    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = 'id-ID';
    utter.rate = 1.03;
    utter.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const idVoice =
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('id')) ||
      voices.find((v) => v.name && v.name.toLowerCase().includes('indonesia'));
    if (idVoice) utter.voice = idVoice;

    utter.onstart = () => { if (onStart) onStart(); };
    utter.onend = () => { if (onEnd) onEnd(); };
    utter.onerror = () => { if (onEnd) onEnd(); };

    window.speechSynthesis.speak(utter);
  },

  stopSpeaking() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }
};
