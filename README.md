<div align="center">
  <img src="assets/readme-banner.svg" alt="KOReader Ecosystem: your library, reader, and reading progress in one place" width="100%" />
  <h1>KOReader Ecosystem</h1>
  <p><strong>Back up your Calibre library and review your KOReader history on Windows.</strong></p>
  <p>A local-first Windows companion for Calibre, Kindle with KOReader, and Hardcover.</p>
  <p>
    <a href="https://github.com/bellussi1/koreader-ecosystem/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/bellussi1/koreader-ecosystem?label=release" /></a>
    <a href="https://github.com/bellussi1/koreader-ecosystem/actions/workflows/ci.yml"><img alt="Python CI" src="https://github.com/bellussi1/koreader-ecosystem/actions/workflows/ci.yml/badge.svg?branch=main" /></a>
    <a href="https://github.com/bellussi1/koreader-ecosystem/actions/workflows/desktop.yml"><img alt="Windows desktop checks" src="https://github.com/bellussi1/koreader-ecosystem/actions/workflows/desktop.yml/badge.svg?branch=main" /></a>
    <a href="https://github.com/bellussi1/koreader-ecosystem/actions/workflows/secrets.yml"><img alt="Secret scan" src="https://github.com/bellussi1/koreader-ecosystem/actions/workflows/secrets.yml/badge.svg?branch=main" /></a>
    <a href="https://github.com/bellussi1/koreader-ecosystem/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/bellussi1/koreader-ecosystem?style=social" /></a>
    <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-blue.svg" /></a>
    <img alt="Windows x64" src="https://img.shields.io/badge/platform-Windows%20x64-0078D4" />
  </p>
</div>

<p align="center"><a href="README.md">English</a> | <a href="README.pt-BR.md">Português (Brasil)</a></p>

<p align="center"><a href="https://github.com/bellussi1/koreader-ecosystem/releases/latest"><strong>Download for Windows</strong></a> · <a href="#first-time-setup">Get started</a> · <a href="#feature-status">Features</a> · <a href="#screenshots">Screenshots</a> · <a href="#contributing">Contribute</a></p>

![Calibre library view with book covers, search, and filters using demo data](docs/images/library-calibre-en.png)

Before reorganizing your library or switching readers, save a copy of your books and check which reading records and annotations are on your computer. You can start **without a Kindle or a Hardcover account**.

## Start here

1. [Install the Windows app](#download-for-windows) and open **Library**. If your books do not load, click **Choose library** and select your Calibre library folder.
2. Close Calibre and open **Kindle & backup**. If you see **Set backup password**, save your password and click **Go to backup**.
3. Choose what to include, click **Create and verify backup** and wait for the test restore to finish. To include your Kindle, connect it over USB and select the option that mentions Kindle.

[Step-by-step setup](#first-time-setup) · [Import annotations](#import-koreader-annotations) · [Restore a backup](#restore-a-backup) · [Send a book](#send-a-book-to-kindle)

> This guide follows the code on this branch. Button labels may differ in the published release. Full recovery on a replacement Kindle and end-to-end Hardcover sync still need physical device testing.

## How it works

```text
 Calibre library ──USB──> Kindle + KOReader ──Wi-Fi──> Hardcover
       │                           │                       │
       └────────── KOReader Ecosystem on Windows ──────────┘
                browse · manage · review · back up
```

Your book files remain in Calibre. The app connects to the Kindle over USB and to Hardcover over the internet. A separate KOReader plugin sends reading progress over Wi-Fi; the Windows app can stay closed while you read.

## What the app does

- 📚 **Browse your library:** find Calibre books by title, author, or filters; add a file and edit supported metadata or covers.
- 📖 **Explore your shelves:** see your Hardcover lists and most recently updated current read.
- ↗️ **Send a book to Kindle:** transfer a selected file over USB with a backup, collision protection, and verification.
- 🔄 **Track your reading:** use the KOReader plugin to send progress to Hardcover over Wi-Fi. Import local reading history for review in the app.
- 🗂️ **Move reading history:** map and review CSV files from Goodreads, StoryGraph, or Maratona. Export a confirmed batch in Goodreads-compatible format.
- 🔒 **Back up locally:** create encrypted Restic snapshots and restore them to a new folder.

The app has three pages: **Library**, **Kindle & backup**, and **Settings**. Calibre, Hardcover, and KOReader remain separate sources of truth.

## Feature status

“Available” means available in the current app within the scope shown. “Partial” means the feature has limits or still needs an acceptance check on the real workflow.

| Feature | Status | Current scope |
| --- | --- | --- |
| Calibre catalog | Available | Browse covers, search, sort, filter, and paginate books. |
| Add and edit Calibre books | Partial | One-file imports; common metadata, covers, eligible single-value custom fields, and reviewed batch tag changes. Writes require a backup and reread. |
| Hardcover shelves | Available | Read-only shelves, current reading, digital-edition filters, and a local cache within the API budget. |
| Hardcover queue | Partial | Manually confirmed recovery of up to four safe actions, with per-action review for ambiguous submissions. Journal text is never shown; resolution is local and does not change Hardcover. |
| KOReader reading history | Partial | Import local events and annotations for review; complete cross-service synchronization is not validated. |
| Reading history CSV | Available locally | Reviewable English/Portuguese column mapping, paginated preview, explicit local confirmation, Calibre/Hardcover match suggestions by identifiers or title + author, and Goodreads-compatible export. Suggestions never auto-link or sync. |
| Kindle USB/MTP transfer | Partial | Individual transfers have been verified on a physical Kindle. General batch/reconnection behavior and sidecar restoration still need validation. |
| Encrypted backup and restore | Available locally | Restic snapshots and restore to a new folder are supported. Remote backup and independent recovery remain pending. |
| Ratings, journal notes, and edition changes | Manual / separate | These remain user-controlled Hardcover actions. Calibre metadata edits do not change Hardcover records. |

## Screenshots

These are captures of the current React interface using fictional demo books and account state. They contain no personal library or credentials.

| Hardcover shelves | Kindle and backup |
| --- | --- |
| ![Hardcover shelves with fictional books](docs/images/library-hardcover-en.png) | ![Kindle and backup page](docs/images/koreader-sync-en.png) |

![Settings page](docs/images/settings-en.png)

The interface is available in English and Brazilian Portuguese. Choose the language in **Settings → Interface language**; on first launch, the app follows the Windows language. Screenshots use fictional demo books and account state.

## Download for Windows

Download the [installer, portable ZIP, and SHA-256 hashes](https://github.com/bellussi1/koreader-ecosystem/releases/latest) from the release page. To build from source, see the [contribution guide](CONTRIBUTING.md).

For the ZIP package, extract the entire folder and run `KOReaderEcosystem.exe` from inside it; the executable needs the other package files. Verify the SHA-256 values in `SHA256SUMS.txt` before running the downloads. The installer is not digitally signed, so Windows may show an unknown-publisher warning.

## First-time setup

1. Open Calibre once to create your library. In KOReader Ecosystem, press **Ctrl+K** to find a book by title or author. Change languages under **Settings → Interface language**.
2. If the app cannot locate your library, choose the folder containing `metadata.db`. Leave the file itself closed. The app checks the folder and restarts. The picker preserves accessible libraries. The `READING_CALIBRE_LIBRARY` environment variable takes precedence.
3. In **Settings → Backup password**, create a password or enter the original password for existing backups. Choose **Save in Windows**. Keep a copy of the password outside this computer. Without it, you cannot restore encrypted files.
4. Close Calibre and its Content Server before writing changes or backing up. In **Kindle & backup**, the default includes Calibre and local app data. **Latest local backup** shows the date and contents of the newest copy. Check the verification result when the operation finishes.

**Important.** A backup on the same disk cannot protect against disk loss. For scheduled backups, open **Settings → Local automation**. Daily backups exclude the Kindle. USB-triggered backups require the app to be open.

**Hardcover is optional.** To browse shelves, create an [API key](https://hardcover.app/account/api), paste it into the masked field under **Settings → Hardcover connection** and choose **Validate and save**. The [KOReader plugin](https://github.com/Billiam/hardcoverapp.koplugin) needs separate setup on the reader.

## Common workflows

### Import KOReader annotations

Connect your Kindle over USB and leave its USB connection screen open. In **Kindle & backup → Reading history and annotations**, choose **Read Kindle history**. Review the books and warnings. **Import locally** saves the data on your computer. Updating Calibre requires a separate review. Create another backup after importing to include the updated history.

### Restore a backup

Open **Kindle & backup → Restore files or recover your profile**. Select a backup, click **Choose destination** and choose a folder outside your active library and backup repository. Choose **Review restore**, then **Confirm restore**. The app creates a new folder. Inspect its contents before using them. [How to recover the app profile](docs/en/backup-recovery.md).

### Add or edit a book

On the **Library** page, choose **Add book** and select a file. Review possible duplicates and explicitly choose whether to create a new record or attach the format to an existing record. To edit a book, open **Edit**, change the available fields, and save. The app creates a Calibre backup before writing and rereads the record afterward.

The editor does not change Hardcover shelves. It supports covers and editable single-value custom fields; multi-value and calculated fields remain unavailable. Imports are limited to one file at a time. Batch tag changes require review and a verified backup.

### Send a book to Kindle

1. Connect the Kindle over USB, leave it on the **USB connected** screen, and close KOReader on the device.
2. On the **Library** page, choose **Send** on a book and select an available Calibre format.
3. Review the destination filename and confirm **Create and verify backup, then send**.
4. Wait for the transfer to finish. Eject the Kindle through Windows before unplugging it, then open the book in KOReader.

The transfer uses WPD/MTP and does not depend on a drive letter. Existing files are never overwritten. A filename collision requires a different name. If verification reports an uncertain result, inspect the device before retrying. Individual transfers have been verified on a physical Kindle; general batch/reconnection behavior and KOReader sidecar restoration still need validation.

### Sync reading progress to Hardcover

1. Eject the Kindle and unplug USB. Open KOReader with Wi-Fi available.
2. In the KOReader Hardcover menu, link the book to the correct Hardcover record and edition. If you read a Portuguese edition but track an original English print edition, choose the edition whose progress you want to update and check the pagination.
3. Enable **Track progress** for the book. KOReader sends progress to Hardcover over Wi-Fi; the Windows app can remain closed.
4. To finish a book, mark it as finished in KOReader. Check the status and dates on Hardcover, then refresh the app's shelves.
5. Journal entries and ratings remain manual actions.

Choose the Hardcover edition carefully, even when you read a different ebook edition. On the current development branch, EPUB progress is calculated from the KOReader reading position and converted to a page in the selected Hardcover edition; the page count must be available and the edition must match. The latest release may not include this change yet. Conflict review and a real end-to-end test are still required.

### Import or export reading history

In **Library**, choose **CSV history**, select Goodreads, StoryGraph, or Maratona as the source, then choose a CSV. Check the suggested column mapping (title and author are required), adjust any field that does not match your file, and choose **Preview using these columns**. Review the counts, warnings, and book rows before choosing **Confirm and save locally**. The import is stored in the local app database; it does not change Hardcover or Calibre.

Select an applied batch in **Recent imports** to export a Goodreads-compatible CSV. The save dialog asks where to write it. Reviews are omitted by default; check **Include reviews in this file** only when you want them in that export. Private Notes are never exported. CSV interchange does not yet link imported rows to Hardcover or Calibre editions, or synchronize them automatically.

## Data, privacy, and availability

- **Calibre** owns book files, editions, bibliographic metadata, and covers.
- **KOReader** owns reading position and communicates with the Hardcover plugin.
- **Hardcover** owns online shelves, editions, and reading history.
- The app and Python service run locally on Windows when the app is open. A hosted service cannot directly access the local Calibre library or a Kindle connected over WPD/MTP.
- The Restic password and Hardcover key are stored in Windows Credential Manager. App settings and local state live under `%LOCALAPPDATA%\KOReaderEcosystem`.
- Check where your Restic repository is stored. A backup on the same disk as its sources cannot protect against disk loss; remote backup and independent recovery remain pending.
- KOReader sends reading updates directly to Hardcover over Wi-Fi. USB is required for local Kindle tasks such as file transfer and sidecar backup.

Git should contain source code, documentation, and non-personal defaults only. Do not commit personal book data, credentials, or backups.

## Development

After installing the dependencies below, run `npm --prefix desktop run demo` for a hot reload preview with fictional books. It cannot perform backups, transfers or real authentication. Do not enter credentials.

The Electron app packages a React interface and a Python sidecar. The Python package also retains a CLI and a legacy PySide6 UI for flows not yet migrated, such as KOReader–Calibre preview and advanced recovery. Do not remove those modules until their flows have been migrated and validated.

### Requirements

- Windows x64
- Node.js 24 or later and npm
- Python 3.14 and `uv`
- PowerShell 7
- Git

### Set up the development environment

```powershell
uv sync --all-groups
npm --prefix desktop ci
```

### Checks and packaging

```powershell
uv run --locked python -m pytest -q
uv run ruff check .
uv run ruff format --check src tests
uv run --locked python -m mypy
npm --prefix desktop test -- --run
npm --prefix desktop run typecheck
npm --prefix desktop run lint
npm --prefix desktop run make
```

## Contributing

You can help with documentation, translations, accessibility, automated tests, and device compatibility. Browse the [open issues](https://github.com/bellussi1/koreader-ecosystem/issues) or [good first issues](https://github.com/bellussi1/koreader-ecosystem/labels/good%20first%20issue), share a proposal on the relevant issue, and read the [contribution guide](CONTRIBUTING.md) before opening a pull request. Use fictional data in examples and keep device-specific validation separate from automated tests.

The [roadmap](docs/en/roadmap.md) tracks work in progress, including device reliability, provider integrations, and backup recovery. Please report security concerns privately using the [security policy](SECURITY.md).

## Documentation

- [English documentation index](docs/en/README.md)
- [Architecture and operation](docs/en/architecture.md)
- [Windows app guide](docs/en/desktop-app.md)
- [Backup and recovery](docs/en/backup-recovery.md)
- [Release process](docs/en/releasing.md)
- [Roadmap](docs/en/roadmap.md)
- [Contributing](CONTRIBUTING.md)
- [Code of conduct](CODE_OF_CONDUCT.md)
- [Security policy](SECURITY.md)
- [Português (Brasil)](README.pt-BR.md)
- [Guia de contribuição em português](CONTRIBUTING.pt-BR.md)
- [Política de segurança em português](SECURITY.pt-BR.md)

The original project code is licensed under the [MIT License](LICENSE). Bundled third-party software and assets retain their respective licenses; see [third-party notices](licenses/THIRD-PARTY-NOTICES.txt).

## Names and compatibility

The product, Python package, desktop service, and repository use the **KOReader Ecosystem** name. Upgrade migration preserves local settings, stored credentials, and existing Restic snapshots from earlier releases. Kindle remains in the documentation only where it identifies the physical device or its USB transfer protocol.
