import type { Metadata } from 'next';
import { PageIntro } from '@/components/page-intro';
import { plannedFeatures } from '@/lib/site';

export const metadata: Metadata = { title: 'Product principles' };

export default function FeaturesPage() {
  return <div className="page-wrap inner-page">
    <PageIntro eyebrow="PRODUCT PRINCIPLES" title={<>An assistant should<br /><em>earn your trust.</em></>}>Awaaz starts with a small, intentional set of ideas. The Android assistant is still in development; these are the principles guiding its design.</PageIntro>
    <div className="feature-grid feature-grid-large">{plannedFeatures.map((feature, index) => <article className="feature-card" key={feature.number}><span>{feature.number}</span><div className="feature-symbol" aria-hidden="true">{['⌁', '⌂', '✓', '◌'][index]}</div><h2>{feature.title}</h2><p>{feature.text}</p><small>PRODUCT PRINCIPLE</small></article>)}</div>
    <section className="principle-note"><span aria-hidden="true">✳</span><div><p className="eyebrow">A SMALL FIRST STEP</p><h2>Start with one thing<br /><em>done thoughtfully.</em></h2><p>The first target is a call request: resolve a permitted contact locally, ask before handing off, and accurately report whether Android accepted the action.</p></div></section>
  </div>;
}
