import { type Request,type Response, type NextFunction } from "express";
import jwt from "jsonwebtoken";

export const adminAuth = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "No token" });
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET as string);
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};
