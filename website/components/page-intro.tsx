import type { ReactNode } from 'react';

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children: ReactNode }) {
  return <section className="page-intro"><p className="eyebrow"><span />{eyebrow}</p><h1>{title}</h1><div className="intro-copy">{children}</div></section>;
}
