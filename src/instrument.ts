import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: 'https://d2d6d43ebdb323ce75402dcef59871f5@o451263076734721.ingest.de.sentry.io/4512630767353936',
  environment: import.meta.env.MODE,
  tracesSampleRate: 0.2,
  replaysSessionSampleRate: 0,
  replaysOnErrorSampleRate: 1.0,
});
