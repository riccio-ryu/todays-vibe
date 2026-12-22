// This file configures the initialization of Sentry for edge features (middleware, edge routes, and so on).
// The config you add here will be used whenever one of the edge features is loaded.
// Note that this config is unrelated to the Vercel Edge Runtime and is also required when running locally.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://15819d9fecec2312be6e3bd045e9dfe9@o4512616963768320.ingest.us.sentry.io/4512644198039552",

  // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
  // 요청의 10%만 성능 기록 (무료 플랜 사용량)
  tracesSampleRate: 0.1,

  // environment는 일부러 안 넣는다. SDK가 SENTRY_ENVIRONMENT → (NEXT_PUBLIC_)VERCEL_TARGET_ENV·VERCEL_ENV → NODE_ENV 순서로 정한다.
  // NODE_ENV를 직접 넣으면 Vercel preview도 production으로 찍힌다(preview의 NODE_ENV도 production).

  // Turns off collection of data that could identify users. Adjust per category:
  // https://docs.sentry.io/platforms/javascript/configuration/options/#dataCollection
  dataCollection: {
    userInfo: false,
    graphQL: { document: false, variables: false },
    genAI: { inputs: false, outputs: false },
    databaseQueryData: false,
    queues: false,
    httpBodies: [],
    httpHeaders: { deny: ["forwarded", "-ip", "remote-", "via", "-user"] },
    cookies: { deny: ["forwarded", "-ip", "remote-", "via", "-user"] },
    urlQueryParams: { deny: ["forwarded", "-ip", "remote-", "via", "-user"] },
  },
});
