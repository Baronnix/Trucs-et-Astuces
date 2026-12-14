const DB_NAME = 'suivi-consommations';
const DB_VERSION = 1;
let dbPromise;

function openDatabase() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains('categories')) db.createObjectStore('categories', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('readings')) {
        const store = db.createObjectStore('readings', { keyPath: 'id' });
        store.createIndex('categoryId', 'categoryId');
        store.createIndex('date', 'date');
      }
      if (!db.objectStoreNames.contains('settings')) db.createObjectStore('settings', { keyPath: 'key' });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return dbPromise;
}

async function transaction(storeNames, mode, operation) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeNames, mode);
    const result = operation(tx);
    tx.oncomplete = () => resolve(result);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error('Transaction annulée'));
  });
}

async function getAll(storeName) {
  return transaction(storeName, 'readonly', tx => {
    const request = tx.objectStore(storeName).getAll();
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  });
}

async function put(storeName, value) {
  return transaction(storeName, 'readwrite', tx => {
    const request = tx.objectStore(storeName).put(value);
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  });
}

async function remove(storeName, key) {
  return transaction(storeName, 'readwrite', tx => {
    const request = tx.objectStore(storeName).delete(key);
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  });
}

async function clearAndSet(data) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(['categories', 'readings'], 'readwrite');
    const catStore = tx.objectStore('categories');
    const readingStore = tx.objectStore('readings');
    catStore.clear();
    readingStore.clear();
    data.categories.forEach(item => catStore.put(item));
    data.readings.forEach(item => readingStore.put(item));
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error('Import annulé'));
  });
}

async function mergeData(data) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(['categories', 'readings'], 'readwrite');
    const catStore = tx.objectStore('categories');
    const readingStore = tx.objectStore('readings');
    const existingRequest = readingStore.getAll();
    existingRequest.onsuccess = () => {
      const existing = existingRequest.result;
      const keys = new Set(existing.map(r => r.id));
      const dates = new Set(existing.map(r => `${r.categoryId}|${r.date}`));
      data.categories.forEach(item => catStore.put(item));
      data.readings.forEach(item => {
        const dateKey = `${item.categoryId}|${item.date}`;
        if (!keys.has(item.id) && !dates.has(dateKey)) {
          readingStore.put(item);
          keys.add(item.id);
          dates.add(dateKey);
        }
      });
    };
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error('Fusion annulée'));
  });
}

async function getData() {
  const [categories, readings] = await Promise.all([getAll('categories'), getAll('readings')]);
  return { categories, readings };
}

window.DatabaseAPI = { getAll, put, remove, clearAndSet, mergeData, getData };
