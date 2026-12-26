import express from "express";
import pool from "./db.js";
import cors from "cors";
import authRoutes from "./auth.js";
import authMiddleware, { authorizeRoles } from "./authMiddleware.js";
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(cors());
app.use("/api/auth", authRoutes);

app.get("/api/products", authMiddleware, async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products");
    res.json(result.rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error" })

  }

});
app.post("/api/products",
  authMiddleware,
  authorizeRoles("Admin"),
  async (req, res) => {
    try {
      const { name, price, quantity } = req.body;
      if (typeof name !== "string" || name.trim() === "") {
        return res.status(400).json({ message: "name is not valid" })
      }
      if (name.trim().length > 100) {
        return res.status(400).json({ message: "Product name is too long" });
      }
      if (price === undefined || price === null || !Number.isFinite(Number(price)) || Number(price) <= 0) {
        return res.status(400).json({ message: "price in not valid" })
      }
      if (quantity === undefined || quantity === null || Number(quantity) < 0 || !Number.isFinite(Number(quantity)) || !Number.isInteger(Number(quantity))) {
        return res.status(400).json({ message: "quantity in not valid" })
      }

      const result = await pool.query(
        `INSERT INTO products (name, price, quantity)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [name.trim(), price, quantity]
      );

      res.status(201).json(result.rows[0]);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Failed to add product" });
    }
  });
app.delete(
  "/api/products/:id",
  authMiddleware,
  authorizeRoles("Admin"),
  async (req, res) => {
    try {
      const id = Number(req.params.id);
      if( !Number.isInteger(id) || id <= 0){
        return res.status(400).json({
          message: "Invalid product ID",
        });
      }

      const result = await pool.query(
        "DELETE FROM products WHERE id = $1 RETURNING *",
        [id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ message: "Product not found" });
      }

      res.json({ message: "Product deleted successfully" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Failed to delete product" });
    }
  });
app.put(
  "/api/products/:id",
  authMiddleware,
  authorizeRoles("Admin"),
  async (req, res) => {
    try {
      const id = Number(req.params.id);
      if( !Number.isInteger(id) || id <= 0){
        return res.status(400).json({
          message: "Invalid product ID",
        });
      }
      const { name, price, quantity } = req.body;
      if (typeof name !== "string" || name.trim() === "") {
        return res.status(400).json({ message: "name is not valid" })
      }
      if (name.trim().length > 100) {
        return res.status(400).json({ message: "Product name is too long" });
      }
      if (price === undefined || price === null || !Number.isFinite(Number(price)) || Number(price) <= 0) {
        return res.status(400).json({ message: "price in not valid" })
      }
      if (quantity === undefined || quantity === null || Number(quantity) < 0 || !Number.isFinite(Number(quantity)) || !Number.isInteger(Number(quantity))) {
        return res.status(400).json({ message: "quantity in not valid" })
      }
      const result = await pool.query(
        `UPDATE products
        SET name = $1, price = $2, quantity = $3
        WHERE id = $4
        RETURNING *`,
        [name.trim(), price, quantity, id]
      );
      if (result.rows.length === 0) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(result.rows[0]);

    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Failed to update product" });
    }
  });

app.get("/api/orders",authMiddleware , async (req, res) => {
  try {
    const result = await pool.query("select * from orders")
    res.json(result.rows)

  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error" })
  }
})

app.put("/api/orders/:id",authMiddleware , async (req, res) => {
  try {
    const id = Number(req.params.id)
    if( !Number.isInteger(id) || id <= 0){
      return res.status(400).json({
        message: "Invalid order ID",
      });
    }
    const { status } = req.body;
    const allowedStatuses = ["Pending", "Shipped", "Delivered"]
    if (typeof status !== "string" || !allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "status is not valid" })
    }
    const result = await pool.query(`
      update orders
      set status = $1 
      where id =$2
      returning *
      `,
      [status, id]
    )
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Orders not found" })
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Failed to update orders" })
  }
})
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});