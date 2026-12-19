"""Compare recorded snapshots only. Put hook=question or hook: B in notes.

python scripts/studio_tools/hook_results.py --hours 24 --platform YouTube
"""
import argparse
import csv
import math
import re
from collections import defaultdict
from pathlib import Path

LOG = Path(__file__).resolve().parents[2] / "production/performance-log.csv"


def number(value):
    try:
        n = float(value)
    except (ValueError, TypeError):
        return None
    return n if math.isfinite(n) and n >= 0 else None


def display(n):
    return "unknown" if n is None else f"{n:.2f}"


def report(rows, hours=None, platform=None):
    groups = defaultdict(list)
    excluded = 0
    for row in rows:
        site = (row.get("platform") or "").strip()
        if platform and site.casefold() != platform.casefold():
            continue
        age = number(row.get("elapsed_hours"))
        match = re.search(r"\bhook(?:[ _-]variant)?\s*[:=]\s*([^;,|\n]+)",
                          row.get("notes") or "", re.I)
        hook = (row.get("hook_variant") or (match[1] if match else "")).strip()
        project = (row.get("project_id") or "").strip()
        version = (row.get("version") or "").strip()
        stay = number(row.get("stayed_to_watch_pct"))
        if stay is not None and stay > 100:
            stay = None
        viewed = number(row.get("avg_percentage_viewed"))
        engaged = number(row.get("engaged_views"))
        gained = number(row.get("subscribers_gained"))
        conversion = 1000 * gained / engaged if engaged and gained is not None else None
        if (not all((site, age, project, version, hook))
                or hook.casefold() in {"unknown", "pending", "n/a", "-"}
                or all(v is None for v in (stay, viewed, conversion))):
            excluded += 1
            continue
        if hours is None or age == hours:
            groups[site.casefold(), age].append(
                [project, version, hook, row.get("recorded_date") or "unknown",
                 display(stay), display(viewed), display(conversion)])

    print(f"Excluded incomplete snapshots: {excluded}")
    if not groups:
        print("No matching measured hook snapshots. No comparison available.")
    for (site, age), entries in sorted(groups.items()):
        print(f"\n{site} | {age:g} elapsed hours")
        print("project | version | hook | date | stayed % | viewed % | subscribers per 1000 engaged views")
        for entry in sorted(entries):
            print(" | ".join(entry))
        if len({e[2].casefold() for e in entries}) < 2:
            print("No second hook variant for this window.")
    if groups:
        print("Descriptive snapshots only. Topic and audience differences can affect results.")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--log", type=Path, default=LOG)
    cli.add_argument("--hours", type=float)
    cli.add_argument("--platform")
    args = cli.parse_args()
    if args.hours is not None and not (0 < args.hours < math.inf):
        cli.error("--hours requires a positive finite number")
    with args.log.open(encoding="utf-8-sig", newline="") as stream:
        report(csv.DictReader(stream), args.hours, args.platform)
