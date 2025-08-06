const express = require("express");
const { nanoid } = require("nanoid");
const validateProduct = require('./validator')

const app = express();

app.use(express.json());

const inventory = [];



app.post("/products", validateProduct, (req, res) => {
  const { name, price, category, stock } = req.body;

  const productDetails = {
    id: nanoid(), // using nanoid for generate unique id
    name,
    price,
    category,
    stock,
  };

  inventory.push(productDetails);
  res.status(201).json({ message: "Products Added" });
});

app.get("/products", (req, res) => {
  res.status(200).json({
    message: "Inventory fetched successfully",
    inventory,
  });
});

app.put("/products/:id", (req, res) => {
  const { id } = req.params;
  const { name, price, category, stock } = req.body;

  // Logic to find exact product user want to change
  const products = inventory.find((product) => product.id === id);

  if (!products) {
    return res.status(404).json({ message: "Product not found" });
  }

  if (name) products.name = name;

  if (price) products.price = price;

  if (category) products.category = category;

  if (stock) products.stock = stock;

  res.status(200).json({
    message: "Products Updated succesfully",
    updatedProduct: products,
  });
});

app.delete("/products/:id", (req, res) => {
  const { id } = req.params;
  // Logic to find index of an matching id which user want to delete
  const index = inventory.findIndex((product) => product.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Products not found" });
  }

  const deletedProduct = inventory.splice(index, 1);
  res.status(200).json({
    message: "Product deleted succesfully",
    deletedProduct: deletedProduct[0],
  });
});

// global miidleware for error handling
app.use((err, req, res, next) => {
    console.error(err.stack) // for myself 

    res.status(err.statusCode || 500).json({
      error: err.message || "Something went wrong"
    })
    
})

app.listen(8000, () => console.log(`Server running on http://localhost:8000`));
