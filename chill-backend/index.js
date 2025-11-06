import express from "express";
import cors from "cors";
import mysql from "mysql2";

const app = express();
app.use(cors());
app.use(express.json());

// ✅ connect to phpMyAdmin MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // default user in XAMPP/Laragon
  password: "",        // default has no password
  database: "chill_app"
});

db.connect(err => {
  if (err) {
    console.error("❌ MySQL Connection Error:", err);
  } else {
    console.log("✅ Connected to MySQL Database");
  }
});

app.get("/movies", (req, res) => {
  db.query("SELECT * FROM movies", (err, result) => {
    if (err) res.status(500).send(err);
    else res.send(result);
  });
});

app.listen(3000, () => console.log("🚀 Server running at http://localhost:3000"));
