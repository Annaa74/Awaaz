import type { Metadata } from 'next';
import { PageIntro } from '@/components/page-intro';
import { milestones } from '@/lib/site';

export const metadata: Metadata = { title: 'Roadmap' };

export default function RoadmapPage() {
  return <div className="page-wrap inner-page">
    <PageIntro eyebrow="THE ROAD AHEAD" title={<>One careful step<br /><em>at a time.</em></>}>Awaaz is being developed in milestones. This roadmap describes intended work, not delivery dates or a promise that a feature is already available.</PageIntro>
    <section className="roadmap-list" aria-label="Awaaz development roadmap">{milestones.map((item, index) => <article className={`roadmap-item${index < 2 ? ' roadmap-active' : ''}`} key={item.name}><div className="roadmap-marker"><span>{index < 2 ? '✓' : `0${index + 1}`}</span></div><div className="roadmap-content"><div className="roadmap-title-row"><h2>{item.name}</h2><span className={`roadmap-state${index < 2 ? ' state-active' : ''}`}>{item.state}</span></div><p>{item.text}</p></div></article>)}</section>
    <aside className="roadmap-note"><span aria-hidden="true">✳</span><p><b>Not on the roadmap yet:</b> messaging, reminders, navigation, settings control, and always-on wake word. These remain future possibilities pending feasibility and product review.</p></aside>
  </div>;
}
