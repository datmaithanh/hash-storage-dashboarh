import { keccak256, toUtf8Bytes } from 'ethers';

function hashKeccak256(value: string): string {
  return keccak256(toUtf8Bytes(value));
}

function saveHashToIndexedDB(key: string, hash: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('hash-storage', 3);

    request.onupgradeneeded = event => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains('hashes')) {
        db.createObjectStore('hashes', { keyPath: 'key' });
      }
    };

    request.onsuccess = event => {
      const db = (event.target as IDBOpenDBRequest).result;
      const transaction = db.transaction('hashes', 'readwrite');
      const store = transaction.objectStore('hashes');
      store.put({ key, hash });

      transaction.oncomplete = () => {
        resolve();
        db.close();
      };

      transaction.onerror = () => {
        reject(transaction.error);
        db.close();
      };
    };

    request.onerror = event => {
      reject((event.target as IDBOpenDBRequest).error);
    };
  });
}

self.addEventListener('message', async event => {
  if (event.origin !== location.origin) {
    console.warn('Received message from unauthorized origin:', event.origin);
    return;
  }

  const { data } = event;
  if (data.type === 'hashAndSave') {
    const { key, value } = data;
    const hashHex = await hashKeccak256(value);
    await saveHashToIndexedDB(key, hashHex);
    self.postMessage({ type: 'hashAndSaveResult', key, hash: hashHex });
  }
});
