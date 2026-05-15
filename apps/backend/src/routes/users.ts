import { Router } from "express";
import type { User } from "@lumenestate/types";

export const userRouter = Router();

// GET /api/users — list all users (stub)
userRouter.get("/", (_req, res) => {
  const users: User[] = [];
  res.json(users);
});

// GET /api/users/:id
userRouter.get("/:id", (req, res) => {
  res.json({ id: req.params.id, name: "Demo User", walletAddress: "" });
});
