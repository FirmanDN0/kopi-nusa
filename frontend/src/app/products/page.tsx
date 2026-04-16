import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/api";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <section className="page-shell">
      <div className="container">
        <h1>Daftar Produk & Layanan</h1>
        <p className="section-lead">
          Berikut katalog resmi KopiNusa Commerce. Seluruh harga ditampilkan dalam Rupiah (IDR).
        </p>
        {products.length > 0 ? (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-state">Belum ada produk yang tersedia.</div>
        )}
      </div>
    </section>
  );
}
