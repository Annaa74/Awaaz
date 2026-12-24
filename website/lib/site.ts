export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/experience/', label: 'Experience' },
  { href: '/features/', label: 'Features' },
  { href: '/languages/', label: 'Languages' },
  { href: '/technology/', label: 'Technology' },
  { href: '/about/', label: 'About' },
  { href: '/roadmap/', label: 'Roadmap' },
];

export const productStatus = {
  label: 'In development',
  note: 'Awaaz is being built. The assistant is not available to download yet.',
};

export const callFlow = [
  { title: 'Wake phrase', detail: '“Hey Awaaz” starts the intended interaction.', icon: '◌' },
  { title: 'Understand', detail: 'Recognize “Betu ko call kar do” and the call intent.', icon: '⌁' },
  { title: 'Find contact', detail: 'Match Betu on-device, with permission.', icon: '◎' },
  { title: 'Confirm', detail: 'Give the person a chance to review or cancel.', icon: '✓' },
  { title: 'Android handoff', detail: 'Use Android’s calling flow after confirmation.', icon: '↗' },
  { title: 'Respond', detail: 'Say what happened, based on the real outcome.', icon: '〰' },
];

export const plannedFeatures = [
  { number: '01', title: 'Natural voice', text: 'A conversational path designed around Hindi, Hinglish, and Indian language speech.' },
  { number: '02', title: 'Local by default', text: 'Contacts and device actions belong on the phone wherever Android allows.' },
  { number: '03', title: 'Clear consent', text: 'Permissions, confirmation, and cancellation stay visible and understandable.' },
  { number: '04', title: 'Honest feedback', text: 'Awaaz should report the result it can verify, including when an action did not complete.' },
];

export const languages = [
  { name: 'हिन्दी', roman: 'Hindi', status: 'Target language' },
  { name: 'English', roman: 'English', status: 'Target language' },
  { name: 'हिंग्लिश', roman: 'Hinglish', status: 'Target interaction style' },
  { name: 'தமிழ்', roman: 'Tamil', status: 'Future evaluation' },
  { name: 'বাংলা', roman: 'Bangla', status: 'Future evaluation' },
  { name: 'తెలుగు', roman: 'Telugu', status: 'Future evaluation' },
];

export const milestones = [
  { name: 'Product foundation', state: 'In progress', text: 'Product requirements, architecture, privacy boundaries, and initial website.' },
  { name: 'Website', state: 'In development', text: 'A status-accurate public introduction to the product and its design.' },
  { name: 'Android foreground assistant', state: 'Planned', text: 'Permissions, voice session, transcript, intent handling, and native action handoff.' },
  { name: 'Voice-to-action flow', state: 'Planned', text: 'Local contact resolution, confirmation, call flow, spoken response, and recovery.' },
  { name: 'Wake-word feasibility', state: 'Research planned', text: 'Test Android background limits, battery impact, privacy, and device compatibility.' },
  { name: 'Production validation', state: 'Planned', text: 'Physical-device, security, latency, failure, and cost evaluation before release.' },
];
