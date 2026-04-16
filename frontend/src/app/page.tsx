import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/api";

export default async function HomePage() {
  const products = await getProducts();
  const featured = products.filter((item) => item.isFeatured).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-card">
            <h1>Belanja Kopi Specialty dan Perlengkapan Brew untuk Kebutuhan Harian & Bisnis</h1>
            <p>
              KopiNusa Commerce menghadirkan biji kopi fresh roast, alat seduh pilihan, dan pelatihan
              barista terpercaya untuk rumah, kantor, dan kedai kopi.
            </p>
            <div className="cta-row">
              <Link href="/products" className="btn btn-primary">
                Lihat Produk
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Hubungi Tim Sales
              </Link>
            </div>
          </div>
          <div className="stats-box">
            <h2>Business Snapshot</h2>
            <p>Kami melayani pelanggan B2C dan B2B dengan sistem pengiriman nasional.</p>
            <div className="stats-grid">
              <div className="stat">
                <strong>1.200+</strong>
                <span>Order/Bulan</span>
              </div>
              <div className="stat">
                <strong>4.9/5</strong>
                <span>Rating Pelanggan</span>
              </div>
              <div className="stat">
                <strong>24 Jam</strong>
                <span>Respon WhatsApp</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Produk Unggulan</h2>
          <p className="section-lead">
            Semua produk ditampilkan dengan harga IDR yang transparan dan siap checkout via Midtrans.
          </p>
          {featured.length > 0 ? (
            <div className="product-grid">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">Produk unggulan belum tersedia.</div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Kenapa Memilih KopiNusa Commerce?</h2>
          <div className="feature-grid">
            <article className="feature-card">
              <h3>Kurasi Produk Nyata</h3>
              <p>
                Produk dipilih berdasarkan kebutuhan operasional kedai kopi dan pelanggan rumahan,
                bukan katalog dummy.
              </p>
            </article>
            <article className="feature-card">
              <h3>Pembayaran Aman</h3>
              <p>
                Transaksi online diproses melalui Midtrans Snap dengan dukungan kartu, transfer bank,
                e-wallet, dan metode pembayaran lainnya.
              </p>
            </article>
            <article className="feature-card">
              <h3>Dukungan Bisnis</h3>
              <p>
                Kami melayani konsultasi pembukaan kedai, pembelian bulk, serta pelatihan SDM barista.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
