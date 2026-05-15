import { Router } from "express";
import type { Property } from "@lumenestate/types";

export const propertyRouter = Router();

// GET /api/properties — list all properties (stub)
propertyRouter.get("/", (_req, res) => {
  const properties: Property[] = [];
  res.json(properties);
});

// GET /api/properties/:id
propertyRouter.get("/:id", (req, res) => {
  res.json({ id: req.params.id, title: "Demo Property", ownerAddress: "", priceXLM: 0 });
});
