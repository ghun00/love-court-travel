import { useId } from "react";

/**
 * 출발 확정 도장 — 홈 트립 카드 사진·상세 대표 영역 위
 * - 거친 테두리의 원(브랜드 오렌지) + 흰색 두 줄 "출발 / 확정"
 * - 테두리 거칠기는 SVG 노이즈 필터로 표현 (이미지 파일 없음)
 * - 크기·위치는 감싸는 쪽 CSS(.lc-stamp 수정자)로 조절
 */
export function ConfirmedStamp({ className = "" }: { className?: string }) {
  const rough = `lc-stamp-rough-${useId().replace(/:/g, "")}`;
  return (
    <span className={`lc-stamp ${className}`} role="img" aria-label="출발 확정">
      <svg viewBox="0 0 120 120" aria-hidden>
        <defs>
          <filter id={rough} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.12" numOctaves="2" seed="7" />
            <feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        <circle cx="60" cy="60" r="54" className="lc-stamp__bg" filter={`url(#${rough})`} />
        <text x="60" y="56" className="lc-stamp__main">출발</text>
        <text x="60" y="88" className="lc-stamp__main">확정</text>
      </svg>
    </span>
  );
}
