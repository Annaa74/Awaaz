import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/page-intro';

export const metadata: Metadata = { title: 'About Awaaz' };

export default function AboutPage() {
  return <div className="page-wrap inner-page">
    <PageIntro eyebrow="ABOUT AWAAZ" title={<>A more human way<br /><em>to use a phone.</em></>}>Awaaz is an independent product project exploring what a voice-first Android assistant could feel like when it is built around Indian-language conversation and native device capabilities.</PageIntro>
    <section className="about-quote"><span className="quote-mark" aria-hidden="true">“</span><blockquote>Technology should meet people where they are: in their language, in their day, and with their choices intact.</blockquote><p>THE PRINCIPLE BEHIND AWAAZ</p></section>
    <div className="about-columns"><article><p className="eyebrow">WHY THIS PROJECT</p><h2>Voice can make<br /><em>everyday tasks simpler.</em></h2><p>Finding a contact, opening an app, or asking for help shouldn’t always mean switching screens and tapping through menus. Awaaz explores a more natural interaction, designed with the capabilities and limits of Android in mind.</p></article><article><p className="eyebrow">INDEPENDENT BY DESIGN</p><h2>Built independently.<br /><em>Open about its status.</em></h2><p>Awaaz is not affiliated with or endorsed by any AI provider. Technology choices remain under evaluation, and the product will distinguish tested capabilities from plans as implementation advances.</p><Link className="text-link" href="/technology/">Read the architecture <span aria-hidden="true">→</span></Link></article></div>
  </div>;
}
