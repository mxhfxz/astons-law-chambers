/**
 * Christmas / New Year hours card (Mahfuz, 2026-12-24). Shown under the nav, above the hero,
 * on every page; counts down 10s then dismisses; X to close.
 * Heading = Mahfuz's "Cristmas and new years hours" with spelling corrected (flagged in chat).
 * Body = his approved draft A. 🚩 Operational claim: confirm with Ghulam.
 */
export const holidayNotice = {
  heading: "Christmas and New Year's hours",
  bodyBefore: 'Open over Christmas and New Year. ',
  callLabel: 'Call 07922 247 999',
  closeLabel: 'Close',
  // Auto-dismiss: 10s, set in CSS (.holiday-notice__timer animation), paused on hover/focus.
  /** Last moment it shows: end of 2 January 2027, London time. */
  showUntil: '2027-01-02T23:59:59Z',
  storageKey: 'astons-holiday-notice-dismissed',
} as const
