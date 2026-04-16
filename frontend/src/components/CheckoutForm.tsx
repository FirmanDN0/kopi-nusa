"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getApiBaseUrl } from "@/lib/api";
import { formatIDR } from "@/lib/format";
import { Product } from "@/lib/types";

type CheckoutFormProps = {
  product: Product;
};

type PaymentResultState = {
  type: "idle" | "info" | "error";
  message: string;
};

const defaultSnapUrl = "https://app.sandbox.midtrans.com/snap/snap.js";

export default function CheckoutForm({ product }: CheckoutFormProps) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resultState, setResultState] = useState<PaymentResultState>({
    type: "idle",
    message: ""
  });

  const totalPrice = useMemo(() => product.price * quantity, [product.price, quantity]);

  useEffect(() => {
    const snapUrl = process.env.NEXT_PUBLIC_MIDTRANS_SNAP_URL ?? defaultSnapUrl;
    const clientKey = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY;

    if (!clientKey) {
      setResultState({
        type: "error",
        message: "MIDTRANS client key belum diatur pada frontend environment."
      });
      return;
    }

    const existingScript = document.querySelector(`script[src=\"${snapUrl}\"]`);
    if (existingScript) {
      return;
    }

    const script = document.createElement("script");
    script.src = snapUrl;
    script.async = true;
    script.setAttribute("data-client-key", clientKey);
    script.onerror = () => {
      setResultState({
        type: "error",
        message: "Gagal memuat Midtrans Snap script. Periksa koneksi internet."
      });
    };

    document.body.appendChild(script);
  }, []);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!window.snap) {
      setResultState({
        type: "error",
        message: "Midtrans belum siap. Muat ulang halaman lalu coba lagi."
      });
      return;
    }

    setIsSubmitting(true);
    setResultState({ type: "idle", message: "" });

    try {
      const response = await fetch(`${getApiBaseUrl()}/api/checkout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          productId: product.id,
          quantity,
          customer: {
            name: fullName,
            email,
            phone
          }
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message ?? "Checkout gagal diproses.");
      }

      window.snap.pay(data.snapToken, {
        onSuccess: () => {
          router.push(`/checkout/${product.id}?payment=success&order=${data.orderId}`);
        },
        onPending: () => {
          router.push(`/checkout/${product.id}?payment=pending&order=${data.orderId}`);
        },
        onError: () => {
          router.push(`/checkout/${product.id}?payment=failed&order=${data.orderId}`);
        },
        onClose: () => {
          setResultState({
            type: "info",
            message: "Popup pembayaran ditutup. Anda dapat melanjutkan pembayaran kapan saja."
          });
          setIsSubmitting(false);
        }
      });
    } catch (error) {
      setResultState({
        type: "error",
        message: error instanceof Error ? error.message : "Terjadi kesalahan saat checkout."
      });
      setIsSubmitting(false);
    }
  };

  return (
    <section className="checkout-layout">
      <form className="checkout-form" onSubmit={onSubmit}>
        <h2>Data Pembeli</h2>
        <label>
          Nama Lengkap
          <input
            type="text"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            required
            minLength={2}
          />
        </label>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label>
          Nomor Telepon
          <input
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            required
            minLength={8}
          />
        </label>
        <label>
          Jumlah
          <select value={quantity} onChange={(event) => setQuantity(Number(event.target.value))}>
            {[1, 2, 3, 4, 5].map((qty) => (
              <option value={qty} key={qty}>
                {qty}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? "Memproses..." : "Bayar dengan Midtrans"}
        </button>
        {resultState.type !== "idle" ? (
          <p className={`checkout-message ${resultState.type}`}>{resultState.message}</p>
        ) : null}
      </form>

      <aside className="checkout-summary">
        <h2>Ringkasan Order</h2>
        <img src={product.imageUrl} alt={product.title} className="checkout-image" />
        <p className="summary-title">{product.title}</p>
        <p>{product.shortDescription}</p>
        <div className="summary-row">
          <span>Harga Satuan</span>
          <strong>{formatIDR(product.price)}</strong>
        </div>
        <div className="summary-row">
          <span>Jumlah</span>
          <strong>{quantity}</strong>
        </div>
        <div className="summary-row total">
          <span>Total</span>
          <strong>{formatIDR(totalPrice)}</strong>
        </div>
      </aside>
    </section>
  );
}
