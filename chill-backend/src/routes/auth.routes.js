// src/routes/auth.routes.js
import { Router } from "express";
import { register, login, verifyEmail } from "../controllers/auth.controller.js";

export const authRouter = Router();

// test route to check if router is mounted
authRouter.get("/ping-auth", (req, res) => {
  res.json({ message: "auth router OK" });
});

// POST /api/register
authRouter.post("/register", register);

// POST /api/login
authRouter.post("/login", login);

// GET /api/verify-email?token=...
authRouter.get("/verify-email", verifyEmail);
