# Contributing

[English](CONTRIBUTING.md) | [Português (Brasil)](CONTRIBUTING.pt-BR.md)

Thank you for your interest in KOReader Ecosystem. The original project code is available under the [MIT License](LICENSE). Third-party software and assets keep their own licenses; see [third-party notices](licenses/THIRD-PARTY-NOTICES.txt).

All participants are expected to follow the [code of conduct](CODE_OF_CONDUCT.md). Browse [good first issues](https://github.com/bellussi1/koreader-ecosystem/labels/good%20first%20issue) for scoped starting points.

## Project principles

- Keep Calibre, KOReader, and Hardcover as distinct sources of truth. Do not silently copy status, edition, dates, ratings, or progress between them.
- Do not match books using an ambiguous title alone. Preserve edition identity and ask for review when a match is uncertain.
- Use documented service APIs and documented device protocols. Do not add scraping or undocumented endpoints as a fallback.
- Keep credentials in the operating system's credential store. Never put tokens, passwords, personal library data, device exports, or backup contents in source code, logs, fixtures, issues, or pull requests.
- Use synthetic fixtures for tests. Never commit ebook files, Calibre databases, KOReader `.sdr` sidecars, personal exports, local manifests, or backup snapshots.
- Hardware validation must be described accurately. A test with mocks is not a physical Kindle test.

## Development environment

The supported desktop target is Windows x64. Install Git, PowerShell 7, Node.js 24 or later with npm, and Python 3.14 with `uv`.

From the repository root:

```powershell
uv sync --all-groups
npm --prefix desktop ci
```

Installing the desktop dependencies also installs the Husky Git hooks. Each commit runs the Python and desktop tests, lint, formatting and type checks against the working tree; keep dependencies installed and fix failures before retrying. Run `npm --prefix desktop run prepare` to reinstall the hooks. The Windows package build and secret scan still run in CI, so a successful hook does not guarantee a successful CI run.

Calibre is required to work with a live Calibre library. A physical Kindle is only needed for device-specific USB/WPD/MTP validation. Tests and development setup must not modify a user's live library or Kindle data.

## Checks

### Offline README checks

After setup, run `uv run --offline --locked pytest tests/unit/test_readme_links.py -q`
from a Git checkout. PackReady parses links and images in both root READMEs.
The tests check relative paths against tracked files and folders, including
exact capitalization. Stage new screenshots first. External URLs, site-root
paths and heading names are skipped. Failures show the file, line and target.
No device, personal library or network access is needed.

Run the checks relevant to your change before opening a pull request:

```powershell
uv run pytest -q
uv run ruff check .
uv run ruff format --check src tests
uv run mypy
npm --prefix desktop test -- --run
npm --prefix desktop run typecheck
npm --prefix desktop run lint
```

GitHub Actions runs three checks on pull requests: **Python checks** runs tests, Ruff, and mypy; **Windows desktop and package** tests the renderer and bridge and builds the Windows package; **Secret scan** scans Git history. A new commit cancels older runs of the same pull request, while pushes, scheduled scans, and manual runs remain independent. The separate **Windows release** workflow runs on version tags and publishes the installer, ZIP, and hashes after its checks pass. It does not cancel an in-progress release.

To investigate a failure, open the failed check in the pull request and expand its failed step. Run the corresponding command above locally. Do not share private library data or credentials in logs or issue comments. Local checks and CI cannot replace tests on a physical Kindle.

To build the Windows desktop package, run:

```powershell
npm --prefix desktop run make
```

See [the release guide](docs/en/releasing.md) for versioning and packaging details.

## Pull requests

- Changes to `main` go through a pull request with the required checks passing and review conversations resolved. Keep your branch up to date; merges use squash.
- The default code owner is listed in [CODEOWNERS](.github/CODEOWNERS). Owner approval is not currently required, but changes involving credentials, backups, Calibre, or device writes deserve careful review.
- Dependabot proposes weekly updates for GitHub Actions, the desktop npm package, and Python's uv lockfile. Each proposal goes through the same checks and review as other changes; updates are not merged automatically.
- Keep each change focused and explain the user-visible behavior, design choice, and any limitation.
- Add or update tests for behavior changes, using synthetic data.
- Update the English and Brazilian Portuguese documentation together when changing supported workflows or user-facing behavior.
- Keep personal paths, usernames, credentials, device identifiers, book data, and local audit details out of the diff.
- Preserve the backup and rollback safeguards around writes to Calibre or a Kindle.
- State which checks ran and distinguish automated checks from physical-device validation.
- Do not bundle generated installers, user data, or unrelated cleanup into a source change.

## Review and merge workflow

1. **Before starting:** Check existing issues and pull requests. For a substantial change, discuss the intended behavior and approach in an issue before investing in implementation. Small corrections can be proposed directly.
2. **Open a focused PR:** Link the issue when applicable, explain the problem and behavior, describe risks and limitations, and record the checks actually run. Use a draft while the change is not ready for review. Never paste secrets or personal reading data.
3. **Review the change:** A maintainer checks the current diff and relevant discussion, confirms the checks for the current revision, and looks for regressions and documentation gaps. Changes involving credentials, backup or restore, Calibre or device writes, releases, and CI permissions need particular attention to failure and recovery paths. Automated review is useful feedback, not a substitute for a human decision.
4. **Address feedback:** Respond in the relevant thread with the fix and commit, a reasoned explanation, or a question. The author should not resolve a thread simply to hide an unresolved disagreement; the reviewer or maintainer confirms the concern is addressed. Re-review material changes and check the latest revision before approval.
5. **Merge:** A maintainer checks that required CI passed, relevant feedback is resolved, and any physical-device or manual validation is honestly recorded. Merge focused changes using squash, then confirm linked issues are closed only when their acceptance criteria are met.

### Writing useful review comments

- Explain the concrete problem, trigger, and consequence; point to the smallest relevant code range and suggest a direction when useful.
- Distinguish a blocking correctness, security, or data-loss issue from a non-blocking suggestion or question. Be respectful, discuss the code rather than the person, and avoid speculative or purely stylistic demands.
- Never include credentials, private vulnerability details, personal library contents, or unredacted logs. Use [private vulnerability reporting](SECURITY.md) for security reports.
- Authors may disagree: explain the trade-off and ask for clarification. Maintainers decide whether the concern is resolved; do not blindly accept automated comments.

### Small-maintainer projects

An independent human review is preferred, especially for sensitive changes. The project currently has one default code owner and does not require owner approval; a maintainer cannot approve their own PR as an independent reviewer. When no second reviewer is available, the maintainer documents the review and verification in the PR and uses the existing branch protection and required checks. This is not equivalent to independent review. As maintainership grows, revisit requiring a separate human approval rather than introducing an impossible requirement now.

## Documentation language policy

The root `README.md` is the English entry point. The Brazilian Portuguese entry point is `README.pt-BR.md`; active user and developer guides are mirrored under `docs/en/` and `docs/` respectively. Keep the language links near the top and update both copies in the same change. Historical implementation plans and owner-specific operational records are not official contributor guides and are not translated automatically; review them for privacy before publishing them.

## Reporting an issue

Use the repository's bug report or feature request form and share a minimal reproduction with synthetic data. Do not attach a library, ebook, Calibre database, `.sdr` folder, backup, log, screenshot, token, or password that contains personal information or secrets. For security issues, follow [the security policy](SECURITY.md).
