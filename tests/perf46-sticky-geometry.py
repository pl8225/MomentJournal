"""Check in-motion sticky geometry from the Android fling probe."""

import argparse
import json
from pathlib import Path


def check(sample):
    frames = sample["geometry"]
    initial, final = frames[0], frames[-1]
    scale = sample["zoom"] / 100
    motion = [right["y"] - left["y"] for left, right in zip(frames, frames[1:])]
    assert any(delta > 8 for delta in motion) and any(delta < -8 for delta in motion), "missing reversal"
    assert initial["y"] < 2 and final["y"] < 2 and not final["capPinned"], "failed to release at top"
    context_height = initial["context"][1] - initial["context"][0]
    compensation_errors = [
        abs((frame["context"][1] - frame["context"][0]) + (frame["space"][1] - frame["space"][0]) - context_height)
        for frame in frames if frame["space"]
    ]
    body_positions = [frame["body"][0] + frame["y"] for frame in frames]
    row_positions = [frame["first"][0] + frame["y"] for frame in frames]
    pinned = [frame for frame in frames if frame["capPinned"]]
    assert len(pinned) >= 5, "no pinned body edge"
    assert all(frame["clipCut"] is not None for frame in pinned), "missing body clip while pinned"
    clip_errors = [abs(frame["body"][0] + frame["clipCut"] * scale - frame["cap"][0]) for frame in pinned]
    positions = {
        "compensationError": max(compensation_errors, default=0),
        "bodyRange": max(body_positions) - min(body_positions),
        "firstRowRange": max(row_positions) - min(row_positions),
        "clipError": max(clip_errors),
    }
    return {"repeat": sample["repeat"], "zoom": sample["zoom"], "pinnedFrames": len(pinned), **positions}


parser = argparse.ArgumentParser()
parser.add_argument("samples", type=Path)
args = parser.parse_args()
results = [check(sample) for sample in json.loads(args.samples.read_text(encoding="utf-8"))]
assert results, "empty sample set"
print(json.dumps(results, indent=2))
assert all(
    item["compensationError"] <= 2 and item["bodyRange"] <= 2 and item["firstRowRange"] <= 2 and item["clipError"] <= 2
    for item in results
), "sticky edge diverged during the gesture"
