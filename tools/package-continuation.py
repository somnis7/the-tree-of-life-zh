"""Build a playable ZIP from the publisher's next/ directory and the Chinese userscript."""
import argparse
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("source", type=Path, help="Path to the published next/ game")
parser.add_argument("output", type=Path, help="Output ZIP")
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
html = (args.source / "index.html").read_text(encoding="utf-8-sig")
if 'onload="loadContinuation()"' not in html:
    parser.error("source must point to the Chemistry Continued game")
html = html.replace('</head>', '<script src="continuation.user.js"></script>\n</head>', 1)
html = html.replace('<link href="https://fonts.googleapis.com/css?family=Inconsolata" rel="stylesheet">', '')
with ZipFile(args.output, "w", ZIP_DEFLATED) as archive:
    for directory in ("css", "js", "resources"):
        for file in sorted((args.source / directory).rglob("*")):
            if file.is_file():
                archive.write(file, file.relative_to(args.source).as_posix())
    for filename in ("LICENSE", "Prestige-tree-license", "discord.png", "options_wheel.png", "remove.png"):
        archive.write(args.source / filename, filename)
    archive.write(root / "continuation.user.js", "continuation.user.js")
    archive.write(root / "TRANSLATION-LICENSE", "TRANSLATION-LICENSE")
    archive.write(root / "docs" / "continuation.md", "使用说明.md")
    archive.writestr("index.html", html)
