import React from "react";
import { createRoot } from "react-dom/client";
import type { CalibreBook, HardcoverBook, ReadingApi } from "./src/shared/contracts";
import { App } from "./src/renderer/App";
import "./src/renderer/app.css";

function cover(design: number, title: string, background: string, accent: string): string {
  const words = title.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    if (`${line} ${word}`.trim().length > 16 && line) {
      lines.push(line);
      line = word;
    } else {
      line = `${line} ${word}`.trim();
    }
  }
  if (line) lines.push(line);
  const titleLines = lines.map((text, index) =>
    `<text x="28" y="${244 + index * 46}" fill="#fff9ed" font-family="Georgia,serif" font-size="30" letter-spacing=".4">${text}</text>`,
  ).join("");
  const motifs = [
    '<circle cx="180" cy="118" r="78"/><path d="M180 18v186M57 118h246" stroke="#fff9ed" stroke-width="2"/>',
    '<path d="M44 146 102 68 179 152 251 54 309 105" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="102" cy="68" r="12"/><circle cx="179" cy="152" r="6"/><circle cx="251" cy="54" r="19"/>',
    '<path d="M180 182Q44 174 57 46Q184 41 180 182M192 182Q184 53 309 46Q324 166 192 182"/>',
    '<path d="M24 177 126 42 220 177ZM145 177 245 73 336 177Z" fill-rule="evenodd"/>',
    '<circle cx="180" cy="103" r="65"/><path d="M23 146q78-42 157 0t157 0M23 167q78-42 157 0t157 0" stroke="#fff9ed" fill="none" stroke-width="4"/>',
    '<path d="M180 30 202 92 280 110 202 128 180 190 158 128 80 110 158 92Z"/>',
  ];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="520" viewBox="0 0 360 520">
    <defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${background}"/><stop offset="1" stop-color="#111827"/></linearGradient></defs>
    <rect width="360" height="520" fill="url(#g)"/>
    <g color="${accent}" fill="currentColor">${motifs[design]}</g>
    <path d="M12 18h336v484H12Z" fill="none" stroke="#f5ead4" stroke-opacity=".35" stroke-width="2"/>
    ${titleLines}
    <text x="28" y="474" fill="#d7d5ce" font-family="Arial,sans-serif" font-size="14" letter-spacing="2">KOReader ECOSYSTEM DEMO</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const covers = [
  cover(0, "The Glass Meridian", "#34445c", "#b98468"),
  cover(1, "A Map of Borrowed Stars", "#1d5271", "#e6a351"),
  cover(2, "The Orchard of Quiet Machines", "#626a53", "#c9925f"),
  cover(3, "Northbound Archive", "#583d56", "#b9a0d0"),
  cover(4, "Tide of Paper Moons", "#265260", "#91c4bf"),
  cover(5, "The Last Lantern Keeper", "#6a4439", "#f0b56d"),
];

const books: CalibreBook[] = [
  { book_id: 301, uuid: "demo-301", title: "The Glass Meridian", authors: ["M. Arden"], identifiers: { isbn: "9780000000301" }, custom_values: {}, cover_url: covers[0], series: "The Meridian Archive", series_index: 1, publisher: "Northstar Press", pubdate: "2025-03-14", languages: ["eng"], tags: ["Science Fiction", "Adventure"], rating: 8, formats: ["EPUB"], size: 1258291 },
  { book_id: 302, uuid: "demo-302", title: "A Map of Borrowed Stars", authors: ["I. Maren"], identifiers: { isbn: "9780000000302" }, custom_values: {}, cover_url: covers[1], series: "The Meridian Archive", series_index: 2, publisher: "Northstar Press", pubdate: "2025-09-02", languages: ["eng"], tags: ["Science Fiction", "Found Family"], rating: 9, formats: ["EPUB"], size: 1481020 },
  { book_id: 303, uuid: "demo-303", title: "The Orchard of Quiet Machines", authors: ["Jo Sen"], identifiers: { isbn: "9780000000303" }, custom_values: {}, cover_url: covers[2], series: null, publisher: "Fern & Finch", pubdate: "2024-06-21", languages: ["por"], tags: ["Ficção científica", "Literatura"], rating: 7, formats: ["EPUB"], size: 940201 },
  { book_id: 304, uuid: "demo-304", title: "Northbound Archive", authors: ["L. Varela"], identifiers: { isbn: "9780000000304" }, custom_values: {}, cover_url: covers[3], series: "Atlas of Elsewhere", series_index: 1, publisher: "Blue Harbor", pubdate: "2023-11-05", languages: ["eng", "por"], tags: ["Fantasy", "Mystery"], rating: 10, formats: ["EPUB"], size: 1675400 },
  { book_id: 305, uuid: "demo-305", title: "Tide of Paper Moons", authors: ["A. Nadir"], identifiers: { isbn: "9780000000305" }, custom_values: {}, cover_url: covers[4], series: null, publisher: "Fern & Finch", pubdate: "2022-08-19", languages: ["por"], tags: ["Fantasia", "Aventura"], rating: 8, formats: ["EPUB"], size: 1038400 },
  { book_id: 306, uuid: "demo-306", title: "The Last Lantern Keeper", authors: ["R. Sol"], identifiers: { isbn: "9780000000306" }, custom_values: {}, cover_url: covers[5], series: "Lantern Coast", series_index: 3, publisher: "Blue Harbor", pubdate: "2021-02-11", languages: ["eng"], tags: ["Fantasy", "Family"], rating: 9, formats: ["EPUB"], size: 1162400 },
];

const hardcoverBooks: HardcoverBook[] = [
  { user_book_id: 501, book_id: 401, title: "The Glass Meridian", authors: ["M. Arden"], status_id: 2, rating: null, edition_id: 4101, edition_pages: 352, reads: [{ id: 1, started_at: "2026-10-08", finished_at: null, progress_pages: 156, edition_id: 4101 }], cover_url: covers[0], edition_format: "eBook" },
  { user_book_id: 502, book_id: 402, title: "A Map of Borrowed Stars", authors: ["I. Maren"], status_id: 1, rating: null, edition_id: 4102, edition_pages: 416, reads: [], cover_url: covers[1], edition_format: "eBook" },
  { user_book_id: 503, book_id: 403, title: "The Orchard of Quiet Machines", authors: ["Jo Sen"], status_id: 3, rating: 4.5, edition_id: 4103, edition_pages: 288, reads: [{ id: 2, started_at: "2026-06-02", finished_at: "2026-06-14", progress_pages: 288, edition_id: 4103 }], cover_url: covers[2], edition_format: "eBook" },
  { user_book_id: 504, book_id: 404, title: "Northbound Archive", authors: ["L. Varela"], status_id: 1, rating: null, edition_id: 4104, edition_pages: 304, reads: [], cover_url: covers[3], edition_format: "eBook" },
];

const demoBridge = {
  app: { status: async () => ({ status: "ready", protocol_version: 1 }) },
  calibre: { list: async () => ({ books, total: books.length }) },
  kindle: { status: async () => ({ connected: true, reason_code: "ready" }) },
  hardcover: {
    status: async () => ({ configured: true, requests_used: 312, request_limit: 1000, requests_remaining: 688, window_seconds: 86400 }),
    list: async () => ({ books: hardcoverBooks, has_more: false }),
  },
  backup: {
    credentials: async () => ({ password_configured: true }),
    list: async () => [
      { id: "demo-snapshot-01", time: "2026-10-24T18:30:00Z", scope: "calibre_only", includes_app_state: true },
      { id: "demo-snapshot-02", time: "2026-10-22T12:10:00Z", scope: "calibre_and_kindle", includes_app_state: true },
    ],
  },
} as unknown as ReadingApi;

Object.defineProperty(window, "reading", { configurable: true, value: demoBridge });
const root = document.getElementById("root");
if (!root) throw new Error("demo_root_missing");
createRoot(root).render(<App />);

const label = document.createElement("div");
label.textContent = navigator.language.startsWith("pt") ? "Pr\u00e9via local \u00b7 dados fict\u00edcios" : "Local preview \u00b7 fictional data";
label.style.cssText = "padding:5px;text-align:center;background:#30241d;color:#ffc29c;font:500 13px var(--sans)";
document.body.prepend(label);
