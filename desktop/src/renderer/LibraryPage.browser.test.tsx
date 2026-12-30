import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import type { CalibreBook } from "../shared/contracts";
import { LibraryPage } from "./LibraryPage";
import "./app.css";

afterEach(cleanup);

function book(coverUrl?: string): CalibreBook {
  return {
    book_id: 2,
    uuid: "broken-cover-book",
    title: "Broken Cover Book",
    authors: ["An Author"],
    identifiers: {},
    custom_values: {},
    ...(coverUrl ? { cover_url: coverUrl } : {}),
  };
}

async function expectPlaceholderFitsCard(number: string, title: string) {
  const card = screen.getByRole("listitem", { name: title });
  const placeholder = card.querySelector<HTMLDivElement>(".book-card-cover-placeholder");
  expect(placeholder).toBeTruthy();

  const numberLabel = within(placeholder!).getByText(number);
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

  const cardRect = card.getBoundingClientRect();
  const coverRect = placeholder!.getBoundingClientRect();
  const numberRect = numberLabel.getBoundingClientRect();
  const tolerance = 0.5;

  expect(coverRect.width).toBeGreaterThan(0);
  expect(coverRect.height).toBeGreaterThan(0);
  expect(coverRect.left).toBeGreaterThanOrEqual(cardRect.left - tolerance);
  expect(coverRect.right).toBeLessThanOrEqual(cardRect.right + tolerance);
  expect(coverRect.top).toBeGreaterThanOrEqual(cardRect.top - tolerance);
  expect(coverRect.bottom).toBeLessThanOrEqual(cardRect.bottom + tolerance);
  expect(numberRect.left).toBeGreaterThanOrEqual(coverRect.left - tolerance);
  expect(numberRect.right).toBeLessThanOrEqual(coverRect.right + tolerance);
  expect(numberRect.top).toBeGreaterThanOrEqual(coverRect.top - tolerance);
  expect(numberRect.bottom).toBeLessThanOrEqual(coverRect.bottom + tolerance);
  expect(placeholder!.scrollWidth).toBeLessThanOrEqual(placeholder!.clientWidth);
  expect(placeholder!.scrollHeight).toBeLessThanOrEqual(placeholder!.clientHeight);
}

function expectKeyboardFocus(control: HTMLElement, ring = control) {
  expect(document.activeElement).toBe(control);
  const style = getComputedStyle(ring);
  expect(style.outlineStyle).not.toBe("none");
  expect(parseFloat(style.outlineWidth)).toBeGreaterThan(0);
}

function expectFullHitTarget(control: HTMLElement, surface = control) {
  const rect = surface.getBoundingClientRect();
  for (const x of [rect.left + 4, rect.right - 4]) {
    expect(document.elementFromPoint(x, rect.top + rect.height / 2)).toBe(control);
  }
}

describe("LibraryPage keyboard access", () => {
  it("toggles the Hardcover edition filter with Space", async () => {
    render(<LibraryPage language="en" books={[]} status="ready" />, { reactStrictMode: true });
    screen.getByRole("tab", { name: /Want to read/ }).focus();
    await userEvent.keyboard("{Enter}");
    screen.getByLabelText("Open shelf filters").focus();
    await userEvent.keyboard("{Enter}{Tab}{Tab}");
    const digital = screen.getByRole("checkbox", { name: "eBook / Kindle only" });
    expectKeyboardFocus(digital);
    await userEvent.keyboard(" ");
    expect(screen.getByRole("checkbox", { name: "eBook / Kindle only", checked: false })).toBe(digital);
  });

  for (const labels of [
    {
      language: "en", sort: "Sort shelf", author: "Author", filters: "Open shelf filters",
      ascending: "Ascending order; reverse order", descending: "Descending order; reverse order",
      format: "Format", clear: "Clear",
    },
    {
      language: "pt-BR", sort: "Ordenar estante", author: "Autor", filters: "Abrir filtros da estante",
      ascending: "Ordem crescente; inverter ordem", descending: "Ordem decrescente; inverter ordem",
      format: "Formato", clear: "Limpar",
    },
  ] as const) {
    it(`sorts by author and reverses direction with the keyboard (${labels.language})`, async () => {
      render(<LibraryPage language={labels.language} books={[book()]} status="ready" />);
      const sort = screen.getByRole("combobox", { name: labels.sort });
      const reverse = screen.getByRole("button", { name: labels.ascending });
      reverse.focus();
      await userEvent.keyboard("{Shift>}{Tab}{/Shift}");
      expectKeyboardFocus(sort, sort.parentElement!);
      expectFullHitTarget(sort, sort.parentElement!);

      await userEvent.keyboard("{ArrowDown}");
      expect(screen.getByRole("option", { name: labels.author, selected: true })).toBeTruthy();
      await userEvent.keyboard("{Tab}");
      expectKeyboardFocus(reverse);
      await userEvent.keyboard(" ");
      expect(screen.getByRole("button", { name: labels.descending })).toBe(reverse);
    });

    it(`keeps filters in view and returns focus after clearing (${labels.language})`, async () => {
      const books = [
        { ...book(), title: "West", formats: ["EPUB"] },
        { ...book(), book_id: 3, uuid: "east", title: "East", formats: ["PDF"] },
      ];
      render(<LibraryPage language={labels.language} books={books} status="ready" />, { reactStrictMode: true });
      const filters = screen.getByLabelText(labels.filters);
      screen.getByRole("button", { name: labels.ascending }).focus();
      await userEvent.keyboard("{Tab}");
      expectKeyboardFocus(filters);
      expectFullHitTarget(filters);
      await userEvent.keyboard("{Enter}{Tab}");

      const format = screen.getByRole("combobox", { name: labels.format });
      expectKeyboardFocus(format);
      const rect = format.getBoundingClientRect();
      expect(rect.left).toBeGreaterThanOrEqual(0);
      expect(rect.right).toBeLessThanOrEqual(window.innerWidth);

      await userEvent.keyboard("{ArrowDown}");
      expect(screen.getByRole("listitem", { name: "West" })).toBeTruthy();
      expect(screen.queryByRole("listitem", { name: "East" })).toBeNull();
      await userEvent.keyboard("{ArrowDown}");
      expect(screen.getByRole("listitem", { name: "East" })).toBeTruthy();
      expect(screen.queryByRole("listitem", { name: "West" })).toBeNull();
      await userEvent.keyboard("{Shift>}{Tab}{/Shift}");
      expectKeyboardFocus(screen.getByRole("button", { name: labels.clear }));
      await userEvent.keyboard("{Enter}");
      expect(format.checkVisibility()).toBe(false);
      expectKeyboardFocus(filters);
      expect(screen.getByRole("listitem", { name: "West" })).toBeTruthy();
    });
  }
});

describe("LibraryPage cover placeholder browser layout", () => {
  for (const layout of ["cards", "shelf"] as const) {
    it(`contains a missing-cover placeholder in ${layout} layout`, async () => {
      render(<LibraryPage language="en" books={[book()]} status="ready" />);
      if (layout === "shelf") {
        fireEvent.click(screen.getByRole("button", { name: /Switch to covers/ }));
      }

      expect(screen.queryByRole("img")).toBeNull();
      await expectPlaceholderFitsCard("002", "Broken Cover Book");
    });

    it(`contains a failed-image placeholder in ${layout} layout`, async () => {
      render(
        <LibraryPage
          language="en"
          books={[book("https://example.com/broken-cover.jpg")]}
          status="ready"
        />,
      );
      if (layout === "shelf") {
        fireEvent.click(screen.getByRole("button", { name: /Switch to covers/ }));
      }

      fireEvent.error(screen.getByRole("img", { name: "Cover: Broken Cover Book" }));
      expect(screen.queryByRole("img")).toBeNull();
      await expectPlaceholderFitsCard("002", "Broken Cover Book");
    });
  }
});
