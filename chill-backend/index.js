import express from "express";
import cors from "cors";
import mysql from "mysql2";

const app = express();
app.use(cors());
app.use(express.json());

// --- MySQL connection ---
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",     // ← your MySQL password if any
  database: "chill_app" // ← create this DB in phpMyAdmin or MySQL CLI
});

db.connect(err => {
  if (err) console.error("DB connection error:", err);
  else console.log("✅ MySQL connected");
});

// --- Routes ---
app.get("/movies", (req, res) => {
  db.query("SELECT * FROM movies", (err, result) => {
    if (err) res.status(500).send(err);
    else res.send(result);
  });
});

app.post("/movies", (req, res) => {
  const { title, year, rating, genre } = req.body;
  db.query(
    "INSERT INTO movies (title, year, rating, genre) VALUES (?, ?, ?, ?)",
    [title, year, rating, genre],
    (err, result) => {
      if (err) res.status(500).send(err);
      else res.send(result);
    }
  );
});

app.listen(3000, () => console.log("🚀 Server running on port 3000"));
