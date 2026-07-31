#!/usr/bin/env python3
"""Check a SIH deck brief for missing jury-critical evidence."""

from __future__ import annotations

import json
import sys
from pathlib import Path


def present(value: object) -> bool:
    if value is None:
        return False
    if isinstance(value, str):
        return bool(value.strip()) and value.strip().upper() != "TBD"
    if isinstance(value, (list, dict)):
        return bool(value)
    return True


def get(data: dict, *path: str) -> object:
    value: object = data
    for key in path:
        if not isinstance(value, dict):
            return None
        value = value.get(key)
    return value


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: check_sih_brief.py <brief.json>", file=sys.stderr)
        return 2

    path = Path(sys.argv[1])
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2

    required = {
        "project title": ("title",),
        "problem statement title": ("problem_statement", "title"),
        "target audience": ("audience",),
        "solution thesis": ("solution", "thesis"),
    }
    jury_evidence = {
        "problem evidence": ("current_state", "evidence"),
        "differentiators": ("solution", "differentiators"),
        "architecture/components": ("technical", "architecture"),
        "risks": ("feasibility", "risks"),
        "risk mitigations": ("feasibility", "mitigations"),
        "impact metrics": ("impact", "metrics"),
        "impact measurement plan": ("impact", "measurement_plan"),
        "credible sources": ("sources",),
    }

    missing_required = [label for label, keys in required.items() if not present(get(data, *keys))]
    missing_evidence = [label for label, keys in jury_evidence.items() if not present(get(data, *keys))]

    prototype_status = get(data, "prototype", "status")
    prototype_assets = get(data, "prototype", "screenshots")
    if prototype_status == "working" and not present(prototype_assets):
        missing_evidence.append("working-prototype screenshots")

    if missing_required:
        print("BLOCKING")
        for item in missing_required:
            print(f"- Missing {item}")
    if missing_evidence:
        print("EVIDENCE GAPS")
        for item in missing_evidence:
            print(f"- Missing {item}")
    if not missing_required and not missing_evidence:
        print("PASS: brief contains the core SIH planning and evidence fields")

    return 1 if missing_required else 0


if __name__ == "__main__":
    raise SystemExit(main())
