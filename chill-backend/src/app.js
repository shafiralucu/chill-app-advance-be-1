import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import moviesRouter from "./routes/movies.js"; // <-- make sure this file exists

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));

// REST API
app.use("/api", moviesRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
