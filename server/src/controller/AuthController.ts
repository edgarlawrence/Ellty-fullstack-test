import { Router, Request, Response } from "express";
import { User } from "../models/User";
import { createToken } from "../middleware/authMiddleware";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import path from "path";

// Load .env from the folder where you run `npm run dev`
const envPath = path.resolve(process.cwd(), ".env");
dotenv.config({ path: envPath });

export const register = async (req: Request, res: Response) => {
  const { username, password } = req.body;

  const existing = await User.findOne({ where: { username } });
  if (existing) return res.status(409).json({ error: "User exists" });

  // 1) hash password
  const hashedPassword = await bcrypt.hash(
    password,
    Number(process.env.SALT_ROUNDS)
  );

  // 2) store hashed password
  const user = await User.create({
    username,
    password: hashedPassword,
  });

  res.json({
    token: createToken(user.id),
    username: user.username,
  });
};

export const login = async (req: Request, res: Response) => {
  const { username, password } = req.body;

  try {
    // 1) find user by username only
    const user = await User.findOne({ where: { username } });
    if (!user) return res.status(401).json({ error: "Invalid login" });

    // 2) compare plain password with stored hash
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid login" });
    }

    // 3) success → return token
    res.json({
      token: createToken(user.id),
      username: user.username,
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
