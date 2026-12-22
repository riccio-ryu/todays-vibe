"use client";

import { throwServerError } from "./actions";

export default function SentryCheckButtons() {
  return (
    <div className="flex flex-col gap-3">
      {/* 브라우저 에러 → window.onerror → tunnel(/DSN 해시 경로) → Sentry */}
      <button
        type="button"
        className="rounded-xl bg-white/10 px-4 py-3"
        onClick={() => {
          throw new Error("[sentry-check] 브라우저 이벤트 핸들러 에러");
        }}
      >
        브라우저 에러 내기
      </button>

      {/* 서버 액션 에러 → instrumentation.ts의 onRequestError → Sentry */}
      <button
        type="button"
        className="rounded-xl bg-white/10 px-4 py-3"
        onClick={async () => {
          try {
            await throwServerError();
          } catch {
            // 서버 쪽 이슈만 보려고 브라우저에서는 삼킨다
          }
        }}
      >
        서버 에러 내기
      </button>
    </div>
  );
}
