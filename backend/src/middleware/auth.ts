import type { Request, Response, NextFunction } from "express";
import { verifyJwt, cookieName } from "../utils/jwt.js";
import { User } from "../models/User.js";

export type AuthedRequest = Request & {
  userId?: string;
  user?: {
    id: string;
    username: string;
    email: string;
    name: string;
    avatar?: string;
    xp: number;
    level: number;
    isAdmin: boolean;
    role: "learner" | "moderator" | "owner";
    purchasedCourses: string[];
  };
};

export async function requireAuth(
  req: AuthedRequest,
  res: Response,
  next: NextFunction,
) {
  const token = (req.cookies as Record<string, string | undefined>)?.[cookieName];
  if (!token) {
    return res.status(401).json({ message: "Not authenticated." });
  }
  try {
    const payload = verifyJwt(token);
    const user = await User.findById(payload.sub).lean();
    if (!user) {
      return res.status(401).json({ message: "User not found." });
    }
    req.userId = String(user._id);
    req.user = {
      id: String(user._id),
      username: user.username,
      email: user.email,
      name: user.name,
      avatar: user.avatar,
      xp: user.xp,
      level: user.level,
      isAdmin: Boolean(user.isAdmin),
      role: (user.role as "learner" | "moderator" | "owner") ?? "learner",
      purchasedCourses: (user.purchasedCourses ?? []).map((id) => String(id)),
    };
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
}

export function requireAdmin(req: AuthedRequest, res: Response, next: NextFunction) {
  if (!req.user?.isAdmin) {
    return res.status(403).json({ message: "Admin access required." });
  }
  next();
}

export function requireOwner(req: AuthedRequest, res: Response, next: NextFunction) {
  if (req.user?.role !== "owner") {
    return res.status(403).json({ message: "Owner access required." });
  }
  next();
}

export function optionalAuth(
  req: AuthedRequest,
  _res: Response,
  next: NextFunction,
) {
  const token = (req.cookies as Record<string, string | undefined>)?.[cookieName];
  if (!token) return next();
  try {
    const payload = verifyJwt(token);
    req.userId = payload.sub;
  } catch {
    // ignore
  }
  next();
}
