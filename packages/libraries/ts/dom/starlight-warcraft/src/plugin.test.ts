import { describe, expect, test } from "bun:test";

import { starlightWarcraft } from "./index.ts";
import { withThemeFirst } from "./theme-stylesheets.ts";

describe("withThemeFirst", () => {
  const font = "starlight-warcraft/styles/fonts.css";
  const theme = "starlight-warcraft/styles/starlight.css";

  test("loads the self-hosted Cinzel font before the theme by default", () => {
    expect(withThemeFirst(undefined, {})).toEqual([font, theme]);
  });

  test("leaves the font out when fonts is false", () => {
    expect(withThemeFirst(undefined, { fonts: false })).toEqual([theme]);
  });

  test("puts site overrides after the theme in their original order", () => {
    expect(withThemeFirst(["./site.css", "./print.css"], {})).toEqual([font, theme, "./site.css", "./print.css"]);
  });

  test("moves existing theme styles to the front without duplicating them", () => {
    expect(withThemeFirst(["./site.css", theme, font, theme], {})).toEqual([font, theme, "./site.css"]);
  });

  test("preserves an explicitly supplied font when automatic fonts are off", () => {
    expect(withThemeFirst([font, theme, "./site.css"], { fonts: false })).toEqual([theme, font, "./site.css"]);
  });
});

describe("starlightWarcraft", () => {
  test("is named for Starlight's plugin list", () => {
    expect(starlightWarcraft().name).toBe("starlight-warcraft");
  });

  test("registers only the config:setup hook", () => {
    expect(Object.keys(starlightWarcraft().hooks)).toEqual(["config:setup"]);
  });
});
