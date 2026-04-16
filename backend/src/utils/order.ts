type OrderStatus = "PENDING" | "PAID" | "FAILED" | "CANCELLED";

export const generateExternalOrderId = (): string => {
  const random = Math.floor(Math.random() * 1000000)
    .toString()
    .padStart(6, "0");

  return `ORD-${Date.now()}-${random}`;
};

export const mapMidtransStatus = (
  transactionStatus: string,
  fraudStatus?: string
): OrderStatus => {
  if (transactionStatus === "settlement") {
    return "PAID";
  }

  if (transactionStatus === "capture") {
    return fraudStatus === "challenge" ? "PENDING" : "PAID";
  }

  if (transactionStatus === "pending") {
    return "PENDING";
  }

  if (transactionStatus === "cancel") {
    return "CANCELLED";
  }

  if (transactionStatus === "deny" || transactionStatus === "expire") {
    return "FAILED";
  }

  return "PENDING";
};
