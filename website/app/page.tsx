import Link from 'next/link';
import { CallDemo } from '@/components/call-demo';
import { Waveform } from '@/components/brand';
import { callFlow, plannedFeatures, productStatus } from '@/lib/site';

export default function HomePage() {
  return <>
    <section className="home-hero page-wrap">
      <div className="hero-copy">
        <p className="eyebrow"><span /> AN INDEPENDENT ANDROID PROJECT</p>
        <h1>Speak naturally.<br /><em>Get things done.</em></h1>
        <p className="hero-lede">Awaaz is a voice-first assistant being built around Hindi, Hinglish, and the way people actually talk to their phones.</p>
        <div className="hero-actions"><Link className="button button-primary" href="/experience/">Explore the experience <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/roadmap/">See what’s in progress <span aria-hidden="true">→</span></Link></div>
        <div className="hero-status"><span className="status-pill"><i /> {productStatus.label}</span><span>{productStatus.note}</span></div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-halo halo-back" /><div className="hero-halo halo-front" />
        <div className="hero-disc"><div className="disc-inner"><span className="disc-kicker">YOUR VOICE,</span><span className="disc-main">your way.</span><Waveform decorative /></div><div className="disc-ring ring-a" /><div className="disc-ring ring-b" /></div>
        <div className="hero-note note-hindi"><span className="note-icon">अ</span><span><b>हिन्दी + Hinglish</b><small>Language-first by design</small></span></div>
        <div className="hero-note note-phone"><span className="phone-dot" /><span><b>Made for Android</b><small>Native actions, thoughtfully</small></span></div>
        <span className="hero-star star-a">✳</span><span className="hero-star star-b">✦</span>
      </div>
      <div className="hero-bottom-label"><span>01 / A MORE NATURAL INTERFACE</span><span>SWIPE / SCROLL TO EXPLORE ↓</span></div>
    </section>

    <section className="section section-demo page-wrap" id="experience">
      <div className="section-heading"><div><p className="eyebrow"><span /> THE FIRST USE CASE</p><h2>“Call Betu.”<br /><em>One natural request.</em></h2></div><p>From a wake phrase to an Android handoff, the intended experience should feel like one connected conversation. Step through the concept.</p></div>
      <CallDemo />
    </section>

    <section className="section section-cream">
      <div className="page-wrap section-heading"><div><p className="eyebrow"><span /> HOW A REQUEST SHOULD FLOW</p><h2>Every step has<br /><em>a reason.</em></h2></div><p>Device actions need care. Awaaz is designed to keep the person in control, from the first permission to the final confirmation.</p></div>
      <div className="page-wrap flow-grid">{callFlow.map((item, index) => <article className="flow-item" key={item.title}><span className="flow-index">0{index + 1}</span><span className="flow-icon" aria-hidden="true">{item.icon}</span><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div>
      <div className="page-wrap flow-caption"><span className="flow-caption-line" /><span>PROPOSED PRODUCT FLOW · NOT YET IMPLEMENTED</span></div>
    </section>

    <section className="section page-wrap">
      <div className="section-heading"><div><p className="eyebrow"><span /> THE PRINCIPLES</p><h2>Useful by design.<br /><em>Considerate by default.</em></h2></div><p>Good assistance should feel effortless without hiding what is happening. These principles shape the product while it is being built.</p></div>
      <div className="feature-grid">{plannedFeatures.map((feature) => <article className="feature-card" key={feature.number}><span>{feature.number}</span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div>
      <div className="local-cloud"><div className="lc-title"><span className="lc-icon">⌂</span><div><p className="eyebrow">A LOCAL-FIRST SHAPE</p><h3>Your phone handles<br />what belongs on it.</h3></div></div><div className="lc-copy"><p>Contact matching, confirmation, and the Android action should stay on-device wherever practical. A remote service is a candidate only when a capability needs one.</p><Link href="/technology/">Explore the architecture <span aria-hidden="true">→</span></Link></div></div>
    </section>

    <section className="closing-banner page-wrap"><div><p className="eyebrow"><span /> BUILT IN THE OPEN, STEP BY STEP</p><h2>First, make the basics<br /><em>feel right.</em></h2></div><div><p>The assistant is in development. Follow the roadmap to see what’s being explored and what is still ahead.</p><Link className="button button-light" href="/roadmap/">Explore the roadmap <span aria-hidden="true">↗</span></Link></div><div className="banner-stamp" aria-hidden="true"><span>A</span><Waveform /></div></section>
  </>;
}
