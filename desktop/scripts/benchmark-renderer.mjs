/* global window, location, document, performance, Event */
import { Buffer } from "node:buffer";
import { URL, fileURLToPath } from "node:url";
import { build } from "vite";
import { chromium } from "playwright";
import { log } from "node:console";

// Production renderer with synthetic IPC responses, served entirely in memory.
const root = fileURLToPath(new URL("../", import.meta.url));
const { output } = await build({
  root, configFile: root + "vite.renderer.config.ts", logLevel: "error", build: { write: false },
});
const browser = await chromium.launch({ channel: "msedge" });
try {
  const page = await browser.newPage({ locale: "pt-BR" });
  await page.route("**/*", route => {
    const path = new URL(route.request().url()).pathname.slice(1) || "index.html";
    const file = output.find(item => item.fileName === path);
    if (!file) return route.abort();
    const types = { js: "text/javascript", css: "text/css", html: "text/html", woff2: "font/woff2" };
    return route.fulfill({ body: Buffer.from(file.code ?? file.source), contentType: types[path.split(".").at(-1)] });
  });
  await page.addInitScript(() => {
    const n = Number(location.search.slice(1));
    const books = Array.from({ length: n }, (_, i) => ({
      book_id: i + 1, title: "Livro " + (1 + ((i * 7919) % n)), authors: ["Autor " + i],
      formats: ["EPUB"], tags: [i % 2 ? "A" : "B"], uuid: "test-" + i, identifiers: {}, custom_values: {},
    }));
    window.reading = {
      app: { status: async () => ({ status: "ready", protocol_version: 1 }) },
      calibre: { list: async () => ({ books, total: n }) },
      hardcover: { status: async () => ({ configured: false }) },
      kindle: { status: async () => ({ connected: false, reason_code: "device_not_found" }) },
      backup: { automationStatus: async () => ({ backup_on_kindle_connect: false }) },
      platformCsv: {},
    };
  });

  await page.goto("http://localhost/?100");
  await page.waitForSelector(".book-grid");
  for (const [width, height] of [[1280, 720], [1920, 1080], [2560, 1440]]) {
    for (const scale of [1, 1.25, 1.5]) {
      // Equivalent CSS viewport. This does not exercise native Windows scaling.
      await page.setViewportSize({ width: Math.round(width / scale), height: Math.round(height / scale) });
      await page.evaluate(() => document.fonts.ready);
      if (await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) {
        throw Error("Horizontal overflow at " + [width, height, scale].join("/"));
      }
    }
  }
  await page.setViewportSize({ width: 1280, height: 720 });
  for (const n of [100, 1000, 10000, 50000]) {
    await page.goto("http://localhost/?" + n);
    await page.waitForSelector(".book-grid", { timeout: 45000 });
    await page.evaluate(() => document.fonts.ready);
    const result = await page.evaluate(() => {
      function measure(el, type, values, expected) {
        const times = [];
        for (let i = 0; i < 11; i++) {
          const start = performance.now();
          Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value").set.call(el, values[i % 2]);
          el.dispatchEvent(new Event(type, { bubbles: true }));
          void el.offsetWidth;
          if (i) times.push(performance.now() - start);
          const count = document.querySelector(".catalog-count").textContent;
          if (!count.startsWith(expected.toLocaleString("pt-BR") + " ")) throw Error("Wrong count: " + count);
        }
        times.sort((a, b) => a - b);
        return { medianMs: (times[4] + times[5]) / 2, p95Ms: times[9] };
      }
      const size = Number(location.search.slice(1));
      const search = measure(document.querySelector("input[type=search]"), "input", ["autor", "livro"], size);
      document.querySelector(".toolbar-filter").open = true;
      const tag = document.querySelector(".filter-fields label:last-child select");
      const filter = measure(tag, "change", ["A", "B"], size / 2);
      return { search, filter };
    });
    log(n, result);
  }
} finally {
  await browser.close();
}
