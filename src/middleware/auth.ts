import { NextFunction, Request, Response } from "express";
import { auth as betterAuth } from "../lib/auth";

export enum userRole {
  USER = "User",
  ADMIN = "ADMIN",
}

const auth = (...roles: userRole[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    // console.log("=== AUTH MIDDLEWARE DEBUG ===");
    // console.log("Headers:", req.headers);
    // console.log("Cookies:", req.cookies);
    // console.log("Authorization header:", req.headers.authorization);

    const session = await betterAuth.api.getSession({
      headers: req.headers as any,
    });

    // console.log("Session retrieved:", session);
    // console.log("=== END DEBUG ===");

    if (!session) {
      return res.status(401).json({
        success: false,
        message: "You are not authorize!",
      });
    }

    if (!session.user.emailVerified) {
      return res.status(403).json({
        success: false,
        message: "Email verification required. Please verify you email!",
      });
    }

    req.user = session.user;
    // {
    //   id: session.user.id,
    //   email: session.user.email,
    //   name: session.user.name,
    //   role: session.user.role as userRole,
    //   emailVerified: session.user.emailVerified,
    // };

    const User = req.user;
    if (!User) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (roles.length && !roles.includes(User.role as userRole)) {
      return res.status(403).json({
        success: false,
        message: "Forbidden! You don't have permission.",
      });
    }
    next();
  };
};

export default auth;
