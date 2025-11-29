import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import pool from "../lib/db.js";
import { sendVerification } from "../services/email.service.js";

export async function register(req, res) {
  try {
    const { full_name, username, email, password } = req.body;

    if (!full_name || !username || !email || !password) {
      return res
        .status(400)
        .json({ error: "full_name, username, email, password are required" });
    }

    const [dup] = await pool.query(
      "SELECT id FROM users WHERE email=? OR username=? LIMIT 1",
      [email, username]
    );
    if (dup.length) {
      return res
        .status(409)
        .json({ error: "Email or username already used" });
    }

    const hash = await bcrypt.hash(password, 10);
    const token = uuidv4();

    const [result] = await pool.query(
      "INSERT INTO users (full_name, username, email, password_hash, email_token) VALUES (?,?,?,?,?)",
      [full_name, username, email, hash, token]
    );

    await sendVerification(email, token);

    res.status(201).json({
      message: "Registered. Check your email to verify.",
      user_id: result.insertId,
    });
  } catch (e) {
    console.error("register error:", e);
    // 👇 TEMP: send the real error message to frontend
    res.status(500).json({ error: e.message || "Server error" });
  }
}

export async function verifyEmail(req, res) {
  try {
    const { token } = req.query;
    if (!token) {
      return res.status(400).json({ error: "Missing token" });
    }

    const [rows] = await pool.query(
      "SELECT id FROM users WHERE email_token=? LIMIT 1",
      [token]
    );
    if (!rows.length) {
      return res.status(400).json({ error: "Invalid Verification Token" });
    }

    await pool.query(
      "UPDATE users SET email_token=NULL, email_verified_at=NOW() WHERE id=?",
      [rows[0].id]
    );

    const verifyUrl = `${process.env.BASE_URL}/api/verify-email?token=${token}`;
console.log("VERIFY URL:", verifyUrl);

    res.json({ message: "Email Verified Successfully" });
    await sendVerification(email, token);

  } catch (e) {
    console.error("verifyEmail error:", e);
    res.status(500).json({ error: "Server error" });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ error: "email and password are required" });
    }

    const [rows] = await pool.query(
      "SELECT id, email, password_hash, email_verified_at FROM users WHERE email=? LIMIT 1",
      [email]
    );
    if (!rows.length) {
      return res.status(404).json({ error: "Email or password is wrong" });
    }

    const user = rows[0];

    if (!user.email_verified_at) {
      return res
        .status(403)
        .json({ error: "Please verify your email before logging in." });
    }

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ error: "Email or password is wrong" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES || "1d" }
    );

    res.json({ token });
  } catch (e) {
    console.error("login error:", e);
    res.status(500).json({ error: "Server error" });
  }
}
