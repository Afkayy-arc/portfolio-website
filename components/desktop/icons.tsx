import type { AppId } from "@/constants/data";

const glyphs: Record<AppId, [background: string, glyph: React.ReactNode]> = {
  about: ["#0b5cad", <><path d="M13 12h22v5H13zM13 21h22v3H13zM13 28h15v3H13z"/></>],
  talkvane: ["#0f6b5c", <><path d="M10 20h4v8h-4zM17 14h4v20h-4zM24 18h4v12h-4zM31 10h4v28h-4z"/></>],
  tickly: ["#1c3fd7", <><path d="M9 16h30v5a3.5 3.5 0 0 0 0 7v5H9v-5a3.5 3.5 0 0 0 0-7z"/></>],
  tapreview: ["#2a211a", <><path fill="#ffc531" d="m24 9 4.6 9.6 10.4 1.4-7.6 7.3 1.9 10.4L24 32.6l-9.3 5.1 1.9-10.4L9 20l10.4-1.4z"/></>],
  clinic: ["#d9f1ee", <><path fill="#17877b" d="M16 9c-5 0-7 4-6 9 1 4 2 6 3 13 .6 5 4 6 5 1 1-4 2-7 6-7s5 3 6 7c1 5 4.400 4 5-1 1-7 2-9 3-13 1-5-1-9-6-9-4 0-5 2-8 2s-4-2-8-2z"/></>],
  projects: ["#ffc531", <><path fill="#a86a00" d="M8 13h12l4 4h16v5H8z"/><path fill="#fff3cf" d="M8 20h32v16H8z"/></>],
  experience: ["#5b2a86", <><path d="M18 15v-4h12v4h9v20H9V15zm3 0h6v-1h-6z"/></>],
  cv: ["#c4314b", <><path d="M14 8h14l8 8v24H14zm5 14v3h12v-3zm0 7v3h12v-3z"/></>],
  calendar: ["#17795e", <><path d="M9 12h5V8h4v4h12V8h4v4h5v7H9zM9 22h30v17H9zm5 4v4h5v-4zm8 0v4h5v-4z"/></>],
  terminal: ["#11151c", <><path d="m11 15 9 9-9 9-3-3 6-6-6-6zM22 31h17v4H22z"/></>],
  ticket: ["#1c3fd7", <><path fill="#ffc531" d="M9 16h30v5a3.5 3.5 0 0 0 0 7v5H9v-5a3.5 3.5 0 0 0 0-7z"/></>],
  contact: ["#2487d8", <><path d="M8 14h32L24 26zM8 18l16 12 16-12v17H8z"/></>],
};

export function AppIcon({ id }: { id: AppId }) {
  const [background, glyph] = glyphs[id];
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="10" fill={background} />
      <g fill="#fff">{glyph}</g>
    </svg>
  );
}
