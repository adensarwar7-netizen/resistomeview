/**
 * Interface strings for the tour runtime (`RoviGuide`) and the Demo Mode sheet (`DemoMode`).
 * The tour *narration* is not here: it lives in `src/data/ur/guidance.ts`, because a tour step is
 * curated data, not chrome. These keys are only the controls, labels and announcements that wrap
 * a step. Anything generic already exists under `tour.*` and `demo.*` in the main dictionary and
 * is read from there instead of being duplicated here.
 */
export const tours = {
  /** Character names, shown wherever a guide speaks. */
  rovi: 'Rovi',
  nova: 'Nova',
  /** Bubble caption joining the speaker with the shared `tour.stepOf` string. */
  guideStep: '{guide} · {step}',
  /** Accessible name of the running tour bubble. */
  dialogLabel: '{guide} guide: {tour}',
  /** Accessible name of the paused-tour control. */
  pausedLabel: '{guide} tour paused',
  /** Icon-only pause control needs its own announced purpose. */
  pauseTour: 'Pause tour',
  demo: {
    headline: 'Take a guided tour of ResistomeView',
    close: 'Close Demo Mode',
    guidedDuration: 'About 5 to 7 minutes',
    quickDuration: 'About 2 minutes',
    showcaseDuration: 'About 1 minute 40 seconds',
    isolationDetail: 'Demo Mode runs entirely in this browser on the local demo workspace. It makes no external requests, needs no API key, and cannot read another workspace. Values that are simulated for teaching are labelled as such in the application, and nothing here is a clinical recommendation.',
    novaRunning: 'A Nova tour is already running. Exit it from the tour controls to choose again.',
  },
} as const
