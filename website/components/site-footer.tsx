import Link from 'next/link';
import { BrandMark } from '@/components/brand';
import { navigation } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-about">
          <Link href="/" className="brand-link"><BrandMark /></Link>
          <p>A voice-first assistant in the making, shaped around how India speaks.</p>
          <span className="status-pill"><i /> Independent project · In development</span>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          {navigation.slice(1).map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
      </div>
      <div className="footer-bottom"><span>© 2026 Awaaz. An independent project.</span><span>Designed for clarity. Built with care.</span></div>
    </footer>
  );
}
