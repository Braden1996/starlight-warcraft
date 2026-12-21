import type { StarlightWarcraftOptions } from "./index.ts";

const THEME_STYLESHEET = "starlight-warcraft/styles/starlight.css";
const FONT_STYLESHEET = "starlight-warcraft/styles/fonts.css";

export function withThemeFirst(existing: readonly string[] | undefined, options: StarlightWarcraftOptions): string[] {
  const theme = options.fonts === false ? [THEME_STYLESHEET] : [FONT_STYLESHEET, THEME_STYLESHEET];
  const rest = (existing ?? []).filter((path) => !theme.includes(path));
  return [...theme, ...rest];
}
