import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-shell">
      <div className="container copy-card">
        <h1>Halaman Tidak Ditemukan</h1>
        <p>Maaf, halaman yang Anda cari tidak tersedia.</p>
        <Link href="/" className="btn btn-primary">
          Kembali ke Home
        </Link>
      </div>
    </section>
  );
}
