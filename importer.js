(() => {
  'use strict';

  const IDB_NAME = 'ReviewAppMediaDB';
  const IDB_STORE = 'blobs';
  const urlCache = new Map();
  const sharedAudioEl = new Audio();
  sharedAudioEl.preload = 'auto';
  let audioUnlocked = false;

  // Unlock single shared audio element on first user gesture (crucial for iOS Safari & Chrome async play)
  function unlockAudioOnce() {
    if (audioUnlocked) return;
    audioUnlocked = true;
    try {
      sharedAudioEl.muted = true;
      sharedAudioEl.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      const p = sharedAudioEl.play();
      if (p && p.then) {
        p.then(() => { sharedAudioEl.pause(); sharedAudioEl.muted = false; }).catch(() => { sharedAudioEl.muted = false; });
      } else {
        sharedAudioEl.muted = false;
      }
    } catch (_) {
      sharedAudioEl.muted = false;
    }
  }
  window.addEventListener('pointerdown', unlockAudioOnce, { once: true, passive: true });
  window.addEventListener('keydown', unlockAudioOnce, { once: true, passive: true });

  // --- Magic-byte & Extension MIME Detection ---
  function isZstd(bytes) {
    return bytes && bytes.length >= 4 &&
      bytes[0] === 0x28 && bytes[1] === 0xB5 && bytes[2] === 0x2F && bytes[3] === 0xFD;
  }

  function maybeDecompressZstd(bytes) {
    if (!bytes) return bytes;
    if (isZstd(bytes) && window.fzstd && typeof window.fzstd.decompress === 'function') {
      return window.fzstd.decompress(bytes);
    }
    return bytes;
  }

  function guessMime(filename, bytes, explicitType) {
    if (explicitType && explicitType.includes('/')) return explicitType;
    const ext = (filename || '').split('.').pop().toLowerCase();
    const extMap = {
      mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', oga: 'audio/ogg',
      m4a: 'audio/mp4', mp4: 'audio/mp4', aac: 'audio/aac', flac: 'audio/flac',
      opus: 'audio/opus', webm: 'audio/webm',
      png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg',
      gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', bmp: 'image/bmp'
    };
    if (extMap[ext]) return extMap[ext];

    if (bytes && bytes.length >= 12) {
      // PNG
      if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47) return 'image/png';
      // JPEG
      if (bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF) return 'image/jpeg';
      // GIF
      if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x38) return 'image/gif';
      // RIFF (WAV or WEBP)
      if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46) {
        if (bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return 'image/webp';
        if (bytes[8] === 0x57 && bytes[9] === 0x41 && bytes[10] === 0x56 && bytes[11] === 0x45) return 'audio/wav';
      }
      // OGG
      if (bytes[0] === 0x4F && bytes[1] === 0x67 && bytes[2] === 0x67 && bytes[3] === 0x53) return 'audio/ogg';
      // MP3 (ID3 or MPEG frame sync)
      if ((bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) ||
          (bytes[0] === 0xFF && (bytes[1] & 0xE0) === 0xE0)) return 'audio/mpeg';
      // MP4/M4A ftyp
      if (bytes[4] === 0x66 && bytes[5] === 0x74 && bytes[6] === 0x79 && bytes[7] === 0x70) return 'audio/mp4';
      // FLAC
      if (bytes[0] === 0x66 && bytes[1] === 0x4C && bytes[2] === 0x61 && bytes[3] === 0x43) return 'audio/flac';
    }
    return 'application/octet-stream';
  }

  // --- IndexedDB Media Store ---
  function openMediaDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const idb = req.result;
        if (!idb.objectStoreNames.contains(IDB_STORE)) {
          idb.createObjectStore(IDB_STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  const MediaStore = {
    async putBlob(id, blob, name = '', mime = '') {
      const idb = await openMediaDB();
      const finalMime = mime || blob.type || 'application/octet-stream';
      const typedBlob = blob.type === finalMime ? blob : new Blob([blob], { type: finalMime });
      return new Promise((resolve, reject) => {
        const tx = idb.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put({ id, blob: typedBlob, name, mime: finalMime, createdAt: Date.now() });
        tx.oncomplete = () => resolve(id);
        tx.onerror = () => reject(tx.error);
      });
    },

    async putBytes(id, uint8Array, name = '', explicitMime = '') {
      const bytes = maybeDecompressZstd(uint8Array);
      const mime = guessMime(name, bytes, explicitMime);
      const blob = new Blob([bytes], { type: mime });
      return this.putBlob(id, blob, name, mime);
    },

    async get(id) {
      if (!id) return null;
      const idb = await openMediaDB();
      return new Promise((resolve, reject) => {
        const tx = idb.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    },

    async getURL(id) {
      if (!id) return null;
      if (urlCache.has(id)) return urlCache.get(id);
      const rec = await this.get(id);
      if (!rec || !rec.blob) return null;
      const url = URL.createObjectURL(rec.blob);
      urlCache.set(id, url);
      return url;
    },

    async delete(id) {
      if (urlCache.has(id)) {
        URL.revokeObjectURL(urlCache.get(id));
        urlCache.delete(id);
      }
      const idb = await openMediaDB();
      return new Promise((resolve) => {
        const tx = idb.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    },

    stopAudio() {
      try {
        sharedAudioEl.pause();
        sharedAudioEl.currentTime = 0;
      } catch (_) {}
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
    },

    async playAudio(id) {
      this.stopAudio();
      const url = await this.getURL(id);
      if (!url) return false;
      return new Promise((resolve) => {
        sharedAudioEl.muted = false;
        sharedAudioEl.onended = () => resolve(true);
        sharedAudioEl.onerror = () => resolve(false);
        sharedAudioEl.src = url;
        sharedAudioEl.load();
        const p = sharedAudioEl.play();
        if (p && p.catch) p.catch(() => resolve(false));
      });
    },

    async playAudioSequence(ids) {
      if (!ids || !ids.length) return false;
      for (const id of ids) {
        const ok = await this.playAudio(id);
        if (!ok) continue;
      }
      return true;
    },

    async getAllMediaStats() {
      const idb = await openMediaDB();
      return new Promise((resolve) => {
        const tx = idb.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).getAll();
        req.onsuccess = () => {
          const rows = req.result || [];
          let totalBytes = 0, audioCount = 0, imageCount = 0;
          for (const r of rows) {
            totalBytes += r.blob?.size || 0;
            if ((r.mime || '').startsWith('audio/')) audioCount++;
            else if ((r.mime || '').startsWith('image/')) imageCount++;
          }
          resolve({ count: rows.length, audioCount, imageCount, totalBytes });
        };
        req.onerror = () => resolve({ count: 0, audioCount: 0, imageCount: 0, totalBytes: 0 });
      });
    }
  };

  // --- HTML & Anki Field Text Utilities ---
  function extractMediaTokens(html) {
    const str = String(html || '');
    const sounds = [];
    const images = [];

    // [sound:filename.mp3]
    str.replace(/\[sound:([^\]]+)\]/gi, (_, fname) => {
      const clean = fname.trim();
      if (clean) sounds.push(clean);
      return '';
    });

    // <img ... src="filename.jpg">
    str.replace(/<img\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>/gi, (_, src) => {
      const clean = decodeURIComponent(src.trim()).replace(/^.*[/\\]/, '');
      if (clean && !clean.startsWith('http') && !clean.startsWith('data:')) images.push(clean);
      return '';
    });

    return { sounds, images };
  }

  // Safe Rich HTML sanitizer (preserves bold, italic, underline, colors, lists, sub/sup from Anki & AlgoApp)
  function sanitizeCardHTML(rawHtml, isFront = false) {
    let s = String(rawHtml || '');
    s = s.replace(/\[sound:[^\]]+\]/gi, '');
    s = s.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
    s = s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    s = s.replace(/<img\b[^>]*>/gi, '');

    // Cloze deletions {{c1::answer::hint}}
    s = s.replace(/\{\{c\d+::([^:}]+)(?:::([^}]+))?\}\}/gi, (_, ans, hint) => {
      if (isFront) return `<span class="cloze-blank">${hint ? `[${hint}]` : '[...]'}</span>`;
      return `<span class="cloze-answer">${ans}</span>`;
    });

    const wrapper = document.createElement('div');
    wrapper.innerHTML = s;

    const ALLOWED = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'S', 'SUB', 'SUP', 'BR', 'P', 'DIV', 'SPAN', 'UL', 'OL', 'LI', 'FONT', 'MARK', 'CODE', 'HR']);

    function cleanNode(node) {
      if (node.nodeType === Node.TEXT_NODE) return document.createTextNode(node.nodeValue);
      if (node.nodeType !== Node.ELEMENT_NODE) return document.createDocumentFragment();
      const tag = node.tagName.toUpperCase();
      const frag = document.createDocumentFragment();
      if (!ALLOWED.has(tag)) {
        Array.from(node.childNodes).forEach(ch => frag.appendChild(cleanNode(ch)));
        return frag;
      }
      const el = document.createElement(tag === 'FONT' ? 'span' : tag.toLowerCase());
      if (tag === 'FONT' && node.getAttribute('color')) {
        el.style.color = node.getAttribute('color');
      }
      if (node.classList && (node.classList.contains('cloze-blank') || node.classList.contains('cloze-answer'))) {
        el.className = node.className;
      }
      if (node.style) {
        if (node.style.color) el.style.color = node.style.color;
        if (node.style.backgroundColor) el.style.backgroundColor = node.style.backgroundColor;
        if (node.style.fontWeight) el.style.fontWeight = node.style.fontWeight;
        if (node.style.fontStyle) el.style.fontStyle = node.style.fontStyle;
        if (node.style.textDecoration) el.style.textDecoration = node.style.textDecoration;
      }
      Array.from(node.childNodes).forEach(ch => el.appendChild(cleanNode(ch)));
      return el;
    }

    const out = document.createElement('div');
    Array.from(wrapper.childNodes).forEach(ch => out.appendChild(cleanNode(ch)));
    return out.innerHTML.trim();
  }

  function cleanCardHTML(html, isFront = false) {
    let s = String(html || '');
    // Strip sound tags & style/script blocks
    s = s.replace(/\[sound:[^\]]+\]/gi, '');
    s = s.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
    s = s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    s = s.replace(/<img\b[^>]*>/gi, '');

    // Handle Anki Cloze deletions {{c1::answer::hint}}
    s = s.replace(/\{\{c\d+::([^:}]+)(?:::([^}]+))?\}\}/gi, (_, ans, hint) => {
      if (isFront) return hint ? `[${hint}]` : '[...]';
      return ans;
    });

    // Convert line breaks & block elements
    s = s.replace(/<\s*br\s*\/?>/gi, '\n');
    s = s.replace(/<\/(div|p|li|tr|h[1-6])>/gi, '\n');
    s = s.replace(/<[^>]+>/g, '');

    // Decode HTML entities cleanly using textarea
    const ta = document.createElement('textarea');
    ta.innerHTML = s;
    s = ta.value;

    // Normalize whitespace while keeping intentional newlines
    s = s.replace(/\u00A0/g, ' ')
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n[ \t]+/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    return s;
  }

  // --- Protobuf Decoder for Anki 23.10+ MediaEntries ---
  function decodeAnkiProtobufMedia(bytes) {
    // message MediaEntries { repeated MediaEntry entries = 1; }
    // message MediaEntry { string name = 1; uint32 size = 2; bytes sha1 = 3; }
    const map = {};
    const dec = new TextDecoder('utf-8');
    let pos = 0;
    let index = 0;

    function readVarint(buf, offset) {
      let val = 0, shift = 0, p = offset;
      while (p < buf.length) {
        const b = buf[p++];
        val |= (b & 0x7F) << shift;
        if ((b & 0x80) === 0) break;
        shift += 7;
      }
      return { val: val >>> 0, next: p };
    }

    while (pos < bytes.length) {
      const tag = readVarint(bytes, pos);
      pos = tag.next;
      const fieldNum = tag.val >>> 3;
      const wireType = tag.val & 0x7;

      if (wireType === 2) {
        const len = readVarint(bytes, pos);
        pos = len.next;
        const slice = bytes.subarray(pos, pos + len.val);
        pos += len.val;

        if (fieldNum === 1) {
          // Parse inner MediaEntry for field 1 (name)
          let p2 = 0;
          let entryName = '';
          while (p2 < slice.length) {
            const t2 = readVarint(slice, p2);
            p2 = t2.next;
            const fn2 = t2.val >>> 3;
            const wt2 = t2.val & 0x7;
            if (wt2 === 2) {
              const l2 = readVarint(slice, p2);
              p2 = l2.next;
              if (fn2 === 1) entryName = dec.decode(slice.subarray(p2, p2 + l2.val));
              p2 += l2.val;
            } else if (wt2 === 0) {
              p2 = readVarint(slice, p2).next;
            } else if (wt2 === 5) {
              p2 += 4;
            } else if (wt2 === 1) {
              p2 += 8;
            } else {
              break;
            }
          }
          if (entryName) map[String(index)] = entryName;
          index++;
        }
      } else if (wireType === 0) {
        pos = readVarint(bytes, pos).next;
      } else if (wireType === 5) {
        pos += 4;
      } else if (wireType === 1) {
        pos += 8;
      } else {
        break;
      }
    }
    return map;
  }

  let sqlJsPromise = null;
  function getSqlJs() {
    if (!sqlJsPromise) {
      if (typeof window.initSqlJs !== 'function') {
        return Promise.reject(new Error('SQLite engine not loaded'));
      }
      sqlJsPromise = window.initSqlJs({
        locateFile: (file) => `./vendor/${file}`
      });
    }
    return sqlJsPromise;
  }

  // --- 1. ANKI (.apkg / .colpkg) IMPORTER ---
  async function importAnkiPackage(zip, fallbackName, onProgress) {
    onProgress?.('Reading Anki archive...');

    // Find SQLite DB entry (prefer modern anki21b > anki21 > anki2)
    const dbEntry = zip.file('collection.anki21b') ||
      zip.file('collection.anki21') ||
      zip.file('collection.anki2') ||
      Object.values(zip.files).find(f => /collection\.anki2/i.test(f.name));

    if (!dbEntry) {
      throw new Error('Could not find Anki collection database inside archive.');
    }

    onProgress?.('Loading SQLite database...');
    let dbBytes = await dbEntry.async('uint8array');
    dbBytes = maybeDecompressZstd(dbBytes);

    // Parse media index
    let mediaMap = {}; // archiveKey -> originalFilename
    const mediaEntry = zip.file('media');
    if (mediaEntry) {
      try {
        let mBytes = await mediaEntry.async('uint8array');
        mBytes = maybeDecompressZstd(mBytes);
        const firstByte = mBytes[0];
        if (firstByte === 0x7B) { // '{' JSON
          mediaMap = JSON.parse(new TextDecoder('utf-8').decode(mBytes));
        } else {
          mediaMap = decodeAnkiProtobufMedia(mBytes);
        }
      } catch (_) {
        mediaMap = {};
      }
    }

    // Build reverse lookup: lowercased filename -> archiveKey
    const filenameToKey = new Map();
    for (const [k, fname] of Object.entries(mediaMap)) {
      if (fname) {
        filenameToKey.set(fname, k);
        filenameToKey.set(fname.toLowerCase(), k);
      }
    }

    // Open SQLite
    const SQL = await getSqlJs();
    const sqldb = new SQL.Database(dbBytes);

    try {
      // Read deck names (supports both classic `col.decks` JSON and Anki 23.10+ `decks` table)
      const deckNamesById = new Map();
      try {
        const colRes = sqldb.exec('SELECT decks, models FROM col LIMIT 1');
        if (colRes.length && colRes[0].values.length) {
          const decksJson = colRes[0].values[0][0];
          if (decksJson) {
            const parsedDecks = JSON.parse(decksJson);
            for (const [did, dObj] of Object.entries(parsedDecks)) {
              if (dObj && dObj.name) deckNamesById.set(String(did), dObj.name);
            }
          }
        }
      } catch (_) {}

      try {
        const dTbl = sqldb.exec('SELECT id, name FROM decks');
        if (dTbl.length) {
          for (const row of dTbl[0].values) {
            deckNamesById.set(String(row[0]), String(row[1] || '').replace(/\x1f/g, ' :: '));
          }
        }
      } catch (_) {}

      // Read model field names (classic `col.models` or modern `fields` table)
      const modelFieldsById = new Map();
      try {
        const colRes = sqldb.exec('SELECT models FROM col LIMIT 1');
        if (colRes.length && colRes[0].values.length && colRes[0].values[0][0]) {
          const parsedModels = JSON.parse(colRes[0].values[0][0]);
          for (const [mid, mObj] of Object.entries(parsedModels)) {
            if (mObj && Array.isArray(mObj.flds)) {
              modelFieldsById.set(String(mid), mObj.flds.map(f => String(f.name || '')));
            }
          }
        }
      } catch (_) {}

      try {
        const fTbl = sqldb.exec('SELECT ntid, ord, name FROM fields ORDER BY ntid, ord');
        if (fTbl.length) {
          for (const row of fTbl[0].values) {
            const mid = String(row[0]);
            if (!modelFieldsById.has(mid)) modelFieldsById.set(mid, []);
            modelFieldsById.get(mid).push(String(row[2] || ''));
          }
        }
      } catch (_) {}

      // Map note ID -> deck ID from cards table
      const noteToDeckId = new Map();
      try {
        const cTbl = sqldb.exec('SELECT nid, did FROM cards');
        if (cTbl.length) {
          for (const row of cTbl[0].values) {
            const nid = String(row[0]);
            if (!noteToDeckId.has(nid)) noteToDeckId.set(nid, String(row[1]));
          }
        }
      } catch (_) {}

      // Read notes
      const notesRes = sqldb.exec('SELECT id, mid, tags, flds FROM notes');
      if (!notesRes.length || !notesRes[0].values.length) {
        throw new Error('No flashcards found in this Anki package.');
      }

      const rows = notesRes[0].values;
      const savedMediaIds = new Map(); // filename -> MediaStore id

      async function saveReferencedMedia(fname) {
        if (!fname) return null;
        if (savedMediaIds.has(fname)) return savedMediaIds.get(fname);
        const key = filenameToKey.get(fname) ?? filenameToKey.get(fname.toLowerCase());
        const entry = (key !== undefined ? zip.file(String(key)) : null) || zip.file(fname);
        if (!entry) return null;
        const bytes = await entry.async('uint8array');
        const mediaId = 'm_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 9);
        await MediaStore.putBytes(mediaId, bytes, fname);
        savedMediaIds.set(fname, mediaId);
        return mediaId;
      }

      // Group cards by deck name
      const decksOutput = new Map(); // deckName -> cards[]
      let importedMediaCount = 0;

      for (let i = 0; i < rows.length; i++) {
        if (i % 25 === 0) onProgress?.(`Importing cards & audio (${i + 1}/${rows.length})...`);
        const [nid, mid, rawTags, rawFlds] = rows[i];
        const fields = String(rawFlds || '').split('\x1f');
        const fieldNames = modelFieldsById.get(String(mid)) || [];

        const did = noteToDeckId.get(String(nid));
        let dName = (did && deckNamesById.get(did)) || fallbackName || 'Anki Deck';
        if (dName.toLowerCase() === 'default' && fallbackName) dName = fallbackName;

        const frontTexts = [];
        const backTexts = [];
        const frontHtmlParts = [];
        const backHtmlParts = [];
        const notesTexts = [];
        const frontAudioNames = [];
        const backAudioNames = [];
        const frontImageNames = [];
        const backImageNames = [];

        const isClozeNote = fields.some(f => /\{\{c\d+::/i.test(f));

        if (isClozeNote) {
          const tokens0 = extractMediaTokens(fields[0]);
          frontAudioNames.push(...tokens0.sounds);
          frontImageNames.push(...tokens0.images);
          frontTexts.push(cleanCardHTML(fields[0], true));
          backTexts.push(cleanCardHTML(fields[0], false));
          frontHtmlParts.push(sanitizeCardHTML(fields[0], true));
          backHtmlParts.push(sanitizeCardHTML(fields[0], false));
          for (let fi = 1; fi < fields.length; fi++) {
            const tk = extractMediaTokens(fields[fi]);
            backAudioNames.push(...tk.sounds);
            backImageNames.push(...tk.images);
            const cleaned = cleanCardHTML(fields[fi], false);
            if (cleaned) notesTexts.push(cleaned);
          }
        } else {
          // Smart field mapping for 2+ field Anki decks (with audio, images, examples)
          let assignedBack = false;
          for (let fi = 0; fi < fields.length; fi++) {
            const raw = fields[fi];
            const fnameLower = (fieldNames[fi] || '').toLowerCase();
            const tk = extractMediaTokens(raw);
            const txt = cleanCardHTML(raw, fi === 0);
            const rich = sanitizeCardHTML(raw, fi === 0);

            if (fi === 0) {
              if (txt) { frontTexts.push(txt); frontHtmlParts.push(rich); }
              frontAudioNames.push(...tk.sounds);
              frontImageNames.push(...tk.images);
            } else if (!assignedBack && (txt || fi === 1) && !/^(audio|sound|pronunciation|picture|image|img)$/i.test(fnameLower)) {
              if (txt) {
                backTexts.push(txt);
                backHtmlParts.push(rich);
                assignedBack = true;
              }
              backAudioNames.push(...tk.sounds);
              backImageNames.push(...tk.images);
            } else {
              // Extra fields: pronunciation audio, example sentences, images, notes
              const looksFrontMedia = /front|word|term|expression|vocab|pronunciation|reading|question/i.test(fnameLower);
              if (looksFrontMedia) {
                frontAudioNames.push(...tk.sounds);
                frontImageNames.push(...tk.images);
              } else {
                backAudioNames.push(...tk.sounds);
                backImageNames.push(...tk.images);
              }
              if (txt) {
                if (!assignedBack) {
                  backTexts.push(txt);
                  backHtmlParts.push(rich);
                  assignedBack = true;
                } else {
                  notesTexts.push(txt);
                }
              }
            }
          }
        }

        const front = frontTexts.join('\n').trim() || (frontImageNames.length ? '[Image]' : (frontAudioNames.length ? '[Audio]' : ''));
        const back = backTexts.join('\n').trim() || notesTexts.shift() || (backImageNames.length ? '[Image]' : (backAudioNames.length ? '[Audio]' : ''));
        if (!front && !back) continue;

        const frontAudio = [];
        for (const s of new Set(frontAudioNames)) {
          const id = await saveReferencedMedia(s);
          if (id) { frontAudio.push(id); importedMediaCount++; }
        }
        const backAudio = [];
        for (const s of new Set(backAudioNames)) {
          const id = await saveReferencedMedia(s);
          if (id) { backAudio.push(id); importedMediaCount++; }
        }
        const frontImages = [];
        for (const im of new Set(frontImageNames)) {
          const id = await saveReferencedMedia(im);
          if (id) { frontImages.push(id); importedMediaCount++; }
        }
        const backImages = [];
        for (const im of new Set(backImageNames)) {
          const id = await saveReferencedMedia(im);
          if (id) { backImages.push(id); importedMediaCount++; }
        }

        const tags = String(rawTags || '').trim().split(/\s+/).filter(Boolean);
        if (!decksOutput.has(dName)) decksOutput.set(dName, []);
        decksOutput.get(dName).push({
          front: front || '(No front text)',
          back: back || '(No back text)',
          frontHtml: frontHtmlParts.join('<br>'),
          backHtml: backHtmlParts.join('<br>'),
          notes: notesTexts.join('\n'),
          tags,
          frontAudio,
          backAudio,
          frontImages,
          backImages
        });
      }

      return {
        format: 'Anki (.apkg)',
        decks: Array.from(decksOutput.entries()).map(([name, cards]) => ({ name, cards })),
        mediaCount: savedMediaIds.size
      };
    } finally {
      sqldb.close();
    }
  }

  // --- 2. ALGOAPP / ANKIAPP (.zip & .xml) IMPORTER ---
  async function importAlgoAppXML(xmlText, zip, fallbackName, onProgress) {
    onProgress?.('Parsing AlgoApp / AnkiApp XML...');
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, 'text/xml');
    if (doc.querySelector('parsererror')) {
      throw new Error('Invalid XML file format.');
    }

    const deckEl = doc.querySelector('deck') || doc.documentElement;
    const deckName = (deckEl.getAttribute('name') || fallbackName || 'AlgoApp Deck').trim();
    const deckTags = (deckEl.getAttribute('tags') || '').split(/[,\s]+/).map(s => s.trim()).filter(Boolean);

    // Inspect <fields> metadata to know which field names belong to front vs back
    const fieldMeta = new Map(); // nameLower -> { side: 'front'|'back'|'both', type }
    const fieldEls = Array.from(doc.querySelectorAll('fields > *'));
    fieldEls.forEach((el, idx) => {
      const fName = (el.getAttribute('name') || '').trim().toLowerCase();
      const sides = el.getAttribute('sides') || '';
      const sideAttr = (el.getAttribute('side') || '').toLowerCase();
      let side = idx === 0 ? 'front' : 'back';
      if (sides === '10' || sideAttr === 'front') side = 'front';
      else if (sides === '01' || sideAttr === 'back') side = 'back';
      else if (sides === '11' || sideAttr === 'both') side = 'both';
      if (fName) fieldMeta.set(fName, { side, tag: el.tagName.toLowerCase(), type: el.getAttribute('type') || '' });
    });

    // Helper to find blob in zip by id or path
    const zipEntries = zip ? Object.values(zip.files).filter(f => !f.dir) : [];
    const savedMediaIds = new Map();

    async function saveAlgoBlob(refId, explicitMime) {
      if (!zip || !refId) return null;
      const cleanRef = refId.trim().replace(/^\/+/, '');
      if (savedMediaIds.has(cleanRef)) return savedMediaIds.get(cleanRef);

      const baseName = cleanRef.split('/').pop();
      const entry = zip.file(cleanRef) ||
        zip.file(`blobs/${baseName}`) ||
        zip.file(baseName) ||
        zipEntries.find(e => e.name.endsWith('/' + baseName) || e.name === baseName);

      if (!entry) return null;
      const bytes = await entry.async('uint8array');
      const mediaId = 'm_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 9);
      await MediaStore.putBytes(mediaId, bytes, baseName, explicitMime);
      savedMediaIds.set(cleanRef, mediaId);
      return mediaId;
    }

    const cardEls = Array.from(doc.querySelectorAll('cards > card, card'));
    if (!cardEls.length) {
      throw new Error('No <card> elements found in this AlgoApp XML file.');
    }

    const cards = [];

    for (let i = 0; i < cardEls.length; i++) {
      if (i % 25 === 0) onProgress?.(`Importing AlgoApp cards & blobs (${i + 1}/${cardEls.length})...`);
      const cEl = cardEls[i];
      const cardTags = [
        ...deckTags,
        ...(cEl.getAttribute('tags') || '').split(/[,\s]+/).map(s => s.trim()).filter(Boolean)
      ];

      const frontTexts = [];
      const backTexts = [];
      const notesTexts = [];
      const frontAudio = [];
      const backAudio = [];
      const frontImages = [];
      const backImages = [];

      const children = Array.from(cEl.children);
      let textIndex = 0;

      for (const ch of children) {
        const tag = ch.tagName.toLowerCase();
        const fName = (ch.getAttribute('name') || tag).trim();
        const fKey = fName.toLowerCase();
        const meta = fieldMeta.get(fKey);
        const explicitMime = ch.getAttribute('type') || meta?.type || '';

        let targetSide = meta?.side;
        if (!targetSide) {
          if (/front|question|word|term|prompt/i.test(fKey)) targetSide = 'front';
          else if (/back|answer|meaning|translation|def/i.test(fKey)) targetSide = 'back';
          else if (/note|example|hint|extra|comment/i.test(fKey)) targetSide = 'notes';
          else targetSide = textIndex === 0 ? 'front' : 'back';
        }

        // Check if this element is audio or image
        const blobId = ch.getAttribute('id') || ch.getAttribute('blob') || ch.getAttribute('src') || '';
        const innerText = (ch.textContent || '').trim();
        const looksLikeBlobPath = /^blobs\/[^\s]+$/i.test(innerText);

        if (tag === 'audio' || tag === 'sound' || explicitMime.startsWith('audio/')) {
          const ref = blobId || (looksLikeBlobPath ? innerText : '');
          const mId = await saveAlgoBlob(ref, explicitMime || 'audio/mpeg');
          if (mId) {
            if (targetSide === 'front') frontAudio.push(mId);
            else backAudio.push(mId);
          }
          continue;
        }

        if (tag === 'img' || tag === 'image' || explicitMime.startsWith('image/')) {
          const ref = blobId || (looksLikeBlobPath ? innerText : '');
          const mId = await saveAlgoBlob(ref, explicitMime || 'image/png');
          if (mId) {
            if (targetSide === 'front') frontImages.push(mId);
            else backImages.push(mId);
          }
          continue;
        }

        if (looksLikeBlobPath) {
          // Generic <field> pointing to blobs/<hash>
          const mId = await saveAlgoBlob(innerText, explicitMime);
          if (mId) {
            const rec = await MediaStore.get(mId);
            const isAud = (rec?.mime || '').startsWith('audio/');
            if (isAud) (targetSide === 'front' ? frontAudio : backAudio).push(mId);
            else (targetSide === 'front' ? frontImages : backImages).push(mId);
          }
          continue;
        }

        // Check for nested <img> or <audio> inside <rich-text>
        const nestedImgs = Array.from(ch.querySelectorAll('img, image'));
        for (const ni of nestedImgs) {
          const ref = ni.getAttribute('id') || ni.getAttribute('src') || '';
          const mId = await saveAlgoBlob(ref, ni.getAttribute('type') || '');
          if (mId) (targetSide === 'front' ? frontImages : backImages).push(mId);
        }
        const nestedAuds = Array.from(ch.querySelectorAll('audio, sound'));
        for (const na of nestedAuds) {
          const ref = na.getAttribute('id') || na.getAttribute('src') || '';
          const mId = await saveAlgoBlob(ref, na.getAttribute('type') || 'audio/mpeg');
          if (mId) (targetSide === 'front' ? frontAudio : backAudio).push(mId);
        }

        const cleaned = cleanCardHTML(innerText, targetSide === 'front');
        if (cleaned) {
          if (targetSide === 'front') frontTexts.push(cleaned);
          else if (targetSide === 'notes') notesTexts.push(cleaned);
          else if (targetSide === 'both') {
            frontTexts.push(cleaned);
            if (textIndex > 0) backTexts.push(cleaned);
          } else {
            backTexts.push(cleaned);
          }
          textIndex++;
        }
      }

      const front = frontTexts.join('\n').trim() || (frontImages.length ? '[Image]' : (frontAudio.length ? '[Audio]' : ''));
      const back = backTexts.join('\n').trim() || notesTexts.shift() || (backImages.length ? '[Image]' : (backAudio.length ? '[Audio]' : ''));
      if (!front && !back) continue;

      cards.push({
        front: front || '(No front text)',
        back: back || '(No back text)',
        notes: notesTexts.join('\n'),
        tags: Array.from(new Set(cardTags)),
        frontAudio,
        backAudio,
        frontImages,
        backImages
      });
    }

    return {
      format: 'AlgoApp / AnkiApp',
      decks: [{ name: deckName, cards }],
      mediaCount: savedMediaIds.size
    };
  }

  // --- 3. ALGOAPP-COMPATIBLE ZIP EXPORTER (with Audio & Images!) ---
  async function exportDeckAsAlgoAppZip(deck, cards) {
    if (!window.JSZip) throw new Error('JSZip not loaded');
    const zip = new window.JSZip();
    const blobsFolder = zip.folder('blobs');

    const xmlEsc = (s) => String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

    const cardXmlList = [];
    for (const c of cards) {
      const lines = [];
      const tagAttr = (c.tags && c.tags.length) ? ` tags="${xmlEsc(c.tags.join(','))}"` : '';
      lines.push(`    <card${tagAttr}>`);
      lines.push(`      <text name="Front">${xmlEsc(c.front)}</text>`);
      lines.push(`      <text name="Back">${xmlEsc(c.back)}</text>`);
      if (c.notes) lines.push(`      <text name="Notes">${xmlEsc(c.notes)}</text>`);

      for (const aid of (c.frontAudio || [])) {
        const rec = await MediaStore.get(aid);
        if (rec && rec.blob) {
          blobsFolder.file(aid, rec.blob);
          lines.push(`      <audio name="FrontAudio" id="${xmlEsc(aid)}" type="${xmlEsc(rec.mime || 'audio/mpeg')}" />`);
        }
      }
      for (const aid of (c.backAudio || [])) {
        const rec = await MediaStore.get(aid);
        if (rec && rec.blob) {
          blobsFolder.file(aid, rec.blob);
          lines.push(`      <audio name="BackAudio" id="${xmlEsc(aid)}" type="${xmlEsc(rec.mime || 'audio/mpeg')}" />`);
        }
      }
      for (const iid of (c.frontImages || [])) {
        const rec = await MediaStore.get(iid);
        if (rec && rec.blob) {
          blobsFolder.file(iid, rec.blob);
          lines.push(`      <img name="FrontImage" id="${xmlEsc(iid)}" type="${xmlEsc(rec.mime || 'image/png')}" />`);
        }
      }
      for (const iid of (c.backImages || [])) {
        const rec = await MediaStore.get(iid);
        if (rec && rec.blob) {
          blobsFolder.file(iid, rec.blob);
          lines.push(`      <img name="BackImage" id="${xmlEsc(iid)}" type="${xmlEsc(rec.mime || 'image/png')}" />`);
        }
      }
      lines.push('    </card>');
      cardXmlList.push(lines.join('\n'));
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<deck name="${xmlEsc(deck.name)}">
  <fields>
    <text name="Front" sides="10" />
    <text name="Back" sides="01" />
    <text name="Notes" sides="01" />
    <audio name="FrontAudio" sides="10" />
    <audio name="BackAudio" sides="01" />
    <img name="FrontImage" sides="10" />
    <img name="BackImage" sides="01" />
  </fields>
  <cards>
${cardXmlList.join('\n')}
  </cards>
</deck>
`;
    zip.file('deck.xml', xml);
    return zip.generateAsync({ type: 'blob' });
  }

  // --- 4. UNIFIED SMART FILE IMPORTER ---
  async function importFile(file, preferredDeckName, onProgress) {
    const fileName = file.name || 'Imported';
    const baseName = fileName.replace(/\.[^.]+$/, '');
    const ext = fileName.split('.').pop().toLowerCase();
    const deckFallback = (preferredDeckName || '').trim() || baseName;

    // Standalone XML (AlgoApp / AnkiApp)
    if (ext === 'xml') {
      const text = await file.text();
      return importAlgoAppXML(text, null, deckFallback, onProgress);
    }

    // ZIP-based packages (.apkg, .colpkg, .zip, .ankiapp)
    if (['apkg', 'colpkg', 'zip', 'ankiapp'].includes(ext)) {
      if (!window.JSZip) throw new Error('ZIP library failed to load.');
      onProgress?.(`Opening ${fileName}...`);
      const zip = await window.JSZip.loadAsync(file);
      const allNames = Object.keys(zip.files);

      // 1) Check if it's an Anki package (contains collection.anki2*)
      if (allNames.some(n => /collection\.anki2/i.test(n))) {
        return importAnkiPackage(zip, deckFallback, onProgress);
      }

      // 2) Check if it's an AlgoApp / AnkiApp ZIP export (contains *.xml)
      const xmlEntry = zip.file('deck.xml') ||
        Object.values(zip.files).find(f => !f.dir && /\.xml$/i.test(f.name) && !f.name.startsWith('__MACOSX'));
      if (xmlEntry) {
        const xmlText = await xmlEntry.async('string');
        return importAlgoAppXML(xmlText, zip, deckFallback, onProgress);
      }

      // 3) Fallback: CSV / TSV inside ZIP
      const txtEntry = Object.values(zip.files).find(f => !f.dir && /\.(csv|tsv|txt)$/i.test(f.name) && !f.name.startsWith('__MACOSX'));
      if (txtEntry) {
        const text = await txtEntry.async('string');
        return { format: 'Delimited Text (ZIP)', rawDelimitedText: text, fallbackDeckName: deckFallback, mediaCount: 0 };
      }

      throw new Error('Unsupported ZIP archive. Expected an Anki (.apkg) or AlgoApp (.zip with deck.xml) export.');
    }

    // CSV / TSV / TXT
    if (['csv', 'tsv', 'txt'].includes(ext)) {
      const text = await file.text();
      return { format: 'Text / CSV / TSV', rawDelimitedText: text, fallbackDeckName: deckFallback, mediaCount: 0 };
    }

    throw new Error(`Unsupported file type ".${ext}". Supported: .apkg, .colpkg, .zip (AlgoApp), .xml, .csv, .tsv, .txt`);
  }

  window.MediaStore = MediaStore;
  window.ReviewImporter = {
    importFile,
    exportDeckAsAlgoAppZip,
    sanitizeCardHTML
  };
})();
