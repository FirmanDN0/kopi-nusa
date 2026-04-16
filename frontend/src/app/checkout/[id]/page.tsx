import { notFound } from "next/navigation";
import CheckoutForm from "@/components/CheckoutForm";
import { getProductById } from "@/lib/api";

type CheckoutPageProps = {
  params: {
    id: string;
  };
  searchParams: {
    payment?: string;
    order?: string;
  };
};

const paymentTextMap: Record<string, string> = {
  success: "Pembayaran berhasil. Terima kasih, pesanan Anda sudah tercatat.",
  pending: "Pembayaran pending. Silakan selesaikan transaksi Anda di channel pembayaran terpilih.",
  failed: "Pembayaran gagal. Silakan coba kembali atau hubungi tim kami."
};

export default async function CheckoutPage({ params, searchParams }: CheckoutPageProps) {
  const product = await getProductById(params.id);

  if (!product) {
    notFound();
  }

  const paymentMessage = searchParams.payment ? paymentTextMap[searchParams.payment] : undefined;

  return (
    <section className="page-shell">
      <div className="container">
        <h1>Checkout</h1>
        <p className="section-lead">
          Lengkapi data pembeli, periksa ringkasan order, lalu lanjutkan pembayaran melalui Midtrans.
        </p>
        {paymentMessage ? (
          <p className={`checkout-message ${searchParams.payment === "failed" ? "error" : "info"}`}>
            {paymentMessage}
            {searchParams.order ? ` (Order: ${searchParams.order})` : ""}
          </p>
        ) : null}
        <CheckoutForm product={product} />
      </div>
    </section>
  );
}
