/*
 * Cheppy Library - per-device storage for measured sheets and card images.
 *
 * There are no accounts. Everything a visitor measures or scans lives in their own
 * browser's IndexedDB, database "cheppy" version 1:
 *
 *   sheets   keyPath "id"    plain JSON sheet records (the app decides the fields),
 *                            with an index named "created" on the field `created`
 *   blobs    keyPath "key"   { key, blob } where blob is a Blob and key is
 *                            "<sheetId>/<name>", e.g. "ab12/view-0" or "ab12/thumb"
 *
 * Because blob keys are prefixed with their sheet id, a sheet and all of its images
 * can be removed together with one key range. Object URLs for blobs are cached in
 * memory so the same key always yields the same URL; they are revoked whenever the
 * blob behind them is replaced or deleted.
 *
 * Loaded as a classic <script>; window.LocalLib is the only global it defines.
 */
(function () {
  'use strict';

  const DB_NAME = 'cheppy';
  const DB_VERSION = 1;
  const NO_STORAGE = "This browser can't keep a Library (storage is turned off or private browsing is on).";
  const NOT_EXPORT = "That file isn't a Cheppy Library export.";

  let dbPromise = null;   // cached connection promise; reopened after versionchange
  const objectUrls = {};  // blob key -> object URL

  /* ---------- IndexedDB promise helpers ---------- */

  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const fail = () => reject(new Error(NO_STORAGE));
      if (!window.indexedDB) return fail();
      let request;
      try { request = indexedDB.open(DB_NAME, DB_VERSION); } catch (e) { return fail(); }
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains('sheets')) {
          db.createObjectStore('sheets', { keyPath: 'id' }).createIndex('created', 'created');
        }
        if (!db.objectStoreNames.contains('blobs')) db.createObjectStore('blobs', { keyPath: 'key' });
      };
      request.onerror = fail;
      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => { db.close(); dbPromise = null; }; // let a newer tab upgrade
        resolve(db);
      };
    });
    dbPromise.catch(() => { dbPromise = null; }); // allow the next call to retry
    return dbPromise;
  }

  // Run body(tx, track) inside a transaction on `stores`. track(request, map?) follows one
  // request; the promise resolves with map(result) (or result) once the transaction completes,
  // and rejects with the underlying error on error/abort. Requests must be issued synchronously
  // inside body or inside a track() callback, while the transaction is still active.
  function transact(stores, mode, body) {
    return openDb().then((db) => new Promise((resolve, reject) => {
      const tx = db.transaction(stores, mode);
      let out;
      const fail = (e) => { reject(e); try { tx.abort(); } catch (err) { /* already finished */ } };
      tx.oncomplete = () => resolve(out);
      tx.onerror = tx.onabort = () => reject(tx.error || new Error('Storage transaction failed.'));
      const track = (request, map) => {
        request.onsuccess = () => {
          try { out = map ? map(request.result) : request.result; } catch (e) { fail(e); }
        };
        request.onerror = () => fail(request.error);
        return request;
      };
      try { body(tx, track); } catch (e) { fail(e); }
    }));
  }

  const notNull = (value) => (value == null ? null : value);

  /* ---------- sheets ---------- */

  function getSheet(id) {
    return transact('sheets', 'readonly', (tx, track) => track(tx.objectStore('sheets').get(id), notNull));
  }

  function putSheet(record) {
    const now = new Date().toISOString();
    record.updated = now;
    if (!record.created) record.created = now;
    // IndexedDB stores a structured clone of whatever it is handed.
    return transact('sheets', 'readwrite', (tx) => { tx.objectStore('sheets').put(record); })
      .then(() => record);
  }

  function listSheets() {
    return transact('sheets', 'readonly', (tx, track) => track(tx.objectStore('sheets').index('created').getAll()))
      .then((rows) => rows.reverse()); // index order is oldest first
  }

  function deleteSheet(id) {
    const prefix = id + '/';
    return transact(['sheets', 'blobs'], 'readwrite', (tx) => {
      tx.objectStore('sheets').delete(id);
      tx.objectStore('blobs').delete(IDBKeyRange.bound(prefix, prefix + '\uffff'));
    }).then(() => revokeUrlsWithPrefix(prefix));
  }

  /* ---------- blobs ---------- */

  function putBlob(key, blob) {
    revokeUrl(key);
    return transact('blobs', 'readwrite', (tx) => { tx.objectStore('blobs').put({ key, blob }); });
  }

  function getBlob(key) {
    return transact('blobs', 'readonly', (tx, track) =>
      track(tx.objectStore('blobs').get(key), (rec) => (rec ? rec.blob : null)));
  }

  function deleteBlob(key) {
    revokeUrl(key);
    return transact('blobs', 'readwrite', (tx) => { tx.objectStore('blobs').delete(key); });
  }

  function blobUrl(key) {
    if (objectUrls[key]) return Promise.resolve(objectUrls[key]);
    return getBlob(key).then((blob) =>
      (blob ? (objectUrls[key] = objectUrls[key] || URL.createObjectURL(blob)) : null));
  }

  function revokeUrl(key) {
    if (!objectUrls[key]) return;
    URL.revokeObjectURL(objectUrls[key]);
    delete objectUrls[key];
  }

  function revokeUrlsWithPrefix(prefix) {
    Object.keys(objectUrls).forEach((key) => { if (key.startsWith(prefix)) revokeUrl(key); });
  }

  /* ---------- export / import ---------- */

  function readWith(method, blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader[method](blob);
    });
  }

  // readAsDataURL streams the blob in chunks; we just strip the "data:...;base64," prefix.
  const toBase64 = (blob) => readWith('readAsDataURL', blob).then((url) => url.slice(url.indexOf(',') + 1));

  function fromBase64(type, base64) {
    const bin = atob(base64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type });
  }

  function exportAll() {
    return Promise.all([
      listSheets(),
      transact('blobs', 'readonly', (tx, track) => track(tx.objectStore('blobs').getAll())),
    ]).then(([sheets, records]) => Promise.all(records.map((rec) =>
      toBase64(rec.blob).then((data) => ({ key: rec.key, type: rec.blob.type, data }))
    )).then((blobs) => new Blob([JSON.stringify({
      app: 'cheppy', kind: 'library-export', version: 1,
      exported: new Date().toISOString(), sheets, blobs,
    })], { type: 'application/json' })));
  }

  function importAll(fileOrBlob) {
    const counts = { added: 0, replaced: 0, skipped: 0 };
    return readWith('readAsText', fileOrBlob).then((text) => {
      let data;
      try { data = JSON.parse(text); } catch (e) { throw new Error(NOT_EXPORT); }
      if (!data || data.app !== 'cheppy' || data.kind !== 'library-export') throw new Error(NOT_EXPORT);
      const sheets = Array.isArray(data.sheets) ? data.sheets : [];
      const blobs = Array.isArray(data.blobs) ? data.blobs : [];
      return sheets.reduce((chain, sheet) => chain.then(() => importSheet(sheet, blobs, counts)), Promise.resolve());
    }).then(() => counts);
  }

  // Write one imported sheet plus its blobs in a single transaction, unless the local copy is at least as new.
  function importSheet(sheet, blobs, counts) {
    if (!sheet || typeof sheet.id !== 'string') { counts.skipped += 1; return Promise.resolve(); }
    const prefix = sheet.id + '/';
    const images = blobs
      .filter((b) => b && typeof b.key === 'string' && b.key.startsWith(prefix))
      .map((b) => ({ key: b.key, blob: fromBase64(b.type, b.data) }));
    return transact(['sheets', 'blobs'], 'readwrite', (tx, track) => {
      track(tx.objectStore('sheets').get(sheet.id), (local) => {
        if (local && (Date.parse(sheet.updated) || 0) <= (Date.parse(local.updated) || 0)) return 'skipped';
        const blobStore = tx.objectStore('blobs');
        images.forEach((img) => { revokeUrl(img.key); blobStore.put(img); });
        tx.objectStore('sheets').put(sheet);
        return local ? 'replaced' : 'added';
      });
    }).then((result) => { counts[result] += 1; });
  }

  /* ---------- persistence & reset ---------- */

  function persist() {
    const storage = navigator.storage;
    const info = { persisted: false, usage: null, quota: null };
    let work = Promise.resolve();
    if (storage && typeof storage.persist === 'function') {
      work = work
        .then(() => (typeof storage.persisted === 'function' ? storage.persisted() : false))
        .then((already) => already || storage.persist())
        .then((granted) => { info.persisted = !!granted; });
    }
    if (storage && typeof storage.estimate === 'function') {
      work = work.then(() => storage.estimate()).then((est) => {
        info.usage = typeof est.usage === 'number' ? est.usage : null;
        info.quota = typeof est.quota === 'number' ? est.quota : null;
      });
    }
    return work.then(() => info, () => info); // never rejects
  }

  function clearAll() {
    return transact(['sheets', 'blobs'], 'readwrite', (tx) => {
      tx.objectStore('sheets').clear();
      tx.objectStore('blobs').clear();
    }).then(() => Object.keys(objectUrls).forEach(revokeUrl));
  }

  /* ---------- public API ---------- */

  function newId() {
    try { if (crypto.randomUUID) return crypto.randomUUID(); } catch (e) { /* insecure context */ }
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    let hex = '';
    for (let i = 0; i < bytes.length; i++) hex += bytes[i].toString(16).padStart(2, '0');
    return hex;
  }

  window.LocalLib = {
    newId, getSheet, putSheet, listSheets, deleteSheet,
    putBlob, getBlob, deleteBlob, blobUrl,
    exportAll, importAll, persist, clearAll,
  };
})();
