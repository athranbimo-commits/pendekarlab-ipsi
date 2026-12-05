(() => {
  const STORAGE_KEY = 'pendekarlab_ipsi_v1';
  const DAYS_NAME = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
  const WEEKDAY_VALUES = [1, 2, 3, 4, 5, 6, 0];
  const DEFAULT_TRAINING_DAYS = [1, 2, 3, 5, 6];

  function localDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function dateOrdinal(value) {
    const [year, month, day] = value.split('-').map(Number);
    return Date.UTC(year, month - 1, day) / (24 * 60 * 60 * 1000);
  }

  function startOfWeek(date) {
    const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    return monday;
  }

  let state = loadState();
  let activeCategoryDetail = state.config.category;
  let activeLegendFilter = 'all';
  let activePerguruanScale = 'all';
  let perguruanSearchQuery = '';
  let pendingAttachment = null;
  let scheduleWeekStart = startOfWeek(new Date(`${state.config.trainingStartDate || localDateString(new Date())}T00:00:00`));
  let editingCustomSessionId = '';

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && saved.config) {
        const hadApiKey = Object.prototype.hasOwnProperty.call(saved, 'apiKey');
        if (saved.config.eventName === 'Kejurnas Pencak Silat IPSI') {
          saved.config.eventName = '';
          saved.config.eventDate = '';
        }
        if (saved.config.eventDate === undefined) saved.config.eventDate = '';
        if (!saved.config.trainingStartDate) saved.config.trainingStartDate = localDateString(new Date());
        if (!Array.isArray(saved.config.trainingDays) || saved.config.trainingDays.length === 0) {
          saved.config.trainingDays = selectTrainingDays(Number(saved.config.freq) || 5);
        }
        if (!Array.isArray(saved.customSessions)) saved.customSessions = [];
        if (!Array.isArray(saved.completedIds)) saved.completedIds = [];
        if (!saved.programFiles) saved.programFiles = [];
        if (!saved.customPerguruan) saved.customPerguruan = [];
        if (!saved.profile) saved.profile = { username: 'Pendekar', perguruan: '', avatarDataUrl: '' };
        if (saved.voiceEnabled === undefined) saved.voiceEnabled = true;
        if (!saved.reminder) saved.reminder = { enabled: false, time: '16:00', lastFiredDate: '' };
        if (saved.weightClass === undefined) saved.weightClass = '';
        const legacyChat = Array.isArray(saved.chatHistory) ? saved.chatHistory : [];
        if (!Array.isArray(saved.chatConversations)) saved.chatConversations = [];
        if (saved.chatConversations.length === 0 && legacyChat.length > 0) {
          const createdAt = new Date().toISOString();
          saved.chatConversations.push({
            id: `migrated-${Date.now()}`,
            title: 'Percakapan sebelumnya',
            createdAt,
            updatedAt: createdAt,
            messages: legacyChat
          });
        }
        saved.chatConversations = saved.chatConversations.filter(
          (conversation) => conversation && Array.isArray(conversation.messages)
        );
        if (!saved.chatConversations.some((conversation) => conversation.id === saved.activeChatId)) {
          saved.activeChatId = saved.chatConversations[0]?.id || '';
        }
        delete saved.chatHistory;
        delete saved.apiKey;
        if (hadApiKey) {
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
          } catch (error) {
            console.warn('PendekarLab tidak dapat menghapus API key tersimpan dari penyimpanan lokal.', error);
          }
        }
        return saved;
      }
    } catch (_) {}
    return {
      config: {
        eventName: '',
        eventDate: '',
        trainingStartDate: localDateString(new Date()),
        trainingDays: DEFAULT_TRAINING_DAYS,
        category: 'tanding',
        level: 'dewasa',
        freq: 5,
        duration: 90,
        focus: ''
      },
      profile: {
        username: 'Pendekar',
        perguruan: '',
        avatarDataUrl: ''
      },
      voiceEnabled: true,
      weightClass: '',
      reminder: {
        enabled: false,
        time: '16:00',
        lastFiredDate: ''
      },
      programFiles: [],
      customSessions: [],
      customPerguruan: [],
      completedIds: [],
      chatConversations: [],
      activeChatId: ''
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Abaikan jika melebihi kuota localStorage akibat file besar
    }
  }

  // Hitung sisa hari & fase periodisasi
  function getTimelineInfo() {
    if (!state.config.eventDate) {
      return { daysLeft: null, phaseId: '', phaseName: 'Latihan Rutin' };
    }
    const target = new Date(state.config.eventDate + 'T00:00:00');
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const diffMs = target - now;
    const daysLeft = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    let phaseId = 'umum';
    let phaseName = 'Persiapan Umum';
    if (daysLeft < 0) {
      phaseId = '';
      phaseName = 'Lomba telah berlalu';
    } else if (daysLeft <= 7) {
      phaseId = 'tapering';
      phaseName = 'Tapering & Pemulihan';
    } else if (daysLeft <= 21) {
      phaseId = 'prakomp';
      phaseName = 'Pra-Kompetisi';
    } else if (daysLeft <= 45) {
      phaseId = 'khusus';
      phaseName = 'Persiapan Khusus';
    }
    return { daysLeft, phaseId, phaseName };
  }

  function getContextForAI() {
    const cat = window.SILAT_DATA.categories[state.config.category];
    const timeline = getTimelineInfo();
    const activeConversation = getActiveConversation();
    const conversationMemory = state.chatConversations
      .filter((conversation) => conversation.id !== state.activeChatId)
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
      .slice(0, 3)
      .map((conversation) => {
        const lines = conversation.messages
          .filter((message) => message.sender === 'user' || message.sender === 'ai')
          .slice(-4)
          .map((message) => `${message.sender === 'user' ? 'Pesilat' : 'AI'}: ${String(message.text || '').slice(0, 220)}`);
        return lines.length ? `${conversation.title}\n${lines.join('\n')}` : '';
      })
      .filter(Boolean)
      .join('\n\n')
      .slice(0, 2200);
    const recentChat = activeConversation
      ? activeConversation.messages
        .slice(-9, -1)
        .map((message) => `${message.sender === 'user' ? 'Pesilat' : 'AI'}: ${String(message.text || '').slice(0, 220)}`)
        .join('\n')
        .slice(0, 1800)
      : '';
    return {
      username: state.profile?.username || '',
      perguruan: state.profile?.perguruan || '',
      weightClass: state.weightClass || '',
      eventName: state.config.eventName || 'belum ditentukan',
      daysLeft: timeline.daysLeft,
      phaseName: timeline.phaseName,
      categoryId: cat.id,
      categoryName: cat.name,
      level: state.config.level,
      memorySummary: conversationMemory,
      recentChat
    };
  }

  // Render Hero & Periodisasi
  function renderHeroAndPeriodization() {
    const cat = window.SILAT_DATA.categories[state.config.category];
    const { daysLeft, phaseId, phaseName } = getTimelineInfo();
    const uname = state.profile?.username || 'Pendekar';

    document.getElementById('hero-title').textContent = state.config.eventName || 'Program Latihan Pencak Silat';
    document.getElementById('hero-desc').textContent =
      state.config.eventName
        ? `Selamat berlatih, ${uname}! Persiapkan ${cat.name} untuk ${state.config.eventName}.`
        : `Selamat berlatih, ${uname}! Susun latihan ${cat.name} sesuai jadwalmu. Atur tanggal lomba kapan saja jika sudah ditentukan.`;
    document.getElementById('stat-countdown').textContent = daysLeft === null
      ? 'Belum diatur'
      : daysLeft < 0
        ? `${Math.abs(daysLeft)} Hari lalu`
        : daysLeft === 0
          ? 'Hari ini'
          : `${daysLeft} Hari`;
    document.getElementById('stat-phase').textContent = daysLeft === null
      ? 'Isi tanggal lomba untuk memulai hitung mundur'
      : `Fase: ${phaseName}`;
    document.getElementById('stat-category').textContent = cat.shortName;
    document.getElementById('stat-level').textContent = `Tingkat ${capitalize(state.config.level)} • ${(state.config.trainingDays || DEFAULT_TRAINING_DAYS).length}x/minggu`;
    document.getElementById('active-phase-badge').textContent = phaseName;
    document.getElementById('ai-context-text').textContent = `${cat.shortName} • ${capitalize(state.config.level)}${daysLeft === null ? '' : ` (${daysLeft} hari lagi)`}`;

    const phases = [
      { id: 'umum', title: '1. Persiapan Umum', weeks: '> 45 Hari', desc: 'Pondasi fisik, kuda-kuda dasar, daya tahan aerobik & fleksibilitas.' },
      { id: 'khusus', title: '2. Persiapan Khusus', weeks: '22 – 45 Hari', desc: 'Drill teknik spesifik kategori, power eksplosif & akurasi jurus.' },
      { id: 'prakomp', title: '3. Pra-Kompetisi', weeks: '8 – 21 Hari', desc: 'Simulasi laga 3 babak / tampil 3 menit penuh dengan tekanan juri.' },
      { id: 'tapering', title: '4. Tapering & Puncak', weeks: '0 – 7 Hari', desc: 'Turunkan volume 40%, jaga kecepatan, fokus mental & berat badan.' }
    ];

    const bar = document.getElementById('periodization-bar');
    bar.innerHTML = phases
      .map(
        (p) => `
      <div class="phase-box ${p.id === phaseId ? 'active-phase' : ''} ${daysLeft === null ? 'phase-disabled' : ''}">
        <h4>${p.title}</h4>
        <div class="phase-weeks">${p.weeks}</div>
        <p>${p.desc}</p>
      </div>`
      )
      .join('');
    document.getElementById('phase-hint').hidden = daysLeft !== null;
  }

  function getTrainingDays() {
    const days = state.config.trainingDays;
    return Array.isArray(days) && days.length
      ? WEEKDAY_VALUES.filter((day) => days.includes(day))
      : DEFAULT_TRAINING_DAYS;
  }

  function getSessionsForDate(date) {
    const dateKey = localDateString(date);
    const cat = window.SILAT_DATA.categories[state.config.category];
    const days = getTrainingDays();
    const sessions = [];
    const trainingStartDate = state.config.trainingStartDate || localDateString(new Date());
    const weekday = date.getDay();
    const { phaseId } = getTimelineInfo();

    if (dateKey >= trainingStartDate && days.includes(weekday)) {
      const start = new Date(`${trainingStartDate}T00:00:00`);
      const elapsedDays = dateOrdinal(dateKey) - dateOrdinal(trainingStartDate);
      const elapsedWeeks = Math.floor(elapsedDays / 7);
      const remainder = elapsedDays % 7;
      let sessionIndex = elapsedWeeks * days.length;
      for (let offset = 0; offset < remainder; offset += 1) {
        const previousDay = new Date(start);
        previousDay.setDate(start.getDate() + elapsedWeeks * 7 + offset);
        if (days.includes(previousDay.getDay())) sessionIndex += 1;
      }
      const template = cat.sessions[sessionIndex % cat.sessions.length];
      let intensity = 'Intensitas Tinggi';
      if (phaseId === 'tapering' || template.type.includes('Recovery')) {
        intensity = 'Intensitas Ringan (Tajam)';
      } else if (state.config.level === 'pemula') {
        intensity = 'Intensitas Terukur';
      }
      const drills = [...template.drills];
      if (sessionIndex === 0 && state.config.focus.trim()) {
        drills.push(`Fokus Khusus: ${state.config.focus.trim()}`);
      }
      const id = `program-${dateKey}`;
      sessions.push({
        id,
        date: dateKey,
        title: template.title,
        type: template.type,
        duration: Number(state.config.duration),
        drills,
        intensity,
        isDone: state.completedIds.includes(id),
        custom: false
      });
    }

    (state.customSessions || []).filter((session) => session.date === dateKey).forEach((session) => {
      sessions.push({
        ...session,
        isDone: state.completedIds.includes(session.id),
        custom: true
      });
    });
    return sessions;
  }

  // Render Kalender Jadwal Mingguan
  function renderSchedule() {
    const list = document.getElementById('schedule-list');
    const days = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(scheduleWeekStart);
      date.setDate(scheduleWeekStart.getDate() + index);
      return { date, sessions: getSessionsForDate(date) };
    });
    const weekLabel = `${days[0].date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })} – ${days[6].date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}`;
    document.getElementById('schedule-week-label').textContent = weekLabel;
    document.getElementById('schedule-subtitle').textContent =
      `${getTrainingDays().length} hari latihan terjadwal. Tandai sesi selesai untuk melacak progres.`;

    const sessions = days.flatMap((day) => day.sessions);
    list.innerHTML = days.map(({ date, sessions: daySessions }) => {
      const dayName = DAYS_NAME[(date.getDay() + 6) % 7];
      return `
        <section class="calendar-day">
          <h3>${dayName}<span>${date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}</span></h3>
          ${daySessions.length
            ? daySessions.map((session) => `
              <article class="session-item ${session.isDone ? 'done' : ''}" data-id="${escapeHtml(session.id)}">
                <input type="checkbox" class="session-check" ${session.isDone ? 'checked' : ''} aria-label="Tandai ${escapeHtml(session.title)} selesai" />
                <div>
                  <div class="session-day">${session.duration} menit${session.custom ? ' • Sesi tambahan' : ''}</div>
                  <div class="session-title" title="${escapeHtml(session.title)}">${escapeHtml(session.title)}</div>
                  <details class="session-details">
                    <summary>Lihat rincian latihan</summary>
                    <span class="session-type">${escapeHtml(session.type)}${session.intensity ? ` • ${escapeHtml(session.intensity)}` : ''}</span>
                    ${(session.drills || []).length
                      ? `<ul class="session-drills">${session.drills.map((drill) => `<li>${escapeHtml(drill)}</li>`).join('')}</ul>`
                      : '<p class="session-no-details">Belum ada catatan latihan.</p>'}
                  </details>
                  ${session.custom ? `<div class="custom-session-actions"><button type="button" class="btn btn-ghost btn-sm edit-session-btn" data-session-id="${escapeHtml(session.id)}">Ubah</button><button type="button" class="btn btn-ghost btn-sm delete-session-btn" data-session-id="${escapeHtml(session.id)}">Hapus</button></div>` : ''}
                </div>
              </article>`).join('')
            : `<p class="calendar-rest">${date < new Date(`${state.config.trainingStartDate || localDateString(new Date())}T00:00:00`) ? 'Latihan belum dimulai' : 'Hari istirahat'}</p>`}
        </section>`;
    }).join('');

    const doneCount = sessions.filter((session) => session.isDone).length;
    const pct = sessions.length ? Math.round((doneCount / sessions.length) * 100) : 0;
    document.getElementById('stat-progress').textContent = `${pct}%`;
    document.getElementById('stat-completed').textContent = `${doneCount} / ${sessions.length} sesi selesai`;

    list.querySelectorAll('.session-check').forEach((chk) => {
      chk.addEventListener('change', (e) => {
        const id = e.target.closest('.session-item').dataset.id;
        if (e.target.checked) {
          if (!state.completedIds.includes(id)) state.completedIds.push(id);
        } else {
          state.completedIds = state.completedIds.filter((x) => x !== id);
        }
        saveState();
        renderSchedule();
      });
    });

    list.querySelectorAll('.edit-session-btn').forEach((button) => {
      button.addEventListener('click', () => editCustomSession(button.dataset.sessionId));
    });
    list.querySelectorAll('.delete-session-btn').forEach((button) => {
      button.addEventListener('click', () => deleteCustomSession(button.dataset.sessionId));
    });
  }

  function selectTrainingDays(freq) {
    const map = {
      3: [1, 3, 5],
      4: [1, 2, 4, 6],
      5: DEFAULT_TRAINING_DAYS,
      6: [1, 2, 3, 4, 5, 6]
    };
    return map[freq] || map[5];
  }

  function editCustomSession(sessionId) {
    const session = state.customSessions.find((item) => item.id === sessionId);
    if (!session) return;
    document.getElementById('custom-session-panel').open = true;
    editingCustomSessionId = sessionId;
    document.getElementById('custom-session-title').value = session.title;
    document.getElementById('custom-session-date').value = session.date;
    document.getElementById('custom-session-duration').value = session.duration;
    document.getElementById('custom-session-type').value = session.type;
    document.getElementById('custom-session-drills').value = (session.drills || []).join('\n');
    document.getElementById('btn-save-custom-session').textContent = 'Simpan Perubahan';
    document.getElementById('btn-cancel-custom-session').classList.remove('hidden');
    document.getElementById('custom-session-title').focus();
  }

  function resetCustomSessionForm() {
    editingCustomSessionId = '';
    document.getElementById('custom-session-form').reset();
    document.getElementById('custom-session-date').value = localDateString(new Date());
    document.getElementById('btn-save-custom-session').textContent = 'Tambah Sesi';
    document.getElementById('btn-cancel-custom-session').classList.add('hidden');
    document.getElementById('custom-session-panel').open = false;
  }

  function deleteCustomSession(sessionId) {
    const session = state.customSessions.find((item) => item.id === sessionId);
    if (!session || !window.confirm(`Hapus sesi "${session.title}"?`)) return;
    state.customSessions = state.customSessions.filter((item) => item.id !== sessionId);
    state.completedIds = state.completedIds.filter((id) => id !== sessionId);
    saveState();
    renderSchedule();
  }

  // Render Tab 2: 5 Kategori IPSI
  function renderCategoriesTab() {
    const cats = Object.values(window.SILAT_DATA.categories);
    const pillsEl = document.getElementById('cat-pills');
    pillsEl.innerHTML = cats
      .map(
        (c) => `
      <button class="cat-pill ${c.id === activeCategoryDetail ? 'active' : ''}" data-cat="${c.id}">
        ${c.name}
      </button>`
      )
      .join('');

    pillsEl.querySelectorAll('.cat-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategoryDetail = btn.dataset.cat;
        renderCategoriesTab();
      });
    });

    const cat = window.SILAT_DATA.categories[activeCategoryDetail];
    const detailEl = document.getElementById('category-detail-view');
    detailEl.innerHTML = `
      <div class="cat-info">
        <span class="badge badge-gold">${cat.tagline}</span>
        <h3>${cat.name}</h3>
        <p>${cat.description}</p>
        <h4 style="margin-bottom:0.6rem; color:#fff;">Fokus Latihan Utama:</h4>
        <ul class="cat-list">
          ${cat.keyFocus.map((f) => `<li>⚔️ ${f}</li>`).join('')}
        </ul>
        <button class="btn btn-primary" id="btn-apply-category">
          ⚡ Terapkan ${cat.shortName} ke Jadwal Saya
        </button>
      </div>
      <div class="cat-metrics-box">
        <h4>📋 Standar Penilaian & Poin IPSI</h4>
        <ul class="cat-list">
          ${cat.scoring.map((s) => `<li>${s}</li>`).join('')}
        </ul>
        <h4 style="margin-top:1.2rem;">🗓️ Contoh Modul Sesi</h4>
        <ul class="cat-list">
          ${cat.sessions.slice(0, 3).map((ses) => `<li><strong>${ses.title}</strong> (${ses.type})</li>`).join('')}
        </ul>
      </div>
    `;

    document.getElementById('btn-apply-category').addEventListener('click', () => {
      state.config.category = cat.id;
      document.getElementById('input-category').value = cat.id;
      saveState();
      renderAll();
      switchTab('planner');
    });
  }

  // Render Tab 3: Pelatih AI
  function updateVoiceUI() {
    const btn = document.getElementById('btn-voice-toggle');
    if (!btn) return;
    btn.classList.toggle('active', !!state.voiceEnabled);
    btn.textContent = state.voiceEnabled ? '🔊 Voice: ON' : '🔇 Voice: OFF';
  }

  function setAiFaceSpeaking(isSpeaking, statusText) {
    const wrap = document.getElementById('ai-face-wrapper');
    const status = document.getElementById('ai-face-status');
    if (wrap) wrap.classList.toggle('speaking', isSpeaking);
    if (status) status.textContent = statusText || (isSpeaking ? 'Sedang Berbicara...' : 'Siap Mendengar & Membantu');
  }

  function initAICoach() {
    updateVoiceUI();
    document.getElementById('btn-voice-toggle').addEventListener('click', () => {
      state.voiceEnabled = !state.voiceEnabled;
      if (!state.voiceEnabled) {
        window.SilatAICoach.stopSpeaking();
        setAiFaceSpeaking(false, 'Suara Dimatikan');
      } else {
        setAiFaceSpeaking(false, 'Suara Aktif (Bahasa Indonesia)');
      }
      saveState();
      updateVoiceUI();
    });

    const promptsEl = document.getElementById('quick-prompts');
    promptsEl.innerHTML = window.SilatAICoach.quickPrompts
      .map((p) => `<button type="button" class="quick-prompt-btn">${p}</button>`)
      .join('');

    promptsEl.querySelectorAll('.quick-prompt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        sendChatMessage(btn.textContent);
      });
    });

    if (!getActiveConversation()) createChatConversation();
    renderChatMessages();

    document.getElementById('btn-new-chat').addEventListener('click', () => {
      createChatConversation();
    });

    const historyModal = document.getElementById('chat-history-modal');
    document.getElementById('btn-open-chat-history').addEventListener('click', () => {
      renderChatHistory();
      historyModal.classList.remove('hidden');
    });
    document.getElementById('history-modal-close').addEventListener('click', () => {
      historyModal.classList.add('hidden');
    });
    historyModal.addEventListener('click', (event) => {
      if (event.target === historyModal) historyModal.classList.add('hidden');
    });
    document.getElementById('btn-delete-all-chat-history').addEventListener('click', () => {
      if (!state.chatConversations.length) return;
      if (!window.confirm('Hapus semua riwayat percakapan dan memori AI?')) return;
      state.chatConversations = [];
      state.activeChatId = '';
      saveState();
      renderChatMessages();
      renderChatHistory();
    });

    // Input Suara (Speech-to-Text Bahasa Indonesia)
    const micBtn = document.getElementById('btn-mic-input');
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec && micBtn) {
      const recognition = new SpeechRec();
      recognition.lang = 'id-ID';
      recognition.interimResults = false;
      micBtn.addEventListener('click', () => {
        setAiFaceSpeaking(false, '🎙️ Mendengarkan suara Anda...');
        try {
          recognition.start();
        } catch (_) {}
      });
      recognition.onresult = (ev) => {
        const transcript = ev.results?.[0]?.[0]?.transcript || '';
        if (transcript) {
          document.getElementById('chat-input').value = transcript;
          sendChatMessage(transcript);
        }
      };
      recognition.onerror = () => setAiFaceSpeaking(false, 'Siap Mendengar & Membantu');
      recognition.onend = () => {
        if (!window.speechSynthesis?.speaking) setAiFaceSpeaking(false, 'Siap Mendengar & Membantu');
      };
    } else if (micBtn) {
      micBtn.style.display = 'none';
    }

    // Lampiran file/foto pada AI Coach
    document.getElementById('ai-file-input').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      readFileForAttachment(file, (att) => {
        pendingAttachment = att;
        renderAiAttachmentPreview();
      });
      e.target.value = '';
    });

    document.getElementById('chat-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('chat-input');
      const text = input.value.trim();
      if (!text && !pendingAttachment) return;
      input.value = '';
      sendChatMessage(text || `Tolong analisis lampiran ini (${pendingAttachment.name})`);
    });
  }

  function getActiveConversation() {
    return state.chatConversations.find((conversation) => conversation.id === state.activeChatId) || null;
  }

  function createChatConversation() {
    const now = new Date().toISOString();
    const conversation = {
      id: `chat-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: 'Percakapan baru',
      createdAt: now,
      updatedAt: now,
      messages: [{
        sender: 'ai',
        text: 'Salam! Saya Pendekar AI. Tanyakan teknik, aturan IPSI, program latihan, atau hal yang ingin Anda bahas.'
      }]
    };
    state.chatConversations.unshift(conversation);
    state.activeChatId = conversation.id;
    saveState();
    renderChatMessages();
    return conversation;
  }

  function renderChatHistory() {
    const list = document.getElementById('history-archive-list');
    const conversations = [...state.chatConversations]
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    if (!conversations.length) {
      list.innerHTML = '<p class="history-empty">Belum ada riwayat percakapan.</p>';
      return;
    }

    list.innerHTML = conversations.map((conversation) => {
      const lastMessage = [...conversation.messages].reverse()
        .find((message) => message.sender === 'user' && message.text);
      const preview = lastMessage
        ? normalizeChatText(lastMessage.text).slice(0, 110)
        : 'Belum ada pesan dari Anda.';
      const date = new Date(conversation.updatedAt).toLocaleString('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short'
      });
      const isActive = conversation.id === state.activeChatId;
      return `
        <article class="history-day-card">
          <div class="history-day-head">
            <span>${escapeHtml(conversation.title || 'Percakapan')}</span>
            <time>${escapeHtml(date)}</time>
          </div>
          <p class="history-msg-mini">${escapeHtml(preview)}</p>
          <div class="history-actions">
            <button type="button" class="btn btn-ghost btn-sm history-open-btn" data-conversation-id="${escapeHtml(conversation.id)}">
              ${isActive ? 'Sedang dibuka' : 'Buka percakapan'}
            </button>
            <button type="button" class="btn btn-ghost btn-sm history-delete-btn" data-conversation-id="${escapeHtml(conversation.id)}">
              Hapus
            </button>
          </div>
        </article>`;
    }).join('');

    list.querySelectorAll('.history-open-btn').forEach((button) => {
      button.addEventListener('click', () => {
        state.activeChatId = button.dataset.conversationId;
        saveState();
        renderChatMessages();
        document.getElementById('chat-history-modal').classList.add('hidden');
      });
    });
    list.querySelectorAll('.history-delete-btn').forEach((button) => {
      button.addEventListener('click', () => {
        const conversationId = button.dataset.conversationId;
        const conversation = state.chatConversations.find((item) => item.id === conversationId);
        if (!conversation || !window.confirm(`Hapus percakapan "${conversation.title}"?`)) return;
        state.chatConversations = state.chatConversations.filter((item) => item.id !== conversationId);
        if (state.activeChatId === conversationId) {
          state.activeChatId = '';
          createChatConversation();
        } else {
          saveState();
        }
        renderChatHistory();
      });
    });
  }

  function renderAiAttachmentPreview() {
    const bar = document.getElementById('ai-attachment-preview');
    if (!pendingAttachment) {
      bar.classList.add('hidden');
      bar.innerHTML = '';
      return;
    }
    bar.classList.remove('hidden');
    const isImg = pendingAttachment.mimeType && pendingAttachment.mimeType.startsWith('image/');
    bar.innerHTML = `
      <div class="uploaded-file-info">
        ${isImg ? `<img src="${pendingAttachment.dataUrl}" class="uploaded-thumb" alt="Lampiran" />` : '<span>📄</span>'}
        <span class="uploaded-file-name">${escapeHtml(pendingAttachment.name)}</span>
      </div>
      <button type="button" class="btn-remove-file" id="btn-clear-ai-att" title="Hapus lampiran">✕</button>
    `;
    document.getElementById('btn-clear-ai-att').addEventListener('click', () => {
      pendingAttachment = null;
      renderAiAttachmentPreview();
    });
  }

  async function sendChatMessage(text) {
    const conversation = getActiveConversation() || createChatConversation();
    const att = pendingAttachment;
    pendingAttachment = null;
    renderAiAttachmentPreview();

    conversation.messages.push({
      sender: 'user',
      text,
      attachment: att ? { name: att.name, mimeType: att.mimeType, dataUrl: att.dataUrl } : null
    });
    if (conversation.title === 'Percakapan baru') {
      conversation.title = normalizeChatText(text || `Lampiran: ${att?.name || 'file'}`).slice(0, 48);
    }
    conversation.updatedAt = new Date().toISOString();
    saveState();
    renderChatMessages();
    setAiFaceSpeaking(false, 'Sedang Berpikir...');

    const box = document.getElementById('chat-messages');
    const typingEl = document.createElement('div');
    typingEl.className = 'msg msg-ai';
    typingEl.id = 'ai-typing-indicator';
    typingEl.innerHTML = `<span class="msg-sender">🥋 Pendekar AI</span><div>⏳ Sedang meramu jawaban...</div>`;
    box.appendChild(typingEl);
    box.scrollTop = box.scrollHeight;

    let reply;
    try {
      reply = normalizeChatText(await window.SilatAICoach.getReply(text, getContextForAI(), att));
    } catch (error) {
      console.error('Pendekar AI gagal membuat jawaban:', error);
      reply = 'Maaf, jawaban belum berhasil dibuat. Periksa pesan atau lampiran, lalu coba lagi.';
    }
    conversation.messages.push({ sender: 'ai', text: reply });
    if (conversation.messages.length > 40) conversation.messages = conversation.messages.slice(-40);
    conversation.updatedAt = new Date().toISOString();
    saveState();
    renderChatMessages();
    renderChatHistory();

    if (state.voiceEnabled) {
      window.SilatAICoach.speakIndonesian(
        reply,
        () => setAiFaceSpeaking(true, '🔊 Sedang Berbicara...'),
        () => setAiFaceSpeaking(false, 'Siap Mendengar & Membantu')
      );
    } else {
      setAiFaceSpeaking(false, 'Siap Mendengar & Membantu');
    }
  }

  function renderChatMessages() {
    const box = document.getElementById('chat-messages');
    const userLabel = escapeHtml(state.profile?.username || 'Anda');
    const conversation = getActiveConversation();
    box.innerHTML = conversation ? conversation.messages
      .map((m) => {
        let attHtml = '';
        if (m.attachment) {
          if (m.attachment.mimeType && m.attachment.mimeType.startsWith('image/') && m.attachment.dataUrl) {
            attHtml = `<img src="${m.attachment.dataUrl}" class="msg-attachment-img" alt="${escapeHtml(m.attachment.name)}" />`;
          } else {
            attHtml = `<div class="msg-attachment-file">📎 ${escapeHtml(m.attachment.name)}</div>`;
          }
        }
        return `
        <div class="msg ${m.sender === 'ai' ? 'msg-ai' : 'msg-user'}">
          <span class="msg-sender">${m.sender === 'ai' ? '🥋 Pendekar AI' : `👤 ${userLabel}`}</span>
          <div>${escapeHtml(m.sender === 'ai' ? normalizeChatText(m.text) : m.text)}</div>
          ${attHtml}
        </div>`;
      })
      .join('') : '<p class="history-empty">Mulai percakapan baru untuk berdiskusi dengan Pendekar AI.</p>';
    box.scrollTop = box.scrollHeight;
    const historyButton = document.getElementById('btn-open-chat-history');
    if (historyButton) historyButton.textContent = `📜 Riwayat Chat (${state.chatConversations.length})`;
  }

  function normalizeChatText(value) {
    return String(value || '')
      .replace(/\r\n?/g, '\n')
      .replace(/^\s*(?:🥋\s*)?Pendekar AI\s*\n+/i, '')
      .replace(/^#{1,6}\s*/gm, '')
      .replace(/^[-—]{3,}\s*$/gm, '')
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/(^|\s)\*([^*\n]+)\*(?=$|\s|[.,!?])/gm, '$1$2')
      .replace(/([.!?])(?=[A-Za-zÀ-ÿ])/g, '$1 ')
      .replace(/[ \t]+/g, ' ')
      .replace(/ *\n */g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  // Generator Foto/Ilustrasi Atlet & Logo Perguruan (100% Offline Ready)
  function buildAthletePortraitSvg(l) {
    const isFemale = l.gender === 'putri';
    const accent = l.category === 'tanding' ? '#dc2626' : '#f59e0b';
    const hairOrHijab = isFemale
      ? `<path d="M14 38 Q14 10 40 10 Q66 10 66 38 L66 64 L14 64 Z" fill="#1e293b" stroke="${accent}" stroke-width="1.5"/>`
      : `<path d="M22 30 Q40 12 58 30 L56 22 Q40 10 24 22 Z" fill="#b91c1c" stroke="#fbbf24" stroke-width="1.2"/>`;
    return `
      <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-label="Foto ${escapeHtml(l.name)}">
        <defs>
          <linearGradient id="bg-${l.id}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1b2130"/>
            <stop offset="100%" stop-color="#0b0d12"/>
          </linearGradient>
        </defs>
        <rect width="80" height="80" fill="url(#bg-${l.id})"/>
        ${hairOrHijab}
        <circle cx="40" cy="34" r="14" fill="#e2b48a"/>
        ${!isFemale ? `<path d="M25 28 Q40 18 55 28" stroke="#b91c1c" stroke-width="4" fill="none"/>` : ''}
        <circle cx="35" cy="33" r="1.7" fill="#0f172a"/>
        <circle cx="45" cy="33" r="1.7" fill="#0f172a"/>
        <path d="M36 39 Q40 42 44 39" stroke="#7f1d1d" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        <!-- Seragam Silat Hitam + Sabuk Emas/Merah -->
        <path d="M14 80 C16 58 26 52 40 52 C54 52 64 58 66 80 Z" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>
        <path d="M32 52 L40 65 L48 52" fill="none" stroke="${accent}" stroke-width="2.5"/>
        <rect x="24" y="69" width="32" height="4.5" rx="2" fill="#fbbf24"/>
      </svg>`;
  }

  function buildPerguruanLogoSvg(p) {
    const colorMap = {
      historis: { main: '#f59e0b', bg: 'rgba(245,158,11,0.18)' },
      nasional: { main: '#dc2626', bg: 'rgba(220,38,38,0.18)' },
      daerah: { main: '#10b981', bg: 'rgba(16,185,129,0.18)' }
    };
    const c = colorMap[p.scale] || colorMap.daerah;
    const mono = escapeHtml(
      p.name
        .replace(/[^A-Za-z0-9 ]/g, '')
        .split(/\s+/)
        .filter((w) => w.length > 1)
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join('') || 'PS'
    );
    return `
      <svg class="perguruan-logo" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M30 4 L52 14 L48 40 L30 56 L12 40 L8 14 Z" fill="${c.bg}" stroke="${c.main}" stroke-width="2.2"/>
        <circle cx="30" cy="29" r="14" fill="none" stroke="${c.main}" stroke-width="1.2" stroke-dasharray="3 2"/>
        <text x="30" y="34" text-anchor="middle" fill="#fff" font-size="13" font-weight="800" font-family="Cinzel, serif">${mono}</text>
      </svg>`;
  }

  // Render Tab 4: Tokoh Inspirasi
  function getAthletePhotoSrc(l) {
    if (state.customAthletePhotos && state.customAthletePhotos[l.id]) {
      return state.customAthletePhotos[l.id];
    }
    if (window.SILAT_ASSETS) {
      return window.SILAT_ASSETS.getAthletePortrait(l);
    }
    return '';
  }

  function renderLegends() {
    const grid = document.getElementById('legends-grid');
    const items = window.SILAT_DATA.legends.filter((l) => {
      if (activeLegendFilter === 'all') return true;
      if (activeLegendFilter === 'putra' || activeLegendFilter === 'putri') return l.gender === activeLegendFilter;
      return l.category === activeLegendFilter;
    });

    grid.innerHTML = items
      .map((l) => {
        const photoSrc = getAthletePhotoSrc(l);
        const remoteFallback = window.SILAT_ASSETS?.athleteFallbackUrls?.[l.id] || '';
        return `
        <article class="legend-card atlet-card" data-id="${l.id}" data-fallback="${escapeHtml(remoteFallback)}">
          <div class="legend-top">
            <div class="legend-portrait">
              <img src="${photoSrc}" alt="Foto ${escapeHtml(l.name)}" loading="lazy" data-fallback-id="${l.id}" data-fallback="${escapeHtml(remoteFallback)}" class="athlete-photo-img atlet-foto" style="width:100%; height:100%; object-fit:cover; border-radius:14px;" />
            </div>
            <div>
              <div class="legend-name">${l.name}</div>
              <div class="legend-role">${l.role}</div>
            </div>
          </div>
          <blockquote class="legend-quote">"${l.quote}"</blockquote>
          <div class="legend-tags">
            <span class="badge badge-gold">${l.gender === 'putra' ? 'Pesilat Putra' : 'Pesilat Putri'}</span>
            <span class="badge badge-crimson">${l.category === 'tanding' ? 'Tanding' : 'Seni'}</span>
          </div>
        </article>`;
      })
      .join('');

    grid.querySelectorAll('.legend-card').forEach((card) => {
      card.addEventListener('click', () => openLegendModal(card.dataset.id));
    });
    grid.querySelectorAll('.athlete-photo-img').forEach((img) => {
      img.addEventListener('error', () => {
        const fallbackUrl = img.dataset.fallback?.trim();
        if (fallbackUrl && img.dataset.fallbackApplied !== 'true') {
          img.dataset.fallbackApplied = 'true';
          img.src = fallbackUrl;
          return;
        }
        const athlete = window.SILAT_DATA.legends.find((x) => x.id === img.dataset.fallbackId);
        if (athlete && window.SILAT_ASSETS && img.dataset.svgApplied !== 'true') {
          img.dataset.svgApplied = 'true';
          img.src = window.SILAT_ASSETS.getAthleteSvgFallback(athlete);
        }
      });
    });
  }

  function openLegendModal(id) {
    const l = window.SILAT_DATA.legends.find((x) => x.id === id);
    if (!l) return;
    const body = document.getElementById('modal-body');
    const photoSrc = getAthletePhotoSrc(l);
    body.innerHTML = `
      <div style="display:flex; align-items:center; gap:1rem; margin-bottom:0.85rem; flex-wrap:wrap;">
        <div class="legend-portrait" style="width:78px; height:78px;">
          <img id="modal-athlete-img" src="${photoSrc}" alt="Foto ${escapeHtml(l.name)}" style="width:100%; height:100%; object-fit:cover; border-radius:14px;" />
        </div>
        <div style="flex:1; min-width:180px;">
          <span class="badge badge-gold">${l.gender === 'putra' ? 'Pesilat Putra' : 'Pesilat Putri'} • ${capitalize(l.category)}</span>
          <h2 id="modal-name" style="font-family:'Cinzel',serif; margin:0.4rem 0 0.15rem; color:#fff;">${l.name}</h2>
          <p style="color:var(--gold-soft); font-size:0.86rem;">${l.role} (${l.era})</p>
        </div>
        <label class="btn btn-ghost btn-sm" style="cursor:pointer;">
          📷 Ganti Foto
          <input type="file" id="upload-athlete-photo" accept="image/*" hidden />
        </label>
      </div>
      <blockquote class="legend-quote" style="margin-bottom:1rem;">"${l.quote}"</blockquote>
      <h4 style="color:#fff; margin-bottom:0.4rem;">🏆 Prestasi & Kiprah Utama</h4>
      <ul class="cat-list" style="margin-bottom:1rem;">
        ${l.achievements.map((a) => `<li>${a}</li>`).join('')}
      </ul>
      <h4 style="color:#fff; margin-bottom:0.35rem;">⚔️ Ciri Khas Teknik</h4>
      <p style="color:#cbd5e1; font-size:0.9rem; margin-bottom:1rem;">${l.signature}</p>
      <div class="ai-context-box" style="margin-bottom:0;">
        <strong>💡 Pelajaran Latihan untuk Anda:</strong>
        <div>${l.lesson}</div>
      </div>
    `;

    const photoInput = document.getElementById('upload-athlete-photo');
    if (photoInput) {
      photoInput.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        readFileForAttachment(file, (att) => {
          if (!state.customAthletePhotos) state.customAthletePhotos = {};
          state.customAthletePhotos[l.id] = att.dataUrl;
          saveState();
          document.getElementById('modal-athlete-img').src = att.dataUrl;
          renderLegends();
        });
      });
    }

    document.getElementById('legend-modal').classList.remove('hidden');
  }

  // Navigasi Tab
  function switchTab(tabId) {
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      const isActive = btn.dataset.tab === tabId;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `tab-${tabId}`);
    });
  }

  function syncFormFromState() {
    document.getElementById('input-event').value = state.config.eventName;
    document.getElementById('input-date').value = state.config.eventDate;
    document.getElementById('input-training-start').value = state.config.trainingStartDate || localDateString(new Date());
    document.getElementById('input-category').value = state.config.category;
    document.getElementById('input-level').value = state.config.level;
    document.querySelectorAll('input[name="training-day"]').forEach((input) => {
      input.checked = getTrainingDays().includes(Number(input.value));
    });
    document.getElementById('input-duration').value = String(state.config.duration);
    document.getElementById('input-focus').value = state.config.focus || '';
    document.getElementById('custom-session-date').value = localDateString(new Date());
  }

  function renderProgramFiles() {
    const container = document.getElementById('program-files-preview');
    if (!container) return;
    if (!state.programFiles || state.programFiles.length === 0) {
      container.innerHTML = '';
      return;
    }
    container.innerHTML = state.programFiles
      .map((f, idx) => {
        const isImg = f.mimeType && f.mimeType.startsWith('image/');
        return `
        <div class="uploaded-file-item">
          <div class="uploaded-file-info">
            ${isImg ? `<img src="${f.dataUrl}" class="uploaded-thumb" alt="${escapeHtml(f.name)}" />` : '<span>📄</span>'}
            <span class="uploaded-file-name">${escapeHtml(f.name)}</span>
          </div>
          <button type="button" class="btn-remove-file" data-idx="${idx}" title="Hapus file">✕</button>
        </div>`;
      })
      .join('');

    container.querySelectorAll('.btn-remove-file').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        state.programFiles.splice(idx, 1);
        saveState();
        renderProgramFiles();
      });
    });
  }

  function readFileForAttachment(file, callback) {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const base64 = typeof dataUrl === 'string' && dataUrl.includes(',') ? dataUrl.split(',')[1] : '';
      if (file.type && file.type.startsWith('text/')) {
        const txtReader = new FileReader();
        txtReader.onload = () => {
          callback({
            name: file.name,
            mimeType: file.type || 'text/plain',
            dataUrl,
            base64,
            textSnippet: String(txtReader.result || '').slice(0, 2000)
          });
        };
        txtReader.readAsText(file);
      } else {
        callback({
          name: file.name,
          mimeType: file.type || 'application/octet-stream',
          dataUrl,
          base64,
          textSnippet: ''
        });
      }
    };
    reader.readAsDataURL(file);
  }

  // Render Tab 5: Sejarah & Perguruan IPSI
  function renderIpsiTab() {
    const hist = window.SILAT_DATA.ipsiHistory;
    const histEl = document.getElementById('ipsi-history-container');
    if (histEl) {
      histEl.innerHTML = `
        <div class="card">
          <div class="card-header">
            <h2>📜 Sejarah Terbentuknya IPSI</h2>
            <span class="badge badge-gold">18 Mei 1948</span>
          </div>
          <p style="color:#cbd5e1; margin-bottom:0.85rem; font-size:0.92rem;">${hist.summary}</p>
          <div class="ai-context-box" style="margin-bottom:0;">
            <strong>Tokoh Pemrakarsa & Ketua Pertama:</strong>
            <div>${hist.founderNote}</div>
          </div>
        </div>
        <div class="card">
          <div class="card-header">
            <h2>⏳ Tonggak Sejarah Utama</h2>
          </div>
          <div class="history-timeline">
            ${hist.milestones
              .map(
                (m) => `
              <div class="timeline-item">
                <div class="timeline-year">${m.year}</div>
                <h4>${m.title}</h4>
                <p>${m.desc}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>
      `;
    }

    renderPerguruanGrid();
  }

  function renderPerguruanGrid() {
    const grid = document.getElementById('perguruan-grid');
    if (!grid) return;
    const allPerguruan = [...window.SILAT_DATA.perguruan, ...(state.customPerguruan || [])];
    const q = perguruanSearchQuery.toLowerCase().trim();

    const filtered = allPerguruan.filter((p) => {
      const matchScale = activePerguruanScale === 'all' || p.scale === activePerguruanScale;
      const matchText =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        (p.founder && p.founder.toLowerCase().includes(q)) ||
        (p.desc && p.desc.toLowerCase().includes(q));
      return matchScale && matchText;
    });

    const scaleLabel = {
      organisasi: 'Organisasi Induk Pencak Silat',
      historis: '10 Perguruan Historis IPSI',
      nasional: 'Perguruan Besar Nasional',
      daerah: 'Perguruan Daerah / Tradisional'
    };

    if (filtered.length === 0) {
      grid.innerHTML = `<p style="color:var(--text-muted);">Tidak ada perguruan yang cocok dengan pencarian Anda. Gunakan tombol "+ Tambah Perguruan Lokal" untuk menambahkannya.</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map((p) => {
        const logoSrc = window.SILAT_ASSETS ? window.SILAT_ASSETS.getPerguruanLogo(p) : '';
        const remoteFallback = window.SILAT_ASSETS?.perguruanFallbackUrls?.[(p.short || '').toUpperCase()] || '';
        return `
      <article class="perguruan-card" data-fallback="${escapeHtml(remoteFallback)}">
        <div class="perguruan-head-row">
          <img src="${logoSrc}" alt="Logo ${escapeHtml(p.name)}" loading="lazy" data-pg-name="${escapeHtml(p.name)}" data-fallback="${escapeHtml(remoteFallback)}" class="perguruan-logo" style="width:48px; height:48px; border-radius:50%; object-fit:contain; background:rgba(255,255,255,0.9); padding:2px; flex-shrink:0;" />
          <div>
            <span class="badge ${p.scale === 'historis' ? 'badge-gold' : p.scale === 'nasional' || p.scale === 'organisasi' ? 'badge-crimson' : 'badge-emerald'}">
              ${scaleLabel[p.scale] || 'Perguruan Silat'}
            </span>
            <h4 style="margin-top:0.25rem;">${escapeHtml(p.name)}</h4>
          </div>
        </div>
        <div class="perguruan-origin">📍 ${escapeHtml(p.origin)} ${p.founder ? `• Pendiri: ${escapeHtml(p.founder)}` : ''}</div>
        <p class="perguruan-desc">${escapeHtml(p.desc)}</p>
      </article>`;
      })
      .join('');

    grid.querySelectorAll('.perguruan-logo').forEach((img) => {
      img.addEventListener('error', () => {
        const fallbackUrl = img.dataset.fallback?.trim();
        if (fallbackUrl && img.dataset.fallbackApplied !== 'true') {
          img.dataset.fallbackApplied = 'true';
          img.src = fallbackUrl;
          return;
        }
        const pg = allPerguruan.find((x) => x.name === img.dataset.pgName);
        if (pg && window.SILAT_ASSETS && img.dataset.svgApplied !== 'true') {
          img.dataset.svgApplied = 'true';
          img.src = window.SILAT_ASSETS.getPerguruanSvgFallback(pg);
        }
      });
    });
  }

  function renderAll() {
    renderHeroAndPeriodization();
    renderSchedule();
    renderProgramFiles();
    renderCategoriesTab();
    renderLegends();
    renderIpsiTab();
  }

  function capitalize(str) {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // Bootstrap Event Listeners
  document.addEventListener('DOMContentLoaded', () => {
    const installButton = document.getElementById('btn-install-app');
    let installPromptEvent = null;

    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      installPromptEvent = event;
      installButton.hidden = false;
    });

    installButton.addEventListener('click', async () => {
      if (!installPromptEvent) return;
      await installPromptEvent.prompt();
      const choice = await installPromptEvent.userChoice;
      installPromptEvent = null;
      if (choice.outcome === 'accepted') installButton.hidden = true;
    });

    window.addEventListener('appinstalled', () => {
      installPromptEvent = null;
      installButton.hidden = true;
    });

    syncFormFromState();
    renderAll();
    initAICoach();

    const mainMenu = document.getElementById('main-menu');
    const menuToggle = mainMenu.querySelector('summary');
    const heroBanner = document.getElementById('hero-banner');
    const heroToggle = document.getElementById('btn-toggle-hero');
    heroToggle.addEventListener('click', () => {
      const isVisible = heroToggle.getAttribute('aria-expanded') === 'true';
      heroBanner.hidden = isVisible;
      heroToggle.setAttribute('aria-expanded', String(!isVisible));
      heroToggle.textContent = isVisible ? 'Tampilkan ringkasan' : 'Sembunyikan ringkasan';
      heroToggle.title = isVisible ? 'Tampilkan ringkasan program' : 'Sembunyikan ringkasan program';
    });

    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchTab(btn.dataset.tab);
        mainMenu.open = false;
        menuToggle.focus();
      });
    });

    document.addEventListener('click', (event) => {
      if (mainMenu.open && !mainMenu.contains(event.target)) {
        mainMenu.open = false;
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mainMenu.open) {
        mainMenu.open = false;
        menuToggle.focus();
      }
    });

    document.getElementById('program-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const trainingDays = Array.from(document.querySelectorAll('input[name="training-day"]:checked'))
        .map((input) => Number(input.value));
      if (!trainingDays.length) {
        window.alert('Pilih setidaknya satu hari latihan dalam seminggu.');
        return;
      }
      const trainingStartDate = document.getElementById('input-training-start').value;
      const eventDate = document.getElementById('input-date').value;
      const eventName = document.getElementById('input-event').value.trim();
      if (eventDate && eventDate < trainingStartDate) {
        window.alert('Tanggal lomba tidak boleh sebelum tanggal mulai program latihan.');
        return;
      }
      state.config = {
        eventName: eventName || (eventDate ? 'Lomba Pencak Silat' : ''),
        eventDate,
        trainingStartDate,
        trainingDays: WEEKDAY_VALUES.filter((day) => trainingDays.includes(day)),
        category: document.getElementById('input-category').value,
        level: document.getElementById('input-level').value,
        freq: trainingDays.length,
        duration: Number(document.getElementById('input-duration').value),
        focus: document.getElementById('input-focus').value.trim()
      };
      activeCategoryDetail = state.config.category;
      scheduleWeekStart = startOfWeek(new Date(`${trainingStartDate}T00:00:00`));
      saveState();
      renderAll();
    });

    document.getElementById('btn-week-previous').addEventListener('click', () => {
      scheduleWeekStart.setDate(scheduleWeekStart.getDate() - 7);
      renderSchedule();
    });
    document.getElementById('btn-week-next').addEventListener('click', () => {
      scheduleWeekStart.setDate(scheduleWeekStart.getDate() + 7);
      renderSchedule();
    });
    document.getElementById('btn-week-current').addEventListener('click', () => {
      scheduleWeekStart = startOfWeek(new Date());
      renderSchedule();
    });

    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      const weekIds = Array.from({ length: 7 }, (_, index) => {
        const date = new Date(scheduleWeekStart);
        date.setDate(date.getDate() + index);
        return getSessionsForDate(date).map((session) => session.id);
      }).flat();
      state.completedIds = state.completedIds.filter((id) => !weekIds.includes(id));
      saveState();
      renderSchedule();
    });

    document.getElementById('custom-session-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const session = {
        id: editingCustomSessionId || `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: document.getElementById('custom-session-title').value.trim(),
        date: document.getElementById('custom-session-date').value,
        duration: Number(document.getElementById('custom-session-duration').value),
        type: document.getElementById('custom-session-type').value.trim() || 'Latihan tambahan',
        drills: document.getElementById('custom-session-drills').value
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean)
      };
      if (!session.title || !session.date) return;
      if (editingCustomSessionId) {
        state.customSessions = state.customSessions.map((item) => item.id === editingCustomSessionId ? session : item);
      } else {
        state.customSessions.push(session);
      }
      scheduleWeekStart = startOfWeek(new Date(`${session.date}T00:00:00`));
      saveState();
      resetCustomSessionForm();
      renderSchedule();
    });
    document.getElementById('btn-cancel-custom-session').addEventListener('click', resetCustomSessionForm);

    document.getElementById('btn-print').addEventListener('click', () => window.print());

    document.querySelectorAll('#legend-filters .filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#legend-filters .filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeLegendFilter = btn.dataset.filter;
        renderLegends();
      });
    });

    const modal = document.getElementById('legend-modal');
    document.getElementById('modal-close').addEventListener('click', () => modal.classList.add('hidden'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });

    // Upload file pada Konfigurasi Program
    document.getElementById('input-program-files').addEventListener('change', (e) => {
      const files = Array.from(e.target.files || []);
      files.forEach((file) => {
        readFileForAttachment(file, (att) => {
          state.programFiles.push({
            name: att.name,
            mimeType: att.mimeType,
            dataUrl: att.dataUrl
          });
          saveState();
          renderProgramFiles();
        });
      });
      e.target.value = '';
    });

    // Pencarian & Filter Perguruan IPSI
    document.getElementById('perguruan-search').addEventListener('input', (e) => {
      perguruanSearchQuery = e.target.value;
      renderPerguruanGrid();
    });

    document.querySelectorAll('#perguruan-filters .filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#perguruan-filters .filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activePerguruanScale = btn.dataset.scale;
        renderPerguruanGrid();
      });
    });

    const addPerguruanForm = document.getElementById('add-perguruan-form');
    document.getElementById('btn-toggle-add-perguruan').addEventListener('click', () => {
      addPerguruanForm.classList.toggle('hidden');
    });

    addPerguruanForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('new-perguruan-name').value.trim();
      const origin = document.getElementById('new-perguruan-origin').value.trim();
      const scale = document.getElementById('new-perguruan-scale').value;
      const founder = document.getElementById('new-perguruan-founder').value.trim();
      const desc = document.getElementById('new-perguruan-desc').value.trim();
      if (!name || !origin) return;

      state.customPerguruan.unshift({
        name,
        origin,
        scale,
        founder,
        desc: desc || 'Perguruan Pencak Silat lokal/daerah yang ditambahkan pengguna.'
      });
      saveState();
      addPerguruanForm.reset();
      addPerguruanForm.classList.add('hidden');
      renderPerguruanGrid();
    });

    // 1. Profil & Username Pesilat
    function renderProfileUI() {
      const uname = state.profile?.username || 'Pendekar';
      document.getElementById('topbar-username').textContent = uname;
      const avatarWrap = document.getElementById('topbar-avatar-wrap');
      if (state.profile?.avatarDataUrl) {
        avatarWrap.innerHTML = `<img src="${state.profile.avatarDataUrl}" class="topbar-avatar-img" alt="${escapeHtml(uname)}" />`;
      } else {
        avatarWrap.textContent = '👤';
      }
    }
    renderProfileUI();

    const profileModal = document.getElementById('profile-modal');
    document.getElementById('btn-profile').addEventListener('click', () => {
      document.getElementById('profile-username').value = state.profile?.username || '';
      document.getElementById('profile-perguruan').value = state.profile?.perguruan || '';
      const prev = document.getElementById('profile-avatar-preview');
      prev.innerHTML = state.profile?.avatarDataUrl
        ? `<img src="${state.profile.avatarDataUrl}" class="uploaded-thumb" style="width:54px;height:54px;border-radius:50%;" alt="Avatar" />`
        : '';
      profileModal.classList.remove('hidden');
    });
    document.getElementById('profile-modal-close').addEventListener('click', () => profileModal.classList.add('hidden'));
    profileModal.addEventListener('click', (e) => {
      if (e.target === profileModal) profileModal.classList.add('hidden');
    });

    let tempAvatarUrl = null;
    document.getElementById('profile-avatar-input').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      readFileForAttachment(file, (att) => {
        tempAvatarUrl = att.dataUrl;
        document.getElementById('profile-avatar-preview').innerHTML =
          `<img src="${att.dataUrl}" class="uploaded-thumb" style="width:54px;height:54px;border-radius:50%;" alt="Preview" />`;
      });
    });

    document.getElementById('profile-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.profile = {
        username: document.getElementById('profile-username').value.trim() || 'Pendekar',
        perguruan: document.getElementById('profile-perguruan').value.trim(),
        avatarDataUrl: tempAvatarUrl || state.profile?.avatarDataUrl || ''
      };
      tempAvatarUrl = null;
      saveState();
      renderProfileUI();
      renderHeroAndPeriodization();
      renderChatMessages();
      profileModal.classList.add('hidden');
    });

    // 2. Kalkulator Berat & Tinggi Badan (Kelas Tanding IPSI - Pra-Remaja, Remaja 39+ kg, Dewasa 45+ kg)
    function calculateTandingClass() {
      const gender = document.getElementById('calc-gender').value;
      const age = document.getElementById('calc-age-group').value;
      const weight = parseFloat(document.getElementById('calc-weight').value);
      const height = parseFloat(document.getElementById('calc-height').value);
      const box = document.getElementById('calc-result-box');

      if (!weight || !height || weight <= 0 || height <= 0) return;

      const hMeters = height / 100;
      const bmi = (weight / (hMeters * hMeters)).toFixed(1);
      let bmiLabel = 'Normal / Ideal';
      if (bmi < 18.5) bmiLabel = 'Kurus (Perlu massa otot)';
      else if (bmi >= 25 && bmi < 30) bmiLabel = 'Berisi / Berat';
      else if (bmi >= 30) bmiLabel = 'Obesitas';

      let kelas = '';
      let marginInfo = '';
      let ageLabel = capitalize(age);

      if (age === 'praremaja') {
        ageLabel = 'Pra-Remaja (12–14 Tahun)';
        if (weight < 30) {
          kelas = 'Under / Di bawah Kelas A (<30 kg)';
          marginInfo = `Perlu tambah ${(30 - weight).toFixed(1)} kg untuk masuk Kelas A (30–33 kg).`;
        } else if (weight <= 33) kelas = 'Kelas A (30–33 kg)';
        else if (weight <= 36) kelas = 'Kelas B (>33–36 kg)';
        else if (weight <= 39) kelas = 'Kelas C (>36–39 kg)';
        else if (weight <= 42) kelas = 'Kelas D (>39–42 kg)';
        else if (weight <= 45) kelas = 'Kelas E (>42–45 kg)';
        else if (weight <= 48) kelas = 'Kelas F (>45–48 kg)';
        else if (weight <= 51) kelas = 'Kelas G (>48–51 kg)';
        else if (weight <= 54) kelas = 'Kelas H (>51–54 kg)';
        else kelas = 'Kelas Bebas (>54 kg)';
      } else {
        const group = window.SILAT_DATA.weightClasses?.[age];
        const table = group?.[gender] || [];
        ageLabel = group?.label || capitalize(age);
        const minFirst = table[0]?.min || (age === 'remaja' ? 39 : 45);

        if (weight < minFirst) {
          kelas = `Under / Di bawah Kelas A (<${minFirst} kg)`;
          marginInfo = `Perlu tambah ${(minFirst - weight).toFixed(1)} kg untuk masuk Kelas A (${minFirst}–${table[0]?.max} kg).`;
        } else {
          const found = table.find((c) => weight >= c.min && weight <= c.max);
          if (found) {
            const minDisplay = found.code === 'Kelas A' ? found.min : `>${Math.floor(found.min)}`;
            kelas = `${found.code} (${minDisplay}–${found.max} kg)`;
            const toMax = (found.max - weight).toFixed(1);
            marginInfo = `Sisa ruang ${toMax} kg sebelum batas atas ${found.max} kg (ingat: penimbangan IPSI tanpa toleransi!).`;
          } else {
            const last = table[table.length - 1];
            kelas = `Kelas Bebas (>${last ? Math.floor(last.min) : 75} kg)`;
          }
        }
      }

      const fullClassLabel = `${kelas} ${capitalize(gender)} • ${ageLabel}`;
      state.weightClass = fullClassLabel;
      saveState();

      box.classList.add('visible');
      box.innerHTML = `
        <strong style="color:var(--gold-soft);">🏅 ${fullClassLabel}</strong><br/>
        <span>IMT (BMI): <strong>${bmi}</strong> — ${bmiLabel}</span><br/>
        ${marginInfo ? `<span style="color:#a7f3d0; font-size:0.82rem;">⚖️ ${marginInfo}</span><br/>` : ''}
        <small style="color:var(--text-muted);">Pendekar AI otomatis menyesuaikan saran strategi & manajemen berat badan dengan kelas ini.</small>
      `;
    }
    document.getElementById('btn-calc-class').addEventListener('click', calculateTandingClass);

    // 3. Program Notifikasi Pengingat Latihan
    function updateReminderUI() {
      const badge = document.getElementById('reminder-status-badge');
      const btn = document.getElementById('btn-toggle-reminder');
      const timeIn = document.getElementById('reminder-time');
      timeIn.value = state.reminder?.time || '16:00';
      const active = !!state.reminder?.enabled;
      badge.textContent = active ? `Aktif (${timeIn.value})` : 'Nonaktif';
      badge.className = `badge ${active ? 'badge-emerald' : 'badge-gold'}`;
      btn.textContent = active ? 'Matikan' : 'Aktifkan';
    }

    function fireTrainingReminder() {
      const uname = state.profile?.username || 'Pendekar';
      const todaySessions = getSessionsForDate(new Date()).filter((session) => !session.isDone);
      const msg = todaySessions.length
        ? `Halo ${uname}, waktunya ${todaySessions[0].title} (${todaySessions[0].duration} menit). Siapkan perlengkapan dan lakukan pemanasan.`
        : `Halo ${uname}, hari ini jadwal istirahat. Jaga pemulihan dan hidrasi.`;

      const toast = document.getElementById('reminder-toast');
      document.getElementById('reminder-toast-text').textContent = msg;
      toast.classList.remove('hidden');

      if ('Notification' in window && Notification.permission === 'granted') {
        try {
          new Notification('🥋 Pengingat Latihan PendekarLab IPSI', { body: msg });
        } catch (_) {}
      }
    }

    updateReminderUI();
    document.getElementById('reminder-time').addEventListener('change', (e) => {
      state.reminder.time = e.target.value || '16:00';
      saveState();
      updateReminderUI();
    });

    document.getElementById('btn-toggle-reminder').addEventListener('click', async () => {
      state.reminder.enabled = !state.reminder.enabled;
      state.reminder.time = document.getElementById('reminder-time').value || '16:00';
      if (state.reminder.enabled && 'Notification' in window && Notification.permission === 'default') {
        try { await Notification.requestPermission(); } catch (_) {}
      }
      saveState();
      updateReminderUI();
    });

    document.getElementById('btn-test-reminder').addEventListener('click', async () => {
      if ('Notification' in window && Notification.permission === 'default') {
        try { await Notification.requestPermission(); } catch (_) {}
      }
      fireTrainingReminder();
    });

    document.getElementById('btn-close-toast').addEventListener('click', () => {
      document.getElementById('reminder-toast').classList.add('hidden');
    });

    setInterval(() => {
      if (!state.reminder?.enabled) return;
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const today = localDateString(now);
      const hasPendingSession = getSessionsForDate(now).some((session) => !session.isDone);
      if (hhmm === state.reminder.time && state.reminder.lastFiredDate !== today && hasPendingSession) {
        state.reminder.lastFiredDate = today;
        saveState();
        fireTrainingReminder();
      }
    }, 30000);

    // 4. Status Offline & Service Worker
    function updateOnlineStatus() {
      const badge = document.getElementById('offline-badge');
      if (!badge) return;
      if (navigator.onLine) {
        badge.textContent = '● Siap Offline';
        badge.className = 'badge badge-emerald';
      } else {
        badge.textContent = '● Mode Offline';
        badge.className = 'badge badge-gold';
      }
    }
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    updateOnlineStatus();

    const isNativeApp = new URLSearchParams(location.search).has('native');
    if (!isNativeApp && 'serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  });
})();
