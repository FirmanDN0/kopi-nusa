import { Router } from "express";
import { z } from "zod";
import { env } from "../config/env";
import { snap } from "../lib/midtrans";
import { prisma } from "../lib/prisma";
import { generateExternalOrderId } from "../utils/order";

const router = Router();

const checkoutSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().positive().max(10).default(1),
  customer: z.object({
    name: z.string().min(2).max(80),
    email: z.string().email(),
    phone: z.string().min(8).max(24)
  })
});

router.post("/checkout", async (req, res) => {
  const parsed = checkoutSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      message: "Invalid checkout payload",
      errors: parsed.error.flatten()
    });
  }

  if (!env.midtransServerKey || !env.midtransClientKey) {
    return res.status(500).json({
      message: "Midtrans credentials are not configured"
    });
  }

  const {
    productId,
    quantity,
    customer: { name, email, phone }
  } = parsed.data;

  const product = await prisma.product.findUnique({ where: { id: productId } });

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const totalPrice = product.price * quantity;
  const externalOrderId = generateExternalOrderId();

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      fullName: name,
      phone
    },
    create: {
      fullName: name,
      email,
      phone
    }
  });

  const order = await prisma.order.create({
    data: {
      externalOrderId,
      userId: user.id,
      productId: product.id,
      quantity,
      totalPrice
    }
  });

  try {
    const transaction = await snap.createTransaction({
      transaction_details: {
        order_id: externalOrderId,
        gross_amount: totalPrice
      },
      customer_details: {
        first_name: name,
        email,
        phone
      },
      item_details: [
        {
          id: product.id,
          name: product.title.slice(0, 50),
          price: product.price,
          quantity
        }
      ],
      credit_card: {
        secure: true
      }
    });

    await prisma.payment.create({
      data: {
        orderId: order.id,
        snapToken: transaction.token,
        snapRedirectUrl: transaction.redirect_url,
        status: "PENDING"
      }
    });

    return res.status(201).json({
      message: "Snap token created",
      orderId: externalOrderId,
      snapToken: transaction.token,
      redirectUrl: transaction.redirect_url,
      amount: totalPrice,
      currency: "IDR"
    });
  } catch (error) {
    await prisma.order.update({
      where: { id: order.id },
      data: { status: "FAILED" }
    });

    return res.status(500).json({
      message: "Failed to create Midtrans transaction",
      details: error instanceof Error ? error.message : "Unknown error"
    });
  }
});

export default router;
