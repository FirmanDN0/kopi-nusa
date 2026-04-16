import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h3>KopiNusa Commerce</h3>
          <p>
            Penyedia kopi specialty, perlengkapan brew, dan pelatihan barista untuk pelanggan retail
            maupun bisnis F&B.
          </p>
        </div>
        <div>
          <h3>Kontak Resmi</h3>
          <p>Email: hello@kopinusa.id</p>
          <p>WhatsApp: +62 812-3456-7890</p>
          <p>Alamat: Jl. Cikini Raya No. 19, Jakarta Pusat</p>
        </div>
        <div>
          <h3>Legal</h3>
          <ul className="footer-links">
            <li>
              <Link href="/terms">Terms & Conditions</Link>
            </li>
            <li>
              <Link href="/privacy">Privacy Policy</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} KopiNusa Commerce. All rights reserved.</div>
    </footer>
  );
}
