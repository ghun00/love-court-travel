import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    // 빌드 시각 — 프리렌더 HTML과 첫 화면(하이드레이션)이 같은 금액을 그리도록 기준 시각으로 사용 (src/hooks/useNow.ts)
    __BUILD_TIME__: JSON.stringify(Date.now()),
  },
});
