import { getCurrentUser } from "./auth.js";
import { getProducts } from "./products.js";

export function getCart() {
  const cart = JSON.parse(localStorage.getItem("cart"));
  return cart;
}

function saveCart(cartItems) {
  localStorage.setItem("cart", JSON.stringify(cartItems));
}

export function addToCart(productId) {
  const cart = getCart();

  const existingItem = cart.find((item) => item.productId === productId);
  if (existingItem) {
    existingItem.quantity += 1;
    saveCart(cart);
  } else {
    cart.push({ productId, quantity: 1 });
    saveCart(cart);
  }

  updateCartCount();

  const currentUser = getCurrentUser();
  if (currentUser) {
    currentUser.cart = cart;
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
  }
}

export function mergeCart(userCart) {
  const localCart = getCart();

  userCart.forEach((item) => {
    const existing = localCart.find(
      (localItem) => localItem.productId === item.productId,
    );
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      localCart.push({ productId: item.productId, quantity: item.quantity });
    }
  });
  saveCart(localCart);
}

function renderCart() {
  const cart = getCart();
  const products = getProducts();

  let cartItemsWrapper = document.getElementById("cart-items");
  if (!cartItemsWrapper) return;
  cartItemsWrapper.innerHTML = "";
  cart.forEach((cartItem) => {
    const userProducts = products.find(
      (product) => product.id === cartItem.productId,
    );

    let cartWrapper = document.createElement("div");
    cartWrapper.className = "cart-row";

    // Product kolona - slika + ime
    let cartProduct = document.createElement("div");
    cartProduct.className = "cart-product";

    let removeBtn = document.createElement("button");
    removeBtn.className = "remove-btn";
    removeBtn.innerHTML = "✕";
    removeBtn.addEventListener("click", () => {
      removeFromCard(cartItem.productId);
      renderCart();
    });

    let cartImage = document.createElement("img");

    cartImage.src = userProducts.image;

    let cartProductName = document.createElement("p");
    cartProductName.className = "cart-product-name";
    cartProductName.innerHTML = userProducts.name;

    cartProduct.append(removeBtn, cartImage, cartProductName);

    // Price kolona
    let cartPrice = document.createElement("p");
    cartPrice.className = "cart-price";
    cartPrice.innerHTML = "$" + userProducts.price;

    // Quantity kolona
    let quantityWrapper = document.createElement("div");
    quantityWrapper.className = "quantity-controls";

    let minusBtn = document.createElement("button");
    minusBtn.innerHTML = "-";
    minusBtn.addEventListener("click", () => {
      updateQuantity(cartItem.productId, -1);
      renderCart();
    });

    let quantitySpan = document.createElement("span");
    quantitySpan.innerHTML = String(cartItem.quantity).padStart(2, "0");

    let plusBtn = document.createElement("button");
    plusBtn.innerHTML = "+";
    plusBtn.addEventListener("click", () => {
      updateQuantity(cartItem.productId, +1);
      renderCart();
    });

    quantityWrapper.append(minusBtn, quantitySpan, plusBtn);

    // Subtotal kolona
    let cartItemSubtotal = document.createElement("p");
    cartItemSubtotal.className = "cart-subtotal-price";
    cartItemSubtotal.innerHTML = "$" + userProducts.price * cartItem.quantity;

    cartWrapper.append(
      cartProduct,
      cartPrice,
      quantityWrapper,
      cartItemSubtotal,
    );
    cartItemsWrapper.append(cartWrapper);
  });
  const total = calculateTotal(cart, products);
  const cartSubtotal = document.getElementById("cart-subtotal");
  const cartTotal = document.getElementById("cart-total");
  if (cartSubtotal) cartSubtotal.innerHTML = "$" + total;
  if (cartTotal) cartTotal.innerHTML = "$" + total;

  updateCartCount();
}

renderCart();

function calculateTotal(cart, products) {
  const total = cart.reduce((sum, cartItem) => {
    const userProducts = products.find(
      (product) => product.id === cartItem.productId,
    );
    let productPrice = userProducts.price * cartItem.quantity;
    return sum + productPrice;
  }, 0);
  return total;
}

function removeFromCard(productId) {
  let cart = getCart();
  const newCart = cart.filter((item) => item.productId !== productId);
  saveCart(newCart);
  updateCartCount();
  const currentUser = getCurrentUser();
  if (currentUser) {
    currentUser.cart = newCart;
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
  }
}

function updateQuantity(productId, change) {
  let cart = getCart();
  const item = cart.find((item) => item.productId === productId);
  if (item.quantity === 1 && change === -1) {
    removeFromCard(productId);
    return;
  }
  item.quantity += change;

  saveCart(cart);
  updateCartCount();
  const currentUser = getCurrentUser();
  if (currentUser) {
    currentUser.cart = cart;
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
  }
}

export function updateCartCount() {
  let cart = getCart();

  const totalQuantity = cart.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);

  let showCartQuantity = document.getElementById("cart-count");
  if (showCartQuantity) {
    showCartQuantity.innerHTML = totalQuantity;
  }

  return totalQuantity;
}

function renderOrderSummary() {
  let cart = getCart();
  let products = getProducts();
  let checkoutProducts = document.querySelector(".checkout-products");
  if (!checkoutProducts) return;

  let subtotal = document.getElementById("checkout-subtotal");
  let total = document.getElementById("checkout-total");

  cart.forEach((cartItem) => {
    const userProducts = products.find(
      (product) => product.id === cartItem.productId,
    );
    let productWrapper = document.createElement("div");
    productWrapper.className = "checkout-product-wrapper";
    let productImage = document.createElement("img");
    productImage.className = "checkout-product-image";
    productImage.src = userProducts.image;
    let productName = document.createElement("p");
    productName.innerHTML = userProducts.name;

    let productPrice = document.createElement("p");
    productPrice.innerHTML = `$` + userProducts.price;

    let productQuantity = document.createElement("p");
    productQuantity.innerHTML = cartItem.quantity;

    productWrapper.append(
      productImage,
      productName,
      productQuantity,
      productPrice,
    );
    checkoutProducts.append(productWrapper);
  });

  subtotal.innerHTML = `$` + calculateTotal(cart, products);
  total.innerHTML = `$` + calculateTotal(cart, products);
}
renderOrderSummary();
