import { Router } from "express";
import { prisma } from "../lib/prisma";

const router = Router();

const toProductResponse = (product: {
  id: string;
  title: string;
  slug: string;
  imageUrl: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string;
  price: number;
  isFeatured: boolean;
}) => ({
  id: product.id,
  title: product.title,
  slug: product.slug,
  imageUrl: product.imageUrl,
  shortDescription: product.shortDescription,
  fullDescription: product.fullDescription,
  benefits: product.benefits
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean),
  price: product.price,
  isFeatured: product.isFeatured
});

router.get("/", async (_req, res) => {
  const products = await prisma.product.findMany({
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }]
  });

  res.json(products.map(toProductResponse));
});

router.get("/:id", async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { id: req.params.id }
  });

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  return res.json(toProductResponse(product));
});

export default router;
