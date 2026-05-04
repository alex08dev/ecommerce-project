export const products = [
  {
    id: 1,
    name: "iPhone 17 Pro",
    price: 999,
    categoryId: 1,
    image: "./images/products/iphone17pro.webp",
    promoted: true,
    discount: 20,
    isBestSeller: true,
  },
  {
    id: 2,
    name: "iPhone 17",
    price: 799,
    categoryId: 1,
    image: "./images/products/iphone17.webp",
    promoted: false,
  },
  {
    id: 3,
    name: "iPhone 14 Plus",
    price: 699,
    categoryId: 1,
    image: "./images/products/iphone14 (2).webp",
    promoted: false,
  },
  {
    id: 4,
    name: "Samsung Galaxy S23 Ultra",
    price: 1199,
    categoryId: 1,
    image: "./images/products/samsunggalaxys23ultra.webp",
    promoted: true,
    discount: 40,
    isBestSeller: true,
  },
  {
    id: 5,
    name: "Samsung Galaxy S23",
    price: 899,
    categoryId: 1,
    image: "./images/products/samsunggalaxys23.webp",
    promoted: false,
  },
  {
    id: 6,
    name: "Samsung Galaxy Z Fold5",
    price: 1799,
    categoryId: 1,
    image: "./images/products/zfold5.webp",
    promoted: true,
    discount: 22,
  },
  {
    id: 7,
    name: "MacBook Air M2",
    price: 1199,
    categoryId: 3,
    image: "./images/products/macairm2.webp",
    promoted: true,
    discount: 25,
    isBestSeller: true,
  },
  {
    id: 8,
    name: "MacBook Pro 14 M2",
    price: 1999,
    categoryId: 3,
    image: "./images/products/mac14.webp",
    promoted: true,
    discount: 35,
  },
  {
    id: 9,
    name: "MacBook Pro 16 M2 Max",
    price: 3499,
    categoryId: 3,
    image: "./images/products/mac16.webp",
    promoted: false,
  },
  {
    id: 10,
    name: "AirPods Pro 2",
    price: 249,
    categoryId: 4,
    image: "./images/products/airpodspro2.webp",
    promoted: true,
    discount: 20,
    isBestSeller: true,
  },
  {
    id: 11,
    name: "AirPods 3",
    price: 179,
    categoryId: 4,
    image: "./images/products/airpods3.webp",
    promoted: false,
  },
  {
    id: 12,
    name: "Sony WH-1000XM5",
    price: 399,
    categoryId: 4,
    image: "./images/products/sonywh1000.webp",
    promoted: true,
    discount: 17,
  },
  {
    id: 13,
    name: "Bose QuietComfort 45",
    price: 329,
    categoryId: 4,
    image: "./images/products/bosequiet45.webp",
    promoted: false,
  },
  {
    id: 14,
    name: "Beats Studio3",
    price: 299,
    categoryId: 4,
    image: "./images/products/beatsstudio3.webp",
    promoted: false,
  },
  {
    id: 15,
    name: "iPad Pro 12.9",
    price: 1099,
    categoryId: 5,
    image: "./images/products/ipadpro12.webp",
    promoted: true,
    discount: 20,
  },
  {
    id: 16,
    name: "iPad Air 5",
    price: 599,
    categoryId: 5,
    image: "./images/products/ipadair5.webp",
    promoted: false,
  },
  {
    id: 17,
    name: "Samsung Galaxy Tab S9",
    price: 899,
    categoryId: 5,
    image: "./images/products/galaxytabs9.webp",
    promoted: false,
  },
  {
    id: 18,
    name: "Dell XPS 13",
    price: 999,
    categoryId: 3,
    image: "./images/products/dellxps13.webp",
    promoted: true,
    discount: 30,
  },
  {
    id: 19,
    name: "Dell XPS 15",
    price: 1399,
    categoryId: 3,
    image: "./images/products/dellxps15.webp",
    promoted: false,
  },
  {
    id: 20,
    name: "HP Spectre x360",
    price: 1249,
    categoryId: 3,
    image: "./images/products/hpspectre.webp",
    promoted: true,
    discount: 40,
  },
  {
    id: 21,
    name: "Apple Watch Series 9",
    price: 399,
    categoryId: 6,
    image: "./images/products/applewatchseries9.webp",
    promoted: true,
    discount: 20,
  },
  {
    id: 22,
    name: "Samsung Galaxy Watch 6",
    price: 349,
    categoryId: 6,
    image: "./images/products/samsunggalaxywatch6.webp",
    promoted: false,
  },
  {
    id: 23,
    name: "Fitbit Charge 6",
    price: 179,
    categoryId: 6,
    image: "./images/products/fibit6.webp",
    promoted: false,
  },
  {
    id: 24,
    name: "Google Pixel 8 Pro",
    price: 899,
    categoryId: 1,
    image: "./images/products/googlepixel8pro.webp",
    promoted: true,
    discount: 15,
  },
  {
    id: 25,
    name: "Google Pixel 8",
    price: 699,
    categoryId: 1,
    image: "./images/products/googlepixel8.webp",
    promoted: false,
  },
  {
    id: 26,
    name: "PlayStation 5",
    price: 499,
    categoryId: 2,
    image: "./images/products/ps5.webp",
    promoted: true,
    discount: 20,
  },
  {
    id: 27,
    name: "Xbox Series X",
    price: 499,
    categoryId: 2,
    image: "./images/products/xboxseriesx.webp",
    promoted: true,
    discount: 10,
  },
  {
    id: 28,
    name: "Nintendo Switch OLED",
    price: 349,
    categoryId: 2,
    image: "./images/products/nintendoswitch.webp",
    promoted: false,
  },
];

const categories = [
  {
    id: 1,
    name: "Phones",
    image: "/images/category-icons/Category-CellPhone.svg",
  },
  {
    id: 2,
    name: "Gaming Consoles",
    image: "/images/category-icons/Category-Gamepad.svg",
  },
  {
    id: 3,
    name: "Laptops",
    image: "/images/category-icons/Category-Computer.svg",
  },
  {
    id: 4,
    name: "Headphones",
    image: "/images/category-icons/Category-Headphone.svg",
  },
  {
    id: 5,
    name: "Tablets",
    image: "/images/category-icons/Category-Tablet.svg",
  },
  {
    id: 6,
    name: "Smartwatches",
    image: "/images/category-icons/Category-SmartWatch.svg",
  },
];

if (!localStorage.getItem("cart")) {
  localStorage.setItem("cart", JSON.stringify([]));
}

if (!localStorage.getItem("wishlist")) {
  localStorage.setItem("wishlist", JSON.stringify([]));
}

let users = JSON.parse(localStorage.getItem("users"));

if (!users) {
  users = [
    {
      name: "admin",
      password: "123",
      role: "admin",
      cart: [],
      wishlist: [],
    },
  ];
  localStorage.setItem("users", JSON.stringify(users));
}

if (!localStorage.getItem("products")) {
  localStorage.setItem("products", JSON.stringify(products));
}

if (!localStorage.getItem("categories")) {
  localStorage.setItem("categories", JSON.stringify(categories));
}

console.log("Products woorkkk");
