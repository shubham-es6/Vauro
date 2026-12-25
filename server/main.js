import express from "express";

import products from "./data/products.js";

const port = 5000;

const app = express();

app.get("/", (req, res) => {
  res.send("Api is running");
});

app.get("/api/v1/products", (req, res) => {
  res.json(products);
});

app.get("/api/v1/products/:id", (req, res) => {
  const product = products.find((prod) => prod._id === req.params.id);
  res.json(product);
});

app.listen(port, () => {
  console.log(`server running on port ${port}`);
});
