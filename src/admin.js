import { getCategories, getProducts } from "./products";
import { products } from "./data";

let originalArray = products;

let resetBtn = document.getElementById("reset-btn");
if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    saveProducts(products);
    renderAdminProducts();
  });
}

function renderCategoryOptions() {
  let categories = getCategories();
  let categoryWrapper = document.getElementById("product-category");
  if (!categoryWrapper) return;

  for (const category of categories) {
    let option = document.createElement("option");
    option.innerHTML = category.name;
    option.value = category.id;
    categoryWrapper.append(option);
  }
}

function saveProducts(products) {
  localStorage.setItem("products", JSON.stringify(products));
}

function addProduct() {
  console.log("addProduct called!");
  let products = getProducts();

  const nameInput = document.getElementById("product-name").value;
  const priceInput = document.getElementById("product-price").value;
  const categoryInput = document.getElementById("product-category").value;
  const imageInput = document.getElementById("product-image").value;
  const discountInput = document.getElementById("product-discount").value;
  let isPromoted = document.getElementById("product-promoted").checked;
  let isBestSeller = document.getElementById("product-bestseller").checked;

  console.log("nameInput:", nameInput);
  console.log("categoryInput:", categoryInput);

  if (
    nameInput === "" ||
    priceInput === "" ||
    categoryInput === "" ||
    imageInput === ""
  ) {
    return;
  }

  const generateId = (products) => {
    const lastId = Math.max(...products.map((p) => p.id));
    return lastId + 1;
  };

  const productId = generateId(products);

  const newProduct = {
    id: productId,
    name: nameInput,
    price: Number(priceInput),
    categoryId: Number(categoryInput),
    image: imageInput,
    promoted: isPromoted,
    ...(isPromoted && { discount: Number(discountInput) }),
    isBestSeller: isBestSeller,
  };

  products.push(newProduct);
  saveProducts(products);
  console.log("newProduct saved:", newProduct);
  document.getElementById("add-product-form").reset();
  renderAdminProducts();
}

document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("admin-products-tbody")) return;
  renderCategoryOptions();

  document
    .getElementById("product-promoted")
    .addEventListener("change", function () {
      let discountInput = document.getElementById("product-discount");
      discountInput.disabled = !this.checked;
      if (!this.checked) discountInput.value = "";
    });

  document
    .getElementById("btn-add-product")
    .addEventListener("click", addProduct);
});

function renderAdminProducts() {
  let products = getProducts();
  let categorie = getCategories();
  const table = document.getElementById("admin-products-tbody");
  if (!table) return;
  table.innerHTML = "";
  products.forEach((product) => {
    let tableRow = document.createElement("tr");
    let tableImage = document.createElement("td");
    let tableName = document.createElement("td");
    let tablePrice = document.createElement("td");
    let tablecategorie = document.createElement("td");
    let tableOnSale = document.createElement("td");
    let tableDiscount = document.createElement("td");
    let tableBestSeller = document.createElement("td");
    let tableActions = document.createElement("td");

    let categorieName = categorie.find((cat) => cat.id === product.categoryId);

    let categorieText = document.createElement("p");
    categorieText.innerHTML = categorieName.name;

    let productImage = document.createElement("img");

    productImage.src = product.image;

    let productName = document.createElement("p");
    productName.innerHTML = product.name;

    let productPrice = document.createElement("p");
    productPrice.classList.add("product-price-value");
    productPrice.innerHTML = "$" + product.price;

    let productOnSale = document.createElement("p");

    if (product.promoted) {
      productOnSale.classList.add("badge", "badge-sale");
      productOnSale.innerHTML = "Yes";
    } else {
      productOnSale.classList.add("badge", "badge-no");
      productOnSale.innerHTML = "No";
    }

    let productDiscount = document.createElement("p");
    console.log(product.discount);
    productDiscount.classList.add("discount-badge");
    if (product.discount === undefined) {
      productDiscount.innerHTML = "0";
    } else {
      productDiscount.innerHTML = product.discount + " %";
    }

    let isBestSeller = document.createElement("p");
    if (product.isBestSeller) {
      isBestSeller.classList.add("badge", "badge-yes");
      isBestSeller.innerHTML = "Yes";
    } else {
      isBestSeller.classList.add("badge", "badge-no");
      isBestSeller.innerHTML = "No";
    }

    let deleteBtn = document.createElement("button");
    deleteBtn.className = "btn-delete";
    deleteBtn.innerHTML = "X";
    deleteBtn.addEventListener("click", () => {
      deleteProduct(product.id);
    });

    tableImage.append(productImage);
    tableName.append(productName);
    tablePrice.append(productPrice);
    tablecategorie.append(categorieText);
    tableOnSale.append(productOnSale);
    tableDiscount.append(productDiscount);
    tableBestSeller.append(isBestSeller);
    tableActions.append(deleteBtn);

    tableRow.append(
      tableImage,
      tableName,

      tablecategorie,
      tablePrice,
      tableOnSale,
      tableDiscount,
      tableBestSeller,
      tableActions,
    );
    table.append(tableRow);
  });
}

renderAdminProducts();

function deleteProduct(productId) {
  let products = getProducts();
  const newArray = products.filter((product) => product.id !== productId);

  saveProducts(newArray);
  renderAdminProducts();
}
