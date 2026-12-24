'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { callFlow } from '@/lib/site';
import { Waveform } from '@/components/brand';
import { Button } from '@/components/ui/button';

const stageCopy = [
  { label: 'Ready for the wake phrase', line: '“Hey Awaaz”', detail: 'Illustrative wake-word step' },
  { label: 'Understanding the request', line: '“Betu ko call kar do”', detail: 'Illustrative transcription + call intent · no microphone is used' },
  { label: 'Matching a contact', line: 'Contact lookup would happen on the phone', detail: 'Illustrative only · no contacts are accessed' },
  { label: 'Asking before the handoff', line: '“Betu ko call karoon?”', detail: 'An explicit confirmation belongs in the real flow' },
  { label: 'Android calling flow', line: 'A proposed handoff to Android', detail: 'Demo only · no call was placed' },
  { label: 'Responding with the result', line: '“I’ll tell you what happened.”', detail: 'The real assistant must report the verified outcome. Demo only · no call was placed' },
];

export function CallDemo() {
  const [step, setStep] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const current = stageCopy[step];
  const next = () => setStep((value) => (value + 1) % stageCopy.length);

  return (
    <section className="demo-card" aria-labelledby="demo-title">
      <div className="demo-topline"><span className="demo-tag"><span className="demo-tag-dot" /> INTERACTIVE CONCEPT</span><span className="demo-counter">0{step + 1} <i>/</i> 06</span></div>
      <div className="demo-content">
        <div className="demo-orb-wrap" aria-hidden="true"><div className="orb-orbit orbit-one" /><div className="orb-orbit orbit-two" /><div className="voice-orb"><Waveform /></div><span className="orb-spark spark-one" /><span className="orb-spark spark-two" /></div>
        <div className="demo-stage" aria-live="polite" aria-atomic="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -5 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            >
          <p className="demo-stage-label">{current.label}</p>
          <h2 id="demo-title">{current.line}</h2>
          <p className="demo-stage-detail">{current.detail}</p>
            </motion.div>
          </AnimatePresence>
          <Button variant="ghost" className="demo-next" type="button" onClick={next}>
            {step === stageCopy.length - 1 ? 'Start again' : 'Explore next step'} <span aria-hidden="true">→</span>
          </Button>
        </div>
      </div>
      <div className="demo-progress" role="group" aria-label="Choose an illustrative interaction step">
        {callFlow.map((item, index) => <button key={item.title} type="button" className={`demo-step${step === index ? ' is-current' : ''}${step > index ? ' is-past' : ''}`} onClick={() => setStep(index)} aria-label={`Step ${index + 1}: ${item.title}`} aria-current={step === index ? 'step' : undefined}><span>{item.icon}</span><small>{item.title}</small></button>)}
      </div>
      <p className="demo-disclaimer"><span aria-hidden="true">ⓘ</span> This is a website concept. It does not access your microphone or contacts and cannot place a call.</p>
    </section>
  );
}
