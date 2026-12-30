(() => {
  'use strict';

  const STORAGE_KEY = 'review_app_db_v1';

  // --- SVG Icons ---
  const Icons = {
    plus: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    back: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
    chevron: `<svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
    search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7.5"/><line x1="20" y1="20" x2="16.5" y2="16.5"/></svg>`,
    users: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    archive: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>`,
    inbox: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>`,
    folder: `<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/></svg>`,
    deck: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/></svg>`,
    cardsSmall: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="7" width="13" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/></svg>`,
    editSmall: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
    playSmall: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><polygon points="10 8 16 12 10 16 10 8" fill="currentColor"/></svg>`,
    play: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
    checkCircle: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bd70" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><polyline points="8 12.5 11 15.5 16.5 9.5"/></svg>`,
    dots: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>`,
    speaker: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/></svg>`,
    close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    undo: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>`,
    swap: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`,
    edit: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
    clear: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm3.7 12.3a1 1 0 0 1-1.4 1.4L12 13.4l-2.3 2.3a1 1 0 1 1-1.4-1.4l2.3-2.3-2.3-2.3a1 1 0 0 1 1.4-1.4L12 10.6l2.3-2.3a1 1 0 0 1 1.4 1.4L13.4 12l2.3 2.3z"/></svg>`
  };

  // --- Helpers ---
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9));
  const nowMs = () => Date.now();

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function relativeShort(ts) {
    if (!ts) return 'Never';
    const sec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (sec < 60) return 'now';
    const min = Math.floor(sec / 60);
    if (min < 60) return `${min}m ago`;
    const hr = Math.floor(min / 60);
    if (hr < 24) return `${hr}h ago`;
    const days = Math.floor(hr / 24);
    if (days < 365) return `${days}d ago`;
    return `${Math.floor(days / 365)}y ago`;
  }

  function formatInterval(seconds) {
    if (seconds < 3600) return `${Math.max(1, Math.round(seconds / 60))}m`;
    const hours = seconds / 3600;
    if (hours < 24) return `${Math.round(hours)}h`;
    const days = seconds / 86400;
    if (days < 30) return `${Math.round(days)}d`;
    if (days < 365) {
      const mo = days / 30;
      return mo < 10 ? `${mo.toFixed(1)}mo` : `${Math.round(mo)}mo`;
    }
    return `${(days / 365).toFixed(1)}y`;
  }

  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m === 0 ? `${s}s` : `${m}m ${s}s`;
  }

  function dayKey(ts) {
    const d = new Date(ts);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function startOfDay(ts) {
    const d = new Date(ts);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }

  function containsArabic(text) {
    return /[\u0600-\u06FF\u0750-\u077F]/.test(text || '');
  }

  let cachedVoices = [];
  let speechToken = 0;

  function loadSystemVoices() {
    if (!('speechSynthesis' in window)) return [];
    const list = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    if (list && list.length) cachedVoices = list;
    return cachedVoices;
  }

  if ('speechSynthesis' in window) {
    loadSystemVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      loadSystemVoices();
      if (ui.tab === 'account') render();
    };
  }

  function scoreVoice(v, preferredLang) {
    const name = (v.name || '').toLowerCase();
    const lang = (v.lang || '').toLowerCase();
    const pref = (preferredLang || 'en-US').toLowerCase();
    const prefBase = pref.split('-')[0];
    if (!lang.startsWith(prefBase)) return -1000;

    let score = 0;
    if (lang === pref) score += 35;
    else if (prefBase === 'en' && (lang === 'en-us' || lang === 'en-gb')) score += 20;

    // Top studio Neural / Natural / Apple Enhanced voices
    if (name.includes('natural')) score += 120;
    if (name.includes('neural')) score += 110;
    if (name.includes('multilingual')) score += 95;
    if (name.includes('online')) score += 60;
    if (name.includes('enhanced') || name.includes('premium') || name.includes('siri')) score += 105;
    if (/\b(ava|andrew|emma|aria|jenny|guy|brian|sonia|ryan|zoe|evan|nicky|aaron)\b/.test(name)) score += 75;
    if (name.includes('google us english') || name.includes('google uk english')) score += 90;
    if (name.includes('google')) score += 65;
    if (/\b(samantha|daniel|karen|moira|tessa|alex|serena|martha|arthur)\b/.test(name)) score += 50;
    if (prefBase === 'ar' && /\b(maged|mariam|tarik|laila|salma|shakir|hamed|zariyah)\b/.test(name)) score += 80;

    // Strongly penalize robotic legacy Windows voices
    if (/\b(david|mark|george|hazel|susan|heera|ravi|espeak|compact)\b/.test(name)) score -= 90;
    if (name.includes('zira')) score -= 35;
    return score;
  }

  function getRankedVoices(langCode) {
    const voices = loadSystemVoices();
    return voices
      .map(v => ({ voice: v, score: scoreVoice(v, langCode) }))
      .filter(x => x.score > -500)
      .sort((a, b) => b.score - a.score);
  }

  function pickBestVoice(langCode, preferredVoiceURI) {
    const voices = loadSystemVoices();
    if (preferredVoiceURI) {
      const exact = voices.find(v => v.voiceURI === preferredVoiceURI || v.name === preferredVoiceURI);
      if (exact) return exact;
    }
    const ranked = getRankedVoices(langCode);
    return ranked.length ? ranked[0].voice : null;
  }

  function extractSingleEnglishWord(text) {
    const cleaned = (text || '')
      .replace(/\[(Image|Audio)\]/gi, '')
      .replace(/\([^)]*\)/g, '')
      .trim();
    // Match 1 clean English word (e.g. "resilient", "break-up", "serendipity")
    if (/^[a-zA-Z]+(?:[-'][a-zA-Z]+)?$/.test(cleaned) && cleaned.length >= 2 && cleaned.length <= 32) {
      return cleaned.toLowerCase();
    }
    return null;
  }

  async function tryPlayNativeDictionaryAudio(word, token) {
    if (!db.settings.hdDictionaryAudio || !window.MediaStore) return false;
    const accent = (db.settings.ttsLanguage || 'en-US').toLowerCase().includes('gb') ? 'uk' : 'us';
    const cacheId = `dict_${accent}_${word}`;

    // 1. Instant offline playback if already cached in IndexedDB
    const cached = await window.MediaStore.get(cacheId);
    if (token !== speechToken) return true;
    if (cached && cached.blob) {
      return window.MediaStore.playAudio(cacheId);
    }

    // 2. Fetch real native human MP3 with short timeout so offline never stalls
    if (!navigator.onLine) return false;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 1800);
    try {
      const resp = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`, {
        signal: ctrl.signal
      });
      clearTimeout(timer);
      if (!resp.ok || token !== speechToken) return false;
      const json = await resp.json();
      const phonetics = [];
      for (const entry of (Array.isArray(json) ? json : [])) {
        for (const p of (entry.phonetics || [])) {
          if (p.audio && p.audio.trim()) phonetics.push(p.audio.trim());
        }
      }
      if (!phonetics.length) return false;
      const preferredUrl =
        phonetics.find(u => u.toLowerCase().includes(`-${accent}.mp3`)) ||
        phonetics.find(u => u.toLowerCase().includes('-us.mp3')) ||
        phonetics[0];

      const audioResp = await fetch(preferredUrl);
      if (!audioResp.ok || token !== speechToken) return false;
      const blob = await audioResp.blob();
      await window.MediaStore.putBlob(cacheId, blob, `${word}.mp3`, blob.type || 'audio/mpeg');
      if (token !== speechToken) return true;
      return window.MediaStore.playAudio(cacheId);
    } catch (_) {
      clearTimeout(timer);
      return false;
    }
  }

  function speakWithBestTTS(clean, token) {
    if (token !== speechToken || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const isAr = containsArabic(clean);
      const targetLang = isAr ? 'ar-SA' : (db.settings.ttsLanguage || 'en-US');
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = targetLang;
      u.rate = db.settings.ttsRate || 0.96;
      u.pitch = 1.0;
      u.volume = 1.0;

      const voice = pickBestVoice(targetLang, isAr ? '' : (db.settings.ttsVoiceURI || ''));
      if (voice) {
        u.voice = voice;
        u.lang = voice.lang || targetLang;
      }
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  const NEURAL_VOICES = [
    { id: 'en-US-AndrewMultilingualNeural', label: 'Andrew (Deep Studio US) ★', lang: 'en-US' },
    { id: 'en-US-AvaMultilingualNeural', label: 'Ava (Natural Studio US) ★', lang: 'en-US' },
    { id: 'en-US-BrianMultilingualNeural', label: 'Brian (Strong Warm US)', lang: 'en-US' },
    { id: 'en-US-EmmaMultilingualNeural', label: 'Emma (Clear Natural US)', lang: 'en-US' },
    { id: 'en-US-AriaNeural', label: 'Aria (Expressive US)', lang: 'en-US' },
    { id: 'en-US-GuyNeural', label: 'Guy (Confident US)', lang: 'en-US' },
    { id: 'en-GB-RyanNeural', label: 'Ryan (Strong British UK)', lang: 'en-GB' },
    { id: 'en-GB-SoniaNeural', label: 'Sonia (Natural British UK)', lang: 'en-GB' }
  ];

  async function tryPlayNeuralStudioTTS(clean, token) {
    if (!window.MediaStore) return false;
    const isAr = containsArabic(clean);
    const voice = isAr ? 'ar-IQ-BasselNeural' : (db.settings.neuralVoice || 'en-US-AndrewMultilingualNeural');
    const rate = Number(db.settings.ttsRate || 0.96).toFixed(2);
    const cacheId = `ntts_${voice}_${rate}_${clean.toLowerCase().slice(0, 80)}`;

    // 1. Instant offline cache hit from IndexedDB
    const cached = await window.MediaStore.get(cacheId);
    if (token !== speechToken) return true;
    if (cached && cached.blob) {
      return window.MediaStore.playAudio(cacheId);
    }

    // 2. Fetch studio-grade Azure Neural MP3 from local server (/api/tts)
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    try {
      const url = `./api/tts?text=${encodeURIComponent(clean)}&voice=${encodeURIComponent(voice)}&rate=${encodeURIComponent(rate)}`;
      const resp = await fetch(url, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!resp.ok || token !== speechToken) return false;
      const ctype = resp.headers.get('content-type') || '';
      if (!ctype.includes('audio')) return false;
      const blob = await resp.blob();
      if (!blob || blob.size < 256) return false;
      await window.MediaStore.putBlob(cacheId, blob, 'neural.mp3', 'audio/mpeg');
      if (token !== speechToken) return true;
      return window.MediaStore.playAudio(cacheId);
    } catch (_) {
      clearTimeout(timer);
      return false;
    }
  }

  // Silently pre-warm upcoming card audio into IndexedDB so flip & next card play in 0ms
  function prefetchNeuralAudio(text) {
    const clean = (text || '').replace(/\[(Image|Audio)\]/gi, '').replace(/\s+/g, ' ').trim();
    if (!clean || containsArabic(clean) || !window.MediaStore || db.settings.hdDictionaryAudio === false) return;
    const voice = db.settings.neuralVoice || 'en-US-AndrewMultilingualNeural';
    const rate = Number(db.settings.ttsRate || 0.96).toFixed(2);
    const cacheId = `ntts_${voice}_${rate}_${clean.toLowerCase().slice(0, 80)}`;
    window.MediaStore.get(cacheId).then(existing => {
      if (existing && existing.blob) return;
      const url = `./api/tts?text=${encodeURIComponent(clean)}&voice=${encodeURIComponent(voice)}&rate=${encodeURIComponent(rate)}`;
      fetch(url).then(r => (r.ok && (r.headers.get('content-type') || '').includes('audio')) ? r.blob() : null)
        .then(blob => { if (blob && blob.size >= 256) window.MediaStore.putBlob(cacheId, blob, 'neural.mp3', 'audio/mpeg'); })
        .catch(() => {});
    }).catch(() => {});
  }

  function speakText(text) {
    const clean = (text || '')
      .replace(/\[(Image|Audio)\]/gi, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return;
    // Speak English/Latin text only — keep Arabic text silent
    if (containsArabic(clean)) return;

    const token = ++speechToken;
    if (window.MediaStore) window.MediaStore.stopAudio();

    (async () => {
      // Priority 1: Studio Neural AI Voice (Andrew / Ava / Ryan) — cached offline in IndexedDB!
      if (db.settings.hdDictionaryAudio !== false) {
        const playedNeural = await tryPlayNeuralStudioTTS(clean, token);
        if (playedNeural || token !== speechToken) return;

        // Priority 2: Real human dictionary MP3 (works even on static GitHub Pages without server!)
        const singleEnWord = extractSingleEnglishWord(clean);
        if (singleEnWord) {
          const playedDict = await tryPlayNativeDictionaryAudio(singleEnWord, token);
          if (playedDict || token !== speechToken) return;
        }
      }
      // Priority 3: Best local OS voice (Apple Enhanced / Edge Natural / Chrome Google)
      if (token === speechToken) {
        speakWithBestTTS(clean, token);
      }
    })();
  }

  // --- SM-2 Enhanced Spaced Repetition Engine ---
  function scheduleCard(card, rating, now = Date.now()) {
    const next = { ...card };
    next.totalReviews = (next.totalReviews || 0) + 1;
    next.lastReviewedAt = now;
    next.updatedAt = now;

    let nextIntervalSec = 60;
    let requeue = false;

    if (rating === 1) { // Fail
      next.lapses = (next.lapses || 0) + 1;
      next.repetitions = 0;
      next.easeFactor = Math.max(1.3, (next.easeFactor || 2.5) - 0.2);
      next.intervalDays = 0;
      next.state = card.state === 'new' ? 'learning' : 'relearning';
      nextIntervalSec = 60;
      requeue = true;
    } else if (rating === 2) { // Hard
      next.correctReviews = (next.correctReviews || 0) + 1;
      if ((card.repetitions || 0) === 0) {
        next.state = 'learning';
        next.intervalDays = 0.5;
        nextIntervalSec = 12 * 3600;
      } else {
        next.state = 'review';
        next.easeFactor = Math.max(1.3, (next.easeFactor || 2.5) - 0.15);
        next.intervalDays = Math.max(1, (card.intervalDays || 1) * 1.2);
        nextIntervalSec = next.intervalDays * 86400;
      }
    } else if (rating === 3) { // Good
      next.correctReviews = (next.correctReviews || 0) + 1;
      if ((card.repetitions || 0) === 0) {
        next.repetitions = 1;
        next.intervalDays = 1;
      } else if (card.repetitions === 1) {
        next.repetitions = 2;
        next.intervalDays = 6;
      } else {
        next.repetitions += 1;
        next.intervalDays = Math.max(1, Math.round((card.intervalDays || 1) * (next.easeFactor || 2.5)));
      }
      next.state = 'review';
      nextIntervalSec = next.intervalDays * 86400;
    } else { // Easy (4)
      next.correctReviews = (next.correctReviews || 0) + 1;
      next.easeFactor = Math.min(3.0, (next.easeFactor || 2.5) + 0.15);
      if ((card.repetitions || 0) === 0) {
        next.repetitions = 2;
        next.intervalDays = 4;
      } else if (card.repetitions === 1) {
        next.repetitions = 3;
        next.intervalDays = 10;
      } else {
        next.repetitions += 1;
        next.intervalDays = Math.max((card.intervalDays || 1) + 1, Math.round((card.intervalDays || 1) * next.easeFactor * 1.3));
      }
      next.state = 'review';
      nextIntervalSec = next.intervalDays * 86400;
    }

    next.dueDate = now + nextIntervalSec * 1000;
    return { updatedCard: next, nextIntervalSec, requeue };
  }

  function masteryGrade(cards) {
    const reviewed = cards.filter(c => (c.totalReviews || 0) > 0);
    if (!reviewed.length) return { letter: '—', percent: null, color: '#636366' };
    const total = reviewed.reduce((s, c) => s + (c.totalReviews || 0), 0);
    const correct = reviewed.reduce((s, c) => s + (c.correctReviews || 0), 0);
    if (!total) return { letter: '—', percent: null, color: '#636366' };
    const r = correct / total;
    const pct = Math.round(r * 100);
    if (r >= 0.95) return { letter: 'A+', percent: pct, color: '#2d9e56' };
    if (r >= 0.88) return { letter: 'A', percent: pct, color: '#2d9e56' };
    if (r >= 0.78) return { letter: 'B', percent: pct, color: '#367ce0' };
    if (r >= 0.65) return { letter: 'C', percent: pct, color: '#d9a024' };
    if (r >= 0.50) return { letter: 'D', percent: pct, color: '#c95d3a' };
    return { letter: 'F', percent: pct, color: '#d93b3b' };
  }

  // --- Database & Persistence ---
  function defaultSettings() {
    return {
      dailyGoal: 50,
      showIntervalsOnButtons: true,
      autoPlayTTS: true,
      autoPlayMigratedV4: true,
      hdDictionaryAudio: true,
      neuralVoice: 'en-US-AndrewMultilingualNeural',
      ttsLanguage: 'en-US',
      ttsVoiceURI: '',
      ttsRate: 0.96,
      reverseSides: false,
      fontSizeScale: 1.0
    };
  }

  function seedDatabase() {
    const t = nowMs();
    const f1 = { id: uid(), name: 'English Vocabulary', isArchived: false, createdAt: t, updatedAt: t };
    const d1 = { id: uid(), name: 'Daily Expressions', notes: 'Everyday English phrases with Arabic meanings', folderID: f1.id, isArchived: false, createdAt: t, updatedAt: t, lastReviewedAt: null };
    const d2 = { id: uid(), name: 'Tech & Study Terms', notes: 'Core study vocabulary', folderID: f1.id, isArchived: false, createdAt: t, updatedAt: t, lastReviewedAt: null };
    const d3 = { id: uid(), name: 'Quick Starter Deck', notes: 'Tap Review to try Spaced Repetition', folderID: null, isArchived: false, createdAt: t, updatedAt: t, lastReviewedAt: null };

    const mkCard = (deckID, front, back, notes, tags) => ({
      id: uid(), deckID, front, back, notes, tags,
      state: 'new', easeFactor: 2.5, intervalDays: 0, repetitions: 0, lapses: 0,
      dueDate: t, lastReviewedAt: null, totalReviews: 0, correctReviews: 0, createdAt: t, updatedAt: t
    });

    return {
      schemaVersion: 1,
      folders: [f1],
      decks: [d1, d2, d3],
      cards: [
        mkCard(d1.id, 'break the ice', 'يكسر الحاجز / يبدأ الحديث بلطف', 'Example: He told a joke to break the ice at the meeting.', ['idiom', 'speaking']),
        mkCard(d1.id, 'figure out', 'يفهم / يكتشف الحل', 'Example: I finally figured out how to solve it.', ['phrasal-verb']),
        mkCard(d1.id, 'keep up with', 'يواكب / يلحق بـ', "Example: It's hard to keep up with all the news.", ['phrasal-verb']),
        mkCard(d2.id, 'Spaced Repetition', 'التكرار المتباعد — مراجعة البطاقة قبل نسيانها مباشرة', 'Review App uses the SM-2 algorithm to strengthen memory.', ['learning']),
        mkCard(d3.id, 'Welcome to Review App!', 'مرحباً بك في Review App — تطبيقك الشخصي المجاني للمراجعة بدون حدود', 'Add folders, decks, import CSV/Anki lists, and listen with voice pronunciation.', ['welcome'])
      ],
      studyGroups: [
        { id: uid(), name: 'Phrasal Verbs', deckIDs: [d1.id], tagFilter: 'phrasal-verb', createdAt: t }
      ],
      reviewLogs: [],
      settings: defaultSettings()
    };
  }

  function loadDB() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.decks) && Array.isArray(parsed.cards)) {
          const prevSettings = parsed.settings || {};
          parsed.settings = { ...defaultSettings(), ...prevSettings };
          // Enable auto-play speech by default on upgrade to v4
          if (!prevSettings.autoPlayMigratedV4) {
            parsed.settings.autoPlayTTS = true;
            parsed.settings.autoPlayMigratedV4 = true;
          }
          parsed.folders = parsed.folders || [];
          parsed.studyGroups = parsed.studyGroups || [];
          parsed.reviewLogs = parsed.reviewLogs || [];
          return parsed;
        }
      }
    } catch (_) {}
    const seeded = seedDatabase();
    saveDB(seeded);
    return seeded;
  }

  function saveDB(data = db, skipCloudPush = false) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {}
    if (db) {
      updateOmniBadge();
      if (!skipCloudPush && window.CloudSync) {
        window.CloudSync.scheduleAutoPush(() => db);
      }
    }
  }

  function applyCloudMergedDb(merged) {
    if (!merged || !Array.isArray(merged.decks)) return;
    db = {
      ...merged,
      settings: { ...defaultSettings(), ...(merged.settings || {}) }
    };
    saveDB(db, true);
    render();
  }

  let db = null;
  db = loadDB();

  // --- UI State ---
  const ui = {
    tab: 'home',
    route: { type: 'root' }, // root | folder | deck | groups | archive | inbox
    homeSearch: '',
    sortBy: 'lastReviewed', // lastReviewed | due | name | lastEdited
    sortAsc: false,
    deckFilter: 'all',
    deckSearch: '',
    deckViewMode: 'list', // list | grid
    bulkMode: false,
    selectedCardIds: new Set(),
    statsRange: '7d',
    omniFolderId: '',
    omniOrder: 'due',
    searchQuery: '',
    searchStatus: 'all',
    searchTag: '',
    review: null
  };

  // --- Data Queries ---
  const isDue = (c, t = nowMs()) => (c.dueDate || 0) <= t;
  const isMastered = (c) => c.state === 'review' && (c.intervalDays || 0) >= 21;

  function activeFolders(parentFolderID = null) {
    return db.folders
      .filter(f => !f.isArchived && (f.parentFolderID || null) === parentFolderID)
      .sort((a, b) => a.name.localeCompare(b.name));
  }
  function allActiveFolders() {
    return db.folders.filter(f => !f.isArchived).sort((a, b) => a.name.localeCompare(b.name));
  }
  function allDescendantFolderIDs(folderID) {
    const out = [folderID];
    const queue = [folderID];
    while (queue.length) {
      const cur = queue.shift();
      db.folders.filter(f => !f.isArchived && f.parentFolderID === cur).forEach(ch => {
        out.push(ch.id);
        queue.push(ch.id);
      });
    }
    return out;
  }
  function activeRootDecks() {
    return db.decks.filter(d => !d.isArchived && !d.folderID).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  }
  function decksInFolder(folderID) {
    return db.decks.filter(d => !d.isArchived && d.folderID === folderID).sort((a, b) => a.name.localeCompare(b.name));
  }
  function cardsInDeck(deckID) {
    return db.cards.filter(c => c.deckID === deckID).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }
  function dueCardsInDeck(deckID) {
    const t = nowMs();
    return db.cards.filter(c => c.deckID === deckID && isDue(c, t)).sort((a, b) => a.dueDate - b.dueDate);
  }
  function cardsInFolder(folderID) {
    const fIds = new Set(allDescendantFolderIDs(folderID));
    const ids = new Set(db.decks.filter(d => !d.isArchived && d.folderID && fIds.has(d.folderID)).map(d => d.id));
    return db.cards.filter(c => c.deckID && ids.has(c.deckID));
  }
  function dueCardsInFolder(folderID) {
    const t = nowMs();
    return cardsInFolder(folderID).filter(c => isDue(c, t)).sort((a, b) => a.dueDate - b.dueDate);
  }
  function allActiveDueCards() {
    const t = nowMs();
    const archFolders = new Set(db.folders.filter(f => f.isArchived).map(f => f.id));
    const activeDeckIds = new Set(db.decks.filter(d => !d.isArchived && (!d.folderID || !archFolders.has(d.folderID))).map(d => d.id));
    return db.cards.filter(c => (c.deckID ? activeDeckIds.has(c.deckID) : true) && isDue(c, t)).sort((a, b) => a.dueDate - b.dueDate);
  }
  function deckName(deckID) {
    if (!deckID) return 'Inbox';
    const d = db.decks.find(x => x.id === deckID);
    return d ? d.name : 'Deck';
  }
  function cardsForGroup(g) {
    const dSet = new Set(g.deckIDs || []);
    const tag = (g.tagFilter || '').trim().toLowerCase();
    return db.cards.filter(c => {
      const mDeck = dSet.size === 0 || (c.deckID && dSet.has(c.deckID));
      const mTag = !tag || (c.tags || []).some(t => t.toLowerCase() === tag);
      return mDeck && mTag;
    });
  }
  function allTags() {
    const s = new Set();
    db.cards.forEach(c => (c.tags || []).forEach(t => t && s.add(t)));
    return Array.from(s).sort((a, b) => a.localeCompare(b));
  }

  // --- Stats Calculators ---
  function reviewsTodayCount() {
    const today = dayKey(nowMs());
    return db.reviewLogs.filter(l => dayKey(l.reviewedAt) === today).length;
  }
  function currentStreak() {
    const days = new Set(db.reviewLogs.map(l => dayKey(l.reviewedAt)));
    if (!days.size) return 0;
    let d = startOfDay(nowMs());
    if (!days.has(dayKey(d))) {
      d -= 86400000;
      if (!days.has(dayKey(d))) return 0;
    }
    let streak = 0;
    while (days.has(dayKey(d))) {
      streak++;
      d -= 86400000;
    }
    return streak;
  }
  function bestStreak() {
    const uniq = Array.from(new Set(db.reviewLogs.map(l => startOfDay(l.reviewedAt)))).sort((a, b) => a - b);
    if (!uniq.length) return 0;
    let best = 1, run = 1;
    for (let i = 1; i < uniq.length; i++) {
      if (Math.round((uniq[i] - uniq[i - 1]) / 86400000) === 1) {
        run++;
        best = Math.max(best, run);
      } else {
        run = 1;
      }
    }
    return best;
  }
  function retentionRate(daysLimit) {
    let logs = db.reviewLogs;
    if (daysLimit) {
      const cutoff = nowMs() - daysLimit * 86400000;
      logs = logs.filter(l => l.reviewedAt >= cutoff);
    }
    if (!logs.length) return null;
    const passed = logs.filter(l => l.rating !== 1).length;
    return Math.round((passed / logs.length) * 100);
  }
  function dailyHistory(days = 7) {
    const today = startOfDay(nowMs());
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const out = [];
    for (let i = days - 1; i >= 0; i--) {
      const ts = today - i * 86400000;
      const k = dayKey(ts);
      const logs = db.reviewLogs.filter(l => dayKey(l.reviewedAt) === k);
      const passed = logs.filter(l => l.rating !== 1).length;
      const failed = logs.filter(l => l.rating === 1).length;
      const dt = new Date(ts);
      out.push({ label: days <= 7 ? dayNames[dt.getDay()] : String(dt.getDate()), passed, failed, total: passed + failed });
    }
    return out;
  }
  function dueForecast(days = 7) {
    const today = startOfDay(nowMs());
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const out = [];
    for (let i = 0; i < days; i++) {
      const ts = today + i * 86400000;
      const next = ts + 86400000;
      const count = i === 0
        ? db.cards.filter(c => c.dueDate < next).length
        : db.cards.filter(c => c.dueDate >= ts && c.dueDate < next).length;
      const dt = new Date(ts);
      out.push({ label: i === 0 ? 'Today' : dayNames[dt.getDay()], count });
    }
    return out;
  }

  // Android / Desktop PWA 1-Tap Install Prompt
  let deferredInstallPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    render();
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    render();
    showToast('Review App installed! Works offline now.');
  });
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function updateOmniBadge() {
    const badge = document.getElementById('omni-tab-badge');
    if (!badge) return;
    const count = allActiveDueCards().length;
    if (count > 0) {
      badge.textContent = count > 999 ? '999+' : String(count);
      badge.style.display = 'inline-block';
    } else {
      badge.style.display = 'none';
    }
  }

  // --- Rendering ---
  function render() {
    document.querySelectorAll('#tab-bar .tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === ui.tab);
    });
    updateOmniBadge();

    const main = document.getElementById('main-view');
    if (ui.tab === 'home') {
      if (ui.route.type === 'folder') main.innerHTML = renderFolderDetail(ui.route.id);
      else if (ui.route.type === 'deck') main.innerHTML = renderDeckDetail(ui.route.id);
      else if (ui.route.type === 'groups') main.innerHTML = renderStudyGroups();
      else if (ui.route.type === 'archive') main.innerHTML = renderArchive();
      else if (ui.route.type === 'inbox') main.innerHTML = renderInbox();
      else main.innerHTML = renderHomeDecks();
    } else if (ui.tab === 'stats') {
      main.innerHTML = renderStats();
    } else if (ui.tab === 'omni') {
      main.innerHTML = renderOmniReview();
    } else if (ui.tab === 'search') {
      main.innerHTML = renderGlobalSearch();
    } else if (ui.tab === 'account') {
      main.innerHTML = renderAccount();
      refreshMediaStorageLabel();
    }
  }

  function hydrateMediaImages(rootEl) {
    if (!rootEl || !window.MediaStore) return;
    rootEl.querySelectorAll('img[data-media-id]').forEach(async (img) => {
      const id = img.getAttribute('data-media-id');
      const url = await window.MediaStore.getURL(id);
      if (url) img.src = url;
    });
  }

  function refreshMediaStorageLabel() {
    const el = document.getElementById('media-storage-summary');
    if (!el || !window.MediaStore) return;
    window.MediaStore.getAllMediaStats().then((st) => {
      if (!document.getElementById('media-storage-summary')) return;
      const mb = (st.totalBytes / (1024 * 1024)).toFixed(1);
      el.textContent = st.count
        ? `Offline Media: ${st.audioCount} audio · ${st.imageCount} images (${mb} MB)`
        : 'Offline Media: No audio/images imported yet';
    });
  }

  function playSideMediaOrTTS(card, isPromptSide, swapSides) {
    const useBack = (isPromptSide && swapSides) || (!isPromptSide && !swapSides);
    const audioIds = useBack ? (card.backAudio || []) : (card.frontAudio || []);
    const fallbackText = useBack ? card.back : card.front;
    if (audioIds.length && !db.settings.preferStudioOverDeckAudio && window.MediaStore) {
      window.MediaStore.playAudioSequence(audioIds);
    } else {
      speakText(fallbackText);
    }
  }

  function renderDueBlock(count, cardsForGrade = []) {
    if (count > 0) {
      return `<div class="due-block">
        <div class="due-num-wrap">
          <span class="due-num">${count}</span>
          <span class="due-label">due</span>
        </div>
        ${Icons.chevron}
      </div>`;
    }
    const g = masteryGrade(cardsForGrade);
    if (g.percent !== null) {
      return `<div class="due-block">
        <span class="algo-grade-inline" style="color:${g.color}">${g.percent}% ${g.letter}</span>
        ${Icons.chevron}
      </div>`;
    }
    return `<div class="due-block">${Icons.chevron}</div>`;
  }

  function renderFolderRow(f) {
    const fDecks = decksInFolder(f.id);
    const subFolders = activeFolders(f.id);
    const fCards = cardsInFolder(f.id);
    const itemCount = fDecks.length + subFolders.length;
    const due = dueCardsInFolder(f.id).length;
    const edited = Math.max(f.updatedAt || 0, ...fDecks.map(d => d.updatedAt || 0));
    const revDates = fDecks.map(d => d.lastReviewedAt).filter(Boolean);
    const reviewed = revDates.length ? Math.max(...revDates) : null;

    return `<div class="list-row" onclick="App.openFolder('${f.id}')">
      <div class="folder-icon-wrap">${Icons.folder}</div>
      <div class="row-main">
        <div class="row-title-line"><span class="row-title" dir="auto">${esc(f.name)}</span></div>
        <div class="row-meta">
          <span class="meta-item">${Icons.cardsSmall} ${itemCount}</span>
          <span class="meta-item">${Icons.editSmall} ${relativeShort(edited)}</span>
          ${reviewed ? `<span class="meta-item">${Icons.playSmall} ${relativeShort(reviewed)}</span>` : ''}
        </div>
      </div>
      ${renderDueBlock(due, fCards)}
    </div>`;
  }

  function renderDeckRow(d) {
    const cards = cardsInDeck(d.id);
    const due = dueCardsInDeck(d.id).length;

    return `<div class="list-row" onclick="App.openDeck('${d.id}')">
      <div class="row-main">
        <div class="row-title-line">
          <span class="row-title" dir="auto">${esc(d.name)}</span>
        </div>
        <div class="row-meta">
          <span class="meta-item">${Icons.cardsSmall} ${cards.length}</span>
          <span class="meta-item">${Icons.editSmall} ${relativeShort(d.updatedAt)}</span>
          ${d.lastReviewedAt ? `<span class="meta-item">${Icons.playSmall} ${relativeShort(d.lastReviewedAt)}</span>` : ''}
        </div>
      </div>
      ${renderDueBlock(due, cards)}
    </div>`;
  }

  function sortItems(folders, decks) {
    const dir = ui.sortAsc ? 1 : -1;
    const folderLastRev = (f) => {
      const revs = decksInFolder(f.id).map(d => d.lastReviewedAt || 0);
      return revs.length ? Math.max(...revs) : 0;
    };
    const folderLastEd = (f) => Math.max(f.updatedAt || 0, ...decksInFolder(f.id).map(d => d.updatedAt || 0));

    const sf = [...folders].sort((a, b) => {
      if (ui.sortBy === 'name') return a.name.localeCompare(b.name) * dir;
      if (ui.sortBy === 'due') return (dueCardsInFolder(a.id).length - dueCardsInFolder(b.id).length) * dir;
      if (ui.sortBy === 'lastEdited') return (folderLastEd(a) - folderLastEd(b)) * dir;
      const diff = (folderLastRev(a) - folderLastRev(b)) * dir;
      return diff !== 0 ? diff : (dueCardsInFolder(b.id).length - dueCardsInFolder(a.id).length);
    });
    const sd = [...decks].sort((a, b) => {
      if (ui.sortBy === 'name') return a.name.localeCompare(b.name) * dir;
      if (ui.sortBy === 'due') return (dueCardsInDeck(a.id).length - dueCardsInDeck(b.id).length) * dir;
      if (ui.sortBy === 'lastEdited') return ((a.updatedAt || 0) - (b.updatedAt || 0)) * dir;
      const diff = ((a.lastReviewedAt || 0) - (b.lastReviewedAt || 0)) * dir;
      return diff !== 0 ? diff : (dueCardsInDeck(b.id).length - dueCardsInDeck(a.id).length);
    });
    return { folders: sf, decks: sd };
  }

  function sortLabelText() {
    const arrow = ui.sortAsc ? '▼' : '▲';
    const map = { lastReviewed: 'LAST REVIEWED', due: 'DUE', name: 'NAME', lastEdited: 'LAST EDITED' };
    return `${arrow} ${map[ui.sortBy] || 'LAST REVIEWED'}`;
  }

  function renderHomeDecks() {
    const q = ui.homeSearch.trim().toLowerCase();
    const rawFolders = q
      ? allActiveFolders().filter(f => f.name.toLowerCase().includes(q))
      : activeFolders(null);
    const rawDecks = q
      ? db.decks.filter(d => !d.isArchived && d.name.toLowerCase().includes(q))
      : activeRootDecks();
    const { folders, decks } = sortItems(rawFolders, rawDecks);
    const inboxCount = db.cards.filter(c => !c.deckID).length;
    const archiveCount = db.decks.filter(d => d.isArchived).length + db.folders.filter(f => f.isArchived).length;

    return `
      <header class="top-header">
        <h1 class="top-title">Decks</h1>
        <div style="display:flex;align-items:center;gap:6px">
          ${deferredInstallPrompt ? `<button class="modal-link-btn" style="font-size:12.5px;background:var(--accent-dim);padding:5px 10px;border-radius:99px" onclick="App.promptPWAInstall()">📲 Install</button>` : ''}
          <button class="icon-btn" onclick="App.openAddMenu()" aria-label="Add">${Icons.plus}</button>
        </div>
      </header>

      <div class="search-wrap">
        <div class="search-box">
          ${Icons.search}
          <input type="text" placeholder="Search" value="${esc(ui.homeSearch)}" oninput="App.setHomeSearch(this.value)" />
          ${ui.homeSearch ? `<button class="clear-btn" onclick="App.setHomeSearch('')">${Icons.clear}</button>` : ''}
        </div>
      </div>

      ${!q ? `
      <div class="list-group">
        <div class="list-row special-row" onclick="App.openRoute('groups')">
          <div class="special-icon">${Icons.users}</div>
          <span class="special-title">Study Groups</span>
          ${db.studyGroups.length ? `<span class="trailing-muted">${db.studyGroups.length}</span>` : ''}
        </div>
        <div class="list-row special-row" onclick="App.openRoute('archive')">
          <div class="special-icon">${Icons.archive}</div>
          <span class="special-title">Archive</span>
          ${archiveCount ? `<span class="trailing-muted">${archiveCount}</span>` : ''}
        </div>
        <div class="list-row special-row" onclick="App.openRoute('inbox')">
          <div class="special-icon">${Icons.inbox}</div>
          <span class="special-title">Inbox</span>
          ${inboxCount ? `<span class="trailing-muted">${inboxCount}</span>` : ''}
        </div>
      </div>
      <button class="algo-sort-bar" onclick="App.cycleHomeSort()">${sortLabelText()}</button>
      ` : ''}

      ${(folders.length || decks.length) ? `
        <div class="list-group">
          ${folders.map(renderFolderRow).join('')}
          ${decks.map(renderDeckRow).join('')}
        </div>
      ` : `
        <div class="empty-state">
          <h3>${q ? 'No Matches' : 'No Decks Yet'}</h3>
          <p>${q ? 'Try a different search term.' : 'Tap + above to create a deck, folder, or import flashcards.'}</p>
        </div>
      `}
    `;
  }

  function renderFolderDetail(folderID) {
    const folder = db.folders.find(f => f.id === folderID);
    if (!folder) return renderHomeDecks();
    const subFolders = activeFolders(folderID);
    const decks = decksInFolder(folderID);
    const due = dueCardsInFolder(folderID);
    const backAction = folder.parentFolderID ? `App.openFolder('${folder.parentFolderID}')` : `App.goHomeRoot()`;

    return `
      <header class="top-header">
        <div class="top-header-left">
          <button class="icon-btn" onclick="${backAction}">${Icons.back}</button>
          <h1 class="top-title" dir="auto">${esc(folder.name)}</h1>
        </div>
        <div style="display:flex;gap:4px">
          <button class="icon-btn" onclick="App.openAddMenu('${folderID}')" aria-label="Add">${Icons.plus}</button>
          <button class="icon-btn" onclick="App.openFolderMenu('${folderID}')" aria-label="Folder Menu">${Icons.dots}</button>
        </div>
      </header>

      ${due.length ? `
        <div class="section-pad">
          <button class="btn btn-primary btn-full" onclick="App.startFolderReview('${folderID}')">
            ${Icons.play} Review Folder (${due.length} due)
          </button>
        </div>
      ` : ''}

      ${(subFolders.length || decks.length) ? `
        <div class="list-group">
          ${subFolders.map(renderFolderRow).join('')}
          ${decks.map(renderDeckRow).join('')}
        </div>
      ` : `
        <div class="empty-state">
          <h3>Empty Folder</h3>
          <p>Tap + to add a deck or subfolder here.</p>
        </div>
      `}
    `;
  }

  function renderCardPreviewRow(c, showDeckLabel = false) {
    const due = isDue(c);
    const mastered = isMastered(c);
    const statusHtml = due
      ? `<span class="status-pill status-due">due</span>`
      : mastered
        ? `<span class="status-pill status-mastered">mastered</span>`
        : `<span class="status-pill status-other">${esc(c.state)}</span>`;
    const audCount = (c.frontAudio?.length || 0) + (c.backAudio?.length || 0);
    const imgCount = (c.frontImages?.length || 0) + (c.backImages?.length || 0);
    const isSel = ui.bulkMode && ui.selectedCardIds.has(c.id);
    const clickAction = ui.bulkMode
      ? `App.toggleSelectCard('${c.id}')`
      : `App.openCardModal('${c.deckID || ''}', '${c.id}')`;

    return `<div class="card-row ${isSel ? 'selected' : ''}" onclick="${clickAction}">
      ${ui.bulkMode ? `<input type="checkbox" ${isSel ? 'checked' : ''} onclick="event.stopPropagation(); App.toggleSelectCard('${c.id}')" style="width:18px;height:18px;margin-top:3px;accent-color:var(--accent)" />` : ''}
      <div style="flex:1;min-width:0">
        ${showDeckLabel ? `<div style="font-size:11px;font-weight:600;color:var(--accent);margin-bottom:4px">${esc(deckName(c.deckID))}</div>` : ''}
        <div class="card-front-prev" dir="auto">${c.isStarred ? '<span style="color:#f5b731;margin-inline-end:4px">★</span>' : ''}${esc(c.front)}</div>
        <div class="card-back-prev" dir="auto">${esc(c.back)}</div>
        ${((c.tags && c.tags.length) || audCount || imgCount) ? `<div class="tag-row">
          ${audCount ? `<span class="media-mini-badge">🔊 ${audCount}</span>` : ''}
          ${imgCount ? `<span class="media-mini-badge">🖼️ ${imgCount}</span>` : ''}
          ${(c.tags || []).slice(0, 4).map(t => `<span class="tag-pill">#${esc(t)}</span>`).join('')}
        </div>` : ''}
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
        ${statusHtml}
        <button class="icon-btn" style="width:28px;height:28px;color:${audCount ? 'var(--accent)' : 'var(--text-2)'}" onclick="event.stopPropagation(); App.speakCardFront('${c.id}')" aria-label="Listen">${Icons.speaker}</button>
      </div>
    </div>`;
  }

  function renderCardGridTile(c) {
    const due = isDue(c);
    const isSel = ui.bulkMode && ui.selectedCardIds.has(c.id);
    const audCount = (c.frontAudio?.length || 0) + (c.backAudio?.length || 0);
    const imgCount = (c.frontImages?.length || 0) + (c.backImages?.length || 0);
    const clickAction = ui.bulkMode
      ? `App.toggleSelectCard('${c.id}')`
      : `App.openCardModal('${c.deckID || ''}', '${c.id}')`;

    return `<div class="card-grid-tile ${isSel ? 'selected' : ''}" onclick="${clickAction}">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <span class="status-pill ${due ? 'status-due' : (isMastered(c) ? 'status-mastered' : 'status-other')}">${due ? 'due' : c.state}</span>
          ${c.isStarred ? '<span style="color:#f5b731;font-size:13px">★</span>' : ''}
        </div>
        <div class="card-front-prev" dir="auto" style="font-size:14px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(c.front)}</div>
        <div class="card-back-prev" dir="auto" style="font-size:12.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(c.back)}</div>
      </div>
      ${(audCount || imgCount) ? `<div class="tag-row" style="margin-top:8px">
        ${audCount ? `<span class="media-mini-badge">🔊 ${audCount}</span>` : ''}
        ${imgCount ? `<span class="media-mini-badge">🖼️ ${imgCount}</span>` : ''}
      </div>` : ''}
    </div>`;
  }

  function renderDeckDetail(deckID) {
    const deck = db.decks.find(d => d.id === deckID);
    if (!deck) return renderHomeDecks();
    const allCards = cardsInDeck(deckID);
    const dueCards = dueCardsInDeck(deckID);
    const newCount = allCards.filter(c => c.state === 'new').length;
    const masteredCount = allCards.filter(isMastered).length;
    const starredCount = allCards.filter(c => c.isStarred).length;
    const grade = masteryGrade(allCards);

    let list = allCards;
    if (ui.deckFilter === 'due') list = list.filter(c => isDue(c));
    else if (ui.deckFilter === 'new') list = list.filter(c => c.state === 'new');
    else if (ui.deckFilter === 'mastered') list = list.filter(isMastered);
    else if (ui.deckFilter === 'starred') list = list.filter(c => c.isStarred);
    const q = ui.deckSearch.trim().toLowerCase();
    if (q) {
      list = list.filter(c =>
        c.front.toLowerCase().includes(q) ||
        c.back.toLowerCase().includes(q) ||
        (c.notes || '').toLowerCase().includes(q)
      );
    }

    const backAction = deck.folderID ? `App.openFolder('${deck.folderID}')` : `App.goHomeRoot()`;
    const pct = allCards.length ? Math.round((masteredCount / allCards.length) * 100) : 0;

    return `
      <header class="top-header">
        <div class="top-header-left">
          <button class="icon-btn" onclick="${backAction}">${Icons.back}</button>
          <h1 class="top-title" dir="auto">${esc(deck.name)}</h1>
        </div>
        <div style="display:flex;gap:4px">
          <button class="icon-btn ${ui.bulkMode ? 'active' : ''}" onclick="App.toggleBulkMode()" title="Bulk Select">☑</button>
          <button class="icon-btn" onclick="App.toggleDeckViewMode()" title="List / Grid View">${ui.deckViewMode === 'grid' ? '☰' : '⊞'}</button>
          <button class="icon-btn" onclick="App.openCardModal('${deckID}', null)" aria-label="Add Card">${Icons.plus}</button>
          <button class="icon-btn" onclick="App.openDeckMenu('${deckID}')" aria-label="Deck Menu">${Icons.dots}</button>
        </div>
      </header>

      ${ui.bulkMode ? `
        <div class="bulk-bar">
          <span style="font-size:13px;font-weight:600">${ui.selectedCardIds.size} selected</span>
          <div style="display:flex;gap:8px">
            <button class="modal-link-btn" style="font-size:13px" onclick="App.bulkStarSelected()">★ Star</button>
            <button class="modal-link-btn" style="font-size:13px" onclick="App.openBulkMoveModal()">Move</button>
            <button class="modal-link-btn" style="font-size:13px;color:var(--due-red)" onclick="App.bulkDeleteSelected()">Delete</button>
          </div>
        </div>
      ` : ''}

      <div class="section-pad">
        <div class="panel">
          <div class="mini-stats-grid">
            <div class="mini-tile"><div class="mini-tile-val">${allCards.length}</div><div class="mini-tile-lbl">Total</div></div>
            <div class="mini-tile"><div class="mini-tile-val" style="color:${dueCards.length ? 'var(--due-red)' : 'var(--good)'}">${dueCards.length}</div><div class="mini-tile-lbl">Due</div></div>
            <div class="mini-tile"><div class="mini-tile-val" style="color:var(--easy)">${newCount}</div><div class="mini-tile-lbl">New</div></div>
            <div class="mini-tile"><div class="mini-tile-val" style="color:${grade.color}">${grade.letter}</div><div class="mini-tile-lbl">Grade</div></div>
          </div>

          ${deck.notes ? `<div style="font-size:13px;color:var(--text-2);margin-bottom:12px" dir="auto">${esc(deck.notes)}</div>` : ''}

          <div class="btn-row">
            <button class="btn btn-primary" ${dueCards.length ? '' : 'disabled'} onclick="App.startDeckReview('${deckID}', false)">
              ${Icons.play} ${dueCards.length ? `Review (${dueCards.length})` : 'All Caught Up'}
            </button>
            <button class="btn btn-secondary" ${allCards.length ? '' : 'disabled'} onclick="App.startDeckReview('${deckID}', true)">
              Study All
            </button>
          </div>

          ${starredCount > 0 ? `
            <button class="btn btn-secondary btn-full" style="margin-top:8px;padding:9px;font-size:13.5px" onclick="App.startStarredReview('${deckID}')">
              ★ Review Starred (${starredCount})
            </button>
          ` : ''}

          ${masteredCount > 0 ? `
            <div style="margin-top:12px">
              <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-2)">
                <span>Mastered</span>
                <span style="color:var(--good)">${masteredCount}/${allCards.length} (${pct}%)</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:var(--good)"></div></div>
            </div>
          ` : ''}
        </div>

        <div class="search-box" style="margin-bottom:10px">
          ${Icons.search}
          <input type="text" placeholder="Search cards in deck" value="${esc(ui.deckSearch)}" oninput="App.setDeckSearch(this.value)" />
          ${ui.deckSearch ? `<button class="clear-btn" onclick="App.setDeckSearch('')">${Icons.clear}</button>` : ''}
        </div>

        <div class="segmented">
          ${[['all', 'All'], ['due', 'Due'], ['new', 'New'], ['starred', '★'], ['mastered', 'Mastered']].map(([k, lbl]) => `
            <button class="seg-btn ${ui.deckFilter === k ? 'active' : ''}" onclick="App.setDeckFilter('${k}')">${lbl}</button>
          `).join('')}
        </div>
      </div>

      ${list.length ? (
        ui.deckViewMode === 'grid'
          ? `<div class="cards-grid">${list.map(renderCardGridTile).join('')}</div>`
          : `<div class="list-group">${list.map(c => renderCardPreviewRow(c, false)).join('')}</div>`
      ) : `
        <div class="empty-state">
          <h3>${allCards.length ? 'No Matching Cards' : 'No Cards Yet'}</h3>
          <p>${allCards.length ? 'Try another filter or search.' : 'Tap + to create your first card.'}</p>
        </div>
      `}
    `;
  }

  function renderStudyGroups() {
    return `
      <header class="top-header">
        <div class="top-header-left">
          <button class="icon-btn" onclick="App.goHomeRoot()">${Icons.back}</button>
          <h1 class="top-title">Study Groups</h1>
        </div>
        <button class="icon-btn" onclick="App.openStudyGroupModal()">${Icons.plus}</button>
      </header>
      ${db.studyGroups.length ? `
        <div class="list-group">
          ${db.studyGroups.map(g => {
            const cards = cardsForGroup(g);
            const due = cards.filter(c => isDue(c));
            return `<div class="list-row" onclick="App.startGroupReview('${g.id}')">
              <div class="deck-icon-wrap">${Icons.users}</div>
              <div class="row-main">
                <div class="row-title" dir="auto">${esc(g.name)}</div>
                <div class="row-meta">
                  <span>${cards.length} cards</span>
                  ${g.tagFilter ? `<span style="color:var(--accent)">#${esc(g.tagFilter)}</span>` : ''}
                </div>
              </div>
              ${renderDueBlock(due.length)}
              <button class="row-actions-btn" onclick="event.stopPropagation(); App.deleteStudyGroup('${g.id}')">${Icons.close}</button>
            </div>`;
          }).join('')}
        </div>
      ` : `
        <div class="empty-state">
          <h3>No Study Groups</h3>
          <p>Tap + to combine multiple decks or filter cards by a tag.</p>
        </div>
      `}
    `;
  }

  function renderArchive() {
    const aFolders = db.folders.filter(f => f.isArchived);
    const aDecks = db.decks.filter(d => d.isArchived);
    return `
      <header class="top-header">
        <div class="top-header-left">
          <button class="icon-btn" onclick="App.goHomeRoot()">${Icons.back}</button>
          <h1 class="top-title">Archive</h1>
        </div>
      </header>
      ${(aFolders.length || aDecks.length) ? `
        <div class="list-group">
          ${aFolders.map(f => `
            <div class="list-row">
              <div class="folder-icon-wrap" style="opacity:0.65">${Icons.folder}</div>
              <div class="row-main"><div class="row-title" dir="auto">${esc(f.name)}</div></div>
              <button class="modal-link-btn" onclick="App.toggleArchiveFolder('${f.id}')">Restore</button>
            </div>
          `).join('')}
          ${aDecks.map(d => `
            <div class="list-row">
              <div class="deck-icon-wrap">${Icons.deck}</div>
              <div class="row-main">
                <div class="row-title" dir="auto">${esc(d.name)}</div>
                <div class="row-meta"><span>${cardsInDeck(d.id).length} cards</span></div>
              </div>
              <button class="modal-link-btn" onclick="App.toggleArchiveDeck('${d.id}')">Restore</button>
            </div>
          `).join('')}
        </div>
      ` : `
        <div class="empty-state">
          <h3>Archive is Empty</h3>
          <p>Archived decks and folders will appear here.</p>
        </div>
      `}
    `;
  }

  function renderInbox() {
    const items = db.cards.filter(c => !c.deckID).sort((a, b) => b.createdAt - a.createdAt);
    return `
      <header class="top-header">
        <div class="top-header-left">
          <button class="icon-btn" onclick="App.goHomeRoot()">${Icons.back}</button>
          <h1 class="top-title">Inbox</h1>
        </div>
        <div style="display:flex;gap:4px">
          ${items.length ? `<button class="icon-btn" onclick="App.startInboxReview()">${Icons.play}</button>` : ''}
          <button class="icon-btn" onclick="App.openCardModal('', null)">${Icons.plus}</button>
        </div>
      </header>
      ${items.length ? `
        <div class="list-group">${items.map(c => renderCardPreviewRow(c, false)).join('')}</div>
      ` : `
        <div class="empty-state">
          <h3>Inbox is Empty</h3>
          <p>Tap + to quickly capture words or ideas and sort them into decks later.</p>
        </div>
      `}
    `;
  }

  // --- Stats Tab ---
  function renderStats() {
    const todayCount = reviewsTodayCount();
    const goal = Math.max(1, db.settings.dailyGoal || 50);
    const ratio = Math.min(1, todayCount / goal);
    const circumference = 2 * Math.PI * 33;
    const dashOffset = circumference * (1 - ratio);

    const streak = currentStreak();
    const best = bestStreak();
    const daysParam = ui.statsRange === '7d' ? 7 : ui.statsRange === '30d' ? 30 : null;
    const ret = retentionRate(daysParam);
    const grade = masteryGrade(db.cards);
    const hist = dailyHistory(ui.statsRange === '7d' ? 7 : 10);
    const maxHist = Math.max(1, ...hist.map(h => h.total));
    const forecast = dueForecast(7);
    const maxDue = Math.max(1, ...forecast.map(f => f.count));

    const totalCards = db.cards.length;
    const newC = db.cards.filter(c => c.state === 'new').length;
    const learnC = db.cards.filter(c => c.state === 'learning' || c.state === 'relearning').length;
    const youngC = db.cards.filter(c => c.state === 'review' && (c.intervalDays || 0) < 21).length;
    const matureC = db.cards.filter(isMastered).length;

    const maturityBar = (label, count, color) => {
      const p = totalCards ? Math.round((count / totalCards) * 100) : 0;
      return `<div style="margin-bottom:10px">
        <div style="display:flex;justify-content:space-between;font-size:13px">
          <span style="color:var(--text-2)">${label}</span>
          <span style="font-weight:600;font-variant-numeric:tabular-nums">${count}</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${p}%;background:${color}"></div></div>
      </div>`;
    };

    return `
      <header class="top-header"><h1 class="top-title">Stats</h1></header>
      <div class="section-pad">
        <div class="segmented">
          <button class="seg-btn ${ui.statsRange === '7d' ? 'active' : ''}" onclick="App.setStatsRange('7d')">7 Days</button>
          <button class="seg-btn ${ui.statsRange === '30d' ? 'active' : ''}" onclick="App.setStatsRange('30d')">30 Days</button>
          <button class="seg-btn ${ui.statsRange === 'all' ? 'active' : ''}" onclick="App.setStatsRange('all')">All Time</button>
        </div>

        <div class="panel" style="display:flex;align-items:center;gap:18px">
          <div style="position:relative;width:80px;height:80px;flex-shrink:0">
            <svg width="80" height="80" viewBox="0 0 80 80" style="transform:rotate(-90deg)">
              <circle cx="40" cy="40" r="33" fill="none" stroke="var(--elevated)" stroke-width="8"/>
              <circle cx="40" cy="40" r="33" fill="none" stroke="var(--accent)" stroke-width="8" stroke-linecap="round"
                stroke-dasharray="${circumference.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}"/>
            </svg>
            <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center">
              <strong style="font-size:19px;font-variant-numeric:tabular-nums">${todayCount}</strong>
              <span style="font-size:11px;color:var(--text-2)">/ ${goal}</span>
            </div>
          </div>
          <div>
            <div style="font-size:17px;font-weight:600;margin-bottom:4px">Today's Goal</div>
            <div style="font-size:13px;color:var(--text-2);line-height:1.4">
              ${todayCount >= goal ? 'Daily goal reached! Awesome work.' : `${goal - todayCount} more reviews to reach your daily target.`}
            </div>
            <div style="font-size:12px;color:var(--accent);margin-top:5px">Total Reviews Logged: ${db.reviewLogs.length}</div>
          </div>
        </div>

        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-head"><span style="color:var(--hard)">🔥</span><span style="font-size:11px;color:var(--text-3)">Best: ${best}d</span></div>
            <div class="kpi-val">${streak}d</div>
            <div class="kpi-lbl">Current Streak</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-head"><span style="color:var(--good)">🎯</span><span style="font-size:11px;color:var(--text-3)">${ui.statsRange.toUpperCase()}</span></div>
            <div class="kpi-val">${ret === null ? '—' : ret + '%'}</div>
            <div class="kpi-lbl">Retention Rate</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-head"><span style="color:${grade.color}">★</span><span style="font-size:11px;color:var(--text-3)">${matureC} mastered</span></div>
            <div class="kpi-val" style="color:${grade.color}">${grade.letter}</div>
            <div class="kpi-lbl">Overall Grade</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-head"><span style="color:var(--easy)">▣</span><span style="font-size:11px;color:var(--text-3)">${allActiveDueCards().length} due</span></div>
            <div class="kpi-val">${totalCards}</div>
            <div class="kpi-lbl">Total Cards</div>
          </div>
        </div>

        <div class="panel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
            <strong style="font-size:15px">Review Activity</strong>
            <div style="display:flex;gap:10px;font-size:11px;color:var(--text-2)">
              <span><span style="color:var(--good)">●</span> Pass</span>
              <span><span style="color:var(--fail)">●</span> Fail</span>
            </div>
          </div>
          <div class="bar-chart">
            ${hist.map(d => {
              const pH = d.passed ? Math.max(6, Math.round((d.passed / maxHist) * 92)) : 0;
              const fH = d.failed ? Math.max(6, Math.round((d.failed / maxHist) * 92)) : 0;
              return `<div class="bar-col">
                <div class="bar-num">${d.total || ''}</div>
                <div class="bar-stack">
                  ${fH ? `<div class="bar-seg" style="height:${fH}px;background:var(--fail)"></div>` : ''}
                  ${pH ? `<div class="bar-seg" style="height:${pH}px;background:var(--good)"></div>` : ''}
                  ${!d.total ? `<div class="bar-seg" style="height:5px;background:var(--elevated)"></div>` : ''}
                </div>
                <div class="bar-lbl">${d.label}</div>
              </div>`;
            }).join('')}
          </div>
        </div>

        <div class="panel">
          <strong style="font-size:15px">Upcoming Due Forecast</strong>
          <div class="bar-chart">
            ${forecast.map(d => {
              const h = d.count ? Math.max(8, Math.round((d.count / maxDue) * 92)) : 5;
              const col = d.label === 'Today' ? 'var(--due-red)' : (d.count ? 'var(--accent)' : 'var(--elevated)');
              return `<div class="bar-col">
                <div class="bar-num">${d.count}</div>
                <div class="bar-stack"><div class="bar-seg" style="height:${h}px;background:${col}"></div></div>
                <div class="bar-lbl">${d.label}</div>
              </div>`;
            }).join('')}
          </div>
        </div>

        <div class="panel">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong style="font-size:15px">Review Calendar (12 Weeks)</strong>
            <span style="font-size:11px;color:var(--text-3)">Less ▫ ▪ ■ More</span>
          </div>
          ${renderStatsHeatmap()}
        </div>

        <div class="panel">
          <strong style="font-size:15px;display:block;margin-bottom:12px">Card Maturity</strong>
          ${maturityBar('New', newC, 'var(--easy)')}
          ${maturityBar('Learning', learnC, 'var(--hard)')}
          ${maturityBar('Young (< 21d)', youngC, 'var(--accent)')}
          ${maturityBar('Mature (21d+)', matureC, 'var(--good)')}
        </div>
      </div>
    `;
  }

  function renderStatsHeatmap() {
    const countsByDay = new Map();
    db.reviewLogs.forEach(l => {
      const k = dayKey(l.reviewedAt);
      countsByDay.set(k, (countsByDay.get(k) || 0) + 1);
    });
    const today = startOfDay(nowMs());
    const totalDays = 12 * 7;
    const cols = [];
    for (let w = 0; w < 12; w++) {
      const cells = [];
      for (let d = 0; d < 7; d++) {
        const offset = (totalDays - 1) - (w * 7 + d);
        const ts = today - offset * 86400000;
        const c = countsByDay.get(dayKey(ts)) || 0;
        const cls = c === 0 ? '' : (c <= 5 ? 'hm-1' : (c <= 15 ? 'hm-2' : (c <= 35 ? 'hm-3' : 'hm-4')));
        cells.push(`<div class="heatmap-cell ${cls}" title="${dayKey(ts)}: ${c} reviews"></div>`);
      }
      cols.push(`<div class="heatmap-col">${cells.join('')}</div>`);
    }
    return `<div class="heatmap-grid">${cols.join('')}</div>`;
  }

  // --- OmniReview Tab ---
  function getOmniQueue() {
    let cards = ui.omniFolderId ? dueCardsInFolder(ui.omniFolderId) : allActiveDueCards();
    if (ui.omniOrder === 'shuffled') {
      cards = [...cards].sort(() => Math.random() - 0.5);
    } else if (ui.omniOrder === 'hardest') {
      cards = [...cards].sort((a, b) => (a.easeFactor || 2.5) - (b.easeFactor || 2.5));
    }
    return cards;
  }

  function renderOmniReview() {
    const queue = getOmniQueue();
    const scopeDecks = ui.omniFolderId ? decksInFolder(ui.omniFolderId) : db.decks.filter(d => !d.isArchived);
    const breakdown = scopeDecks
      .map(d => ({ deck: d, count: dueCardsInDeck(d.id).length }))
      .filter(x => x.count > 0)
      .sort((a, b) => b.count - a.count);

    return `
      <header class="top-header"><h1 class="top-title">OmniReview</h1></header>
      <div class="section-pad">
        <div class="panel" style="text-align:center;padding:24px 18px">
          <div style="width:76px;height:76px;border-radius:50%;margin:0 auto 14px;display:flex;align-items:center;justify-content:center;background:${queue.length ? 'var(--accent-dim)' : 'rgba(56,189,112,0.16)'};color:${queue.length ? 'var(--accent)' : 'var(--good)'}">
            ${queue.length ? `<svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>` : `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="20 6 9 17 4 12"/></svg>`}
          </div>
          <div style="font-size:25px;font-weight:700;margin-bottom:6px;font-variant-numeric:tabular-nums">
            ${queue.length ? `${queue.length} Cards Due` : 'All Caught Up!'}
          </div>
          <p style="font-size:14px;color:var(--text-2);margin:0 0 18px;line-height:1.45">
            ${queue.length ? 'Review every due card across your decks in one unified session.' : 'All scheduled reviews in this scope are complete.'}
          </p>
          ${queue.length ? `
            <button class="btn btn-primary btn-full" onclick="App.startOmniReview()">${Icons.play} Start OmniReview</button>
          ` : (db.cards.length ? `
            <button class="btn btn-secondary btn-full" onclick="App.startRandomPractice()">Practice 20 Random Cards</button>
          ` : '')}
        </div>

        <div class="panel" style="padding:0">
          <div class="setting-row">
            <span style="font-size:14px;color:var(--text-2)">Scope</span>
            <select class="field-select" style="width:auto;padding:7px 10px;font-size:14px" onchange="App.setOmniFolder(this.value)">
              <option value="" ${!ui.omniFolderId ? 'selected' : ''}>All Active Decks</option>
              ${allActiveFolders().map(f => `<option value="${f.id}" ${ui.omniFolderId === f.id ? 'selected' : ''}>${esc(f.name)}</option>`).join('')}
            </select>
          </div>
          <div class="setting-row">
            <span style="font-size:14px;color:var(--text-2)">Order</span>
            <select class="field-select" style="width:auto;padding:7px 10px;font-size:14px" onchange="App.setOmniOrder(this.value)">
              <option value="due" ${ui.omniOrder === 'due' ? 'selected' : ''}>Overdue First</option>
              <option value="shuffled" ${ui.omniOrder === 'shuffled' ? 'selected' : ''}>Shuffled</option>
              <option value="hardest" ${ui.omniOrder === 'hardest' ? 'selected' : ''}>Hardest First</option>
            </select>
          </div>
        </div>

        ${breakdown.length ? `
          <div style="font-size:13px;font-weight:600;color:var(--text-2);margin:14px 4px 8px">Due Breakdown</div>
          <div class="list-group" style="border-radius:12px;overflow:hidden;border:1px solid var(--divider)">
            ${breakdown.map(b => `
              <div class="list-row" onclick="App.startDeckReview('${b.deck.id}', false)">
                <div class="deck-icon-wrap">${Icons.deck}</div>
                <div class="row-main"><div class="row-title" dir="auto">${esc(b.deck.name)}</div></div>
                <span style="color:var(--due-red);font-weight:600;font-size:14px;font-variant-numeric:tabular-nums">${b.count} due</span>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  // --- Global Search Tab ---
  function renderGlobalSearch() {
    const q = ui.searchQuery.trim().toLowerCase();
    let list = db.cards;
    if (ui.searchStatus === 'due') list = list.filter(c => isDue(c));
    else if (ui.searchStatus === 'new') list = list.filter(c => c.state === 'new');
    else if (ui.searchStatus === 'mastered') list = list.filter(isMastered);
    if (ui.searchTag) list = list.filter(c => (c.tags || []).includes(ui.searchTag));
    if (q) {
      list = list.filter(c =>
        c.front.toLowerCase().includes(q) ||
        c.back.toLowerCase().includes(q) ||
        (c.notes || '').toLowerCase().includes(q) ||
        (c.tags || []).some(t => t.toLowerCase().includes(q)) ||
        deckName(c.deckID).toLowerCase().includes(q)
      );
    }
    list = [...list].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    const tags = allTags();

    return `
      <header class="top-header"><h1 class="top-title">Search</h1></header>
      <div class="search-wrap">
        <div class="search-box">
          ${Icons.search}
          <input type="text" placeholder="Search cards, meanings, tags, decks..." value="${esc(ui.searchQuery)}" oninput="App.setGlobalSearch(this.value)" />
          ${ui.searchQuery ? `<button class="clear-btn" onclick="App.setGlobalSearch('')">${Icons.clear}</button>` : ''}
        </div>
      </div>

      <div style="padding:0 14px">
        <div class="segmented">
          ${['all', 'due', 'new', 'mastered'].map(s => `
            <button class="seg-btn ${ui.searchStatus === s ? 'active' : ''}" onclick="App.setSearchStatus('${s}')">${s[0].toUpperCase() + s.slice(1)}</button>
          `).join('')}
        </div>
      </div>

      ${tags.length ? `
        <div class="chip-scroll">
          <button class="chip ${!ui.searchTag ? 'active' : ''}" onclick="App.setSearchTag('')">All Tags</button>
          ${tags.map(t => `<button class="chip ${ui.searchTag === t ? 'active' : ''}" onclick="App.setSearchTag('${esc(t)}')">#${esc(t)}</button>`).join('')}
        </div>
      ` : ''}

      ${list.length ? `
        <div style="padding:4px 16px 8px;font-size:12px;color:var(--text-2)">${list.length} Cards</div>
        <div class="list-group">${list.map(c => renderCardPreviewRow(c, true)).join('')}</div>
      ` : `
        <div class="empty-state">
          <h3>No Cards Found</h3>
          <p>Try another word or clear your filters.</p>
        </div>
      `}
    `;
  }

  // --- Account Tab ---
  function renderAccount() {
    const s = db.settings;
    const cs = window.CloudSync ? window.CloudSync.getState() : { user: null, email: null, status: 'Offline', isSyncing: false, lastSyncedAt: null };

    const cloudCardHtml = cs.user ? `
      <div class="panel">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px">
          <img src="./icon-192.png" alt="Review App" style="width:52px;height:52px;border-radius:12px" />
          <div style="flex:1;min-width:0">
            <div style="font-size:16px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(cs.email)}</div>
            <div style="font-size:12.5px;color:var(--good);margin-top:2px">☁️ ${esc(cs.status)}${cs.lastSyncedAt ? ` · ${relativeShort(cs.lastSyncedAt)}` : ''}</div>
            <div style="font-size:12px;color:var(--text-2);margin-top:2px">${db.decks.length} Decks · ${db.cards.length} Cards</div>
            <div id="media-storage-summary" style="font-size:11.5px;color:var(--accent-tab);margin-top:2px">Offline Media: checking...</div>
          </div>
        </div>
        <div class="btn-row">
          <button class="btn btn-primary" ${cs.isSyncing ? 'disabled' : ''} onclick="App.cloudSyncNow()">
            ${cs.isSyncing ? 'Syncing...' : '↻ Sync Now'}
          </button>
          <button class="btn btn-secondary" onclick="App.cloudSignOut()">Sign Out</button>
        </div>
      </div>
    ` : `
      <div class="panel">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px">
          <img src="./icon-192.png" alt="Review App" style="width:52px;height:52px;border-radius:12px" />
          <div>
            <div style="font-size:17px;font-weight:700">Review App Cloud Account</div>
            <div style="font-size:12.5px;color:var(--text-2);margin-top:2px">Sign in to save & sync your decks between PC and iPhone</div>
            <div style="font-size:12px;color:var(--text-2);margin-top:2px">${db.decks.length} Decks · ${db.cards.length} Cards</div>
            <div id="media-storage-summary" style="font-size:11.5px;color:var(--accent-tab);margin-top:2px">Offline Media: checking...</div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px">
          <input id="auth-email" type="email" class="field-input" placeholder="Email address" autocomplete="email" />
          <input id="auth-pass" type="password" class="field-input" placeholder="Password (min 6 characters)" autocomplete="current-password" />
          <div id="auth-msg" style="font-size:12.5px;color:var(--accent-tab);display:none"></div>
          <div class="btn-row">
            <button class="btn btn-primary" onclick="App.cloudSignIn()">Sign In</button>
            <button class="btn btn-secondary" onclick="App.cloudSignUp()">Create Account</button>
          </div>
        </div>
      </div>
    `;

    return `
      <header class="top-header"><h1 class="top-title">Account</h1></header>
      <div class="section-pad">
        ${cloudCardHtml}

        <div style="font-size:12px;font-weight:600;color:var(--text-2);margin:14px 4px 8px;text-transform:uppercase">Study Preferences</div>
        <div class="panel" style="padding:0">
          <div class="setting-row">
            <span>Daily Review Goal</span>
            <div style="display:flex;align-items:center;gap:10px">
              <button class="icon-btn circle" onclick="App.adjustDailyGoal(-5)">−</button>
              <strong style="min-width:34px;text-align:center;font-variant-numeric:tabular-nums">${s.dailyGoal}</strong>
              <button class="icon-btn circle" onclick="App.adjustDailyGoal(5)">+</button>
            </div>
          </div>
          <div class="setting-row">
            <span>Show Next Interval on Buttons</span>
            <label class="switch"><input type="checkbox" ${s.showIntervalsOnButtons ? 'checked' : ''} onchange="App.toggleSetting('showIntervalsOnButtons', this.checked)" /><span class="slider"></span></label>
          </div>
          <div class="setting-row">
            <span>Reverse Card Sides (Back → Front)</span>
            <label class="switch"><input type="checkbox" ${s.reverseSides ? 'checked' : ''} onchange="App.toggleSetting('reverseSides', this.checked)" /><span class="slider"></span></label>
          </div>
          <div class="setting-row" style="flex-direction:column;align-items:stretch;gap:8px">
            <div style="display:flex;justify-content:space-between">
              <span>Card Text Size</span>
              <span style="color:var(--text-2)">${Math.round(s.fontSizeScale * 100)}%</span>
            </div>
            <input type="range" min="0.8" max="1.4" step="0.1" value="${s.fontSizeScale}" oninput="App.setFontScale(this.value)" style="accent-color:var(--accent)" />
          </div>
        </div>

        <div style="font-size:12px;font-weight:600;color:var(--text-2);margin:14px 4px 8px;text-transform:uppercase">Pronunciation (Voice)</div>
        <div class="panel" style="padding:0">
          <div class="setting-row">
            <span>Auto-Play Voice on Card Show & Flip</span>
            <label class="switch"><input type="checkbox" ${s.autoPlayTTS ? 'checked' : ''} onchange="App.toggleSetting('autoPlayTTS', this.checked)" /><span class="slider"></span></label>
          </div>
          <div class="setting-row">
            <div>
              <div>Studio HD Neural Voice (English)</div>
              <div style="font-size:11.5px;color:var(--text-2);margin-top:2px">Ultra-natural studio voice, auto-cached offline</div>
            </div>
            <label class="switch"><input type="checkbox" ${s.hdDictionaryAudio !== false ? 'checked' : ''} onchange="App.toggleSetting('hdDictionaryAudio', this.checked)" /><span class="slider"></span></label>
          </div>
          <div class="setting-row">
            <div>
              <div>Use Studio Voice Instead of Deck Audio</div>
              <div style="font-size:11.5px;color:var(--text-2);margin-top:2px">Replace robotic audio inside imported Anki/AlgoApp decks</div>
            </div>
            <label class="switch"><input type="checkbox" ${s.preferStudioOverDeckAudio ? 'checked' : ''} onchange="App.toggleSetting('preferStudioOverDeckAudio', this.checked)" /><span class="slider"></span></label>
          </div>
          <div class="setting-row" style="flex-direction:column;align-items:stretch;gap:8px">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span>Studio English Voice</span>
              <button class="modal-link-btn" style="font-size:13px" onclick="App.testSelectedVoice()">🔊 Test Voice</button>
            </div>
            <select class="field-select" style="font-size:13.5px" onchange="App.setNeuralVoice(this.value)">
              ${NEURAL_VOICES.map(v => `
                <option value="${v.id}" ${(s.neuralVoice || 'en-US-AndrewMultilingualNeural') === v.id ? 'selected' : ''}>${esc(v.label)}</option>
              `).join('')}
            </select>
          </div>
          <div class="setting-row">
            <span>Accent / Language</span>
            <select class="field-select" style="width:auto;padding:7px 10px;font-size:14px" onchange="App.setTTSLang(this.value)">
              <option value="en-US" ${s.ttsLanguage === 'en-US' ? 'selected' : ''}>English (US)</option>
              <option value="en-GB" ${s.ttsLanguage === 'en-GB' ? 'selected' : ''}>English (UK)</option>
              <option value="ar-SA" ${s.ttsLanguage === 'ar-SA' ? 'selected' : ''}>Arabic</option>
              <option value="de-DE" ${s.ttsLanguage === 'de-DE' ? 'selected' : ''}>German</option>
              <option value="fr-FR" ${s.ttsLanguage === 'fr-FR' ? 'selected' : ''}>French</option>
            </select>
          </div>
          <div class="setting-row" style="flex-direction:column;align-items:stretch;gap:8px">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span>Neural / System Voice</span>
              <button class="modal-link-btn" style="font-size:13px" onclick="App.testSelectedVoice()">🔊 Test Voice</button>
            </div>
            <select class="field-select" style="font-size:13.5px" onchange="App.setTTSVoice(this.value)">
              <option value="" ${!s.ttsVoiceURI ? 'selected' : ''}>Auto — Best Natural/Neural (${esc(pickBestVoice(s.ttsLanguage || 'en-US', '')?.name || 'System')})</option>
              ${getRankedVoices(s.ttsLanguage || 'en-US').slice(0, 20).map(({ voice }) => `
                <option value="${esc(voice.voiceURI)}" ${s.ttsVoiceURI === voice.voiceURI ? 'selected' : ''}>${esc(voice.name)} (${esc(voice.lang)})</option>
              `).join('')}
            </select>
          </div>
          <div class="setting-row" style="flex-direction:column;align-items:stretch;gap:8px">
            <div style="display:flex;justify-content:space-between">
              <span>Voice Speed</span>
              <span style="color:var(--text-2)">${Number(s.ttsRate || 0.96).toFixed(2)}x</span>
            </div>
            <input type="range" min="0.7" max="1.25" step="0.05" value="${s.ttsRate || 0.96}" oninput="App.setTTSRate(this.value)" style="accent-color:var(--accent)" />
          </div>
        </div>

        <div style="font-size:12px;font-weight:600;color:var(--text-2);margin:14px 4px 8px;text-transform:uppercase">Import & Backup</div>
        <div style="display:flex;flex-direction:column;gap:8px">
          <button class="menu-action" onclick="App.openImportModal('')">
            <span style="color:var(--accent)">⬇</span> Import Anki (.apkg) / AlgoApp (.zip, .xml) / CSV
          </button>
          <button class="menu-action" onclick="App.exportJSONBackup()">
            <span>💾</span> Export Full Backup (.json)
          </button>
          <button class="menu-action" onclick="App.triggerRestoreJSON()">
            <span>♻️</span> Restore from Backup (.json)
          </button>
        </div>
      </div>
    `;
  }

  // --- Fullscreen Review Session ---
  function startReviewSession(title, cards, isCram = false) {
    if (!cards.length) {
      showToast('No cards to review!');
      return;
    }
    ui.review = {
      title,
      queue: [...cards],
      isCram,
      showAnswer: false,
      cardShownAt: nowMs(),
      completed: 0,
      ratings: { 1: 0, 2: 0, 3: 0, 4: 0 },
      undoStack: [],
      startedAt: nowMs(),
      swapSides: !!db.settings.reverseSides
    };
    renderReviewOverlay();
    if (ui.review.queue[0]) {
      const c = ui.review.queue[0];
      const promptAudios = ui.review.swapSides ? (c.backAudio || []) : (c.frontAudio || []);
      if (promptAudios.length || db.settings.autoPlayTTS) {
        playSideMediaOrTTS(c, true, ui.review.swapSides);
      }
      // Pre-fetch this card's answer + next card's prompt for 0ms instant studio playback
      prefetchNeuralAudio(ui.review.swapSides ? c.front : c.back);
      if (ui.review.queue[1]) {
        const c2 = ui.review.queue[1];
        prefetchNeuralAudio(ui.review.swapSides ? c2.back : c2.front);
      }
    }
  }

  function renderReviewOverlay() {
    const el = document.getElementById('review-overlay');
    const r = ui.review;
    if (!r) {
      el.classList.remove('open');
      el.innerHTML = '';
      if (window.MediaStore) window.MediaStore.stopAudio();
      render();
      return;
    }

    el.classList.add('open');
    const card = r.queue[0];

    if (!card) {
      const passed = (r.ratings[2] || 0) + (r.ratings[3] || 0) + (r.ratings[4] || 0);
      const total = Math.max(1, r.completed);
      const acc = Math.round((passed / total) * 100);
      const elapsed = Math.max(1, Math.round((nowMs() - r.startedAt) / 1000));

      el.innerHTML = `
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center">
          <div style="width:92px;height:92px;border-radius:50%;background:rgba(56,189,112,0.16);display:flex;align-items:center;justify-content:center;margin-bottom:18px">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#38bd70" stroke-width="2.4"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h2 style="margin:0 0 6px;font-size:26px">Session Complete!</h2>
          <p style="margin:0 0 22px;color:var(--text-2);font-size:14px">${r.isCram ? 'Study All finished' : 'Great job keeping up with your reviews!'}</p>

          <div class="mini-stats-grid" style="width:100%;margin-bottom:14px">
            <div class="mini-tile"><div class="mini-tile-val" style="color:var(--accent)">${r.completed}</div><div class="mini-tile-lbl">Reviewed</div></div>
            <div class="mini-tile"><div class="mini-tile-val" style="color:var(--good)">${acc}%</div><div class="mini-tile-lbl">Accuracy</div></div>
            <div class="mini-tile"><div class="mini-tile-val" style="color:var(--hard)">${currentStreak()}d</div><div class="mini-tile-lbl">Streak</div></div>
            <div class="mini-tile"><div class="mini-tile-val" style="color:var(--easy)">${formatDuration(elapsed)}</div><div class="mini-tile-lbl">Time</div></div>
          </div>

          <div class="mini-stats-grid" style="width:100%">
            <div class="mini-tile"><div class="mini-tile-val" style="color:var(--fail)">${r.ratings[1]}</div><div class="mini-tile-lbl">Fail</div></div>
            <div class="mini-tile"><div class="mini-tile-val" style="color:var(--hard)">${r.ratings[2]}</div><div class="mini-tile-lbl">Hard</div></div>
            <div class="mini-tile"><div class="mini-tile-val" style="color:var(--good)">${r.ratings[3]}</div><div class="mini-tile-lbl">Good</div></div>
            <div class="mini-tile"><div class="mini-tile-val" style="color:var(--easy)">${r.ratings[4]}</div><div class="mini-tile-lbl">Easy</div></div>
          </div>
        </div>
        <div class="review-footer">
          <button class="btn btn-primary btn-full" onclick="App.closeReview()">Done</button>
        </div>
      `;
      return;
    }

    const total = Math.max(1, r.completed + r.queue.length);
    const pct = Math.round((r.completed / total) * 100);
    const promptText = r.swapSides ? card.back : card.front;
    const answerText = r.swapSides ? card.front : card.back;
    const promptHtml = r.swapSides ? (card.backHtml || esc(promptText).replace(/\n/g, '<br>')) : (card.frontHtml || esc(promptText).replace(/\n/g, '<br>'));
    const answerHtml = r.swapSides ? (card.frontHtml || esc(answerText).replace(/\n/g, '<br>')) : (card.backHtml || esc(answerText).replace(/\n/g, '<br>'));
    const promptAudios = r.swapSides ? (card.backAudio || []) : (card.frontAudio || []);
    const answerAudios = r.swapSides ? (card.frontAudio || []) : (card.backAudio || []);
    const promptImages = r.swapSides ? (card.backImages || []) : (card.frontImages || []);
    const answerImages = r.swapSides ? (card.frontImages || []) : (card.backImages || []);
    const scale = db.settings.fontSizeScale || 1.0;

    const preview = (rating) => {
      if (!db.settings.showIntervalsOnButtons || r.isCram) return '';
      return `<span>${formatInterval(scheduleCard(card, rating).nextIntervalSec)}</span>`;
    };

    const renderAudioPills = (ids) => {
      if (!ids.length) return '';
      return `<div class="audio-pills-row">
        ${ids.map((id, i) => `
          <button class="audio-pill-btn" onclick="event.stopPropagation(); App.playMediaAudio('${esc(id)}')">
            ${Icons.speaker} ${ids.length === 1 ? 'Play Audio' : `Audio ${i + 1}`}
          </button>
        `).join('')}
      </div>`;
    };

    const renderImagesBlock = (ids) => {
      if (!ids.length) return '';
      return `<div class="card-images-wrap">
        ${ids.map(id => `<img class="card-media-img" data-media-id="${esc(id)}" alt="Card media" />`).join('')}
      </div>`;
    };

    el.innerHTML = `
      <div class="review-topbar">
        <button class="icon-btn" onclick="App.closeReview()" aria-label="Back">${Icons.back}</button>
        <div style="flex:1;min-width:0">
          <div style="font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(r.title)}</div>
          <div style="font-size:11.5px;color:var(--text-2)">${esc(deckName(card.deckID))} · ${r.queue.length} left</div>
        </div>
        <button class="icon-btn" style="color:${card.isStarred ? '#f5b731' : 'var(--text-2)'};font-size:18px" onclick="App.toggleStarCurrentReviewCard()" aria-label="Star">${card.isStarred ? '★' : '☆'}</button>
        ${(!r.isCram && r.undoStack.length) ? `<button class="icon-btn" onclick="App.undoLastReview()" aria-label="Undo">${Icons.undo}</button>` : ''}
        <button class="icon-btn ${r.swapSides ? 'active' : ''}" onclick="App.toggleReviewSwap()" aria-label="Swap">${Icons.swap}</button>
        <button class="icon-btn" onclick="App.openCardModal('${card.deckID || ''}', '${card.id}')" aria-label="Edit">${Icons.edit}</button>
      </div>
      <div class="review-progress-bar"><div class="review-progress-fill" style="width:${pct}%"></div></div>

      <div class="review-canvas" style="padding:0" onclick="if (!App.isShowingAnswer()) App.revealAnswer()">
        <div class="algo-review-card">
          <div class="algo-card-side ${r.showAnswer ? '' : 'front-only'}">
            <div style="width:100%;display:flex;justify-content:flex-end;margin-bottom:6px">
              <button class="tts-btn" onclick="event.stopPropagation(); App.speakReviewSide('prompt')" aria-label="Listen">${Icons.speaker}</button>
            </div>
            <div class="algo-card-content" dir="auto" style="font-size:${Math.round(25 * scale)}px;font-weight:600">${promptHtml}</div>
            ${renderImagesBlock(promptImages)}
            ${renderAudioPills(promptAudios)}
          </div>

          ${r.showAnswer ? `
            <div class="algo-card-divider"></div>
            <div class="algo-card-side" style="animation:fadeSlideUp 0.16s ease-out">
              <div style="width:100%;display:flex;justify-content:flex-end;margin-bottom:6px">
                <button class="tts-btn" onclick="event.stopPropagation(); App.speakReviewSide('answer')" aria-label="Listen">${Icons.speaker}</button>
              </div>
              <div class="algo-card-content" dir="auto" style="font-size:${Math.round(22 * scale)}px;font-weight:500">${answerHtml}</div>
              ${renderImagesBlock(answerImages)}
              ${renderAudioPills(answerAudios)}
              ${card.notes ? `<div class="card-notes-text" dir="auto">${esc(card.notes)}</div>` : ''}
              ${(card.tags && card.tags.length) ? `<div class="tag-row" style="justify-content:center;margin-top:12px">${card.tags.map(t => `<span class="tag-pill">#${esc(t)}</span>`).join('')}</div>` : ''}
            </div>
          ` : ''}
        </div>
      </div>

      <div class="algo-review-footer">
        ${!r.showAnswer ? `
          <button class="algo-flip-btn" onclick="App.revealAnswer()">Flip</button>
        ` : `
          <div class="algo-rating-bar">
            <button class="algo-rate-btn rate-fail" onclick="App.rateCard(1)"><strong>Fail</strong>${preview(1)}</button>
            <button class="algo-rate-btn rate-hard" onclick="App.rateCard(2)"><strong>Hard</strong>${preview(2)}</button>
            <button class="algo-rate-btn rate-good" onclick="App.rateCard(3)"><strong>Good</strong>${preview(3)}</button>
            <button class="algo-rate-btn rate-easy" onclick="App.rateCard(4)"><strong>Easy</strong>${preview(4)}</button>
          </div>
        `}
      </div>
    `;
    hydrateMediaImages(el);
  }

  // --- Modals ---
  function openModal(html) {
    document.getElementById('modal-sheet').innerHTML = html;
    document.getElementById('modal-backdrop').classList.add('open');
  }
  function closeModal() {
    document.getElementById('modal-backdrop').classList.remove('open');
    document.getElementById('modal-sheet').innerHTML = '';
  }

  // --- CSV / TSV Parsing ---
  function parseCSVRow(line, delim) {
    const out = [];
    let cur = '', inQ = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
        else inQ = !inQ;
      } else if (ch === delim && !inQ) {
        out.push(cur); cur = '';
      } else {
        cur += ch;
      }
    }
    out.push(cur);
    return out;
  }

  function importDelimitedText(raw, targetDeckName) {
    const lines = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n')
      .map(l => l.trim()).filter(l => l && !l.startsWith('#'));
    if (!lines.length) return 0;

    const name = (targetDeckName || '').trim() || 'Imported Deck';
    let deck = db.decks.find(d => !d.isArchived && d.name.toLowerCase() === name.toLowerCase());
    if (!deck) {
      const t = nowMs();
      deck = { id: uid(), name, notes: '', folderID: null, isArchived: false, createdAt: t, updatedAt: t, lastReviewedAt: null };
      db.decks.push(deck);
    }

    let count = 0;
    const t = nowMs();
    lines.forEach((line, idx) => {
      let cols;
      if (line.includes('\t')) cols = line.split('\t');
      else if (line.includes(';') && !line.includes(',')) cols = parseCSVRow(line, ';');
      else cols = parseCSVRow(line, ',');
      if (cols.length < 2) return;
      const front = cols[0].trim();
      const back = cols[1].trim();
      if (idx === 0 && front.toLowerCase() === 'front' && back.toLowerCase() === 'back') return;
      if (!front || !back) return;
      const notes = cols[2] ? cols[2].trim() : '';
      const tags = cols[3] ? cols[3].split(/[\s,]+/).filter(Boolean) : [];
      db.cards.push({
        id: uid(), deckID: deck.id, front, back, notes, tags,
        state: 'new', easeFactor: 2.5, intervalDays: 0, repetitions: 0, lapses: 0,
        dueDate: t, lastReviewedAt: null, totalReviews: 0, correctReviews: 0, createdAt: t, updatedAt: t
      });
      count++;
    });
    deck.updatedAt = nowMs();
    saveDB();
    return count;
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // --- Public App Controller ---
  window.App = {
    switchTab(tab) {
      ui.tab = tab;
      if (tab === 'home') ui.route = { type: 'root' };
      render();
      document.getElementById('main-view').scrollTop = 0;
    },
    goHomeRoot() { ui.route = { type: 'root' }; render(); },
    openRoute(type) { ui.route = { type }; render(); document.getElementById('main-view').scrollTop = 0; },
    openFolder(id) { ui.route = { type: 'folder', id }; render(); document.getElementById('main-view').scrollTop = 0; },
    openDeck(id) { ui.deckFilter = 'all'; ui.deckSearch = ''; ui.bulkMode = false; ui.selectedCardIds.clear(); ui.route = { type: 'deck', id }; render(); document.getElementById('main-view').scrollTop = 0; },

    setHomeSearch(v) { ui.homeSearch = v; render(); },
    cycleHomeSort() {
      const order = ['lastReviewed', 'due', 'name', 'lastEdited'];
      const nextIdx = (order.indexOf(ui.sortBy) + 1) % order.length;
      ui.sortBy = order[nextIdx];
      render();
    },
    setDeckSearch(v) { ui.deckSearch = v; render(); },
    setDeckFilter(f) { ui.deckFilter = f; render(); },
    toggleDeckViewMode() { ui.deckViewMode = ui.deckViewMode === 'grid' ? 'list' : 'grid'; render(); },
    toggleBulkMode() { ui.bulkMode = !ui.bulkMode; ui.selectedCardIds.clear(); render(); },
    toggleSelectCard(id) {
      if (ui.selectedCardIds.has(id)) ui.selectedCardIds.delete(id);
      else ui.selectedCardIds.add(id);
      render();
    },
    bulkStarSelected() {
      if (!ui.selectedCardIds.size) return;
      db.cards.forEach(c => { if (ui.selectedCardIds.has(c.id)) c.isStarred = !c.isStarred; });
      saveDB(); ui.bulkMode = false; ui.selectedCardIds.clear(); render(); showToast('Updated stars');
    },
    openBulkMoveModal() {
      if (!ui.selectedCardIds.size) return;
      const decks = db.decks.filter(d => !d.isArchived);
      openModal(`
        <div class="modal-header">
          <button class="modal-link-btn muted" onclick="App.closeModal()">Cancel</button>
          <span class="modal-title">Move ${ui.selectedCardIds.size} Cards</span>
          <span></span>
        </div>
        <div class="modal-body">
          <button class="menu-action" onclick="App.bulkMoveToDeck('')">📥 Inbox</button>
          ${decks.map(d => `<button class="menu-action" onclick="App.bulkMoveToDeck('${d.id}')">🗂️ ${esc(d.name)}</button>`).join('')}
        </div>
      `);
    },
    bulkMoveToDeck(targetDeckId) {
      const dest = targetDeckId || null;
      db.cards.forEach(c => { if (ui.selectedCardIds.has(c.id)) { c.deckID = dest; c.updatedAt = nowMs(); } });
      saveDB(); ui.bulkMode = false; ui.selectedCardIds.clear(); closeModal(); render(); showToast('Cards moved');
    },
    bulkDeleteSelected() {
      if (!ui.selectedCardIds.size) return;
      if (!confirm(`Delete ${ui.selectedCardIds.size} selected cards?`)) return;
      db.cards = db.cards.filter(c => !ui.selectedCardIds.has(c.id));
      saveDB(); ui.bulkMode = false; ui.selectedCardIds.clear(); render(); showToast('Cards deleted');
    },
    startStarredReview(deckID) {
      const d = db.decks.find(x => x.id === deckID);
      const starred = cardsInDeck(deckID).filter(c => c.isStarred);
      startReviewSession(`${d?.name || 'Deck'} · ★ Starred`, starred, true);
    },
    toggleStarCurrentReviewCard() {
      if (!ui.review || !ui.review.queue[0]) return;
      const cur = ui.review.queue[0];
      cur.isStarred = !cur.isStarred;
      const idx = db.cards.findIndex(c => c.id === cur.id);
      if (idx !== -1) db.cards[idx].isStarred = cur.isStarred;
      saveDB();
      renderReviewOverlay();
    },
    setStatsRange(r) { ui.statsRange = r; render(); },
    setOmniFolder(id) { ui.omniFolderId = id; render(); },
    setOmniOrder(o) { ui.omniOrder = o; render(); },
    setGlobalSearch(v) { ui.searchQuery = v; render(); },
    setSearchStatus(s) { ui.searchStatus = s; render(); },
    setSearchTag(t) { ui.searchTag = (ui.searchTag === t) ? '' : t; render(); },

    speakCardFront(id) {
      const c = db.cards.find(x => x.id === id);
      if (!c) return;
      if (c.frontAudio?.length && window.MediaStore) window.MediaStore.playAudioSequence(c.frontAudio);
      else if (c.backAudio?.length && window.MediaStore) window.MediaStore.playAudioSequence(c.backAudio);
      else speakText(c.front);
    },
    playMediaAudio(mediaId) {
      if (window.MediaStore) window.MediaStore.playAudio(mediaId);
    },

    // Review Session Controls
    startDeckReview(deckID, cram) {
      const d = db.decks.find(x => x.id === deckID);
      const cards = cram ? [...cardsInDeck(deckID)].sort(() => Math.random() - 0.5) : dueCardsInDeck(deckID);
      startReviewSession(cram ? `${d?.name || 'Deck'} · Study All` : (d?.name || 'Review'), cards, cram);
    },
    startFolderReview(folderID) {
      const f = db.folders.find(x => x.id === folderID);
      startReviewSession(f?.name || 'Folder Review', dueCardsInFolder(folderID), false);
    },
    startOmniReview() { startReviewSession('OmniReview', getOmniQueue(), false); },
    startRandomPractice() {
      const mix = [...db.cards].sort(() => Math.random() - 0.5).slice(0, 20);
      startReviewSession('Practice Mix', mix, true);
    },
    startInboxReview() {
      startReviewSession('Inbox', db.cards.filter(c => !c.deckID), false);
    },
    startGroupReview(groupID) {
      const g = db.studyGroups.find(x => x.id === groupID);
      if (!g) return;
      const all = cardsForGroup(g);
      const due = all.filter(c => isDue(c));
      startReviewSession(g.name, due.length ? due : all, !due.length);
    },
    isShowingAnswer() { return !!(ui.review && ui.review.showAnswer); },
    revealAnswer() {
      if (!ui.review || ui.review.showAnswer) return;
      ui.review.showAnswer = true;
      renderReviewOverlay();
      if (ui.review.queue[0]) {
        const c = ui.review.queue[0];
        const ansAudios = ui.review.swapSides ? (c.frontAudio || []) : (c.backAudio || []);
        if (ansAudios.length || db.settings.autoPlayTTS) {
          playSideMediaOrTTS(c, false, ui.review.swapSides);
        }
      }
    },
    speakReviewSide(side) {
      if (!ui.review || !ui.review.queue[0]) return;
      const c = ui.review.queue[0];
      playSideMediaOrTTS(c, side === 'prompt', ui.review.swapSides);
    },
    toggleReviewSwap() {
      if (!ui.review) return;
      ui.review.swapSides = !ui.review.swapSides;
      renderReviewOverlay();
    },
    rateCard(rating) {
      const r = ui.review;
      if (!r || !r.queue.length) return;
      const card = r.queue.shift();
      const dur = Math.max(0.5, (nowMs() - r.cardShownAt) / 1000);
      r.completed++;
      r.ratings[rating] = (r.ratings[rating] || 0) + 1;

      if (r.isCram) {
        if (rating === 1) r.queue.splice(Math.min(2, r.queue.length), 0, card);
      } else {
        const idx = db.cards.findIndex(c => c.id === card.id);
        if (idx !== -1) {
          const prev = { ...db.cards[idx] };
          const res = scheduleCard(prev, rating);
          db.cards[idx] = res.updatedCard;
          if (prev.deckID) {
            const dIdx = db.decks.findIndex(d => d.id === prev.deckID);
            if (dIdx !== -1) db.decks[dIdx].lastReviewedAt = nowMs();
          }
          const log = {
            id: uid(), cardID: prev.id, deckID: prev.deckID, rating,
            reviewedAt: nowMs(), durationSeconds: dur,
            previousInterval: prev.intervalDays, newInterval: res.updatedCard.intervalDays
          };
          db.reviewLogs.push(log);
          r.undoStack.push({ prevCard: prev, logId: log.id });
          if (res.requeue) r.queue.splice(Math.min(3, r.queue.length), 0, res.updatedCard);
          saveDB();
        }
      }
      r.showAnswer = false;
      r.cardShownAt = nowMs();
      renderReviewOverlay();
      if (r.queue[0]) {
        const next = r.queue[0];
        const nextPromptAudios = r.swapSides ? (next.backAudio || []) : (next.frontAudio || []);
        if (nextPromptAudios.length || db.settings.autoPlayTTS) {
          playSideMediaOrTTS(next, true, r.swapSides);
        }
        prefetchNeuralAudio(r.swapSides ? next.front : next.back);
        if (r.queue[1]) {
          const next2 = r.queue[1];
          prefetchNeuralAudio(r.swapSides ? next2.back : next2.front);
        }
      }
    },
    undoLastReview() {
      const r = ui.review;
      if (!r || !r.undoStack.length) return;
      const last = r.undoStack.pop();
      const idx = db.cards.findIndex(c => c.id === last.prevCard.id);
      if (idx !== -1) db.cards[idx] = last.prevCard;
      db.reviewLogs = db.reviewLogs.filter(l => l.id !== last.logId);
      r.queue = r.queue.filter(c => c.id !== last.prevCard.id);
      r.queue.unshift(last.prevCard);
      r.completed = Math.max(0, r.completed - 1);
      r.showAnswer = false;
      r.cardShownAt = nowMs();
      saveDB();
      renderReviewOverlay();
      showToast('Undid last review');
    },
    closeReview() { ui.review = null; renderReviewOverlay(); },

    // Action Menus & Modals
    handleBackdropClick(e) { if (e.target.id === 'modal-backdrop') closeModal(); },
    closeModal,

    openAddMenu(defaultFolderID = null) {
      const fArg = defaultFolderID ? `'${defaultFolderID}'` : 'null';
      openModal(`
        <div class="modal-header">
          <span class="modal-title">Create or Import</span>
          <button class="modal-link-btn muted" onclick="App.closeModal()">Close</button>
        </div>
        <div class="modal-body">
          <button class="menu-action" onclick="App.openDeckModal(null, ${fArg})"><span>🗂️</span> New Deck</button>
          <button class="menu-action" onclick="App.openFolderModal(null, ${fArg})"><span>📁</span> New Folder</button>
          <button class="menu-action" onclick="App.openCardModal('', null)"><span>📥</span> Add Card to Inbox</button>
          <button class="menu-action" onclick="App.openImportModal('')"><span>⬇️</span> Import Anki (.apkg) / AlgoApp (.zip, .xml) / CSV</button>
        </div>
      `);
    },

    openFolderModal(folderID, parentFolderID = null) {
      const existing = folderID ? db.folders.find(f => f.id === folderID) : null;
      const pArg = existing ? (existing.parentFolderID || '') : (parentFolderID || '');
      openModal(`
        <div class="modal-header">
          <button class="modal-link-btn muted" onclick="App.closeModal()">Cancel</button>
          <span class="modal-title">${existing ? 'Rename Folder' : 'New Folder'}</span>
          <button class="modal-link-btn" onclick="App.saveFolder('${folderID || ''}', '${pArg}')">Save</button>
        </div>
        <div class="modal-body">
          <div>
            <div class="field-label">Folder Name</div>
            <input id="f-name" class="field-input" dir="auto" placeholder="e.g. English Vocabulary" value="${esc(existing?.name || '')}" />
          </div>
        </div>
      `);
      setTimeout(() => document.getElementById('f-name')?.focus(), 50);
    },
    saveFolder(folderID, parentFolderID) {
      const name = (document.getElementById('f-name')?.value || '').trim();
      if (!name) return showToast('Enter a folder name');
      const t = nowMs();
      if (folderID) {
        const f = db.folders.find(x => x.id === folderID);
        if (f) { f.name = name; f.updatedAt = t; }
      } else {
        db.folders.push({ id: uid(), name, parentFolderID: parentFolderID || null, isArchived: false, createdAt: t, updatedAt: t });
      }
      saveDB(); closeModal(); render();
    },

    openFolderMenu(folderID) {
      const f = db.folders.find(x => x.id === folderID);
      if (!f) return;
      openModal(`
        <div class="modal-header">
          <span class="modal-title" dir="auto">${esc(f.name)}</span>
          <button class="modal-link-btn muted" onclick="App.closeModal()">Close</button>
        </div>
        <div class="modal-body">
          <button class="menu-action" onclick="App.openFolderModal('${folderID}')"><span>✏️</span> Rename Folder</button>
          <button class="menu-action" onclick="App.toggleArchiveFolder('${folderID}'); App.closeModal()"><span>📦</span> Archive Folder</button>
          <button class="menu-action danger" onclick="App.deleteFolder('${folderID}')"><span>🗑️</span> Delete Folder (keep decks)</button>
        </div>
      `);
    },
    toggleArchiveFolder(id) {
      const f = db.folders.find(x => x.id === id);
      if (f) { f.isArchived = !f.isArchived; f.updatedAt = nowMs(); saveDB(); render(); }
    },
    deleteFolder(id) {
      db.decks.forEach(d => { if (d.folderID === id) d.folderID = null; });
      db.folders = db.folders.filter(f => f.id !== id);
      saveDB(); closeModal();
      if (ui.route.type === 'folder' && ui.route.id === id) ui.route = { type: 'root' };
      render(); showToast('Folder deleted');
    },

    openDeckModal(deckID, defaultFolderID) {
      const existing = deckID ? db.decks.find(d => d.id === deckID) : null;
      const selFolder = existing ? (existing.folderID || '') : (defaultFolderID || '');
      openModal(`
        <div class="modal-header">
          <button class="modal-link-btn muted" onclick="App.closeModal()">Cancel</button>
          <span class="modal-title">${existing ? 'Edit Deck' : 'New Deck'}</span>
          <button class="modal-link-btn" onclick="App.saveDeck('${deckID || ''}')">Save</button>
        </div>
        <div class="modal-body">
          <div>
            <div class="field-label">Deck Name</div>
            <input id="d-name" class="field-input" dir="auto" placeholder="e.g. Daily Expressions" value="${esc(existing?.name || '')}" />
          </div>
          <div>
            <div class="field-label">Description (Optional)</div>
            <input id="d-notes" class="field-input" dir="auto" placeholder="Short description" value="${esc(existing?.notes || '')}" />
          </div>
          <div>
            <div class="field-label">Folder</div>
            <select id="d-folder" class="field-select">
              <option value="" ${!selFolder ? 'selected' : ''}>None (Top Level)</option>
              ${allActiveFolders().map(f => `<option value="${f.id}" ${selFolder === f.id ? 'selected' : ''}>${esc(f.name)}</option>`).join('')}
            </select>
          </div>
        </div>
      `);
      setTimeout(() => document.getElementById('d-name')?.focus(), 50);
    },
    saveDeck(deckID) {
      const name = (document.getElementById('d-name')?.value || '').trim();
      if (!name) return showToast('Enter a deck name');
      const notes = (document.getElementById('d-notes')?.value || '').trim();
      const folderID = document.getElementById('d-folder')?.value || null;
      const t = nowMs();
      if (deckID) {
        const d = db.decks.find(x => x.id === deckID);
        if (d) { d.name = name; d.notes = notes; d.folderID = folderID; d.updatedAt = t; }
      } else {
        db.decks.push({ id: uid(), name, notes, folderID, isArchived: false, createdAt: t, updatedAt: t, lastReviewedAt: null });
      }
      saveDB(); closeModal(); render();
    },

    openDeckMenu(deckID) {
      const d = db.decks.find(x => x.id === deckID);
      if (!d) return;
      openModal(`
        <div class="modal-header">
          <span class="modal-title" dir="auto">${esc(d.name)}</span>
          <button class="modal-link-btn muted" onclick="App.closeModal()">Close</button>
        </div>
        <div class="modal-body">
          <button class="menu-action" onclick="App.openDeckModal('${deckID}', null)"><span>✏️</span> Edit Deck / Move Folder</button>
          <button class="menu-action" onclick="App.openImportModal('${esc(d.name)}')"><span>⬇️</span> Import Anki (.apkg) / AlgoApp (.zip) / CSV</button>
          <button class="menu-action" onclick="App.exportDeckAlgoAppZip('${deckID}')"><span>📦</span> Export Deck (AlgoApp .zip + Audio)</button>
          <button class="menu-action" onclick="App.exportDeckCSV('${deckID}')"><span>⬆️</span> Export Deck as CSV</button>
          <button class="menu-action" onclick="App.resetDeckProgress('${deckID}')"><span>🔄</span> Reset Deck Progress</button>
          <button class="menu-action" onclick="App.toggleArchiveDeck('${deckID}'); App.closeModal()"><span>📦</span> Archive Deck</button>
          <button class="menu-action danger" onclick="App.deleteDeck('${deckID}')"><span>🗑️</span> Delete Deck</button>
        </div>
      `);
    },
    toggleArchiveDeck(id) {
      const d = db.decks.find(x => x.id === id);
      if (d) { d.isArchived = !d.isArchived; d.updatedAt = nowMs(); saveDB(); render(); }
    },
    resetDeckProgress(id) {
      const t = nowMs();
      db.cards.forEach(c => {
        if (c.deckID === id) {
          c.state = 'new'; c.easeFactor = 2.5; c.intervalDays = 0; c.repetitions = 0;
          c.lapses = 0; c.dueDate = t; c.lastReviewedAt = null; c.updatedAt = t;
        }
      });
      saveDB(); closeModal(); render(); showToast('Deck progress reset');
    },
    deleteDeck(id) {
      if (!confirm('Delete this deck and all its cards?')) return;
      db.cards = db.cards.filter(c => c.deckID !== id);
      db.decks = db.decks.filter(d => d.id !== id);
      saveDB(); closeModal();
      if (ui.route.type === 'deck' && ui.route.id === id) ui.route = { type: 'root' };
      render(); showToast('Deck deleted');
    },
    async exportDeckAlgoAppZip(id) {
      const d = db.decks.find(x => x.id === id);
      if (!d || !window.ReviewImporter) return;
      try {
        showToast('Packaging deck & media...');
        const blob = await window.ReviewImporter.exportDeckAsAlgoAppZip(d, cardsInDeck(id));
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${(d.name || 'deck').replace(/[^a-z0-9_-]/gi, '_')}_AlgoApp.zip`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        closeModal();
        showToast('AlgoApp .zip exported!');
      } catch (err) {
        showToast('Export failed: ' + (err?.message || 'Error'));
      }
    },
    exportDeckCSV(id) {
      const d = db.decks.find(x => x.id === id);
      const escCsv = (v) => {
        const s = String(v || '').replace(/"/g, '""');
        return /[",\n]/.test(s) ? `"${s}"` : s;
      };
      const rows = ['Front,Back,Notes,Tags'];
      cardsInDeck(id).forEach(c => rows.push([escCsv(c.front), escCsv(c.back), escCsv(c.notes), escCsv((c.tags || []).join(' '))].join(',')));
      downloadFile(`${(d?.name || 'deck').replace(/[^a-z0-9_-]/gi, '_')}.csv`, rows.join('\n'), 'text/csv;charset=utf-8');
      closeModal(); showToast('CSV exported');
    },

    openCardModal(deckID, cardID) {
      const existing = cardID ? db.cards.find(c => c.id === cardID) : null;
      const selDeck = existing ? (existing.deckID || '') : (deckID || '');
      const decks = db.decks.filter(d => !d.isArchived);
      ui.editorMedia = {
        frontAudio: [...(existing?.frontAudio || [])],
        backAudio: [...(existing?.backAudio || [])],
        frontImages: [...(existing?.frontImages || [])],
        backImages: [...(existing?.backImages || [])]
      };

      const renderSideMediaChips = (side) => {
        const auds = side === 'front' ? ui.editorMedia.frontAudio : ui.editorMedia.backAudio;
        const imgs = side === 'front' ? ui.editorMedia.frontImages : ui.editorMedia.backImages;
        const chips = [];
        auds.forEach((id, i) => chips.push(`<span class="editor-media-chip"><button type="button" onclick="App.playMediaAudio('${esc(id)}')">🔊 Audio ${i + 1}</button><button type="button" onclick="App.removeEditorMedia('${side}','audio','${esc(id)}')">✕</button></span>`));
        imgs.forEach((id, i) => chips.push(`<span class="editor-media-chip">🖼️ Image ${i + 1}<button type="button" onclick="App.removeEditorMedia('${side}','image','${esc(id)}')">✕</button></span>`));
        return chips.join('');
      };

      openModal(`
        <div class="modal-header">
          <button class="modal-link-btn muted" onclick="App.closeModal()">Cancel</button>
          <span class="modal-title">${existing ? 'Edit Card' : 'New Card'}</span>
          <button class="modal-link-btn" onclick="App.saveCard('${cardID || ''}', false)">Save</button>
        </div>
        <div class="modal-body">
          <div>
            <div class="field-label">Deck</div>
            <select id="c-deck" class="field-select">
              <option value="" ${!selDeck ? 'selected' : ''}>Inbox</option>
              ${decks.map(d => `<option value="${d.id}" ${selDeck === d.id ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <div class="field-label">
              <span>Front (Question / Word)</span>
              <div style="display:flex;gap:8px">
                <button class="modal-link-btn" style="font-size:12px" onclick="App.attachEditorMedia('front')">+ Audio/Img</button>
                <button class="modal-link-btn" style="font-size:12px" onclick="App.previewInputTTS('c-front')">🔊 Listen</button>
              </div>
            </div>
            <div class="rich-toolbar">
              <button type="button" class="rich-tool-btn" onmousedown="event.preventDefault(); App.richCmd('bold')"><b>B</b></button>
              <button type="button" class="rich-tool-btn" onmousedown="event.preventDefault(); App.richCmd('italic')"><i>I</i></button>
              <button type="button" class="rich-tool-btn" onmousedown="event.preventDefault(); App.richCmd('underline')"><u>U</u></button>
              <button type="button" class="rich-tool-btn" onmousedown="event.preventDefault(); App.richCmd('insertUnorderedList')">• List</button>
              <button type="button" class="rich-tool-btn" style="color:#f5b731" onmousedown="event.preventDefault(); App.richCmd('foreColor','#f5b731')">A</button>
              <button type="button" class="rich-tool-btn" style="color:#58b8ff" onmousedown="event.preventDefault(); App.richCmd('foreColor','#58b8ff')">A</button>
              <button type="button" class="rich-tool-btn" onmousedown="event.preventDefault(); App.wrapCloze('c-front')">[Cloze]</button>
            </div>
            <div id="c-front" class="rich-editor" contenteditable="true" dir="auto" data-placeholder="Word or question...">${existing ? (existing.frontHtml || esc(existing.front).replace(/\n/g, '<br>')) : ''}</div>
            <div id="ed-media-front" class="editor-media-list">${renderSideMediaChips('front')}</div>
          </div>
          <div>
            <div class="field-label">
              <span>Back (Answer / Meaning)</span>
              <div style="display:flex;gap:8px">
                <button class="modal-link-btn" style="font-size:12px" onclick="App.attachEditorMedia('back')">+ Audio/Img</button>
                <button class="modal-link-btn" style="font-size:12px" onclick="App.previewInputTTS('c-back')">🔊 Listen</button>
              </div>
            </div>
            <div class="rich-toolbar">
              <button type="button" class="rich-tool-btn" onmousedown="event.preventDefault(); App.richCmd('bold')"><b>B</b></button>
              <button type="button" class="rich-tool-btn" onmousedown="event.preventDefault(); App.richCmd('italic')"><i>I</i></button>
              <button type="button" class="rich-tool-btn" onmousedown="event.preventDefault(); App.richCmd('underline')"><u>U</u></button>
              <button type="button" class="rich-tool-btn" onmousedown="event.preventDefault(); App.richCmd('insertUnorderedList')">• List</button>
              <button type="button" class="rich-tool-btn" style="color:#52d68a" onmousedown="event.preventDefault(); App.richCmd('foreColor','#52d68a')">A</button>
              <button type="button" class="rich-tool-btn" style="color:#ff7b7b" onmousedown="event.preventDefault(); App.richCmd('foreColor','#ff7b7b')">A</button>
            </div>
            <div id="c-back" class="rich-editor" contenteditable="true" dir="auto" data-placeholder="Meaning or answer...">${existing ? (existing.backHtml || esc(existing.back).replace(/\n/g, '<br>')) : ''}</div>
            <div id="ed-media-back" class="editor-media-list">${renderSideMediaChips('back')}</div>
          </div>
          <div>
            <div class="field-label">Example / Notes (Optional)</div>
            <textarea id="c-notes" class="field-textarea" style="min-height:60px" dir="auto" placeholder="Example sentence or extra note...">${esc(existing?.notes || '')}</textarea>
          </div>
          <div>
            <div class="field-label">Tags (comma separated)</div>
            <input id="c-tags" class="field-input" placeholder="e.g. idiom, verb, exam" value="${esc((existing?.tags || []).join(', '))}" />
          </div>
          ${!existing ? `
            <button class="btn btn-secondary btn-full" onclick="App.saveCard('', true)">Save & Add Another</button>
          ` : `
            <button class="btn btn-danger btn-full" onclick="App.deleteCard('${existing.id}')">Delete Card</button>
          `}
        </div>
      `);
    },
    attachEditorMedia(side) {
      ui.pendingMediaSide = side;
      document.getElementById('media-file-input').click();
    },
    removeEditorMedia(side, kind, id) {
      if (!ui.editorMedia) return;
      const key = side + (kind === 'audio' ? 'Audio' : 'Images');
      ui.editorMedia[key] = (ui.editorMedia[key] || []).filter(x => x !== id);
      this.refreshEditorMediaChips();
    },
    refreshEditorMediaChips() {
      if (!ui.editorMedia) return;
      ['front', 'back'].forEach(side => {
        const box = document.getElementById('ed-media-' + side);
        if (!box) return;
        const auds = side === 'front' ? ui.editorMedia.frontAudio : ui.editorMedia.backAudio;
        const imgs = side === 'front' ? ui.editorMedia.frontImages : ui.editorMedia.backImages;
        const chips = [];
        auds.forEach((id, i) => chips.push(`<span class="editor-media-chip"><button type="button" onclick="App.playMediaAudio('${esc(id)}')">🔊 Audio ${i + 1}</button><button type="button" onclick="App.removeEditorMedia('${side}','audio','${esc(id)}')">✕</button></span>`));
        imgs.forEach((id, i) => chips.push(`<span class="editor-media-chip">🖼️ Image ${i + 1}<button type="button" onclick="App.removeEditorMedia('${side}','image','${esc(id)}')">✕</button></span>`));
        box.innerHTML = chips.join('');
      });
    },
    richCmd(cmd, val = null) {
      document.execCommand(cmd, false, val);
    },
    wrapCloze(elId) {
      const sel = window.getSelection();
      if (!sel || !sel.rangeCount) return;
      const text = sel.toString().trim();
      if (!text) return showToast('Highlight a word first to make a Cloze');
      document.execCommand('insertText', false, `{{c1::${text}}}`);
    },
    previewInputTTS(id) {
      const el = document.getElementById(id);
      speakText(el ? (el.innerText || el.value || '') : '');
    },
    saveCard(cardID, keepOpen) {
      const frontEl = document.getElementById('c-front');
      const backEl = document.getElementById('c-back');
      const front = (frontEl?.innerText || frontEl?.value || '').trim();
      const back = (backEl?.innerText || backEl?.value || '').trim();
      if (!front || !back) return showToast('Enter both Front and Back');
      const frontHtml = window.ReviewImporter?.sanitizeCardHTML ? window.ReviewImporter.sanitizeCardHTML(frontEl.innerHTML, true) : esc(front).replace(/\n/g, '<br>');
      const backHtml = window.ReviewImporter?.sanitizeCardHTML ? window.ReviewImporter.sanitizeCardHTML(backEl.innerHTML, false) : esc(back).replace(/\n/g, '<br>');
      const notes = (document.getElementById('c-notes')?.value || '').trim();
      const tags = (document.getElementById('c-tags')?.value || '').split(/[,#]+/).map(s => s.trim()).filter(Boolean);
      const deckID = document.getElementById('c-deck')?.value || null;
      const t = nowMs();
      const m = ui.editorMedia || { frontAudio: [], backAudio: [], frontImages: [], backImages: [] };

      if (cardID) {
        const idx = db.cards.findIndex(c => c.id === cardID);
        if (idx !== -1) {
          db.cards[idx] = {
            ...db.cards[idx], front, back, frontHtml, backHtml, notes, tags, deckID,
            frontAudio: m.frontAudio, backAudio: m.backAudio,
            frontImages: m.frontImages, backImages: m.backImages,
            updatedAt: t
          };
          if (ui.review && ui.review.queue[0]?.id === cardID) ui.review.queue[0] = db.cards[idx];
        }
      } else {
        db.cards.push({
          id: uid(), deckID, front, back, frontHtml, backHtml, notes, tags,
          frontAudio: m.frontAudio, backAudio: m.backAudio,
          frontImages: m.frontImages, backImages: m.backImages,
          state: 'new', easeFactor: 2.5, intervalDays: 0, repetitions: 0, lapses: 0,
          dueDate: t, lastReviewedAt: null, totalReviews: 0, correctReviews: 0, createdAt: t, updatedAt: t
        });
      }
      if (deckID) {
        const d = db.decks.find(x => x.id === deckID);
        if (d) d.updatedAt = t;
      }
      saveDB();

      if (keepOpen) {
        if (frontEl) frontEl.innerHTML = '';
        if (backEl) backEl.innerHTML = '';
        document.getElementById('c-notes').value = '';
        ui.editorMedia = { frontAudio: [], backAudio: [], frontImages: [], backImages: [] };
        this.refreshEditorMediaChips();
        frontEl?.focus();
        showToast('Card added!');
        render();
      } else {
        closeModal();
        if (ui.review) renderReviewOverlay();
        else render();
      }
    },
    deleteCard(cardID) {
      db.cards = db.cards.filter(c => c.id !== cardID);
      if (ui.review) ui.review.queue = ui.review.queue.filter(c => c.id !== cardID);
      saveDB(); closeModal();
      if (ui.review) renderReviewOverlay();
      else render();
      showToast('Card deleted');
    },

    openStudyGroupModal() {
      const decks = db.decks.filter(d => !d.isArchived);
      openModal(`
        <div class="modal-header">
          <button class="modal-link-btn muted" onclick="App.closeModal()">Cancel</button>
          <span class="modal-title">New Study Group</span>
          <button class="modal-link-btn" onclick="App.saveStudyGroup()">Create</button>
        </div>
        <div class="modal-body">
          <div>
            <div class="field-label">Group Name</div>
            <input id="sg-name" class="field-input" dir="auto" placeholder="e.g. Exam Review" />
          </div>
          <div>
            <div class="field-label">Optional Tag Filter</div>
            <input id="sg-tag" class="field-input" placeholder="e.g. idiom" />
          </div>
          <div>
            <div class="field-label">Include Decks (leave unchecked for all)</div>
            ${decks.map(d => `
              <label style="display:flex;align-items:center;gap:10px;padding:8px 0">
                <input type="checkbox" class="sg-deck-cb" value="${d.id}" style="width:18px;height:18px;accent-color:var(--accent)" />
                <span>${esc(d.name)}</span>
              </label>
            `).join('')}
          </div>
        </div>
      `);
    },
    saveStudyGroup() {
      const name = (document.getElementById('sg-name')?.value || '').trim();
      if (!name) return showToast('Enter a group name');
      const tagFilter = (document.getElementById('sg-tag')?.value || '').trim();
      const deckIDs = Array.from(document.querySelectorAll('.sg-deck-cb:checked')).map(cb => cb.value);
      db.studyGroups.push({ id: uid(), name, deckIDs, tagFilter, createdAt: nowMs() });
      saveDB(); closeModal(); render();
    },
    deleteStudyGroup(id) {
      db.studyGroups = db.studyGroups.filter(g => g.id !== id);
      saveDB(); render(); showToast('Study group deleted');
    },

    openImportModal(defaultDeckName) {
      openModal(`
        <div class="modal-header">
          <button class="modal-link-btn muted" onclick="App.closeModal()">Close</button>
          <span class="modal-title">Import Decks & Media</span>
          <button class="modal-link-btn" onclick="App.runCSVImport()">Paste Import</button>
        </div>
        <div class="modal-body">
          <div class="import-drop-card" onclick="document.getElementById('package-file-input').click()">
            <div style="font-size:28px;margin-bottom:6px">📦</div>
            <div style="font-size:16px;font-weight:600;color:var(--text-1)">Choose File from Device</div>
            <div style="font-size:13px;color:var(--text-2);margin-top:4px">Imports cards + audio + images automatically</div>
            <div class="format-badges">
              <span class="format-badge">Anki .apkg / .colpkg</span>
              <span class="format-badge">AlgoApp .zip / .xml</span>
              <span class="format-badge">CSV / TSV / TXT</span>
            </div>
          </div>

          <div id="imp-progress" class="import-progress-box" style="display:none"></div>

          <div>
            <div class="field-label">Deck Name (optional override)</div>
            <input id="imp-deck" class="field-input" dir="auto" placeholder="Auto-detected from file if left empty" value="${esc(defaultDeckName || '')}" />
          </div>

          <div>
            <div class="field-label">Or Paste Text Lines (Front,Back or Tab-separated)</div>
            <textarea id="imp-text" class="field-textarea" style="min-height:110px;font-family:monospace;font-size:13px" placeholder="hello&#9;مرحباً&#9;Example note"></textarea>
          </div>
        </div>
      `);
    },
    runCSVImport() {
      const deckNameVal = document.getElementById('imp-deck')?.value || 'Imported Deck';
      const raw = document.getElementById('imp-text')?.value || '';
      const count = importDelimitedText(raw, deckNameVal);
      if (count > 0) {
        closeModal(); render(); showToast(`Imported ${count} cards!`);
      } else {
        showToast('Choose a file above or paste Front,Back lines');
      }
    },

    // Settings & Backup
    adjustDailyGoal(delta) {
      db.settings.dailyGoal = Math.min(500, Math.max(5, (db.settings.dailyGoal || 50) + delta));
      saveDB(); render();
    },
    toggleSetting(key, val) { db.settings[key] = val; saveDB(); },
    setFontScale(val) { db.settings.fontSizeScale = parseFloat(val) || 1.0; saveDB(); render(); },
    setTTSLang(val) { db.settings.ttsLanguage = val; db.settings.ttsVoiceURI = ''; saveDB(); render(); },
    setNeuralVoice(id) { db.settings.neuralVoice = id; saveDB(); this.testSelectedVoice(); },
    setTTSVoice(uri) { db.settings.ttsVoiceURI = uri; saveDB(); this.testSelectedVoice(); },
    setTTSRate(val) { db.settings.ttsRate = parseFloat(val) || 0.96; saveDB(); render(); },
    testSelectedVoice() {
      const sample = 'Resilient learners make strong, steady progress every single day.';
      speakText(sample);
    },
    exportJSONBackup() {
      downloadFile(`ReviewApp_Backup_${dayKey(nowMs())}.json`, JSON.stringify(db, null, 2), 'application/json');
      showToast('Backup exported!');
    },
    triggerRestoreJSON() { document.getElementById('json-file-input').click(); },

    // Cloud Account Auth & Sync
    async cloudSignIn() {
      const email = (document.getElementById('auth-email')?.value || '').trim();
      const pass = document.getElementById('auth-pass')?.value || '';
      const msgEl = document.getElementById('auth-msg');
      if (!email || pass.length < 6) {
        if (msgEl) { msgEl.style.display = 'block'; msgEl.style.color = 'var(--due-red)'; msgEl.textContent = 'Enter a valid email and password (6+ chars).'; }
        return;
      }
      if (msgEl) { msgEl.style.display = 'block'; msgEl.style.color = 'var(--accent-tab)'; msgEl.textContent = 'Signing in & syncing...'; }
      const res = await window.CloudSync.signIn(email, pass, () => db, applyCloudMergedDb);
      if (res.ok) {
        render();
        showToast('Signed in & synced!');
      } else if (msgEl) {
        msgEl.style.display = 'block';
        msgEl.style.color = 'var(--due-red)';
        msgEl.textContent = res.error || 'Sign in failed';
      }
    },
    async cloudSignUp() {
      const email = (document.getElementById('auth-email')?.value || '').trim();
      const pass = document.getElementById('auth-pass')?.value || '';
      const msgEl = document.getElementById('auth-msg');
      if (!email || pass.length < 6) {
        if (msgEl) { msgEl.style.display = 'block'; msgEl.style.color = 'var(--due-red)'; msgEl.textContent = 'Enter a valid email and password (6+ chars).'; }
        return;
      }
      if (msgEl) { msgEl.style.display = 'block'; msgEl.style.color = 'var(--accent-tab)'; msgEl.textContent = 'Creating account...'; }
      const res = await window.CloudSync.signUp(email, pass, () => db, applyCloudMergedDb);
      if (res.ok) {
        if (res.needsConfirmation) {
          if (msgEl) { msgEl.style.display = 'block'; msgEl.style.color = 'var(--good)'; msgEl.textContent = 'Account created! Check your email to confirm, then click Sign In.'; }
        } else {
          render();
          showToast('Account created & synced!');
        }
      } else if (msgEl) {
        msgEl.style.display = 'block';
        msgEl.style.color = 'var(--due-red)';
        msgEl.textContent = res.error || 'Sign up failed';
      }
    },
    async cloudSyncNow() {
      if (!window.CloudSync) return;
      const res = await window.CloudSync.syncNow(() => db, applyCloudMergedDb);
      render();
      showToast(res.ok ? 'Synced with cloud!' : (res.error || 'Sync failed'));
    },
    async cloudSignOut() {
      if (!window.CloudSync) return;
      await window.CloudSync.signOut();
      render();
      showToast('Signed out');
    },
    async promptPWAInstall() {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      try { await deferredInstallPrompt.userChoice; } catch (_) {}
      deferredInstallPrompt = null;
      render();
    }
  };

  // --- Commit Parsed Decks from Anki / AlgoApp Importer ---
  function commitImportedDecks(result, preferredDeckName) {
    const t = nowMs();
    let folderID = null;

    // If package contains multiple decks (e.g. Anki collection/subdecks), group cleanly into a folder
    if (result.decks.length > 1) {
      const folderName = (preferredDeckName || '').trim() || result.decks[0].name.split('::')[0].trim() || 'Imported Decks';
      let folder = db.folders.find(f => !f.isArchived && f.name.toLowerCase() === folderName.toLowerCase());
      if (!folder) {
        folder = { id: uid(), name: folderName, isArchived: false, createdAt: t, updatedAt: t };
        db.folders.push(folder);
      }
      folderID = folder.id;
    }

    let totalCards = 0;
    for (const dInfo of result.decks) {
      const targetName = (result.decks.length === 1 && (preferredDeckName || '').trim())
        ? preferredDeckName.trim()
        : dInfo.name;
      let deck = db.decks.find(d => !d.isArchived && d.name.toLowerCase() === targetName.toLowerCase() && (folderID ? d.folderID === folderID : true));
      if (!deck) {
        deck = { id: uid(), name: targetName, notes: `Imported from ${result.format}`, folderID, isArchived: false, createdAt: t, updatedAt: t, lastReviewedAt: null };
        db.decks.push(deck);
      }

      for (const c of dInfo.cards) {
        db.cards.push({
          id: uid(),
          deckID: deck.id,
          front: c.front,
          back: c.back,
          frontHtml: c.frontHtml || '',
          backHtml: c.backHtml || '',
          notes: c.notes || '',
          tags: c.tags || [],
          frontAudio: c.frontAudio || [],
          backAudio: c.backAudio || [],
          frontImages: c.frontImages || [],
          backImages: c.backImages || [],
          state: 'new',
          easeFactor: 2.5,
          intervalDays: 0,
          repetitions: 0,
          lapses: 0,
          dueDate: t,
          lastReviewedAt: null,
          totalReviews: 0,
          correctReviews: 0,
          createdAt: t,
          updatedAt: t
        });
        totalCards++;
      }
      deck.updatedAt = nowMs();
    }
    saveDB();
    return totalCards;
  }

  // --- File Input Listeners ---
  document.getElementById('package-file-input').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const progressEl = document.getElementById('imp-progress');
    const deckInput = document.getElementById('imp-deck');
    const preferredDeck = (deckInput?.value || '').trim();
    const setProgress = (msg) => {
      if (progressEl) {
        progressEl.style.display = 'block';
        progressEl.textContent = msg;
      }
    };

    try {
      setProgress(`Reading ${file.name}...`);
      const res = await window.ReviewImporter.importFile(file, preferredDeck, setProgress);
      if (res.rawDelimitedText) {
        const count = importDelimitedText(res.rawDelimitedText, preferredDeck || res.fallbackDeckName);
        if (count > 0) {
          closeModal(); render();
          showToast(`Imported ${count} cards from ${res.format}!`);
        } else {
          setProgress('No valid cards found in this text file.');
        }
      } else {
        const cardCount = commitImportedDecks(res, preferredDeck);
        closeModal(); render();
        const mediaNote = res.mediaCount ? ` & ${res.mediaCount} audio/image files` : '';
        showToast(`Imported ${cardCount} cards${mediaNote} (${res.format})!`);
      }
    } catch (err) {
      setProgress(`Import error: ${err?.message || err}`);
    }
  });

  document.getElementById('media-file-input').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !ui.editorMedia || !window.MediaStore) return;
    const side = ui.pendingMediaSide || 'front';
    const mediaId = 'm_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
    await window.MediaStore.putBlob(mediaId, file, file.name, file.type);
    const isAudio = (file.type || '').startsWith('audio/') || /\.(mp3|wav|m4a|ogg|aac|flac)$/i.test(file.name);
    const key = side + (isAudio ? 'Audio' : 'Images');
    ui.editorMedia[key].push(mediaId);
    App.refreshEditorMediaChips();
    showToast(isAudio ? 'Audio attached!' : 'Image attached!');
  });

  document.getElementById('json-file-input').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!Array.isArray(parsed.decks) || !Array.isArray(parsed.cards)) throw new Error('Invalid backup');
        db = { ...seedDatabase(), ...parsed, settings: { ...defaultSettings(), ...(parsed.settings || {}) } };
        saveDB(); render();
        showToast(`Restored ${db.decks.length} decks & ${db.cards.length} cards!`);
      } catch (_) {
        showToast('Invalid backup JSON file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  // Register Offline Service Worker (skip SW on localhost so local updates apply immediately!)
  if ('serviceWorker' in navigator) {
    const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    window.addEventListener('load', () => {
      if (isLocal) {
        navigator.serviceWorker.getRegistrations().then(regs => regs.forEach(r => r.unregister())).catch(() => {});
        if (window.caches) caches.keys().then(keys => keys.forEach(k => caches.delete(k))).catch(() => {});
      } else {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      }
    });
  }

  // Keyboard shortcuts during Review Session (desktop & Bluetooth keyboard on iPhone/iPad)
  window.addEventListener('keydown', (e) => {
    if (!ui.review || document.getElementById('modal-backdrop')?.classList.contains('open')) return;
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName) || document.activeElement?.isContentEditable) return;
    if (e.code === 'Space' || e.code === 'Enter') {
      if (!ui.review.showAnswer) { e.preventDefault(); App.revealAnswer(); }
    } else if (ui.review.showAnswer && ['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(e.code)) {
      e.preventDefault();
      App.rateCard(Number(e.code.slice(-1)));
    } else if (e.key.toLowerCase() === 'z') {
      App.undoLastReview();
    } else if (e.key.toLowerCase() === 'r') {
      App.speakReviewSide(ui.review.showAnswer ? 'answer' : 'prompt');
    }
  });

  // Initialize Cloud Account Sync
  if (window.CloudSync) {
    window.CloudSync.onChange(() => {
      if (ui.tab === 'account') render();
    });
    window.CloudSync.init(() => db, applyCloudMergedDb);
  }

  // Initial Render
  render();
})();
