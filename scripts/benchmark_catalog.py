"""Measure local catalog work without touching a real library or invoking Calibre."""

from __future__ import annotations

import json
import statistics
import tempfile
import time
from collections.abc import Callable
from pathlib import Path

from koreader_ecosystem import calibre_catalog as catalog
from koreader_ecosystem.calibre_library import _matching_candidates


def measure(label: str, action: Callable[[], object]) -> None:
    samples = []
    for _ in range(7):
        start = time.perf_counter()
        action()
        samples.append((time.perf_counter() - start) * 1000)
    print(f"{label}: {statistics.median(samples):.2f}/{max(samples):.2f}", flush=True)


def benchmark(root: Path, size: int) -> None:
    cover = root / "cover.jpg"
    cover.touch()
    payload = json.dumps(
        [
            {
                "id": i,
                "title": f"Livro {i}",
                "authors": [f"Autora {i % 100}"],
                "identifiers": {"isbn": "9780306406157"} if i == size else {},
                "uuid": f"uuid-{i}",
                "cover": str(cover) if i % 10 == 0 else None,
                "formats": ["EPUB"],
                "tags": ["literatura"],
                "languages": ["por"],
            }
            for i in range(1, size + 1)
        ]
    )
    print(size, flush=True)
    books = catalog._decode_books(payload, (), root)
    measure("decode", lambda: catalog._decode_books(payload, (), root))
    measure("import", lambda: _matching_candidates("Novo", ("Ana",), None, books))

    index_factory = getattr(catalog, "CatalogIndex", lambda data: data)

    def match(index: catalog.CatalogIndex | tuple[catalog.CalibreBook, ...]) -> None:
        for i in range(100):
            sidecar: dict[str, object] = {"stats": {"identifiers": f"calibre:uuid-{size - i}"}}
            assert catalog.match_sidecar("a" * 64, sidecar, index).status == "matched"

    measure("100 UUID", lambda: match(index_factory(books)))
    warm = index_factory(books)
    match(warm)
    measure("100 UUID warm", lambda: match(warm))

    if size == 10_000:

        def full_match() -> None:
            index = getattr(catalog, "CatalogIndex", lambda data: data)(books)
            for i in range(1, size + 1):
                sidecar: dict[str, object] = {"stats": {"identifiers": f"calibre:uuid-{i}"}}
                result = catalog.match_sidecar("a" * 64, sidecar, index)
                assert result.book is not None and result.book.book_id == i

        measure("full UUID batch", full_match)


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as directory:
        for count in (100, 1_000, 10_000, 50_000):
            benchmark(Path(directory), count)
