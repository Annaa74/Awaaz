import Link from 'next/link';

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="header-wordmark" aria-label="Awaaz home">Awaaz</Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/features/">Features</Link>
          <Link href="/roadmap/">Roadmap</Link>
        </nav>
        <Link className="header-cta" href="/experience/">Explore <span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}
