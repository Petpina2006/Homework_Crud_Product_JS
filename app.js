const $ = (id) => document.getElementById(id);
const productForm = $("productForm"),
  table = $("productTableBody"),
  badge = $("productCountBadge"),
  productName = $("productName"),
  productPrice = $("productPrice"),
  productStock = $("productStock"),
  productCategory = $("productCategory"),
  editingId = $("editingProductId"),
  formTitle = $("formTitle"),
  submitBtn = $("submitBtn"),
  clearBtn = $("clearBtn");

let products = [
  { name: "Wireless Mouse", price: 24.99, stock: 20, category: "Electronics" },
  { name: "Cotton T-Shirt", price: 18, stock: 32, category: "Clothing" },
  { name: "Ceramic Mug", price: 12.5, stock: 40, category: "Home" },
];

const displayProducts = () => {
  table.innerHTML = products.length
    ? products.map((p, i) => `<tr><td>${i + 1}</td><td>${p.name}</td><td>$${Number(p.price).toFixed(2)}</td><td>${p.stock}</td><td>${p.category}</td><td><div class="row-actions"><button type="button" class="btn btn-edit" onclick="editProduct(${i})">Edit</button><button type="button" class="btn btn-del" onclick="deleteProduct(${i})">Delete</button></div></td></tr>`).join("")
    : `<tr><td colspan="6" class="empty">No products yet. Add one to get started.</td></tr>`;
  badge.textContent = `${products.length} product${products.length === 1 ? "" : "s"}`;
};

const saveProduct = () => {
  let name = productName.value.trim();
  let price = productPrice.value;
  let stock = productStock.value;
  let category = productCategory.value;
  if (!name || price === "" || stock === "" || !category) return alert("Please fill all fields!");
  if (Number(price) < 0) return alert("Price must be 0 or greater!");
  if (!Number.isInteger(Number(stock)) || Number(stock) < 0) return alert("Stock must be a whole number 0 or greater!");
  const product = { name, price: Number(price), stock: Number(stock), category };
  if (editingId.value === "") {
    products.push(product);
    alert("Product added successfully!");
  } else {
    products[editingId.value] = product;
    alert("Product updated successfully!");
  }
  clearForm();
  displayProducts();
};

const editProduct = (i) => {
  const p = products[i];
  productName.value = p.name;
  productPrice.value = p.price;
  productStock.value = p.stock;
  productCategory.value = p.category;
  editingId.value = i;
  formTitle.innerText = `Edit Product #${i + 1}`;
  submitBtn.innerText = "Update Product";
};

const deleteProduct = (i) => {
  if (!confirm("Are you sure you want to delete?")) return;
  products.splice(i, 1);
  alert("Product deleted successfully!");
  displayProducts();
  clearForm();
};

const clearForm = () => {
  productForm.reset();
  editingId.value = "";
  formTitle.innerText = "Product Details";
  submitBtn.innerText = "Add Product";
};

productForm.addEventListener("submit", (e) => { e.preventDefault(); saveProduct(); });
clearBtn.addEventListener("click", clearForm);
displayProducts();
