#!/usr/bin/env python3
"""Structural linter for storyboards produced by presentation-story-architect.

Requires only Python 3.8+. This does not fact-check sources or judge storytelling.
Usage: python3 validate_storyboard.py path/to/storyboard.md [--strict]
"""
import argparse
import re
import sys
from pathlib import Path

SLIDE_RE = re.compile(r"^###\s+(S\d{2,})\s*\|\s*(.+?)\s*$", re.MULTILINE)
FIELD_RE = re.compile(r"^-\s+\*\*([^*]+):\*\*\s*(.*)$", re.MULTILINE)
VALID_EPISTEMIC = {"FACT", "OBSERVATION", "INTERPRETATION", "ANALOGY", "PREDICTION", "OPEN"}
FINAL_STATUSES = {"REVIEWED", "READY"}

def report(path: Path, strict: bool) -> int:
    if not path.is_file():
        print(f"ERROR: storyboard does not exist: {path}")
        return 2
    text = path.read_text(encoding="utf-8")
    hits = list(SLIDE_RE.finditer(text))
    errors, warnings, ids, orders = [], [], set(), set()
    if not hits:
        errors.append("No slide headings found (expected: ### S01 | Claim headline).")

    brief = text.split("## Slides")[0]
    if "## Brief" not in brief or "## Narrative map" not in brief:
        errors.append("Missing Brief or Narrative map section.")
    if not re.search(r"\*\*Thesis \(one sentence\):\*\*\s*\S+", brief):
        errors.append("Missing one-sentence thesis in Brief.")
    if "## Research ledger" not in text:
        warnings.append("Research ledger section absent.")
    if "## Revision log" not in text:
        warnings.append("Revision log section absent.")
    if strict and not re.search(r"\*\*Status:\*\*\s*READY FOR VISUALS", brief):
        errors.append("Brief status is not READY FOR VISUALS.")

    for idx, match in enumerate(hits):
        sid, title = match.group(1), match.group(2).strip()
        body = text[match.end(): hits[idx + 1].start() if idx + 1 < len(hits) else text.find("## Research ledger", match.end()) if "## Research ledger" in text[match.end():] else len(text)]
        fields = {k.strip().lower(): v.strip() for k, v in FIELD_RE.findall(body)}
        if sid in ids:
            errors.append(f"{sid}: repeated slide ID.")
        ids.add(sid)
        if not title or title.startswith("[") or "<" in title:
            errors.append(f"{sid}: placeholder or missing title.")
        for key in ("order", "assertion (one sentence)", "section / role", "epistemic status", "status"):
            if not fields.get(key):
                errors.append(f"{sid}: missing field: {key}.")
        raw_order = fields.get("order", "")
        if raw_order:
            try:
                order = int(raw_order)
                if order in orders:
                    errors.append(f"{sid}: duplicate Order {order}.")
                orders.add(order)
            except ValueError:
                errors.append(f"{sid}: non-integer Order '{raw_order}'.")
        epistemic = fields.get("epistemic status", "").upper()
        if epistemic and epistemic not in VALID_EPISTEMIC:
            errors.append(f"{sid}: unsupported epistemic label '{epistemic}'.")
        if strict:
            if fields.get("status", "").upper() not in FINAL_STATUSES:
                errors.append(f"{sid}: slide not reviewed/ready.")
            for key in ("assertion (one sentence)", "section / role", "epistemic status"):
                value = fields.get(key, "")
                if not value or value.startswith("[") or "TBD" in value.upper():
                    errors.append(f"{sid}: unfinished {key}.")
            if epistemic == "OPEN":
                errors.append(f"{sid}: epistemic status is OPEN.")
            evidence = fields.get("evidence or demo", "")
            if epistemic == "FACT" and (not evidence or "TO VERIFY" in evidence.upper() or evidence.startswith("[")):
                errors.append(f"{sid}: FACT requires a real evidence/demo reference.")

    if orders and sorted(orders) != list(range(1, len(hits) + 1)):
        warnings.append("Slide Order values should normally be contiguous 1..N.")

    for message in warnings:
        print("WARNING:", message)
    for message in errors:
        print("ERROR:", message)
    if errors:
        print(f"Storyboard failed: {len(errors)} error(s), {len(warnings)} warning(s).")
        return 1
    print(f"Storyboard structurally valid: {len(hits)} slide(s), {len(warnings)} warning(s).")
    if strict:
        print("Strict structural checks passed. This is not a fact-check or visual review.")
    return 0

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("storyboard", type=Path)
    p.add_argument("--strict", action="store_true", help="Enforce readiness for visual translation")
    args = p.parse_args()
    sys.exit(report(args.storyboard, args.strict))
