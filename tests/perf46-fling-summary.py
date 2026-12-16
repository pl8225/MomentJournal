"""Summarize WebView rAF intervals, using Android touch event timestamps."""

import argparse
import json
import math
from pathlib import Path


def stats(values):
    if not values:
        return None
    ordered = sorted(values)
    return {
        "n": len(values),
        **{f"p{q}": round(ordered[math.ceil(len(ordered) * q / 100) - 1], 2) for q in (50, 95, 99)},
        "max": round(ordered[-1], 2),
        "over25ms": sum(value > 25 for value in values),
        "over50ms": sum(value > 50 for value in values),
    }


def summarize(sample):
    frames = sample["frames"]
    presses = [event for event in sample["touches"] if event[0] == "touchstart"]
    releases = [event for event in sample["touches"] if event[0] == "touchend"]
    if len(presses) < 2 or not releases:
        raise ValueError("Sample lacks the first release and the next touch")
    first_release, next_press = releases[0][1], presses[1][1]
    last_release = releases[-1][1]
    inertia = []
    reversal = []
    for (before, y_before), (after, y_after) in zip(frames, frames[1:]):
        elapsed = after - before
        if first_release <= after < next_press and abs(y_after - y_before) >= .5:
            inertia.append(elapsed)
        if next_press <= after <= last_release + 250:
            reversal.append(elapsed)
    return {
        "variant": sample["variant"],
        "repeat": sample["repeat"],
        "startScroll": frames[0][1],
        "inertiaTravel": round(presses[1][2] - releases[0][2], 1),
        "inertia": stats(inertia),
        "rapidReversal": stats(reversal),
        "gestures": len(presses),
    }


parser = argparse.ArgumentParser()
parser.add_argument("samples", nargs="+", type=Path)
args = parser.parse_args()
print(json.dumps({
    str(path): [summarize(sample) for sample in json.loads(path.read_text(encoding="utf-8"))]
    for path in args.samples
}, indent=2))
