import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById } from "@/lib/api";
import { formatIDR } from "@/lib/format";

type ProductDetailPageProps = {
  params: {
    id: string;
  };
};

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = await getProductById(params.id);

  if (!product) {
    notFound();
  }

  return (
    <section className="page-shell">
      <div className="container detail-layout">
        <div className="detail-media">
          <img src={product.imageUrl} alt={product.title} />
        </div>

        <div className="detail-content">
          <h1>{product.title}</h1>
          <p className="price-tag">{formatIDR(product.price)}</p>
          <p>{product.fullDescription}</p>

          <h3>Benefit</h3>
          <ul className="benefit-list">
            {product.benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>

          <div className="cta-row">
            <Link href={`/checkout/${product.id}`} className="btn btn-primary">
              Checkout Sekarang
            </Link>
            <Link href="/products" className="btn btn-outline">
              Kembali ke Produk
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
