import { addToCart } from "./cart.js";

export function getProducts() {
  const products = JSON.parse(localStorage.getItem("products")) || [];
  return products;
}

export function getCategories() {
  const categories = JSON.parse(localStorage.getItem("categories")) || [];
  return categories;
}

export function createCategoryCard() {
  const categories = getCategories();
  const container = document.getElementById("categories-wrapper");

  if (!container) return;
  container.innerHTML = "";

  categories.forEach((category) => {
    const categoryBtn = document.createElement("a");
    categoryBtn.className = "category-item";
    categoryBtn.href = "#";

    const categoryName = document.createElement("p");
    categoryName.innerText = category.name;

    const categoryIcon = document.createElement("img");
    categoryIcon.src = category.image;
    categoryIcon.className = "category-icon";

    categoryBtn.setAttribute("data-id", category.id);
    categoryBtn.append(categoryIcon, categoryName);

    categoryBtn.addEventListener("click", (e) => {
      window.location.href = `allproducts.html?category=${category.id}`;
    });

    container.append(categoryBtn);
  });
}

export function filterProductsByCategory() {
  let products = getProducts();
  let allProductsSection = document.getElementById("allProducts");
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");
  if (!category) {
    renderAllProducts();
  } else {
    const categorisedProducts = products.filter(
      (p) => p.categoryId === Number(category),
    );
    renderProducts(allProductsSection, categorisedProducts);
  }
}

export function renderCategoryFilter() {
  const categories = getCategories();
  let categoryWrapper = document.getElementById("category-filter-wrapper");
  if (!categoryWrapper) return;
  let allBtn = document.createElement("button");
  allBtn.innerHTML = "All";
  allBtn.className = "category-filter-btn";
  allBtn.addEventListener("click", () => {
    let allProductsSection = document.getElementById("allProducts");
    allProductsSection.innerHTML = "";
    renderAllProducts();
  });
  categoryWrapper.append(allBtn);

  categories.forEach((categorie) => {
    let btn = document.createElement("button");
    btn.innerHTML = categorie.name;
    btn.className = "category-filter-btn";
    let categorieImage = document.createElement("img");
    categorieImage.src = categorie.image;
    let categorieId = categorie.id;
    btn.addEventListener("click", function filetrByCategory() {
      let allProductsSection = document.getElementById("allProducts");
      const products = getProducts();
      allProductsSection.innerHTML = "";
      if (!categorieId) {
        renderAllProducts();
      } else {
        const categorisedProducts = products.filter(
          (p) => p.categoryId === Number(categorieId),
        );
        renderProducts(allProductsSection, categorisedProducts);
      }
    });

    categoryWrapper.append(btn);
  });
}

export function createProductCard(product, isWishlistPage = false) {
  let productLink = document.createElement("a");
  productLink.href = `product-details.html?id=${product.id}`;

  let imageDiv = document.createElement("div");
  imageDiv.className = "product-image-wrapper";

  let productImage = document.createElement("img");
  productImage.src = product.image;
  productImage.className = "productImage";

  productLink.appendChild(productImage);

  let wishlistBtn = document.createElement("button");
  wishlistBtn.className = "wishlistBtn";
  if (isWishlistPage) {
    let trashImg = document.createElement("img");
    trashImg.src = "./images/trash.svg";
    wishlistBtn.append(trashImg);
    wishlistBtn.addEventListener("click", () => {
      toggleWishlist(product.id);
      renderWishlist();
    });
  } else {
    let wishlistImg = document.createElement("img");

    const wishlist = getWishlist();
    if (wishlist.includes(product.id)) {
      wishlistImg.src = "./images/wishlist-filled.png";
      wishlistBtn.classList.add("active");
    } else {
      wishlistImg.src = "./images/wishlist.svg";
    }

    wishlistBtn.append(wishlistImg);
    wishlistBtn.addEventListener("click", () => {
      toggleWishlist(product.id);
      if (wishlistBtn.classList.toggle("active")) {
        wishlistImg.src = "./images/wishlist-filled.png";
      } else {
        wishlistImg.src = "./images/wishlist.svg";
      }
    });
  }

  let cartBtn = addToCartButton(product.id);

  imageDiv.append(productLink, cartBtn, wishlistBtn);

  let productName = document.createElement("h2");
  productName.innerText = product.name;
  productName.className = "productName";

  let productInformation = document.createElement("div");
  productInformation.className = "productInformation";

  let priceWrapper = document.createElement("div");
  priceWrapper.className = "priceWrapper";

  let price = Number(product.price);

  if (product.promoted && product.discount) {
    let discountPercent = Number(product.discount);
    let discountedPrice = price - (price * discountPercent) / 100;

    let oldPrice = document.createElement("p");
    oldPrice.innerText = "$" + price;
    oldPrice.className = "price";

    let newPrice = document.createElement("p");
    newPrice.innerText = "$" + discountedPrice.toFixed(2);
    newPrice.className = "newPrice";

    let discountBadge = document.createElement("p");
    discountBadge.className = "discount";
    discountBadge.innerText = "-" + discountPercent + "%";

    priceWrapper.append(oldPrice, newPrice);
    imageDiv.append(discountBadge);
  } else {
    let normalPrice = document.createElement("p");
    normalPrice.innerText = "$" + price;
    normalPrice.className = "normalPrice";

    priceWrapper.append(normalPrice);
  }

  productInformation.append(productName, priceWrapper);

  let productCard = document.createElement("div");
  productCard.className = "productCard";

  productCard.append(imageDiv, productInformation);

  return productCard;
}

function renderProducts(section, products) {
  for (let product of products) {
    let productCard = createProductCard(product);
    section.append(productCard);
  }
}

export function renderBestSellingProducts() {
  const bestSellingSection = document.getElementById("best-selling-section");

  if (!bestSellingSection) return;
  const products = getProducts();

  const bestSelingProducts = products.filter(
    (product) => product.isBestSeller === true,
  );
  renderProducts(bestSellingSection, bestSelingProducts);
}

export function renderAllProducts() {
  const allProductsSection = document.getElementById("allProducts");
  if (!allProductsSection) return;

  const products = getProducts();

  renderProducts(allProductsSection, products);
}

export function renderPromotedProducts() {
  const promotedProductsSection = document.getElementById("promotedProducts");
  if (!promotedProductsSection) return;

  const products = getProducts();
  const promotedProducts = products.filter(
    (product) => product.promoted === true,
  );

  renderProducts(promotedProductsSection, promotedProducts);
}

export function renderFeaturedProducts() {
  const featuredProductsSection = document.getElementById(
    "featured-products-section",
  );
  if (!featuredProductsSection) return;
  const allProducts = getProducts();

  const limitedProducts = allProducts.slice(0, 8);

  renderProducts(featuredProductsSection, limitedProducts);
}

export function addToCartButton(productId) {
  let cartBtn = document.createElement("button");
  cartBtn.innerText = "Add To Cart";
  cartBtn.className = "addToCartButton";

  cartBtn.addEventListener("click", () => {
    console.log("added to cart " + productId);

    addToCart(productId);
  });

  return cartBtn;
}

export function getWishlist() {
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  return wishlist;
}

function saveWishlist(wishlistItems) {
  localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
}

function renderWishlist() {
  let wishlistProducts = document.getElementById("wishlist-products");

  if (!wishlistProducts) return;
  wishlistProducts.innerHTML = "";
  let products = getProducts();
  let wishlist = getWishlist();
  wishlist.forEach((productId) => {
    const product = products.find((p) => p.id === productId);
    const productCard = createProductCard(product, true);
    wishlistProducts.append(productCard);
  });
  updateWishlistCount();
}
renderWishlist();

function toggleWishlist(productId) {
  const wishlist = getWishlist();

  if (wishlist.includes(productId)) {
    const newWishlist = wishlist.filter((product) => product !== productId);
    saveWishlist(newWishlist);
    updateWishlistCount();
    return;
  } else {
    wishlist.push(productId);
  }

  saveWishlist(wishlist);
  updateWishlistCount();
}

export function updateWishlistCount() {
  let wishlist = getWishlist();

  const totalCount = wishlist.length;
  let showWishlistQuantity = document.getElementById("wishlist-count");
  let wishlistTitle = document.getElementById("wishlist-title");
  if (wishlistTitle) {
    wishlistTitle.innerHTML = `Wishlist (${totalCount})`;
  }

  if (showWishlistQuantity) {
    showWishlistQuantity.innerHTML = totalCount;
  }
  return totalCount;
}

export function mergeWishlist(userWisthlist) {
  const localWishlist = getWishlist();

  userWisthlist.forEach((item) => {
    const existing = localWishlist.find((localItem) => localItem === item);
    if (existing) {
      return;
    } else {
      localWishlist.push(item);
    }
  });
  saveWishlist(localWishlist);
}

function moveAllToCart() {
  const wishlist = getWishlist();
  wishlist.forEach((item) => {
    addToCart(item);
  });

  localStorage.removeItem("wishlist");
  renderWishlist();
}

let moveAllToCartBtn = document.getElementById("move-all-to-bag");
if (moveAllToCartBtn) {
  moveAllToCartBtn.addEventListener("click", moveAllToCart);
}

function searchProducts() {
  let searchInput = document.getElementById("search-input").value;
  let allProductsSection = document.getElementById("allProducts");
  if (!allProductsSection) return;
  let products = getProducts();

  const searchValue = products.filter((product) =>
    product.name.toLowerCase().includes(searchInput.toLowerCase()),
  );
  allProductsSection.innerHTML = "";
  renderProducts(allProductsSection, searchValue);
}

let searchInput = document.getElementById("search-input");
if (searchInput) {
  searchInput.addEventListener("input", searchProducts);
}
