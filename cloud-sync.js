(() => {
  'use strict';

  const SUPABASE_URL = 'https://xefpzqsuoqjxxpswkeyz.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_28zKoDppNB3xM-nc3p4pOg_cckwbIu2';
  const MEDIA_BUCKET = 'review-media';

  let client = null;
  let currentUser = null;
  let syncStatus = 'Not signed in';
  let lastSyncedAt = null;
  let isSyncing = false;
  let pushTimer = null;
  let statusListeners = [];

  function getClient() {
    if (!client && window.supabase && typeof window.supabase.createClient === 'function') {
      client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      });
    }
    return client;
  }

  function notify() {
    statusListeners.forEach(fn => {
      try { fn(getState()); } catch (_) {}
    });
  }

  function getState() {
    return {
      user: currentUser,
      email: currentUser?.email || null,
      status: syncStatus,
      lastSyncedAt,
      isSyncing
    };
  }

  // Merge two arrays of objects with `id` and `updatedAt`/`createdAt` (latest wins, never drops items)
  function mergeById(localArr = [], remoteArr = []) {
    const map = new Map();
    for (const item of remoteArr) {
      if (item && item.id) map.set(item.id, item);
    }
    for (const item of localArr) {
      if (!item || !item.id) continue;
      const prev = map.get(item.id);
      if (!prev) {
        map.set(item.id, item);
      } else {
        const lTime = item.updatedAt || item.reviewedAt || item.createdAt || 0;
        const rTime = prev.updatedAt || prev.reviewedAt || prev.createdAt || 0;
        if (lTime >= rTime) map.set(item.id, item);
      }
    }
    return Array.from(map.values());
  }

  function isDefaultSeedOnly(data) {
    if (!data || !Array.isArray(data.decks)) return true;
    if ((data.reviewLogs || []).length > 0) return false;
    const names = new Set(data.decks.map(d => d.name));
    return data.decks.length <= 3 &&
      names.has('Daily Expressions') &&
      names.has('Quick Starter Deck');
  }

  function mergeDatabases(localDb, remoteDb) {
    if (!remoteDb || !Array.isArray(remoteDb.decks)) return localDb;
    // If local is untouched starter data and cloud has real user data, take cloud cleanly
    if (isDefaultSeedOnly(localDb) && !isDefaultSeedOnly(remoteDb)) {
      return { ...localDb, ...remoteDb, settings: { ...(localDb.settings || {}), ...(remoteDb.settings || {}) } };
    }
    // If cloud is empty/starter and local has real user data, keep local
    if (isDefaultSeedOnly(remoteDb) && !isDefaultSeedOnly(localDb)) {
      return localDb;
    }
    return {
      schemaVersion: Math.max(localDb.schemaVersion || 1, remoteDb.schemaVersion || 1),
      folders: mergeById(localDb.folders, remoteDb.folders),
      decks: mergeById(localDb.decks, remoteDb.decks),
      cards: mergeById(localDb.cards, remoteDb.cards),
      studyGroups: mergeById(localDb.studyGroups, remoteDb.studyGroups),
      reviewLogs: mergeById(localDb.reviewLogs, remoteDb.reviewLogs),
      settings: { ...(remoteDb.settings || {}), ...(localDb.settings || {}) },
      lastModifiedAt: Math.max(localDb.lastModifiedAt || 0, remoteDb.lastModifiedAt || 0, Date.now())
    };
  }

  // Collect all user-imported media IDs referenced by cards (excludes ephemeral TTS cache)
  function collectCardMediaIds(data) {
    const ids = new Set();
    for (const c of (data.cards || [])) {
      for (const arr of [c.frontAudio, c.backAudio, c.frontImages, c.backImages]) {
        if (Array.isArray(arr)) {
          for (const id of arr) {
            if (id && id.startsWith('m_')) ids.add(id);
          }
        }
      }
    }
    return Array.from(ids);
  }

  async function syncMediaBlobs(data) {
    const sb = getClient();
    if (!sb || !currentUser || !window.MediaStore) return;
    const mediaIds = collectCardMediaIds(data);
    if (!mediaIds.length) return;

    const uid = currentUser.id;
    let existingRemote = new Set();
    try {
      const { data: listed } = await sb.storage.from(MEDIA_BUCKET).list(uid, { limit: 1000 });
      if (Array.isArray(listed)) {
        listed.forEach(f => existingRemote.add(f.name));
      }
    } catch (_) {}

    for (const mId of mediaIds) {
      const path = `${uid}/${mId}`;
      const localRec = await window.MediaStore.get(mId);
      if (localRec && localRec.blob) {
        if (!existingRemote.has(mId)) {
          try {
            await sb.storage.from(MEDIA_BUCKET).upload(path, localRec.blob, {
              upsert: true,
              contentType: localRec.mime || localRec.blob.type || 'application/octet-stream'
            });
          } catch (_) {}
        }
      } else if (existingRemote.has(mId)) {
        try {
          const { data: blob } = await sb.storage.from(MEDIA_BUCKET).download(path);
          if (blob) {
            await window.MediaStore.putBlob(mId, blob, mId, blob.type || 'application/octet-stream');
          }
        } catch (_) {}
      }
    }
  }

  async function syncNow(getLocalDb, applyMergedDb) {
    const sb = getClient();
    if (!sb || !currentUser) return { ok: false, error: 'Not signed in' };
    if (!navigator.onLine) {
      syncStatus = 'Offline — saved locally';
      notify();
      return { ok: false, error: 'Offline' };
    }
    if (isSyncing) return { ok: true };

    isSyncing = true;
    syncStatus = 'Syncing...';
    notify();

    try {
      const { data: row, error: selErr } = await sb
        .from('review_sync_data')
        .select('data, client_updated_at')
        .eq('user_id', currentUser.id)
        .maybeSingle();

      if (selErr) throw selErr;

      const localDb = getLocalDb();
      let finalDb = localDb;

      if (row && row.data && Array.isArray(row.data.decks)) {
        finalDb = mergeDatabases(localDb, row.data);
        applyMergedDb(finalDb);
      }

      const ts = Date.now();
      finalDb.lastModifiedAt = ts;

      const { error: upErr } = await sb
        .from('review_sync_data')
        .upsert({
          user_id: currentUser.id,
          data: finalDb,
          client_updated_at: ts,
          updated_at: new Date(ts).toISOString()
        }, { onConflict: 'user_id' });

      if (upErr) throw upErr;

      // Sync imported audio/image blobs in background
      syncMediaBlobs(finalDb).catch(() => {});

      lastSyncedAt = Date.now();
      syncStatus = 'Synced to cloud';
      isSyncing = false;
      notify();
      return { ok: true };
    } catch (err) {
      syncStatus = 'Sync error: ' + (err?.message || 'Failed');
      isSyncing = false;
      notify();
      return { ok: false, error: err?.message || 'Sync failed' };
    }
  }

  async function pushOnly(getLocalDb) {
    const sb = getClient();
    if (!sb || !currentUser || !navigator.onLine || isSyncing) return;
    isSyncing = true;
    syncStatus = 'Saving to cloud...';
    notify();
    try {
      const localDb = getLocalDb();
      const ts = Date.now();
      localDb.lastModifiedAt = ts;
      const { error } = await sb
        .from('review_sync_data')
        .upsert({
          user_id: currentUser.id,
          data: localDb,
          client_updated_at: ts,
          updated_at: new Date(ts).toISOString()
        }, { onConflict: 'user_id' });
      if (error) throw error;
      syncMediaBlobs(localDb).catch(() => {});
      lastSyncedAt = Date.now();
      syncStatus = 'Synced to cloud';
    } catch (err) {
      syncStatus = 'Saved locally (sync retry needed)';
    } finally {
      isSyncing = false;
      notify();
    }
  }

  const CloudSync = {
    async init(getLocalDb, applyMergedDb) {
      const sb = getClient();
      if (!sb) return;
      try {
        const { data } = await sb.auth.getSession();
        currentUser = data?.session?.user || null;
        if (currentUser) {
          syncStatus = 'Connected';
          notify();
          await syncNow(getLocalDb, applyMergedDb);
        }
      } catch (_) {}

      sb.auth.onAuthStateChange((_event, session) => {
        currentUser = session?.user || null;
        if (!currentUser) {
          syncStatus = 'Not signed in';
          lastSyncedAt = null;
        }
        notify();
      });

      window.addEventListener('online', () => {
        if (currentUser) syncNow(getLocalDb, applyMergedDb);
      });
    },

    onChange(fn) {
      statusListeners.push(fn);
    },

    getState,

    scheduleAutoPush(getLocalDb) {
      if (!currentUser) return;
      clearTimeout(pushTimer);
      pushTimer = setTimeout(() => pushOnly(getLocalDb), 2000);
    },

    async signUp(email, password, getLocalDb, applyMergedDb) {
      const sb = getClient();
      if (!sb) return { ok: false, error: 'Cloud client not loaded' };
      const { data, error } = await sb.auth.signUp({ email: email.trim(), password });
      if (error) return { ok: false, error: error.message };
      if (data?.session?.user) {
        currentUser = data.session.user;
        notify();
        await syncNow(getLocalDb, applyMergedDb);
        return { ok: true, needsConfirmation: false };
      }
      return { ok: true, needsConfirmation: true };
    },

    async signIn(email, password, getLocalDb, applyMergedDb) {
      const sb = getClient();
      if (!sb) return { ok: false, error: 'Cloud client not loaded' };
      const { data, error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
      if (error) return { ok: false, error: error.message };
      currentUser = data.user;
      notify();
      await syncNow(getLocalDb, applyMergedDb);
      return { ok: true };
    },

    async signOut() {
      const sb = getClient();
      if (!sb) return;
      clearTimeout(pushTimer);
      await sb.auth.signOut();
      currentUser = null;
      syncStatus = 'Not signed in';
      lastSyncedAt = null;
      notify();
    },

    syncNow
  };

  window.CloudSync = CloudSync;
})();
