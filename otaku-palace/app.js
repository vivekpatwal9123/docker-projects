const express = require("express");
const products = require("./products.json");

const app = express();

app.use(express.static("public"));

app.get("/api/products", (req, res) => {
    res.json(products);
});

app.get("/health", (req, res) => {
    res.send("Otaku Palace is running");
});

app.listen(3000, () => {
    console.log("Otaku Palace running on port 3000");
});
