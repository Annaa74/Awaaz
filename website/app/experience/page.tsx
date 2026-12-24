import type { Metadata } from 'next';
import { CallDemo } from '@/components/call-demo';
import { PageIntro } from '@/components/page-intro';
import { callFlow } from '@/lib/site';

export const metadata: Metadata = { title: 'The experience' };

export default function ExperiencePage() {
  return <div className="page-wrap inner-page">
    <PageIntro eyebrow="THE EXPERIENCE" title={<>A conversation that<br /><em>gets somewhere.</em></>}>Awaaz is being designed to carry one simple request all the way through: understand what you mean, keep you in control, and hand off to Android clearly.</PageIntro>
    <CallDemo />
    <section className="inner-section"><div className="section-heading compact-heading"><div><p className="eyebrow"><span /> THE PROPOSED FLOW</p><h2>Six steps.<br /><em>One connected moment.</em></h2></div><p>This is a product concept, not a recording of a working assistant. The website demo does not use your microphone, contacts, or phone.</p></div><div className="experience-list">{callFlow.map((item, index) => <article key={item.title}><span className="experience-number">0{index + 1}</span><div><h3>{item.title}</h3><p>{item.detail}</p></div><span className="experience-symbol" aria-hidden="true">{item.icon}</span></article>)}</div></section>
  </div>;
}
