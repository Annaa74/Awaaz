import type { Metadata } from 'next';
import { PageIntro } from '@/components/page-intro';
import { languages } from '@/lib/site';

export const metadata: Metadata = { title: 'Languages' };

export default function LanguagesPage() {
  return <div className="page-wrap inner-page">
    <PageIntro eyebrow="LANGUAGE IS THE INTERFACE" title={<>Made for the way<br /><em>people speak.</em></>}>Awaaz is focused on Hindi, Hinglish, and the broader diversity of Indian languages. Language support depends on real device and speech evaluation, not a promise on a page.</PageIntro>
    <div className="language-feature"><div className="language-scribble" aria-hidden="true">आवाज़<span>is yours</span></div><div><p className="eyebrow">NATURAL HINDI + HINGLISH</p><h2>Not just words.<br /><em>Everyday expression.</em></h2><p>“Betu ko call kar do” is an example of the kind of natural, mixed-language request the product aims to understand. It is a target scenario, not a working feature yet.</p></div></div>
    <section className="inner-section"><div className="section-heading compact-heading"><div><p className="eyebrow"><span /> LANGUAGE STATUS</p><h2>Ambition with<br /><em>honest labels.</em></h2></div><p>Language availability will be confirmed through testing on selected speech systems and Android devices. No speech provider has been integrated.</p></div><div className="language-grid">{languages.map((language) => <article className="language-card" key={language.roman}><span className="language-native" lang={language.roman === 'Tamil' ? 'ta' : language.roman === 'Bangla' ? 'bn' : language.roman === 'Telugu' ? 'te' : 'hi'}>{language.name}</span><span className="language-roman">{language.roman}</span><span className={`language-status${language.status.includes('Future') ? ' status-future' : ''}`}>{language.status}</span></article>)}</div></section>
    <p className="status-footnote">Target language means a product goal only. Availability, quality, and offline behavior are not yet validated.</p>
  </div>;
}
