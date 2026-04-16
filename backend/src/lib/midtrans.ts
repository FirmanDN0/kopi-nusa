import midtransClient from "midtrans-client";
import { env } from "../config/env";

export const snap = new midtransClient.Snap({
  isProduction: env.midtransIsProduction,
  serverKey: env.midtransServerKey,
  clientKey: env.midtransClientKey
});
