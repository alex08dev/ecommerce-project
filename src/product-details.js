console.log("Product Details works!");
import { addToCart } from "./cart";

export const initProductDetails = () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  const product = JSON.parse(localStorage.getItem("products"));
  const productId = product.find((p) => p.id == id);

  if (productId) {
    console.log("Pronađen proizvod:", productId.name);
  }

  // populating html with product information

  if (productId) {
    document.getElementById("main-product-img").src = productId.image;
    document.getElementById("details-name").innerText = productId.name;
    document.getElementById("details-price").innerText = `$${productId.price}`;
    document.getElementById("breadcrumb-name").innerText = productId.name;
    document.getElementById("breadcrumb-category").innerText =
      productId.category || "General";

    if (productId.description) {
      document.getElementById("details-description").innerText =
        productId.description;
    }
  }

  console.log(product);

  function createProductCard(product) {
    let productLink = document.createElement("a");
    productLink.href = `product-details.html?id=${product.id}`;

    let imageDiv = document.createElement("div");
    imageDiv.className = "product-image-wrapper";

    let productImage = document.createElement("img");
    productImage.src = product.image;
    productImage.className = "productImage";

    productLink.appendChild(productImage);

    let cartBtn = addToCartButton();

    imageDiv.append(productLink, cartBtn);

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

  function renderRelatedProducts() {
    let relatedProductSection = document.getElementById(
      "related-product-section",
    );
    if (!relatedProductSection) return;
    const allProductsCopy = [...product];
    const shuffled = allProductsCopy.sort(() => 0.5 - Math.random());
    const randomProducts = shuffled.slice(0, 4);
    renderProducts(relatedProductSection, randomProducts);
  }

  function addToCartButton() {
    let cartBtn = document.createElement("button");
    cartBtn.innerText = "Add To Cart";
    cartBtn.className = "addToCartButton";

    cartBtn.addEventListener("click", () => {
      console.log("added to cart");
    });

    return cartBtn;
  }

  renderRelatedProducts();
  const buyBtn = document.querySelector(".buy-btn");
  if (buyBtn) {
    buyBtn.addEventListener("click", () => {
      addToCart(Number(id));
    });
  }
};
