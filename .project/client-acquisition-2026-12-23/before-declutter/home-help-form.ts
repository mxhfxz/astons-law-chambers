/**
 * Homepage "What do you need help with?" form copy.
 * Options are the user's exact text (2026-12-23). Read-only: change only on an exact new string.
 */
export const homeHelpForm = {
  heading: 'What do you need help with?',
  options: [
    { id: 'arrest', label: 'I’ve been arrested / am at a police station' },
    { id: 'interview', label: 'I’ve been invited to an interview' },
    { id: 'accused', label: 'I’ve been accused of a crime' },
    { id: 'driving', label: 'I’ve been stopped for drink or drug driving' },
    { id: 'court', label: 'I’ve got a court date' },
    { id: 'other', label: 'Something else' },
  ],
  change: 'Change',
  urgent: {
    heading: 'Call us now if you can.',
    body: 'It’s best to speak to us before the police interview.',
    call: 'Call 07922 247 999',
    fallback: 'Can’t call? Leave your number below.',
  },
  contact: {
    heading: 'Who should we call?',
    name: 'Your name',
    phone: 'Phone number',
    details: 'Anything you’d like us to know? (optional)',
    detailsOther: 'Tell us a little about it',
    submit: 'Ask for a call back',
    sending: 'Sending...',
    urgentNote: 'If it’s urgent, call ',
  },
  success: {
    heading: 'Thanks, we’ve got your message.',
    before: 'We’ll call you on ',
    after: '. If anything changes before then, call ',
    legal: 'Sending this doesn’t mean we’re representing you yet.',
  },
  errors: {
    name: 'Please add your name so we know who to ask for.',
    phone: 'That number doesn’t look right. Please check it.',
    details: 'Please keep your message to 750 characters or fewer',
    failed: 'Sorry, that didn’t send. Please try again, or call ',
  },
} as const

export type HelpOption = (typeof homeHelpForm.options)[number]
