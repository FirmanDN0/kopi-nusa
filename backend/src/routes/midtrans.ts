import crypto from "crypto";
import { Router } from "express";
import { z } from "zod";
import { env } from "../config/env";
import { prisma } from "../lib/prisma";
import { mapMidtransStatus } from "../utils/order";

const router = Router();

const callbackSchema = z.object({
  order_id: z.string(),
  status_code: z.string(),
  gross_amount: z.string(),
  signature_key: z.string(),
  transaction_status: z.string(),
  fraud_status: z.string().optional(),
  payment_type: z.string().optional(),
  transaction_id: z.string().optional()
});

router.post("/callback", async (req, res) => {
  const parsed = callbackSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid callback payload" });
  }

  const payload = parsed.data;

  const expectedSignature = crypto
    .createHash("sha512")
    .update(
      `${payload.order_id}${payload.status_code}${payload.gross_amount}${env.midtransServerKey}`
    )
    .digest("hex");

  if (expectedSignature !== payload.signature_key) {
    return res.status(401).json({ message: "Invalid signature" });
  }

  const order = await prisma.order.findUnique({
    where: { externalOrderId: payload.order_id }
  });

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  const mappedStatus = mapMidtransStatus(payload.transaction_status, payload.fraud_status);

  await prisma.order.update({
    where: { id: order.id },
    data: { status: mappedStatus }
  });

  await prisma.payment.upsert({
    where: { orderId: order.id },
    update: {
      status: mappedStatus,
      paymentType: payload.payment_type,
      transactionId: payload.transaction_id,
      rawResponse: JSON.stringify(payload)
    },
    create: {
      orderId: order.id,
      status: mappedStatus,
      paymentType: payload.payment_type,
      transactionId: payload.transaction_id,
      rawResponse: JSON.stringify(payload)
    }
  });

  return res.status(200).json({ received: true });
});

export default router;
