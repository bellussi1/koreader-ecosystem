import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const mainProcessSource = readFileSync(new URL("./index.ts", import.meta.url), "utf8");

describe("Squirrel Start Menu shortcut icon", () => {
  it("passes the shortcut icon option when creating or updating the shortcut", () => {
    expect(mainProcessSource).toMatch(
      /updateArguments = \["--createShortcut", executableName, "--icon", iconPath\]/,
    );
  });
});

it("keeps sources and dependencies outside the packaged renderer", async () => {
  const { default: config } = await import("../../forge.config");
  const ignore = config.packagerConfig?.ignore;
  if (typeof ignore !== "function") throw Error("Missing package filter");
  for (const path of ["/src", "/node_modules", "/.vite/credentials", "/.vite/metadata.db"]) {
    expect(ignore(path)).toBe(true);
  }
  expect(ignore("/.vite/build/main.cjs")).toBe(false);
  expect(ignore("/.vite/renderer/main_window/index.html")).toBe(false);
});

it("requires renderer IPC for the packaged smoke test and blocks user operations", () => {
  expect(mainProcessSource).toContain('operation !== "system.status"');
  expect(mainProcessSource).toContain("window.reading.app.status()");
});
