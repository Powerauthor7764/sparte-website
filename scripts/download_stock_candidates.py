#!/usr/bin/env python3
"""Download curated, licensed PHOTO CANDIDATES for Spartec's website review.

Run from the repository root:
    python3 scripts/download_stock_candidates.py

The script does not change any HTML, CSS or published asset references.
Review both image contents and usage rights before including in the corporate site.
Read docs/IMAGE_SHORTLIST_2026-12-06.md and IMAGE-CREDITS.md first.
"""

from pathlib import Path
from urllib.request import Request, urlopen
import sys

ASSET_DIR = Path(__file__).resolve().parents[1] / "assets" / "stock-candidates"

PHOTOS = {
    "uav-black-colin-watts.jpg": {
        "url": "https://images.unsplash.com/photo-1589225643300-fbfd24356bc9?auto=format&fit=crop&fm=jpg&q=82&w=2200",
        "page": "https://unsplash.com/photos/black-drone-flying-in-the-sky-1WIrMbkcPyE",
        "credit": "Colin Watts, Unsplash License",
        "note": "Third-party aircraft. Illustrative UAV use only; NOT a Spartec product.",
    },
    "qa-inspection-ruslan-alekso.jpg": {
        "url": "https://images.pexels.com/photos/35383622/pexels-photo-35383622.jpeg?auto=compress&cs=tinysrgb&w=2200",
        "page": "https://www.pexels.com/photo/industrial-worker-inspecting-materials-in-factory-35383622/",
        "credit": "Ruslan Alekso, Pexels License",
        "note": "Stock industrial inspection; NOT a Spartec employee/facility.",
    },
    "carbon-fibre-texture-madeline-liu.jpg": {
        "url": "https://images.unsplash.com/photo-1758563920442-280b4e7afe7a?auto=format&fit=crop&fm=jpg&q=82&w=2200",
        "page": "https://unsplash.com/photos/close-up-of-a-textured-carbon-fiber-surface-ItSc_S1t-m4",
        "credit": "Madeline Liu, Unsplash License",
        "note": "Decorative material-detail photo; do not present as Spartec part.",
    },
    "cnc-machining-jelifer-maniago.jpg": {
        "url": "https://images.unsplash.com/photo-1713371398484-cc4e4f6a262a?auto=format&fit=crop&fm=jpg&q=82&w=2200",
        "page": "https://unsplash.com/photos/a-machine-that-is-cutting-a-piece-of-metal-O5rSp_U-Pa0",
        "credit": "Jelifer Maniago, Unsplash License",
        "note": "METAL machining. Not evidence of composite trimming or Spartec machinery.",
    },
    "automotive-spoiler-caleb-walley.jpg": {
        "url": "https://images.unsplash.com/photo-1770172505314-b36c50ba7a56?auto=format&fit=crop&fm=jpg&q=82&w=2200",
        "page": "https://unsplash.com/photos/close-up-of-a-cars-carbon-fiber-spoiler-PpgD0K21E9g",
        "credit": "Caleb Walley, Unsplash License",
        "note": "Illustrative third-party vehicle; no OEM relationship implied.",
    },
}


def main():
    ASSET_DIR.mkdir(parents=True, exist_ok=True)
    errors = 0
    for name, entry in PHOTOS.items():
        dest = ASSET_DIR / name
        if dest.is_file() and dest.stat().st_size > 10_000:
            print(f"EXISTS: {dest.relative_to(ASSET_DIR.parent.parent)}")
            continue
        print(f"DOWNLOAD: {name}")
        try:
            req = Request(entry["url"], headers={"User-Agent": "Mozilla/5.0 (Spartec website image review)"})
            with urlopen(req, timeout=30) as response:
                data = response.read(20 * 1024 * 1024 + 1)
            if len(data) > 20 * 1024 * 1024 or not data.startswith(b"\xff\xd8\xff"):
                raise RuntimeError("Expected JPEG file under 20 MB")
            temporary = dest.with_suffix(".tmp")
            temporary.write_bytes(data)
            temporary.replace(dest)
            print(f"  OK {len(data):,} bytes | source: {entry['page']}")
        except Exception as exc:
            print(f"  FAILED: {exc}", file=sys.stderr)
            errors += 1
    lines = [
        "# Candidate stock photos for internal design review ONLY",
        "",
        "These assets are external stock, not Spartec's original project, facility, staff, or customer photography.",
        "Do not imply endorsements or manufacture of pictured products.",
        "",
    ]
    for name, entry in PHOTOS.items():
        lines.extend([f"## {name}", f"- Page: {entry['page']}", f"- Credit/license: {entry['credit']}", f"- Limitation: {entry['note']}", ""])
    (ASSET_DIR / "PHOTO-LICENCES.md").write_text("\n".join(lines), encoding="utf-8")
    print(f"Candidate folder: {ASSET_DIR}")
    if errors:
        print(f"{errors} download(s) failed; see source pages for manual download.")
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
