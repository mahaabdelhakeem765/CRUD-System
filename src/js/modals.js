// modals.js
import { Modal } from "bootstrap";

export function initModals() {
  const productModalEl = document.getElementById("productModal");
  const confirmModalEl = document.getElementById("confirmModal");

  // create bootstrap Modal instances
  const productModal = new Modal(productModalEl);
  const confirmModal = new Modal(confirmModalEl);

  // elements used app-wide
  const elements = {
    welcomeSection: document.getElementById("welcomeSection"),
    crudSection: document.getElementById("crudSection"),
    goBtn: document.getElementById("goSystemBtn"),
    addProductBtn: document.querySelectorAll(".add-product-btn"),
    saveBtn: document.getElementById("saveProductBtn"),
    clearAllBtn: document.getElementById("clearAllBtn"),
    searchInput: document.getElementById("searchInput"),

    // modal related
    productModal,
    confirmModal,
    confirmMsg: document.getElementById("confirmMessage"),
    confirmYesBtn: document.getElementById("confirmYesBtn"),

    // inputs
    inputProductName: document.getElementById("productName"),
    inputProductPrice: document.getElementById("productPrice"),
    inputProductImage: document.getElementById("productImage"),
    inputProductCetagory: document.getElementById("productCetagory"),
    inputProductDescription: document.getElementById("productDescription"),

    // UI containers
    productData: document.getElementById("productData"),
    noProduct: document.getElementById("noProduct"),
    productsAvailability: document.getElementById("productsAvailability"),
    productForm: document.getElementById("productForm"),
  };

  // return for use
  return elements;
}
