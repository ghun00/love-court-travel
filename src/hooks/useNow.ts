import { useEffect, useState } from "react";

/**
 * 현재 시각 (ms) — 기간 한정 할인 자동 전환용
 * - 첫 렌더는 빌드 시각: 프리렌더 HTML과 하이드레이션 결과가 어긋나지 않게
 * - 마운트 직후 실제 시각으로 바뀜 → 재배포 없이도 할인 마감 후엔 정가로 보임
 */
export function useNow(): number {
  const [now, setNow] = useState<number>(__BUILD_TIME__);
  useEffect(() => setNow(Date.now()), []);
  return now;
}
