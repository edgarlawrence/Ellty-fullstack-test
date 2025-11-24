import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import path from "path";

// Load .env from the folder where you run `npm run dev`
const envPath = path.resolve(process.cwd(), ".env");
dotenv.config({ path: envPath });

export interface AuthRequest extends Request {
  userId?: number;
}

export const createToken = (userId: number) =>
  jwt.sign({ userId }, String(process.env.JWT_SECRET), { expiresIn: "3600s" });

export const authRequired = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer "))
    return res.status(401).json({ error: "Unauthorized" });

  try {
    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, String(process.env.JWT_SECRET)) as {
      userId: number;
    };
    req.userId = decoded.userId;
    next();
  } catch (e) {
    res.status(401).json({ error: "Invalid token" });
  }
};
