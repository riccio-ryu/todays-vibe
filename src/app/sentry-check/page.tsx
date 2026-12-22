// [임시] Sentry 연결 확인용 페이지. Vercel preview에서 확인한 뒤 master 반영 전에 폴더째 삭제한다.
import type { Metadata } from "next";
import SentryCheckButtons from "./SentryCheckButtons";

export const metadata: Metadata = {
  title: "Sentry 확인",
  robots: { index: false, follow: false },
};

export default function SentryCheckPage() {
  return (
    <main className="mx-auto max-w-md p-8 text-white">
      <h1 className="mb-6 text-xl font-bold">Sentry 연결 확인 (임시)</h1>
      <SentryCheckButtons />
    </main>
  );
}
