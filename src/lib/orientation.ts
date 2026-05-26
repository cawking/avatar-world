/**
 * landscape 잠금 시도.
 * - Android Chrome (fullscreen 안에서): 작동
 * - iOS Safari: 작동 안 함 (Fullscreen API + user gesture 필수, PWA 환경 불가)
 *   → iOS는 CSS `@media (orientation: portrait)` 오버레이가 실질적 가이드
 * 따라서 이 함수는 "best-effort". 실패는 정상이고 try/catch가 처리.
 */
export async function lockLandscape(): Promise<void> {
  try {
    const o = screen.orientation as ScreenOrientation & {
      lock?: (orientation: string) => Promise<void>;
    };
    if (typeof o.lock === "function") {
      await o.lock("landscape");
    }
  } catch {
    // Safari iOS doesn't support orientation.lock; CSS fallback handles it.
  }
}

export function isPortrait(): boolean {
  return window.matchMedia("(orientation: portrait)").matches;
}
