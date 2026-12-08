import React from "react";
import * as Sentry from "@sentry/react";
import {
  createRoutesFromChildren,
  matchRoutes,
  useLocation,
  useNavigationType,
} from "react-router-dom";

const isProduction = import.meta.env.PROD;
const apiUrl = import.meta.env.VITE_API_URL;

const tracePropagationTargets = [/^\//];
if (apiUrl) {
  const escaped = apiUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  tracePropagationTargets.push(new RegExp(`^${escaped}`));
}

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.MODE,
  integrations: [
    Sentry.reactRouterBrowserTracingIntegration({
      useEffect: React.useEffect,
      useLocation,
      useNavigationType,
      createRoutesFromChildren,
      matchRoutes,
    }),
    Sentry.replayIntegration(),
  ],
  tracesSampleRate: isProduction ? 0.1 : 1.0,
  tracePropagationTargets,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
});

export default Sentry;
