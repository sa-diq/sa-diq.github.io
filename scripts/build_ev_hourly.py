"""Build src/data/ev-hourly.json from the EV project's public sample file.

Usage (from the repo root, with pandas and pyarrow installed):
    python scripts/build_ev_hourly.py path/to/ev-ml-project/data/sample_demand.parquet

The sample is in https://github.com/sa-diq/ev-ml-project (data/sample_demand.parquet).
Output: one row per hour of day with the share of ports in use and the number
of readings behind it. The site draws its chart and card sparkline from this file.
"""
import json
import sys
from pathlib import Path

import pandas as pd

df = pd.read_parquet(sys.argv[1])
g = df.groupby("hour_of_day").agg(
    occupied=("ports_occupied", "sum"), total=("ports_total", "sum"), readings=("station_id", "size")
)
rows = [
    {"hour": int(h), "utilisation": round(float(r.occupied / r.total), 4), "readings": int(r.readings)}
    for h, r in g.iterrows()
]
out = {
    "source": "ev-ml-project/data/sample_demand.parquet",
    "description": "Share of charging ports in use by hour of day",
    "sample": "11 Atlanta stations, 1-2 July 2025",
    "hours": rows,
}
path = Path(__file__).resolve().parent.parent / "src" / "data" / "ev-hourly.json"
path.write_text(json.dumps(out, indent=2) + "\n")
print(f"wrote {path} ({len(rows)} hours)")
