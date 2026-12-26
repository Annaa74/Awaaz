import Link from 'next/link';
import { CallDemo } from '@/components/call-demo';
import { Waveform } from '@/components/brand';
import { AppPreview } from '@/components/app-preview';
import { callFlow, plannedFeatures } from '@/lib/site';

export default function HomePage() {
  return <>
    <section className="fonting-hero" aria-labelledby="hero-title">
      <div className="fonting-wrap">
        <div className="hero-stack">
          <p className="hero-for">Voice assistant for Android.<span className="hide-phone"><br />Made for Hindi, Hinglish, and everyday Indian speech.</span></p>
          <h1 id="hero-title">A voice that knows your way.</h1>
          <div className="hero-cta">
            <div className="actions"><Link className="fonting-button" href="/experience/">Explore the experience <span aria-hidden="true">→</span></Link></div>
            <p className="hero-note">Local-first. <Link href="/technology/">Learn how it works.</Link></p>
            <Link className="text-link hero-iphone-link" href="/roadmap/">First assistant milestone <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <ul className="specimen-strip" aria-hidden="true">
          <li className="strip-tile strip-hindi"><span>आ</span><small>हिन्दी</small></li>
          <li className="strip-tile strip-call"><span>☎</span><small>Call</small></li>
          <li className="strip-tile strip-mixed"><span>&amp;</span><small>Hinglish</small></li>
          <li className="strip-tile strip-local"><span>⌂</span><small>Local</small></li>
          <li className="strip-tile strip-confirm"><span>{'{ }'}</span><small>Confirm</small></li>
          <li className="strip-tile strip-android"><span>Aa</span><small>Android</small></li>
        </ul>
      </div>
    </section>

    <section className="fonting-section" aria-labelledby="local-title">
      <div className="fonting-wrap fonting-section-inner">
        <header className="fonting-section-head">
          <h2 id="local-title">The phone handles what matters.</h2>
          <div className="fonting-section-side">
            <p>Contact matching, confirmation, and Android actions stay on the device wherever practical. A remote provider is used only when it adds something the phone cannot do.</p>
            <Link className="text-link" href="/technology/">Read the architecture <span aria-hidden="true">↓</span></Link>
          </div>
        </header>
        <div className="fonting-plate awaaz-product-plate">
          <div className="product-window">
            <div className="product-window-top"><span className="window-dots"><i /><i /><i /></span><span>Awaaz voice session</span><span>Local</span></div>
            <div className="product-request"><span className="request-orb"><Waveform decorative /></span><div><small>Listening</small><b>Betu ko call kar do</b></div></div>
            <div className="product-steps"><span className="is-active"><i>1</i>Understand</span><span><i>2</i>Find contact</span><span><i>3</i>Confirm</span><span><i>4</i>Hand off</span></div>
          </div>
        </div>
      </div>
    </section>

    <section className="fonting-section" id="experience" aria-labelledby="experience-title">
      <div className="fonting-wrap fonting-section-inner">
        <header className="fonting-section-head">
          <h2 id="experience-title">One request. Every step clear.</h2>
          <div className="fonting-section-side"><p>Try the illustrated call flow. Awaaz does not access a microphone or contacts on this page and never places a call.</p><Link className="text-link" href="/experience/">Open the experience <span aria-hidden="true">→</span></Link></div>
        </header>
        <CallDemo />
      </div>
    </section>

    <section className="fonting-section" aria-labelledby="flow-title">
      <div className="fonting-wrap fonting-section-inner">
        <header className="fonting-section-head"><h2 id="flow-title">A careful flow, from voice to action.</h2></header>
        <div className="fonting-feature-grid">{callFlow.map((item, index) => <article className="fonting-feature-card" key={item.title}><span className="feature-number">0{index + 1}</span><span className="feature-glyph" aria-hidden="true">{item.icon}</span><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div>
      </div>
    </section>

    <section className="fonting-section fonting-roadmap-section" aria-labelledby="status-title">
      <div className="fonting-wrap fonting-section-inner project-status-layout">
        <div className="project-status-copy">
          <p className="fonting-label">Awaaz / Current status</p>
          <h2 id="status-title">A working assistant, built one milestone at a time.</h2>
          <p className="project-status-intro">The website and project foundation are implemented and deployed. The Android app has a working foreground prototype, but the full hands-free “Hey Awaaz” experience is not yet verified.</p>

          <div className="project-status-facts">
            <article>
              <span className="project-status-eyebrow">Website · live</span>
              <h3>Returning HTTP 200</h3>
              <p>The warm brand direction and product foundation are live on GitHub Pages.</p>
              <a href="https://annaa74.github.io/Awaaz/">Open Awaaz <span aria-hidden="true">↗</span></a>
            </article>
            <article>
              <span className="project-status-eyebrow">Android · in development</span>
              <h3>Foreground prototype</h3>
              <p>Tap-to-start speech, request parsing, local contact lookup, confirmation, and Android dialer handoff.</p>
            </article>
            <article className="project-status-validation">
              <span className="project-status-eyebrow">API 35 emulator · passed</span>
              <h3>Three UI tests</h3>
              <p>Unit tests, lint/build, and three emulator UI tests passed. These checks do not validate real-world speech or calling.</p>
            </article>
          </div>

          <div className="project-status-caveat">
            <strong>Not yet verified</strong>
            <p>Real speech recognition, contact matching and calling on a physical phone, and wake-word listening remain open. The main validation gap is real-device and real-speech testing.</p>
          </div>

          <p className="project-status-planning"><strong>Planning:</strong> Product and architecture planning are in place to continue implementation. The Android foundation, brand/docs, and CI correction are merged into <code>main</code>; production CI and the Pages deploy passed.</p>

          <nav className="project-status-links" aria-label="Project and validation links">
            <a href="https://github.com/Annaa74/Awaaz">Public repository <span aria-hidden="true">↗</span></a>
            <a href="https://github.com/Annaa74/Awaaz/actions/runs/51619221742">Android emulator CI <span aria-hidden="true">↗</span></a>
            <a href="https://github.com/Annaa74/Awaaz/actions/runs/51625210461">Latest Pages deployment <span aria-hidden="true">↗</span></a>
            <a href="https://github.com/Annaa74/Awaaz/blob/main/evaluation/demo/interaction-demo.webm">Website demo video <span aria-hidden="true">↗</span></a>
          </nav>
        </div>

        <AppPreview />
      </div>
    </section>

    <section className="fonting-section" aria-labelledby="principles-title">
      <div className="fonting-wrap fonting-section-inner">
        <header className="fonting-section-head"><h2 id="principles-title">Built to be understood.</h2><div className="fonting-section-side"><p>Every screen should show what is happening, what is uncertain, and what the person can do next.</p></div></header>
        <div className="fonting-detail-grid">{plannedFeatures.map((feature) => <article key={feature.number}><span>{feature.number}</span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div>
      </div>
    </section>
  </>;
}
