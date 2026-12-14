# Project instructions

- Make atomic commits with one responsibility each. Include the relevant tests with each behavior change and split unrelated changes within shared files.
- Work from the local checkout. Check the version in desktop/package.json and the public remote before describing release parity.
- Electron hosts the React renderer. Keep filesystem access in main, validate the sender and payload, and expose only typed preload methods. Update both JSONL allowlists and exercise the real transport, including fragmented replies. Preserve the 1 MiB line limit.
- Keep domain operations in src/koreader_ecosystem. Use Calibre CLI read-back results. Never infer an edition from a title. Preserve independent KOReader and Hardcover state. Keep Qt in the dev group until remaining recovery and preview workflows have verified replacements.
- Use uv sync --locked --all-groups and npm --prefix desktop ci. Run uv run --locked python -m pytest -m "not live", uv run ruff check ., uv run ruff format --check src tests, uv run --locked python -m mypy and desktop test -- --run, run typecheck, run lint. Use npm --prefix desktop run make and pwsh -File scripts/test-electron-package.ps1 for release checks.
- Benchmark synthetic inputs as described in docs/PERFORMANCE.md. Keep generated data out of Git. Do not expand the packaged renderer beyond Vite output or add another background service without measurements.

- Write user-facing documentation in English and Brazilian Portuguese.
- Git may contain source, infrastructure, and generic defaults only. Never add books, Calibre databases, `.sdr` folders, private exports, logs, personal manifests, tokens, or backups.
- Before a Calibre backup or write, confirm Calibre is closed and `metadata.db` passes `integrity_check`.
- Treat a Kindle as WPD/MTP storage; do not assume a drive letter, SSH, or root access.
- Never delete, rename, or restore over active Kindle or Calibre data without a verified backup and explicit user confirmation.
- Keep ambiguous title matching disabled. Resolve identities by ISBN, Hardcover Book ID, or Hardcover Edition ID.
- Follow test-driven development for behavior changes: first observe the test fail for the expected reason, then implement and verify it passes.
- Run pytest, Ruff, mypy, and the relevant desktop checks before calling a change complete.
- Store secrets only in a protected local credential store; never expose them through arguments, stdout, exceptions, or logs.
- Do not hardcode service credentials. Collect them through the app's masked local flow and document the service's storage limitations.
- Describe real limitations and mark unverified features as pending instead of presenting them as ready.
