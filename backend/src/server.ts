import cors from "cors";
import express from "express";
import { env } from "./config/env";
import checkoutRouter from "./routes/checkout";
import midtransRouter from "./routes/midtrans";
import productsRouter from "./routes/products";

const app = express();

app.use(
  cors({
    origin: env.frontendUrl,
    credentials: true
  })
);
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    service: "KopiNusa Commerce API",
    status: "ok",
    docs: {
      products: "/api/products",
      checkout: "/api/checkout",
      callback: "/api/midtrans/callback"
    }
  });
});

app.use("/api/products", productsRouter);
app.use("/api", checkoutRouter);
app.use("/api/midtrans", midtransRouter);

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(error);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(env.port, () => {
  console.log(`Backend running on http://localhost:${env.port}`);
});
