import dotenv from "dotenv";

dotenv.config();

const parseBoolean = (value: string | undefined, fallback: boolean): boolean => {
  if (value === undefined) {
    return fallback;
  }

  return value.toLowerCase() === "true";
};

export const env = {
  port: Number(process.env.PORT ?? 4000),
  frontendUrl: process.env.FRONTEND_URL ?? "http://localhost:3000",
  databaseUrl: process.env.DATABASE_URL ?? "file:./dev.db",
  midtransServerKey: process.env.MIDTRANS_SERVER_KEY ?? "",
  midtransClientKey: process.env.MIDTRANS_CLIENT_KEY ?? "",
  midtransIsProduction: parseBoolean(process.env.MIDTRANS_IS_PRODUCTION, false)
};

if (!env.midtransServerKey || !env.midtransClientKey) {
  console.warn("MIDTRANS_SERVER_KEY or MIDTRANS_CLIENT_KEY is empty. Checkout endpoint will fail until configured.");
}
