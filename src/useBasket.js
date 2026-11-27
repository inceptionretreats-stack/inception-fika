import { useEffect, useState } from 'react';
import { beans, products, shops } from './data';

const STORAGE_KEY = 'fika-box-v2';
const LEGACY_KEY = 'fika-box-v1';
const baseCatalog = [...products, ...beans];
const baseIds = new Set(baseCatalog.map(product => product.id));
const shopNames = new Set(shops.map(shop => shop.name));
const pickupTimes = new Set(['07:00', '08:00', '09:00']);
const cakePhotos = new Set([3, 6, 22, 23]);
const empty = () => ({ items: [], shop: 'Södermalm', time: '07:00' });

function normalizeItems(value) {
  if (!Array.isArray(value)) return [];
  const normalized = new Map();
  for (const item of value) {
    if (!item || typeof item.id !== 'string' || !Number.isInteger(item.quantity) || item.quantity < 1) continue;
    let product;
    if (!baseIds.has(item.id)) {
      const custom = item.product;
      if (!item.id.startsWith('customcake-') || !custom || custom.id !== item.id || typeof custom.name !== 'string' || !custom.name.trim() || custom.name.length > 250 || !Number.isFinite(custom.price) || custom.price <= 0 || custom.price > 100000 || !cakePhotos.has(custom.photo)) continue;
      product = { id: item.id, name: custom.name, price: custom.price, photo: custom.photo };
    }
    const previous = normalized.get(item.id);
    normalized.set(item.id, { id: item.id, quantity: Math.min(30, (previous?.quantity || 0) + item.quantity), ...(product ? { product } : {}) });
  }
  return [...normalized.values()];
}

function readBox() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      if (data && data.version === 2) return { items: normalizeItems(data.items), shop: shopNames.has(data.shop) ? data.shop : 'Södermalm', time: pickupTimes.has(data.time) ? data.time : '07:00' };
    }
  } catch { /* Recover an older saved box when a newer record is incomplete. */ }
  try { return { ...empty(), items: normalizeItems(JSON.parse(localStorage.getItem(LEGACY_KEY) || '[]')) }; } catch { return empty(); }
}

export function useBasket() {
  const [box, setBox] = useState(readBox);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 2, ...box }));
      localStorage.removeItem(LEGACY_KEY);
    } catch { /* The sample box remains usable when browser storage is unavailable. */ }
  }, [box]);
  const catalog = [...baseCatalog, ...box.items.flatMap(item => item.product ? [item.product] : [])];
  const add = product => setBox(current => {
    const existing = current.items.find(item => item.id === product.id);
    const items = existing ? current.items.map(item => item.id === product.id ? { ...item, quantity: Math.min(30, item.quantity + 1) } : item) : [...current.items, { id: product.id, quantity: 1, ...(!baseIds.has(product.id) ? { product: { id: product.id, name: product.name, price: product.price, photo: product.photo } } : {}) }];
    return { ...current, items };
  });
  const change = (id, amount) => setBox(current => ({ ...current, items: current.items.map(item => item.id === id ? { ...item, quantity: Math.min(30, item.quantity + amount) } : item).filter(item => item.quantity > 0) }));
  return {
    basket: box.items, catalog, add, change,
    shop: box.shop, time: box.time,
    setShop: shop => { if (shopNames.has(shop)) setBox(current => ({ ...current, shop })); },
    setTime: time => { if (pickupTimes.has(time)) setBox(current => ({ ...current, time })); },
    clear: () => setBox(current => ({ ...current, items: [] })),
  };
}
