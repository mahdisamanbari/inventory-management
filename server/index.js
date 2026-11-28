import express from "express";
import pool from "./db.js";
import cors from "cors";
const app = express();
const PORT = 3000;
app.use(express.json());
app.use(cors());
const products = [
    { id: 1, name: "Laptop", price: 1200, quantity: 8 },
    { id: 2, name: "Mouse", price: 25, quantity: 30 },
    { id: 3, name: "Keyboard", price: 75, quantity: 0 },
  ];
  app.get("/api/products", async (req, res) => {
    try{
      const result = await pool.query("SELECT * FROM products");
      res.json(result.rows)
    }catch(error){
      console.error(error)
      res.status(500).json({message : "Server error"})

    }
    
  });
  app.post("/api/products", async (req, res) => {
    try {
      const { name, price, quantity } = req.body;
  
      const result = await pool.query(
        `INSERT INTO products (name, price, quantity)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [name, price, quantity]
      );
  
      res.status(201).json(result.rows[0]);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Failed to add product" });
    }
  });
  app.delete("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);
  
    const product = products.find(item => item.id === id);
  
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
  
    const updatedProducts = products.filter(item => item.id !== id);
  
    products.splice(0, products.length, ...updatedProducts);
  
    res.json({ message: "Product deleted successfully" });
  });
  app.put("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);
  
    const product = products.find(item => item.id === id);
  
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    const newProduct = req.body;

Object.assign(product, newProduct);

res.json(product);

  });
  
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});