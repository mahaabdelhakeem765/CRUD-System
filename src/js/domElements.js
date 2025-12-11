// domElements.js
export function renderLayout() {
  const app = document.getElementById("app");
  app.innerHTML = `
    <header id="welcomeSection" class="min-vh-100 d-flex justify-content-center align-items-center">
      <div class="content text-dark text-center">
        <h1 class="mb-3">Welcome in our CRUD</h1>
        <button id="goSystemBtn" class="btn btn-dark">Go to CRUD</button>
      </div>
    </header>

    <section id="crudSection" class="d-none">
      <div class="container">
        <div class="row">
          <div id="noProduct" class="d-flex justify-content-center align-items-center min-vh-100">
            <div class="content w-100 text-center">
              <div class="alert alert-dark text-center">No products added yet.</div>
              <button class="btn btn-outline-dark add-product-btn">Add Product to CRUD</button>
            </div>
          </div>

          <div id="productsAvailability" class="d-none mt-5">
            <div class="row pt-5">
              <div class="col-md-2"><h3>Products</h3></div>
              <div class="col-md-6">
                <input type="search" id="searchInput" class="form-control form-control-custom" placeholder="Search by Name or Category or Price ...">
              </div>
              <div class="col-md-3 offset-md-1 mt-2 mt-md-0">
                <button class="btn btn-outline-dark add-product-btn">Add Product to CRUD</button>
                <button id="clearAllBtn" class="btn btn-outline-danger">Clear CRUD</button>
              </div>
            </div>
            <hr>
            <div class="table-responsive rounded-3">
              <table class="table table-striped">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Image</th>
                    <th class="text-nowrap">Product Name</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Description</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody id="productData"></tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Product Modal -->
    <div class="modal" id="productModal" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Add Product</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>

          <form id="productForm">
            <div class="modal-body">
              <div class="form-floating mb-3">
                <input type="text" id="productName" class="form-control form-control-custom" placeholder="Enter Product Name">
                <label for="productName">Product Name</label>
              </div>

              <div class="form-floating mb-3">
                <input type="number" id="productPrice" class="form-control form-control-custom" placeholder="Enter Product Price">
                <label for="productPrice">Product Price</label>
              </div>

              <div class="form-floating mb-3">
                <input type="file" id="productImage" class="form-control form-control-custom">
                <label for="productImage">Product Image</label>
              </div>

              <div class="form-floating mb-3">
                <input list="category" id="productCetagory" class="form-control form-control-custom" placeholder="Enter Product Category">
                <label for="productCetagory">Product Category</label>
                <datalist id="category">
                  <option value="Women"/>
                  <option value="Men"/>
                  <option value="Children"/>
                </datalist>
              </div>

              <div class="form-floating">
                <textarea id="productDescription" class="form-control form-control-custom" placeholder="Leave a description here" style="height:100px"></textarea>
                <label for="productDescription">Product Description</label>
              </div>

            </div>

            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
              <button id="saveProductBtn" class="btn btn-dark">Save</button>
            </div>
          </form>

        </div>
      </div>
    </div>

    <!-- Confirm Modal -->
    <div class="modal" id="confirmModal" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Are you sure?</h5>
            <button class="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div class="modal-body">
            <p id="confirmMessage">Do you want to proceed?</p>
          </div>

          <div class="modal-footer">
            <button class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button id="confirmYesBtn" class="btn btn-danger">Yes</button>
          </div>
        </div>
      </div>
    </div>
  `;
}
