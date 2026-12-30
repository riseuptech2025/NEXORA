const DB_NAME = 'nexora-offline';
const DB_VERSION = 1;

const openDatabase = () =>
  new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains('feeds')) {
        db.createObjectStore('feeds', { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains('queue')) {
        db.createObjectStore('queue', { keyPath: 'id', autoIncrement: true });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

const transact = async (storeName, mode, operation) => {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, mode);
    const store = transaction.objectStore(storeName);
    const request = operation(store);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => db.close();
    transaction.onerror = () => reject(transaction.error);
  });
};

export const getOfflineFeed = (key) =>
  transact('feeds', 'readonly', (store) => store.get(key)).then(
    (entry) => entry?.posts
  );

export const putOfflineFeed = (key, posts) =>
  transact('feeds', 'readwrite', (store) =>
    store.put({ key, posts, updatedAt: Date.now() })
  );

export const queueOfflineRequest = (item) =>
  transact('queue', 'readwrite', (store) => store.add({
    ...item,
    createdAt: Date.now(),
  }));

export const getOfflineQueue = () =>
  transact('queue', 'readonly', (store) => store.getAll());

export const deleteOfflineQueueItem = (id) =>
  transact('queue', 'readwrite', (store) => store.delete(id));

export const updateOfflineQueueItem = (item) =>
  transact('queue', 'readwrite', (store) => store.put(item));
