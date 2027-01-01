import { describe, expect, it } from "vitest";
import { createAjrakTheme, theme } from "../src";

describe("motion", () => {
  it("follows the system's reduced-motion setting", () => {
    expect(theme.motion.reducedMotion).toBe("system");
    expect(createAjrakTheme().motion.reducedMotion).toBe("system");
  });

  it("can be overridden", () => {
    expect(createAjrakTheme({ motion: { reducedMotion: "never" } }).motion.reducedMotion).toBe(
      "never",
    );
  });
});
