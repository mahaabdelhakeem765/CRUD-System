// storage.js
const STORAGE_KEY = "products";

export function getProducts() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (e) {
    console.error("Failed read products from localStorage", e);
    return [];
  }
}

export function setProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}
