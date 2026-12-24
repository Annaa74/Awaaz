import type { Metadata } from 'next';
import { PageIntro } from '@/components/page-intro';

export const metadata: Metadata = { title: 'Technology and architecture' };

export default function TechnologyPage() {
  return <div className="page-wrap inner-page">
    <PageIntro eyebrow="TECHNOLOGY & ARCHITECTURE" title={<>Keep the phone<br /><em>in the loop.</em></>}>Awaaz’s proposed architecture puts permissions, contact matching, confirmation, and Android actions on the device. A backend is optional and exists only if a validated feature needs one.</PageIntro>
    <section className="architecture-card" aria-label="Proposed Awaaz system architecture">
      <div className="arch-column arch-device"><span className="arch-eyebrow">ON THE DEVICE</span><div className="arch-node"><b>Voice session</b><small>Permission-scoped audio</small></div><div className="arch-node"><b>Intent + contact</b><small>Local handling where feasible</small></div><div className="arch-node"><b>Confirmation</b><small>User reviews the action</small></div><div className="arch-node arch-node-accent"><b>Android action</b><small>Native calling flow</small></div></div>
      <div className="arch-connector"><span>only if needed</span><i>→</i></div>
      <div className="arch-column arch-cloud"><span className="arch-eyebrow">OPTIONAL SERVICE</span><div className="arch-node"><b>Backend boundary</b><small>Validated, minimal requests</small></div><div className="arch-node"><b>Provider adapter</b><small>Credentials remain server-side</small></div><div className="arch-node arch-node-muted"><b>Speech / language provider</b><small>Not selected or integrated</small></div></div>
      <div className="arch-note"><span aria-hidden="true">ⓘ</span> Proposed architecture · no service, provider, or Android action is implemented yet.</div>
    </section>
    <div className="architecture-principles"><article><span>01</span><h2>Keep actions local</h2><p>Contact data and device controls should not travel to a backend just to do a deterministic task.</p></article><article><span>02</span><h2>Use a provider only when needed</h2><p>Remote speech or language processing must have a clear purpose, bounded failure behavior, and disclosed data flow.</p></article><article><span>03</span><h2>Keep the website independent</h2><p>The public product site is statically rendered. It needs no assistant API, database, or runtime secret.</p></article></div>
    <p className="status-footnote">Sarvam AI is among providers to evaluate against official documentation, language coverage, privacy terms, latency, and cost. No partnership, integration, or endorsement is implied.</p>
  </div>;
}
