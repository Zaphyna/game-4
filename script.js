(() => {
  const STORAGE = {
    runs: 'caseframe_runs_v1',
    bestCase: 'caseframe_best_case_v1',
    bestScore: 'caseframe_best_score_v1',
    solved: 'caseframe_solved_v1',
    failed: 'caseframe_failed_v1',
    dna: 'caseframe_recent_dna_v1'
  };

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  const els = {
    frame: $('#caseframe'),
    runCounter: $('#runCounter'),
    runStartBadge: $('#runStartBadge'),
    startOverlay: $('#startOverlay'),
    startButton: $('#startButton'),
    startRunLine: $('#startRunLine'),
    startTitle: $('#startTitle'),
    caseLevel: $('#caseLevel'),
    sanityMeter: $('#sanityMeter'),
    sanityText: $('#sanityText'),
    evidenceCount: $('#evidenceCount'),
    pressureText: $('#pressureText'),
    trustText: $('#trustText'),
    scoreText: $('#scoreText'),
    caseDNA: $('#caseDNA'),
    caseTitle: $('#caseTitle'),
    caseSummary: $('#caseSummary'),
    metaLocation: $('#metaLocation'),
    metaVictim: $('#metaVictim'),
    metaWindow: $('#metaWindow'),
    actionStack: $('#actionStack'),
    sceneKicker: $('#sceneKicker'),
    sceneTitle: $('#sceneTitle'),
    sceneText: $('#sceneText'),
    speakerTag: $('#speakerTag'),
    dialogueText: $('#dialogueText'),
    evidenceBoard: $('#evidenceBoard'),
    choicePanel: $('#choicePanel'),
    suspectList: $('#suspectList'),
    suspectCount: $('#suspectCount'),
    timelineList: $('#timelineList'),
    timelineStatus: $('#timelineStatus'),
    caseLog: $('#caseLog'),
    menuToggle: $('#menuToggle'),
    menuPanel: $('#menuPanel'),
    closeMenu: $('#closeMenu'),
    menuInfo: $('#menuInfo'),
    toast: $('#toast')
  };

  const DATA = {
    locations: [
      {
        name: 'Hotel Larasati, lantai servis',
        scene: 'ruang linen belakang hotel',
        mood: 'Hujan menahan suara dari jalan. Lift servis berhenti di lantai yang tidak dipesan siapa pun.',
        clueObject: 'kunci akses servis'
      },
      {
        name: 'Gedung Arsip Kota, sayap timur',
        scene: 'ruang katalog lama',
        mood: 'Lampu darurat berkedip di antara rak dokumen. Tidak ada yang mengaku menyentuh panel listrik.',
        clueObject: 'kartu arsip digital'
      },
      {
        name: 'Teater Amerta setelah gladi',
        scene: 'lorong belakang panggung',
        mood: 'Kursi penonton kosong, tapi rekaman mikrofon panggung masih menyimpan satu napas pendek.',
        clueObject: 'pin kru panggung'
      },
      {
        name: 'Museum Senjakala, ruang restorasi',
        scene: 'meja restorasi lukisan',
        mood: 'Alarm tidak menyala, seolah seseorang tahu kapan sistem dipadamkan untuk kalibrasi.',
        clueObject: 'sarung tangan restorasi'
      },
      {
        name: 'Apartemen Nara, lantai 13',
        scene: 'koridor dekat tangga darurat',
        mood: 'Tetangga hanya mendengar ketukan sekali. Setelah itu, semua pintu tiba-tiba terasa terlalu rapat.',
        clueObject: 'kartu akses lift'
      },
      {
        name: 'Perpustakaan Sore, ruang referensi',
        scene: 'lorong ensiklopedia tua',
        mood: 'Sebuah buku ditarik dari rak yang salah. Aneh, karena buku itu bukan yang dicari korban.',
        clueObject: 'slip peminjaman'
      }
    ],
    victims: [
      { name: 'Arman Ditya', role: 'auditor internal' },
      { name: 'Nadia Prameswari', role: 'kurator arsip' },
      { name: 'Gilang Mahesa', role: 'manajer keamanan' },
      { name: 'Sari Wening', role: 'asisten riset' },
      { name: 'Reza Kalana', role: 'teknisi senior' },
      { name: 'Vera Anindya', role: 'koordinator acara' }
    ],
    suspects: [
      { name: 'Raka Wiratma', role: 'penjaga malam', temperament: 'pendek, defensif, dan sering mengulang kalimat yang sama', item: 'korek perak', tells: ['mengetuk meja tiga kali sebelum menjawab', 'menghindari kata “koridor”'] },
      { name: 'Mira Kalsum', role: 'staf administrasi', temperament: 'terlalu tenang, jawabannya rapi seperti sudah diedit', item: 'pulpen hitam retak', tells: ['mengingat jam terlalu tepat', 'jarang menatap foto korban'] },
      { name: 'Bagas Renjana', role: 'teknisi gedung', temperament: 'santai, tapi alibinya kelewat sempurna', item: 'obeng magnetik', tells: ['menyebut detail kecil yang tidak ditanya', 'tersenyum saat ditekan'] },
      { name: 'Dian Sasmita', role: 'asisten korban', temperament: 'gugup, banyak detail, beberapa berubah saat diulang', item: 'syal abu tua', tells: ['mengubah urutan kejadian', 'menggenggam lengan baju'] },
      { name: 'Surya Adinata', role: 'tamu terakhir', temperament: 'formal, kaku, dan menjaga jarak dari semua orang', item: 'jam saku kusam', tells: ['menjawab dengan istilah hukum', 'tidak pernah menyebut nama korban'] },
      { name: 'Laras Cendani', role: 'fotografer dokumentasi', temperament: 'observan, bicara pelan, tapi terlalu banyak melihat', item: 'kamera analog', tells: ['tahu posisi semua orang', 'menanyakan balik sebelum menjawab'] },
      { name: 'Tio Wicakra', role: 'operator CCTV', temperament: 'cepat panik dan mudah menyerah saat ditekan', item: 'flashdisk biru', tells: ['menelan ludah saat rekaman disebut', 'membantah sebelum dituduh'] },
      { name: 'Ayu Paramita', role: 'resepsionis', temperament: 'ramah berlebihan, seperti sedang menutup celah', item: 'gelang tembaga', tells: ['mengulang “saya cuma bantu”', 'terlalu sering membenarkan posisi orang lain'] }
    ],
    motives: [
      'korban menemukan manipulasi laporan pembayaran',
      'korban akan membocorkan hubungan rahasia yang merusak reputasi',
      'korban memegang salinan rekaman yang membuat seseorang kehilangan jabatan',
      'korban menolak menandatangani dokumen palsu',
      'korban tahu siapa yang menghapus arsip penting malam itu',
      'korban menyimpan bukti pemerasan yang belum sempat dikirim'
    ],
    rooms: ['ruang arsip', 'dapur staf', 'lorong timur', 'tangga darurat', 'lobi belakang', 'ruang utilitas', 'gudang kecil', 'ruang kontrol'],
    evidenceNames: [
      'Catatan jam rusak', 'Rekaman koridor', 'Sensor pintu', 'Nota kopi', 'Log akses', 'Rekaman audio', 'Peta jalur servis', 'Pesan terakhir', 'Jejak hujan', 'Buku tamu', 'Panel listrik', 'Kunci cadangan'
    ],
    detectiveLines: [
      '“Kebohongan yang bagus biasanya tidak terdengar panik. Justru terdengar selesai.”',
      '“Jangan percaya detail yang terlalu bersih. Manusia normal lupa hal kecil.”',
      '“Motif membuat kasus masuk akal. Timeline membuat pelaku tidak punya tempat sembunyi.”',
      '“Satu bukti bisa palsu. Dua bukti yang saling mengunci mulai terdengar seperti kebenaran.”'
    ]
  };

  let state = null;
  let activeSelection = {
    suspect: null,
    evidence: null,
    contradiction: null
  };

  function getNumber(key, fallback = 0) {
    const n = Number(localStorage.getItem(key));
    return Number.isFinite(n) ? n : fallback;
  }

  function setNumber(key, value) {
    localStorage.setItem(key, String(value));
  }

  function pad(num, len = 3) {
    return String(num).padStart(len, '0');
  }

  function cyrb128(str) {
    let h1 = 1779033703, h2 = 3144134277, h3 = 1013904242, h4 = 2773480762;
    for (let i = 0, k; i < str.length; i++) {
      k = str.charCodeAt(i);
      h1 = h2 ^ Math.imul(h1 ^ k, 597399067);
      h2 = h3 ^ Math.imul(h2 ^ k, 2869860233);
      h3 = h4 ^ Math.imul(h3 ^ k, 951274213);
      h4 = h1 ^ Math.imul(h4 ^ k, 2716044179);
    }
    h1 = Math.imul(h3 ^ (h1 >>> 18), 597399067);
    h2 = Math.imul(h4 ^ (h2 >>> 22), 2869860233);
    h3 = Math.imul(h1 ^ (h3 >>> 17), 951274213);
    h4 = Math.imul(h2 ^ (h4 >>> 19), 2716044179);
    return [(h1 ^ h2 ^ h3 ^ h4) >>> 0, (h2 ^ h1) >>> 0, (h3 ^ h1) >>> 0, (h4 ^ h1) >>> 0];
  }

  function mulberry32(a) {
    return function () {
      let t = a += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function rngFrom(seed) {
    return mulberry32(cyrb128(seed)[0]);
  }

  function pick(arr, rng) {
    return arr[Math.floor(rng() * arr.length)];
  }

  function shuffle(arr, rng) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function uniquePick(arr, count, rng) {
    return shuffle(arr, rng).slice(0, count);
  }

  function timeString(base, offset) {
    const total = base + offset;
    const h = Math.floor(total / 60);
    const m = total % 60;
    return `${pad(h, 2)}:${pad(m, 2)}`;
  }

  function dnaToken(run, level, seed) {
    const h = cyrb128(seed).map(n => n.toString(36).toUpperCase().slice(0, 3)).join('-');
    return `CF-${pad(run, 3)}-${pad(level, 3)}-${h}`;
  }

  function storeDNA(dna) {
    let recent = [];
    try { recent = JSON.parse(localStorage.getItem(STORAGE.dna) || '[]'); } catch (_) {}
    recent.unshift(dna);
    recent = [...new Set(recent)].slice(0, 12);
    localStorage.setItem(STORAGE.dna, JSON.stringify(recent));
  }

  function generateCase(run, level) {
    let seed = `${Date.now()}|${run}|${level}|${Math.random()}`;
    let rng = rngFrom(seed);
    let dna = dnaToken(run, level, seed);
    const recent = JSON.parse(localStorage.getItem(STORAGE.dna) || '[]');
    let guard = 0;
    while (recent.includes(dna) && guard < 5) {
      seed += '|reroll';
      rng = rngFrom(seed);
      dna = dnaToken(run, level, seed);
      guard++;
    }

    const suspectCount = Math.min(6, 3 + Math.floor((level - 1) / 3));
    const location = pick(DATA.locations, rng);
    const victim = pick(DATA.victims, rng);
    const motive = pick(DATA.motives, rng);
    const suspectBase = uniquePick(DATA.suspects, suspectCount, rng);
    const killerIndex = Math.floor(rng() * suspectCount);
    const redHerringIndex = (killerIndex + 1 + Math.floor(rng() * (suspectCount - 1))) % suspectCount;
    const baseTime = 20 * 60 + Math.floor(rng() * 70);
    const murderStart = 12 + Math.floor(rng() * 22);
    const murderEnd = murderStart + 4 + Math.floor(rng() * 5);
    const crimeRoom = location.scene;
    const rooms = uniquePick(DATA.rooms.filter(r => r !== crimeRoom), 6, rng);
    const claimedRooms = shuffle([...rooms], rng);
    const actualRooms = shuffle([...rooms], rng);

    const suspects = suspectBase.map((s, i) => {
      const isKiller = i === killerIndex;
      const isRedHerring = i === redHerringIndex;
      const claim = isKiller ? claimedRooms[i % claimedRooms.length] : actualRooms[i % actualRooms.length];
      let actual = isKiller ? crimeRoom : claim;
      if (isRedHerring) actual = pick(rooms.filter(r => r !== claim), rng) || claim;
      return {
        id: `suspect-${i}`,
        ...s,
        isKiller,
        isRedHerring,
        claim,
        actual,
        statement: '',
        reaction: ''
      };
    });

    const killer = suspects[killerIndex];
    const redHerring = suspects[redHerringIndex];
    const witness = pick(suspects.filter(s => !s.isKiller), rng);
    const witnessRoom = witness.claim;
    const killerClaimTime = timeString(baseTime, murderStart + 1);
    const doorTime = timeString(baseTime, murderStart + 2);
    const cameraTime = timeString(baseTime, murderStart + 3);
    const witnessTime = timeString(baseTime, murderStart + 4);
    const falseTime = timeString(baseTime, murderEnd + 8);

    suspects.forEach((s) => {
      const lineTone = s.isKiller
        ? `Saya di ${s.claim} dari ${timeString(baseTime, murderStart - 4)} sampai ${timeString(baseTime, murderEnd + 6)}. Saya tidak mendekati ${crimeRoom}.`
        : s.isRedHerring
          ? `Saya sempat keluar dari ${s.claim}, tapi itu setelah ${falseTime}. Tidak ada hubungannya dengan korban.`
          : `Saya berada di ${s.claim}. Kalau perlu cek siapa pun di sekitar sana.`;
      s.statement = lineTone;
      s.reaction = s.isKiller
        ? `“Kau memutar kalimatku. Saya tidak punya alasan untuk menyentuh ${location.clueObject} itu.”`
        : s.isRedHerring
          ? `“Saya memang bohong soal tempat, tapi bukan soal waktu. Itu beda. Tolong otak manusia dipakai sedikit.”`
          : `“Saya tidak suka dituduh, tapi timeline saya bisa dicek.”`;
    });

    const contradictionText = `${killer.name} mengaku berada di ${killer.claim} saat ${killerClaimTime}, tapi log akses menempatkannya di ${crimeRoom} pada ${doorTime}.`;

    const evidence = [
      {
        id: 'ev-access',
        type: 'LOG AKSES',
        title: `${location.clueObject} terekam`,
        text: `${location.clueObject} milik ${killer.name} aktif di dekat ${crimeRoom} pada ${doorTime}. Ini langsung merusak alibinya.`,
        critical: true,
        tag: 'killer'
      },
      {
        id: 'ev-camera',
        type: 'REKAMAN KORIDOR',
        title: 'Bayangan di frame mati',
        text: `Kamera menangkap sosok dengan barang pribadi ${killer.item} bergerak menuju ${crimeRoom} pada ${cameraTime}.`,
        critical: true,
        tag: 'killer'
      },
      {
        id: 'ev-witness',
        type: 'SAKSI',
        title: `Pernyataan ${witness.name}`,
        text: `${witness.name} mendengar langkah dari arah ${crimeRoom} pada ${witnessTime}, bukan dari ${killer.claim}.`,
        critical: true,
        tag: 'killer'
      },
      {
        id: 'ev-false',
        type: 'CLUE PALSU',
        title: `${redHerring.item} ditemukan`,
        text: `${redHerring.item} ditemukan dekat lokasi, tapi log waktu menunjukkan ${redHerring.name} baru melewati area itu pada ${falseTime}, setelah jendela kejadian.`,
        critical: false,
        tag: 'red-herring'
      },
      {
        id: 'ev-motive',
        type: 'MOTIF',
        title: 'Catatan ancaman rapat',
        text: `Korban mencatat bahwa ${killer.name} terkait dengan alasan utama konflik: ${motive}.`,
        critical: false,
        tag: 'motive'
      },
      {
        id: 'ev-clock',
        type: 'TIMELINE',
        title: 'Jam ruangan meleset',
        text: `Jam dekat ${crimeRoom} terlambat tujuh menit. Beberapa alibi tampak cocok hanya kalau jam rusak dianggap benar. Trik murahan, tapi manusia tetap saja jatuh.`,
        critical: false,
        tag: 'timeline'
      }
    ];

    const extraCount = Math.min(6, Math.floor(level / 2));
    const extras = uniquePick(DATA.evidenceNames, extraCount, rng).map((name, idx) => ({
      id: `ev-extra-${idx}`,
      type: idx % 2 ? 'ARSIP' : 'DETAIL KECIL',
      title: name,
      text: makeExtraEvidence(name, suspects, crimeRoom, rng),
      critical: false,
      tag: 'noise'
    }));

    const allEvidence = shuffle([...evidence, ...extras], rng);
    const timeline = [
      { time: timeString(baseTime, murderStart - 10), text: `${victim.name} terlihat memasuki ${crimeRoom}.` },
      { time: timeString(baseTime, murderStart - 4), text: `${killer.name} mengaku sudah berada di ${killer.claim}.` },
      { time: timeString(baseTime, murderStart), text: `Jendela kejadian dimulai. Saksi mendengar suara benda jatuh.` },
      { time: doorTime, text: `Log akses mencatat ${location.clueObject} milik ${killer.name} di dekat ${crimeRoom}.`, key: true },
      { time: cameraTime, text: `Kamera koridor kehilangan dua frame, lalu menangkap bayangan menuju ${crimeRoom}.`, key: true },
      { time: timeString(baseTime, murderEnd), text: `Jendela kejadian berakhir. Lorong kembali kosong.` },
      { time: falseTime, text: `${redHerring.name} terlihat melewati area sekitar setelah kejadian. Ini mencurigakan, tapi terlambat.` }
    ];

    const contradictions = shuffle([
      { id: 'con-killer', text: contradictionText, correct: true },
      { id: 'con-red', text: `${redHerring.name} meninggalkan ${redHerring.item}, tapi waktunya terjadi setelah jendela kejadian. Itu mencurigakan, bukan bukti pelaku.`, correct: false },
      { id: 'con-witness', text: `${witness.name} tidak melihat wajah siapa pun, jadi kesaksiannya berdiri sendiri tanpa log akses. Lemah kalau dipakai sendirian.`, correct: false },
      { id: 'con-clock', text: `Jam rusak membuat semua orang terlihat aneh, tapi tidak menunjuk satu pelaku tanpa bukti lain.`, correct: false }
    ], rng);

    return {
      seed,
      dna,
      level,
      title: `Kasus ${pad(level)}: ${shortCaseTitle(location.name, victim.name, rng)}`,
      location,
      victim,
      motive,
      suspects,
      killerId: killer.id,
      killerName: killer.name,
      redHerringId: redHerring.id,
      window: `${timeString(baseTime, murderStart)} - ${timeString(baseTime, murderEnd)}`,
      summary: `${location.mood} ${victim.name}, ${victim.role}, ditemukan tak bernyawa di ${crimeRoom}. Laporan awal menyebut ${motive}.`,
      openingLine: `“${victim.name} bukan korban acak. Seseorang menunggu waktu yang cukup sempit, lalu berharap semua orang menyalahkan jam.”`,
      allEvidence,
      timeline,
      contradictions,
      correctEvidenceIds: evidence.filter(e => e.tag === 'killer').map(e => e.id),
      correctContradictionId: 'con-killer'
    };
  }

  function makeExtraEvidence(name, suspects, room, rng) {
    const s = pick(suspects, rng);
    const fragments = [
      `${name} menyebut ${s.name}, tapi tidak mengunci waktu kejadian. Berguna sebagai konteks, bukan palu terakhir.`,
      `${name} ditemukan di sekitar ${room}. Terlihat penting, tapi belum cukup untuk mematahkan alibi siapa pun.`,
      `${name} cocok dengan rutinitas gedung, bukan langsung dengan pelaku. Detail kecil, jangan disembah seperti wahyu.`,
      `${name} menjelaskan kenapa beberapa saksi salah membaca waktu malam itu.`
    ];
    return pick(fragments, rng);
  }

  function shortCaseTitle(locationName, victimName, rng) {
    const nouns = ['Lorong yang Tidak Mengaku', 'Jam yang Berbohong', 'Arsip di Bawah Hujan', 'Bayangan Setelah Lampu Padam', 'Alibi yang Terlalu Rapi', 'Suara di Frame Mati'];
    return pick(nouns, rng) + ` / ${victimName.split(' ')[0]}`;
  }

  function startRun() {
    const nextRun = getNumber(STORAGE.runs) + 1;
    setNumber(STORAGE.runs, nextRun);
    state = {
      run: nextRun,
      level: 1,
      score: 0,
      sanity: 100,
      trust: 100,
      pressure: 0,
      evidenceUnlocked: new Set(),
      interrogated: new Set(),
      reportRead: false,
      timelineRead: false,
      status: 'playing',
      caseData: null
    };
    newCase(1);
    els.startOverlay.classList.add('hidden-start');
    setTimeout(() => els.startOverlay.classList.add('hidden'), 330);
    toast('RUN dibuka. Mulai baca, bukan asal tuduh. Berat, memang.');
  }

  function newCase(level) {
    if (!state) return;
    state.level = level;
    state.sanity = Math.min(100, Math.max(42, state.sanity + 12));
    state.trust = Math.min(100, Math.max(45, state.trust + 6));
    state.pressure = 0;
    state.evidenceUnlocked = new Set();
    state.interrogated = new Set();
    state.reportRead = false;
    state.timelineRead = false;
    state.status = 'playing';
    state.caseData = generateCase(state.run, level);
    storeDNA(state.caseData.dna);
    activeSelection = { suspect: null, evidence: null, contradiction: null };
    renderAll();
    setDialogue('DETECTIVE', state.caseData.openingLine);
    log(`Kasus baru dibuka. ${state.caseData.suspects.length} tersangka. Jendela kejadian ${state.caseData.window}.`);
  }

  function renderAll() {
    renderHUD();
    renderDossier();
    renderSuspects();
    renderEvidence();
    renderTimeline();
    renderSceneDefault();
    els.choicePanel.classList.add('hidden');
  }

  function renderHUD() {
    const runs = state ? state.run : getNumber(STORAGE.runs);
    els.runCounter.textContent = `RUN ${pad(runs)}`;
    els.startRunLine.textContent = `RUN ${pad(getNumber(STORAGE.runs) + 1)}`;
    const level = state?.level || 1;
    els.caseLevel.textContent = pad(level);
    const sanity = state?.sanity ?? 100;
    els.sanityMeter.style.width = `${Math.max(0, sanity)}%`;
    els.sanityText.textContent = `${Math.max(0, Math.round(sanity))}%`;
    const evidenceTotal = state?.caseData?.allEvidence.length || 0;
    const evidenceFound = state?.evidenceUnlocked?.size || 0;
    els.evidenceCount.textContent = `${pad(evidenceFound, 2)}/${pad(evidenceTotal, 2)}`;
    els.pressureText.textContent = pressureLabel(state?.pressure || 0);
    els.trustText.textContent = `${Math.max(0, Math.round(state?.trust ?? 100))}%`;
    els.scoreText.textContent = String(state?.score || 0);
  }

  function pressureLabel(n) {
    if (n < 3) return 'LOW';
    if (n < 6) return 'RISING';
    if (n < 9) return 'HIGH';
    return 'CRITICAL';
  }

  function renderDossier() {
    if (!state?.caseData) return;
    const c = state.caseData;
    els.caseDNA.textContent = c.dna;
    els.caseTitle.textContent = c.title;
    els.caseSummary.textContent = c.summary;
    els.metaLocation.textContent = c.location.name;
    els.metaVictim.textContent = `${c.victim.name}, ${c.victim.role}`;
    els.metaWindow.textContent = c.window;
  }

  function renderSceneDefault() {
    if (!state?.caseData) return;
    const c = state.caseData;
    els.sceneKicker.textContent = `ACTIVE CASE // ${c.dna}`;
    els.sceneTitle.textContent = c.title;
    els.sceneText.textContent = c.summary;
  }

  function renderSuspects() {
    if (!state?.caseData) return;
    const c = state.caseData;
    els.suspectCount.textContent = `${c.suspects.length} orang`;
    els.suspectList.innerHTML = c.suspects.map(s => `
      <article class="suspect-card ${state.interrogated.has(s.id) ? 'interrogated' : ''} ${activeSelection.suspect === s.id ? 'marked' : ''}">
        <span class="suspect-role">${escapeHTML(s.role)}</span>
        <h4>${escapeHTML(s.name)}</h4>
        <p>${state.interrogated.has(s.id) ? escapeHTML(s.statement) : `Belum diinterogasi. Ciri: ${escapeHTML(s.temperament)}.`}</p>
      </article>
    `).join('');
  }

  function renderEvidence() {
    if (!state?.caseData) return;
    const c = state.caseData;
    const unlocked = c.allEvidence.filter(e => state.evidenceUnlocked.has(e.id));
    if (!unlocked.length) {
      els.evidenceBoard.innerHTML = '<div class="empty-hint">Bukti belum dibuka. Periksa dokumen, jangan cuma mandang UI.</div>';
      return;
    }
    els.evidenceBoard.innerHTML = unlocked.map(e => `
      <article class="evidence-card ${e.critical ? 'critical' : ''}">
        <span class="evidence-type">${escapeHTML(e.type)}</span>
        <h4>${escapeHTML(e.title)}</h4>
        <p>${escapeHTML(e.text)}</p>
      </article>
    `).join('');
  }

  function renderTimeline() {
    if (!state?.caseData) return;
    const c = state.caseData;
    if (!state.reportRead) {
      els.timelineStatus.textContent = 'locked';
      els.timelineList.innerHTML = '<p class="muted">Timeline akan terbuka setelah laporan awal dibaca.</p>';
      return;
    }
    els.timelineStatus.textContent = state.timelineRead ? 'mapped' : 'partial';
    const visible = state.timelineRead ? c.timeline : c.timeline.slice(0, 3);
    els.timelineList.innerHTML = visible.map(t => `
      <article class="timeline-item">
        <span class="time-label">${escapeHTML(t.time)}</span>
        <p>${escapeHTML(t.text)}</p>
      </article>
    `).join('');
  }

  function readReport() {
    if (!guardPlaying()) return;
    state.reportRead = true;
    unlockEvidenceById('ev-motive', false);
    renderTimeline();
    renderEvidence();
    renderHUD();
    setScene('LAPORAN AWAL', 'Dokumen kasus dibuka.', state.caseData.summary);
    setDialogue('DETECTIVE', pick(DATA.detectiveLines, rngFrom(`${state.caseData.seed}|detective|${state.pressure}`)));
    spendAction(`Laporan awal dibaca. Motif mulai terlihat, tapi motif bukan vonis.`);
  }

  function interrogateMenu() {
    if (!guardPlaying()) return;
    const c = state.caseData;
    showChoices('Interogasi Tersangka', 'Pilih siapa yang mau ditekan. Jawaban mereka akan masuk ke board.', c.suspects.map(s => ({
      label: s.name,
      sub: `${s.role} · ${state.interrogated.has(s.id) ? 'sudah bicara' : 'belum bicara'}`,
      handler: () => interrogate(s.id)
    })));
  }

  function interrogate(id) {
    const s = state.caseData.suspects.find(x => x.id === id);
    if (!s) return;
    const first = !state.interrogated.has(id);
    state.interrogated.add(id);
    if (s.isKiller && first) unlockRandomKillerEvidence(0.55);
    if (s.isRedHerring && first) unlockEvidenceById('ev-false', false);
    setScene('INTEROGASI', s.name, `${s.name}, ${s.role}. Gaya bicara: ${s.temperament}. Tanda kecil: ${pick(s.tells, rngFrom(`${state.caseData.seed}|tell|${id}`))}.`);
    setDialogue(s.name.toUpperCase(), first ? `“${s.statement}”` : s.reaction);
    spendAction(`${s.name} diinterogasi. Pernyataannya sudah masuk ke papan tersangka.`);
    hideChoices();
    renderSuspects();
    renderEvidence();
  }

  function inspectEvidence() {
    if (!guardPlaying()) return;
    const locked = state.caseData.allEvidence.filter(e => !state.evidenceUnlocked.has(e.id));
    if (!locked.length) {
      setDialogue('DETECTIVE', '“Semua bukti sudah terbuka. Sekarang tinggal berani berpikir lurus.”');
      log('Semua bukti sudah dibuka. Lanjut deduksi akhir. Jangan drama.');
      return;
    }
    const rng = rngFrom(`${state.caseData.seed}|evidence|${state.pressure}|${state.evidenceUnlocked.size}`);
    const priority = locked.find(e => e.id === 'ev-access') || locked.find(e => e.critical) || pick(locked, rng);
    state.evidenceUnlocked.add(priority.id);
    setScene('BUKTI DIBUKA', priority.title, priority.text);
    setDialogue('DETECTIVE', priority.critical
      ? '“Ini bukan sekadar petunjuk. Ini paku di peti alibi.”'
      : '“Detail ini berguna, tapi jangan buru-buru menyembahnya sebagai kebenaran.”');
    spendAction(`Bukti dibuka: ${priority.title}.`);
    renderEvidence();
  }

  function mapTimeline() {
    if (!guardPlaying()) return;
    if (!state.reportRead) {
      toast('Buka laporan awal dulu. Timeline tanpa laporan itu cuma jam ngambek.');
      return;
    }
    state.timelineRead = true;
    unlockEvidenceById('ev-clock', false);
    unlockRandomKillerEvidence(0.35);
    setScene('TIMELINE DISUSUN', 'Urutan kejadian mulai mengunci.', `Jendela kejadian ada di ${state.caseData.window}. Perhatikan siapa yang mengaku berada jauh dari lokasi, tapi terbaca mendekat oleh sistem.`);
    setDialogue('DETECTIVE', '“Alibi boleh cantik. Timeline tidak peduli.”');
    spendAction('Timeline disusun. Kontradiksi utama makin kelihatan.');
    renderTimeline();
    renderEvidence();
  }

  function deduceMenu() {
    if (!guardPlaying()) return;
    if (state.evidenceUnlocked.size < 3 || state.interrogated.size < Math.min(2, state.caseData.suspects.length)) {
      toast('Bukti dan interogasi masih terlalu sedikit. Mau nuduh pakai feeling? Hebat, calon salah vonis.');
      punish(8, 'Deduksi terlalu cepat membuat teori retak.');
      return;
    }
    activeSelection = { suspect: null, evidence: null, contradiction: null };
    renderDeductionStep('suspect');
  }

  function renderDeductionStep(step) {
    const c = state.caseData;
    if (step === 'suspect') {
      showChoices('Deduksi Akhir: Siapa Pelakunya?', 'Pilih orang yang alibinya paling rusak oleh bukti dan timeline.', c.suspects.map(s => ({
        label: s.name,
        sub: s.statement,
        selected: activeSelection.suspect === s.id,
        handler: () => {
          activeSelection.suspect = s.id;
          renderSuspects();
          renderDeductionStep('evidence');
        }
      })));
      return;
    }

    if (step === 'evidence') {
      const unlocked = c.allEvidence.filter(e => state.evidenceUnlocked.has(e.id));
      showChoices('Deduksi Akhir: Bukti Kunci', 'Pilih bukti yang benar-benar mematahkan alibi, bukan clue gaya-gayaan.', unlocked.map(e => ({
        label: e.title,
        sub: e.text,
        selected: activeSelection.evidence === e.id,
        handler: () => {
          activeSelection.evidence = e.id;
          renderDeductionStep('contradiction');
        }
      })), [
        { label: 'Kembali ke tersangka', handler: () => renderDeductionStep('suspect') }
      ]);
      return;
    }

    showChoices('Deduksi Akhir: Kontradiksi Timeline', 'Pilih kalimat yang menjelaskan kenapa alibi pelaku runtuh.', c.contradictions.map(con => ({
      label: con.text,
      sub: con.correct ? 'Terasa terlalu bersih untuk diabaikan.' : 'Mungkin penting, mungkin cuma jebakan licin.',
      selected: activeSelection.contradiction === con.id,
      handler: () => {
        activeSelection.contradiction = con.id;
        renderFinalSubmit();
      }
    })), [
      { label: 'Kembali ke bukti', handler: () => renderDeductionStep('evidence') }
    ]);
  }

  function renderFinalSubmit() {
    const suspect = state.caseData.suspects.find(s => s.id === activeSelection.suspect);
    const evidence = state.caseData.allEvidence.find(e => e.id === activeSelection.evidence);
    const contradiction = state.caseData.contradictions.find(c => c.id === activeSelection.contradiction);
    els.choicePanel.classList.remove('hidden');
    els.choicePanel.innerHTML = `
      <h3>Konfirmasi Teori</h3>
      <p>Pelaku: <b>${escapeHTML(suspect?.name || '--')}</b><br>
      Bukti: <b>${escapeHTML(evidence?.title || '--')}</b><br>
      Kontradiksi: <b>${escapeHTML(contradiction?.text || '--')}</b></p>
      <div class="choice-grid">
        <button data-final="submit" class="danger-action">Kunci Deduksi</button>
        <button data-final="back">Ubah Teori</button>
      </div>
    `;
  }

  function submitDeduction() {
    const c = state.caseData;
    const suspectOK = activeSelection.suspect === c.killerId;
    const evidenceOK = c.correctEvidenceIds.includes(activeSelection.evidence);
    const contradictionOK = activeSelection.contradiction === c.correctContradictionId;

    if (suspectOK && evidenceOK && contradictionOK) {
      solveCase();
      return;
    }

    let reason = 'Teori salah. ';
    if (!suspectOK) reason += 'Tersangka yang dipilih tidak cocok dengan timeline. ';
    if (!evidenceOK) reason += 'Bukti yang dipilih belum cukup mematahkan alibi. ';
    if (!contradictionOK) reason += 'Kontradiksi timeline keliru. ';
    punish(28, reason.trim());
    hideChoices();
    setDialogue('DETECTIVE', '“Teori yang salah tidak cuma gagal. Ia memberi pelaku waktu.”');
    if (state.sanity <= 0) collapseCase();
  }

  function solveCase() {
    const c = state.caseData;
    const bonus = Math.max(180, Math.round((state.sanity * 9) + (state.trust * 6) + (state.evidenceUnlocked.size * 120) - (state.pressure * 55)));
    state.score += bonus;
    setNumber(STORAGE.solved, getNumber(STORAGE.solved) + 1);
    setNumber(STORAGE.bestCase, Math.max(getNumber(STORAGE.bestCase), state.level));
    setNumber(STORAGE.bestScore, Math.max(getNumber(STORAGE.bestScore), state.score));
    state.status = 'solved';
    els.frame.classList.add('solved');
    setTimeout(() => els.frame.classList.remove('solved'), 700);
    hideChoices();
    renderHUD();
    setScene('CASE SOLVED', `${c.killerName} tidak punya tempat sembunyi.`, `Kebenaran terkunci lewat ${c.window}. Pelaku runtuh bukan karena pengakuan, tapi karena alibinya kalah dari waktu.`);
    setDialogue('DETECTIVE', `“${c.killerName}. Bukan karena kau paling gugup. Karena hanya alibimu yang harus memalsukan ruang dan waktu sekaligus.”`);
    log(`CASE SOLVED. Bonus ${bonus}. Case berikutnya akan diracik ulang, karena repetisi itu penyakit malas.`);
    showChoices('Kasus Selesai', `Pelaku: ${c.killerName}. Score +${bonus}.`, [
      { label: `Lanjut ke Case ${pad(state.level + 1)}`, sub: 'Kasus baru, pola baru, tersangka baru.', handler: () => newCase(state.level + 1) },
      { label: 'Restart Run', sub: 'Mulai dari run baru.', handler: () => resetToStart() }
    ]);
  }

  function collapseCase() {
    const c = state.caseData;
    state.status = 'collapsed';
    setNumber(STORAGE.failed, getNumber(STORAGE.failed) + 1);
    hideChoices();
    renderHUD();
    setScene('CASE COLLAPSED', 'Teori runtuh sebelum kebenaran selesai bicara.', `Pelaku asli tetap bergerak. Kasus ini mengarah ke ${c.killerName}, tapi deduksi gagal menguncinya.`);
    setDialogue('SYSTEM', '“Your accusation broke the wrong life. The real killer left before the rain stopped.”');
    log('Case collapsed. Sanity habis. Itu akibatnya kalau teori dipaksa hidup padahal bukti masih kurang.');
    showChoices('Case Collapsed', 'Run ini selesai. Mulai lagi dengan case baru.', [
      { label: 'Start Run Baru', sub: 'Counter run akan naik.', handler: () => resetToStart() }
    ]);
  }

  function resetToStart() {
    state = null;
    activeSelection = { suspect: null, evidence: null, contradiction: null };
    renderInitial();
    hideChoices();
    els.startOverlay.classList.remove('hidden', 'hidden-start');
  }

  function spendAction(message) {
    state.pressure += 1;
    if (state.pressure > 7) {
      state.trust = Math.max(0, state.trust - 2);
    }
    log(message);
    renderHUD();
  }

  function punish(amount, message) {
    if (!state) return;
    state.sanity = Math.max(0, state.sanity - amount);
    state.trust = Math.max(0, state.trust - Math.round(amount * 0.7));
    state.pressure += 1;
    els.frame.classList.add('damage');
    setTimeout(() => els.frame.classList.remove('damage'), 450);
    log(message);
    toast(message);
    renderHUD();
  }

  function unlockEvidenceById(id, render = true) {
    const exists = state.caseData.allEvidence.some(e => e.id === id);
    if (exists) state.evidenceUnlocked.add(id);
    if (render) {
      renderEvidence();
      renderHUD();
    }
  }

  function unlockRandomKillerEvidence(chance) {
    if (Math.random() > chance) return;
    const locked = state.caseData.allEvidence.filter(e => e.critical && !state.evidenceUnlocked.has(e.id));
    if (!locked.length) return;
    const ev = locked[Math.floor(Math.random() * locked.length)];
    state.evidenceUnlocked.add(ev.id);
  }

  function showChoices(title, text, choices, extras = []) {
    els.choicePanel.classList.remove('hidden');
    els.choicePanel.innerHTML = `
      <h3>${escapeHTML(title)}</h3>
      <p>${escapeHTML(text)}</p>
      <div class="choice-grid">
        ${choices.map((choice, index) => `
          <button class="${choice.selected ? 'selected' : ''}" data-choice="${index}">
            <b>${escapeHTML(choice.label)}</b><br>
            <span>${escapeHTML(choice.sub || '')}</span>
          </button>
        `).join('')}
        ${extras.map((choice, index) => `
          <button data-extra-choice="${index}">
            <b>${escapeHTML(choice.label)}</b><br>
            <span>${escapeHTML(choice.sub || '')}</span>
          </button>
        `).join('')}
      </div>
    `;
    els.choicePanel._choices = choices;
    els.choicePanel._extras = extras;
  }

  function hideChoices() {
    els.choicePanel.classList.add('hidden');
    els.choicePanel.innerHTML = '';
    els.choicePanel._choices = [];
    els.choicePanel._extras = [];
  }

  function setScene(kicker, title, text) {
    els.sceneKicker.textContent = kicker;
    els.sceneTitle.textContent = title;
    els.sceneText.textContent = text;
  }

  function setDialogue(speaker, text) {
    els.speakerTag.textContent = speaker;
    els.dialogueText.textContent = text;
  }

  function log(text) {
    els.caseLog.textContent = text;
  }

  function toast(text) {
    els.toast.textContent = text;
    els.toast.classList.add('show');
    clearTimeout(els.toast._t);
    els.toast._t = setTimeout(() => els.toast.classList.remove('show'), 2500);
  }

  function guardPlaying() {
    if (!state || !state.caseData) {
      toast('Start dulu. Kasus belum dibuka, Sherlock.');
      return false;
    }
    if (state.status !== 'playing') {
      toast('Case ini sudah selesai. Pilih lanjut atau restart.');
      return false;
    }
    return true;
  }

  function renderInitial() {
    const runs = getNumber(STORAGE.runs);
    els.runCounter.textContent = `RUN ${pad(runs)}`;
    els.startRunLine.textContent = `RUN ${pad(runs + 1)}`;
    els.startTitle.textContent = 'LET\'S START';
    els.caseLevel.textContent = '001';
    els.sanityMeter.style.width = '100%';
    els.sanityText.textContent = '100%';
    els.evidenceCount.textContent = '00/00';
    els.pressureText.textContent = 'LOW';
    els.trustText.textContent = '100%';
    els.scoreText.textContent = '0';
    els.caseDNA.textContent = 'DNA --';
    els.caseTitle.textContent = 'Belum ada kasus.';
    els.caseSummary.textContent = 'Tekan start. Karena rupanya kasus tidak akan menyelesaikan dirinya sendiri.';
    els.metaLocation.textContent = '--';
    els.metaVictim.textContent = '--';
    els.metaWindow.textContent = '--';
    els.sceneKicker.textContent = 'No active case.';
    els.sceneTitle.textContent = 'Meja investigasi kosong.';
    els.sceneText.textContent = 'Buka kasus untuk mulai membaca laporan, memeriksa bukti, dan mematahkan alibi.';
    els.speakerTag.textContent = 'DETECTIVE';
    els.dialogueText.textContent = '“Tidak ada kasus yang rapi. Yang ada cuma kebohongan yang belum terbaca.”';
    els.evidenceBoard.innerHTML = '<div class="empty-hint">Bukti belum dibuka.</div>';
    els.suspectCount.textContent = '0 orang';
    els.suspectList.innerHTML = '';
    els.timelineStatus.textContent = 'locked';
    els.timelineList.innerHTML = '<p class="muted">Timeline akan terbuka setelah laporan awal dibaca.</p>';
    els.caseLog.textContent = 'Sistem siap. Kasus belum dibuka.';
  }

  function escapeHTML(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  els.startButton.addEventListener('click', startRun);

  els.actionStack.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === 'report') readReport();
    if (action === 'interrogate') interrogateMenu();
    if (action === 'evidence') inspectEvidence();
    if (action === 'timeline') mapTimeline();
    if (action === 'deduce') deduceMenu();
  });

  els.choicePanel.addEventListener('click', (event) => {
    const choice = event.target.closest('[data-choice]');
    const extra = event.target.closest('[data-extra-choice]');
    const final = event.target.closest('[data-final]');
    if (choice) {
      const fn = els.choicePanel._choices?.[Number(choice.dataset.choice)]?.handler;
      if (fn) fn();
    }
    if (extra) {
      const fn = els.choicePanel._extras?.[Number(extra.dataset.extraChoice)]?.handler;
      if (fn) fn();
    }
    if (final) {
      if (final.dataset.final === 'submit') submitDeduction();
      if (final.dataset.final === 'back') renderDeductionStep('suspect');
    }
  });

  els.menuToggle.addEventListener('click', () => {
    const isHidden = els.menuPanel.classList.toggle('hidden');
    els.menuToggle.setAttribute('aria-expanded', String(!isHidden));
  });

  els.closeMenu.addEventListener('click', () => {
    els.menuPanel.classList.add('hidden');
    els.menuToggle.setAttribute('aria-expanded', 'false');
  });

  els.menuPanel.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-menu]');
    if (!btn) return;
    const action = btn.dataset.menu;
    if (action === 'resume') {
      els.menuPanel.classList.add('hidden');
      els.menuToggle.setAttribute('aria-expanded', 'false');
    }
    if (action === 'restart') {
      resetToStart();
      els.menuInfo.textContent = 'Run direstart. Counter berikutnya akan naik saat file dibuka lagi.';
    }
    if (action === 'stats') {
      els.menuInfo.innerHTML = `Run: <b>${getNumber(STORAGE.runs)}</b><br>Case terselesaikan: <b>${getNumber(STORAGE.solved)}</b><br>Case gagal: <b>${getNumber(STORAGE.failed)}</b><br>Best case: <b>${pad(getNumber(STORAGE.bestCase))}</b><br>Best score: <b>${getNumber(STORAGE.bestScore)}</b>`;
    }
    if (action === 'howto') {
      els.menuInfo.textContent = 'Cara menang: baca laporan, interogasi minimal dua orang, buka beberapa bukti, susun timeline, lalu kunci 3 hal: pelaku, bukti pematah alibi, dan kontradiksi timeline. Jangan asal nuduh, nanti sanity hancur seperti niat belajar jam 2 pagi.';
    }
    if (action === 'reset') {
      Object.values(STORAGE).forEach(key => localStorage.removeItem(key));
      resetToStart();
      els.menuInfo.textContent = 'Data lokal direset. Bersih. Seolah semua keputusan buruk belum pernah terjadi.';
    }
  });

  renderInitial();
})();
