import { PRODUCTS, DEFAULT_CART } from '@/data/products';

const DB_NAME = 'matcha-atelier';
const DB_VERSION = 1;
const STORES = ['products', 'cart', 'orders', 'wishlist', 'subscribers', 'meta'];

let dbPromise = null;

function openDb() {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      STORES.forEach((name) => {
        if (database.objectStoreNames.contains(name)) return;
        const keyPath = name === 'cart' || name === 'meta' ? 'key' : 'id';
        database.createObjectStore(name, { keyPath });
      });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return dbPromise;
}

function txDone(transaction) {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

export async function getAll(store) {
  const database = await openDb();
  if (!database) return [];
  return new Promise((resolve, reject) => {
    const request = database.transaction(store).objectStore(store).getAll();
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

export async function getOne(store, key) {
  const database = await openDb();
  if (!database) return null;
  return new Promise((resolve, reject) => {
    const request = database.transaction(store).objectStore(store).get(key);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
}

export async function save(store, value) {
  const database = await openDb();
  if (!database) return;
  const transaction = database.transaction(store, 'readwrite');
  transaction.objectStore(store).put(value);
  await txDone(transaction);
}

export async function remove(store, key) {
  const database = await openDb();
  if (!database) return;
  const transaction = database.transaction(store, 'readwrite');
  transaction.objectStore(store).delete(key);
  await txDone(transaction);
}

export async function clearStore(store) {
  const database = await openDb();
  if (!database) return;
  const transaction = database.transaction(store, 'readwrite');
  transaction.objectStore(store).clear();
  await txDone(transaction);
}

export function buildDemoOrders() {
  const customers = ['Nguyễn Hoàng Mai Khanh', 'Trần Nhật Ánh', 'Lê Minh Trang', 'Phạm Thuỳ Linh'];
  const methods = ['VietQR / MoMo', 'Thẻ tín dụng', 'COD'];
  return Array.from({ length: 16 }, (_, index) => {
    const product = PRODUCTS[index % PRODUCTS.length];
    const qty = 1 + (index % 3);
    return {
      id: `MA-DEMO-${2401 + index}`,
      createdAt: Date.now() - Math.floor(index / 2) * 86400000 - index * 5400000,
      customer: customers[index % customers.length],
      method: methods[index % methods.length],
      total: product.price * qty,
      items: [
        {
          id: product.id,
          name: product.name,
          price: product.price,
          qty,
          size: ['S', 'M', 'L'][index % 3],
        },
      ],
    };
  });
}

export async function seedDatabase() {
  const database = await openDb();
  if (!database) return;
  if (await getOne('meta', 'seeded')) return;
  const transaction = database.transaction(STORES, 'readwrite');
  PRODUCTS.forEach((product) => transaction.objectStore('products').put(product));
  DEFAULT_CART.forEach((item) =>
    transaction.objectStore('cart').put({ key: `${item.id}:${item.size}`, ...item })
  );
  buildDemoOrders().forEach((order) => transaction.objectStore('orders').put(order));
  transaction.objectStore('meta').put({ key: 'seeded', value: Date.now() });
  await txDone(transaction);
}
