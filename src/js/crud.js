// crud.js
import { getProducts, setProducts } from "./storage.js";
import { validateAll } from "./validation.js";
import { renderRow } from "./search.js";
import { initModals } from "./modals.js"; // to ensure we can re-query elements if needed

let elements = null;
let productsList = getProducts();
let actionType = "";
let actionIndex = null;
let isEditing = false;

export function initCrud() {
  // get the DOM elements (we call initModals which returns elements)
  elements = initModals();

  // show/hide sections based on session
  if (sessionStorage.getItem("visited") === "true") {
    elements.welcomeSection.classList.add("d-none");
    elements.crudSection.classList.remove("d-none");
  } else {
    elements.welcomeSection.classList.remove("d-none");
    elements.crudSection.classList.add("d-none");
  }

  // Go button
  elements.goBtn.addEventListener("click", () => {
    elements.welcomeSection.classList.add("d-none");
    elements.crudSection.classList.remove("d-none");
    sessionStorage.setItem("visited", "true");
  });

  // add-product buttons
  elements.addProductBtn.forEach((btn) => {
    btn.addEventListener("click", () => openAddModal());
  });

  // prevent form submit default
  elements.productForm.addEventListener("submit", (e) => e.preventDefault());

  // save button
  elements.saveBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    // build image path (same as original)
    const imageFile = elements.inputProductImage.files[0];
    const imagePath = imageFile ? `images/${imageFile.name}` : "images/placeholder.png";

    const product = {
      name: elements.inputProductName.value.trim(),
      price: elements.inputProductPrice.value.trim(),
      category: elements.inputProductCetagory.value.trim(),
      description: elements.inputProductDescription.value.trim(),
      image: imagePath,
    };

    if (isEditing && actionIndex !== null) {
      productsList[actionIndex] = product;
    } else {
      productsList.push(product);
    }

    setProducts(productsList);
    displayProducts();
    clearInputs();
    elements.productModal.hide();
  });

  // clear all
  elements.clearAllBtn.addEventListener("click", () => {
    actionType = "clear";
    elements.confirmMsg.innerHTML = "Do you really want to clear all products?";
    elements.confirmModal.show();
  });

  // confirm yes
  elements.confirmYesBtn.addEventListener("click", () => {
    if (actionType === "delete") {
      productsList.splice(actionIndex, 1);
    }
    if (actionType === "clear") {
      productsList = [];
    }
    setProducts(productsList);
    displayProducts();
    elements.confirmModal.hide();
    actionType = "";
    actionIndex = null;
  });

  // delegate clicks for edit/delete inside table
  elements.productData.addEventListener("click", (e) => {
    const editBtn = e.target.closest(".edit-btn");
    const delBtn = e.target.closest(".delete-btn");

    if (editBtn) {
      const idx = Number(editBtn.dataset.index);
      editProduct(idx);
    } else if (delBtn) {
      const idx = Number(delBtn.dataset.index);
      deleteProduct(idx);
    }
  });

  // initial render
  displayProducts();
}

// open add modal
function openAddModal() {
  isEditing = false;
  actionIndex = null;
  clearInputs();
  document.querySelector(".modal-title").textContent = "Add Product";
  document.querySelector(".modal-footer > .btn-secondary")?.classList.remove("d-none");
  elements.saveBtn.textContent = "Save";
  elements.saveBtn.classList.replace("btn-outline-info", "btn-dark");
  elements.productModal.show();
}

// delete single product (opens confirm)
function deleteProduct(index) {
  actionType = "delete";
  actionIndex = index;
  elements.confirmMsg.innerHTML = "Do you really want to delete this product?";
  elements.confirmModal.show();
}

// edit product (open modal and fill inputs)
function editProduct(index) {
  clearInputs();
  isEditing = true;
  actionIndex = index;
  const product = productsList[index];
  elements.inputProductName.value = product.name;
  elements.inputProductPrice.value = product.price;
  elements.inputProductCetagory.value = product.category;
  elements.inputProductDescription.value = product.description;

  document.querySelector(".modal-title").textContent = "Edit Product";
  document.querySelector(".modal-footer > .btn-secondary")?.classList.add("d-none");
  elements.saveBtn.textContent = "Update";
  elements.saveBtn.classList.replace("btn-dark", "btn-outline-info");
  elements.productModal.show();
}

// clear inputs
function clearInputs() {
  elements.productForm.reset();
  elements.inputProductImage.value = null;
  const inputs = [
    elements.inputProductName,
    elements.inputProductPrice,
    elements.inputProductImage,
    elements.inputProductCetagory,
    elements.inputProductDescription,
  ];
  inputs.forEach((inp) => inp.classList.remove("is-valid", "is-invalid"));
}

// display products table
export function displayProducts() {
  productsList = getProductsDynamic();
  const len = productsList.length;
  let productBox = "";

  for (let i = 0; i < len; i++) {
    productBox += renderRow(productsList[i], i);
  }

  elements.productData.innerHTML = productBox;

  // toggle noProduct / productsAvailability
  if (len > 0) {
    elements.noProduct.classList.add("d-none");
    elements.productsAvailability.classList.remove("d-none");
  } else {
    elements.noProduct.classList.remove("d-none");
    elements.productsAvailability.classList.add("d-none");
  }
}

// small helper to re-read storage
function getProductsDynamic() {
  try {
    return JSON.parse(localStorage.getItem("products")) || [];
  } catch {
    return [];
  }
}
