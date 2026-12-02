import * as Sentry from "@sentry/react";
import {
  getSentryDsn,
  scrubBreadcrumb,
  scrubSentryEvent,
} from "@/lib/sentry-config";

export function initSentry(): void {
  const dsn = getSentryDsn();
  if (!dsn) return;

  Sentry.init({
    dsn,
    enabled: true,
    integrations: [Sentry.browserTracingIntegration()],
    tracesSampleRate: 0.15,
    beforeSend: scrubSentryEvent,
    beforeBreadcrumb: scrubBreadcrumb,
  });
}
