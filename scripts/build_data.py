#!/usr/bin/env python3
"""Generate web/data/study.json for llm-synthetic-data-model-collapse-gen."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "collapse-v1",
  "mixes": [
    {
      "id": "pure_ai",
      "label": "100% synthetic (0% human refresh)",
      "human": 0.0
    },
    {
      "id": "h10",
      "label": "90% AI / 10% fresh human",
      "human": 0.1
    },
    {
      "id": "h25",
      "label": "75% AI / 25% fresh human",
      "human": 0.25
    },
    {
      "id": "h50",
      "label": "50% AI / 50% fresh human",
      "human": 0.5
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
