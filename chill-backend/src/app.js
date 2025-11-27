import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🔴 TEMP: simple register endpoint
app.post("/api/register", (req, res) => {
  console.log("DEBUG /api/register body:", req.body);
  return res.json({
    message: "Temporary register OK",
    body: req.body,
  });
});

// fallback 404
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

const PORT = 5000; // 👈 fixed port
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
