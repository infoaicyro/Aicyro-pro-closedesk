// src/components/Site/SiteFooter.jsx
// Footer from the design file. Terms has one URL (/terms); /termofuse redirects to it.
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="night">
      <div className="wrap">
        <span>© 2026 Aicyro. CloseDesk and Pulse are products of Aicyro. Your leads and conversations belong to you.</span>
        <nav aria-label="Footer">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/cookie">Cookies</Link>
        </nav>
      </div>
    </footer>
  );
}
