"""Time KOReader preview assembly (predecoded inputs) and local SQLite imports."""

import argparse
import math
from datetime import UTC, datetime
from pathlib import Path
from statistics import median
from tempfile import TemporaryDirectory
from time import perf_counter
from unittest.mock import patch

from koreader_ecosystem import koreader_reading_history as history
from koreader_ecosystem.application_state import ApplicationState
from koreader_ecosystem.manifest import ManifestEntry
from koreader_ecosystem.reading_history_state import KoreaderReadingHistoryStore


def measure(size: int, runs: int) -> None:
    ids = range(1, size + 1)
    observed = datetime(2026, 1, 1, tzinfo=UTC)
    books = tuple(
        history.ReadingBook(
            i, str(i), "Author", 0, observed, 0, 100, None, "eng", f"{i:032x}", 1, 1
        )
        for i in ids
    )
    sidecars = tuple(
        history.ReadingSidecar(
            f"{i:064x}", f"{i:064x}", i, 0.01, "reading", None, None, None, (), ()
        )
        for i in ids
    )
    timings: dict[str, list[float]] = {"preview": [], "import": [], "replay": []}
    with TemporaryDirectory() as directory:
        root = Path(directory)
        entries = {str(i): ManifestEntry(str(i), "file", 1, f"{i:064x}", None) for i in ids}
        sources = history._StageSources(
            root / "statistics.sqlite3", tuple(root / key for key in entries), entries
        )
        with (
            patch.object(history, "_scan_stage", lambda _: (root, (), sources)),
            patch.object(history, "_read_database", lambda *_: (books, ())),
            patch.object(history, "_parse_sidecar", lambda path, *_: sidecars[int(path.name) - 1]),
        ):
            for run in range(runs):
                store = KoreaderReadingHistoryStore(ApplicationState(root / f"{run}.sqlite3"))
                start = perf_counter()
                preview = history.preview_reading_history(root, observed_at=observed)
                assembled = perf_counter()
                batch = store.stage_preview(preview)
                store.confirm_import(batch.import_id, batch.source_digest)
                imported = perf_counter()
                replay = store.stage_preview(preview)
                done = perf_counter()
                assert replay.status == "applied" and replay.record_count == 2 * size
                assert all(
                    book.sidecar_ids == (f"{book.koreader_book_id:064x}",) for book in preview.books
                )
                timings["preview"].append((assembled - start) * 1000)
                timings["import"].append((imported - assembled) * 1000)
                timings["replay"].append((done - imported) * 1000)
    for operation, samples in timings.items():
        print(
            size,
            operation,
            f"{median(samples):.2f}",
            f"{sorted(samples)[math.ceil(0.95 * runs) - 1]:.2f}",
            flush=True,
        )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--runs", type=int, default=3)
    parser.add_argument("--sizes", nargs="+", type=int, default=[100, 1000, 10000, 50000])
    args = parser.parse_args()
    if min(args.runs, *args.sizes) < 1:
        parser.error("Use positive sample counts and sizes.")
    print("books operation median_ms p95_ms")
    for size in args.sizes:
        measure(size, args.runs)
