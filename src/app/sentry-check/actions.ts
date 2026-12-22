"use server";

// [임시] Sentry 서버 에러 수집 확인용. 일부러 던진다.
export async function throwServerError(): Promise<never> {
  throw new Error("[sentry-check] 서버 액션 에러");
}
