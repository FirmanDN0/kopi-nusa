import Link from "next/link";
import { formatIDR } from "@/lib/format";
import { Product } from "@/lib/types";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <img src={product.imageUrl} alt={product.title} className="product-image" loading="lazy" />
      <div className="product-body">
        <h3>{product.title}</h3>
        <p>{product.shortDescription}</p>
        <p className="price-tag">{formatIDR(product.price)}</p>
        <div className="product-actions">
          <Link href={`/products/${product.id}`} className="btn btn-outline">
            Detail
          </Link>
          <Link href={`/checkout/${product.id}`} className="btn btn-primary">
            Buy Now
          </Link>
        </div>
      </div>
    </article>
  );
}
