import posixpath
import subprocess
from pathlib import Path
from urllib.parse import unquote, urlsplit

import pytest
from packready.readers import markdown, web


def missing_targets(document: Path, files: set[str]) -> list[str]:
    errors = []
    text = document.read_text(encoding="utf-8")
    # The README badge header is raw HTML, where indentation is significant
    # to the Markdown scanner but does not make badge links code examples.
    header, closing, body = text.partition("</div>")
    if text.startswith("<div ") and closing:
        references = [*web(header + closing), *markdown("\n" * header.count("\n") + body)]
    else:
        references = list(markdown(text))
    for ref in references:
        url = urlsplit(ref.target)
        if url.scheme or url.netloc or not url.path or url.path.startswith("/"):
            continue
        target = posixpath.normpath(unquote(url.path))
        if target not in files:
            errors.append(f"{document.name}:{ref.line}: {target}")
    return errors


@pytest.mark.parametrize("name", ["README.md", "README.pt-BR.md"])
def test_readme_links(name: str) -> None:
    root = Path(__file__).resolve().parents[2]
    # Use Git's exact spelling, even on case-insensitive Windows filesystems.
    tracked = subprocess.check_output(["git", "ls-files", "-z"], cwd=root)
    files = {
        path for path in tracked.decode("utf-8").split("\0") if path and (root / path).is_file()
    }
    files.update(parent.as_posix() for file in tuple(files) for parent in Path(file).parents)
    errors = missing_targets(root / name, files)
    assert not errors, "Missing README targets:\n" + "\n".join(errors)


@pytest.mark.parametrize("name", ["README.md", "README.pt-BR.md"])
def test_readme_fixture(tmp_path: Path, name: str) -> None:
    document = tmp_path / name
    document.write_text(
        "[Guide](docs/guide.md#start) [Web](https://example.invalid) [Top](#top)\n"
        "![Demo](docs/demo%20image.png)\n"
        "`[example](not-a-link.md)`\n",
        encoding="utf-8",
    )
    files = {"docs/guide.md", "docs/demo image.png"}
    assert missing_targets(document, files) == []
    files.remove("docs/demo image.png")
    assert missing_targets(document, files) == [f"{name}:2: docs/demo image.png"]


@pytest.mark.parametrize("name", ["README.md", "README.pt-BR.md"])
def test_readme_badge_target(tmp_path: Path, name: str) -> None:
    document = tmp_path / name
    template = (
        '<div align="center">\n'
        "  <p>\n"
        '    <a href="{target}"><img alt="MIT license" src="badge.svg" /></a>\n'
        "  </p>\n"
        "</div>\n\n"
        "[License](LICENSE)\n"
    )
    files = {"LICENSE", "badge.svg"}
    document.write_text(template.format(target="LICENSE"), encoding="utf-8")
    assert missing_targets(document, files) == []
    document.write_text(template.format(target="MISSING"), encoding="utf-8")
    assert missing_targets(document, files) == [f"{name}:3: MISSING"]
