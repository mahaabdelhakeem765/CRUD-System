// search.js
import { getProducts } from "./storage.js";

export function initSearch() {
  const searchInput = document.getElementById("searchInput");
  const productData = document.getElementById("productData");

  searchInput && searchInput.addEventListener("input", () => {
    const term = searchInput.value.trim().toLowerCase();
    const productsList = getProducts();

    let productBox = "";
    for (let i = 0, len = productsList.length; i < len; i++) {
      const p = productsList[i];
      if (
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        String(p.price) === term
      ) {
        productBox += renderRow(p, i);
      }
    }

    if (!productBox) {
      productBox = `
        <tr>
          <td colspan="7" class="text-center text-secondary fs-4 align-middle" style="height:100px; vertical-align: middle;">
            <i class="fa-regular fa-face-sad-cry me-2"></i>No product found
          </td>
        </tr>
      `;
    }

    productData.innerHTML = productBox;
  });
}

// helper for building a row (kept simple so CRUD uses same format)
export function renderRow(product, i) {
  return `
    <tr>
      <td>${i + 1}</td>
      <td><img src="${product.image}" alt="${product.name}" style="width:70px" onerror="this.onerror=null; this.src='images/placeholder.png'"></td>
      <td>${product.name}</td>
      <td>${product.price}</td>
      <td>${product.category}</td>
      <td>${product.description}</td>
      <td class="text-nowrap">
        <a class="text-info text-decoration-none cursor-pointer me-3 edit-btn" data-index="${i}"><i class="fa-regular fa-pen-to-square"></i>Edit</a>
        <a class="text-danger text-decoration-none cursor-pointer delete-btn" data-index="${i}"><i class="fa-solid fa-trash-can"></i>Delete</a>
      </td>
    </tr>
  `;
}
