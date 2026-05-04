const path = require("path");
module.exports = {
  mode: "production",
  entry: [
    "./src/script.js",
    "./src/data.js",
    "./src/cart.js",
    "./src/admin.js",
    "./src/userpanel.js",
  ],
  output: {
    filename: "script.min.js",
    path: path.resolve(__dirname, "dist"),
  },
};
