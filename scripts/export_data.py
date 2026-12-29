"""Export the small data files behind the demos from the project repos.

Usage:  python scripts/export_data.py [--root ..]
Expects ECRIE/, MRS/ and google/datatrust/ inside --root.
Writes src/data/calls.json, src/data/trust.json and public/data/films.json.
"""
import argparse
import json
import sys
from pathlib import Path

import pandas as pd

HERE = Path(__file__).resolve().parent.parent
FILMS = 400       # films a visitor can pick
PER_LIST = 6      # suggestions shown per method

# Summaries are written from the call text alone, without looking at the outcome.
CALLS = {
    ("ALGN", "Q3 2024"): ("Align Technology", "Makes Invisalign teeth aligners", [
        "Aligner sales fell 5.4% from the three months before. It sold fewer, at bigger discounts.",
        "A record 236,000 children and teens started treatment.",
        "It expects $995 million to $1,015 million in sales over the next three months, plus the cost of laying off staff."]),
    ("AMT", "Q3 2024"): ("American Tower", "Rents out phone towers and data centers", [
        "Its data centers are heading for a third record year of new rentals.",
        "Income from its properties slipped about 1%, hurt by exchange rates and unpaid bills in Colombia.",
        "Leaving out the business it sold in India, it now expects a slightly better year than before."]),
    ("AZO", "Q1 2025"): ("AutoZone", "Sells car parts", [
        "Sales grew 2.1%, but profit per share did not.",
        "US stores open for over a year sold just 0.3% more. Stores abroad sold 13.7% more, before exchange rates.",
        "It warned that exchange rates could take about $4.90 off its yearly profit per share."]),
    ("CTSH", "Q1 2025"): ("Cognizant", "Runs and advises on computer systems for businesses", [
        "Sales grew 8.2% before exchange rates, better than its own best guess.",
        "Profit per share rose 10%, leaving out one-time items.",
        "It now expects more yearly profit per share, mainly thanks to exchange rates and having fewer shares."]),
    ("IBM", "Q1 2025"): ("IBM", "Business software, advice and very large computers", [
        "Two of its software businesses grew: automation by 15%, and Red Hat by 13%.",
        "Sales of business advice did not grow.",
        "It still expects to grow at least 5% this year, but said the economy could change quickly."]),
    ("ON", "Q4 2022"): ("onsemi", "Makes chips for cars and factories", [
        "Record yearly sales of $8.3 billion, up 24%. Sales of car chips grew 54% in the latest three months.",
        "Total sales fell 4% from the three months before, and sales to factories fell 10%.",
        "It expects to keep less profit from each sale next, because its own factories are less busy."]),
    ("SOLV", "Q3 2024"): ("Solventum", "Medical supplies, split off from 3M", [
        "It now expects more profit and more cash this year than it did before.",
        "Dental sales fell 3.9%.",
        "Its leaders said part of the strong result was a one-time boost that would reverse."]),
}


def dump(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"{path.relative_to(HERE)}: {path.stat().st_size / 1024:.0f} KB")


def calls(root: Path) -> None:
    d = pd.read_csv(root / "ECRIE/results/evaluation/oof_predictions.csv")
    up = d.p_full_pca_xgb >= 0.5
    rows = []
    for (ticker, quarter), (name, about, said) in CALLS.items():
        hit = d[(d.ticker == ticker) & (d.quarter == quarter)]
        assert len(hit) == 1, (ticker, quarter)
        r = hit.iloc[0]
        assert (r.abnormal_return > 0) == bool(r.label_binary)
        rows.append(dict(ticker=ticker, name=name, about=about, quarter=quarter, date=r.transcript_date, said=said,
                         move=round(float(r.abnormal_return) * 100, 1), p=round(float(r.p_full_pca_xgb), 3)))
    rows.sort(key=lambda r: r["date"])
    dump(HERE / "src/data/calls.json", dict(
        total=len(d), modelRight=round(float((up == (d.label_binary == 1)).mean()) * 100, 1),
        alwaysUp=round(float(d.label_binary.mean()) * 100, 1), calls=rows))


def trust(root: Path) -> None:
    d = pd.read_parquet(root / "google/datatrust/data/clean/datasets.parquet").sort_values("downloads", ascending=False)
    sections = d.sections_found.map(lambda s: set(s) if s is not None else set())
    flags = [
        ~d.likely_not_a_dataset,
        d.has_card,
        d.license_category != "missing",
        sections.map(lambda s: "sources" in s),
        sections.map(lambda s: "limitations" in s),
    ]
    combos = []
    for mask in range(2 ** len(flags)):
        keep = pd.Series(True, index=d.index)
        for i, f in enumerate(flags):
            if mask >> i & 1:
                keep &= f
        combos.append(dict(n=int(keep.sum()), top=d[keep].dataset_id.head(3).tolist()))
    dump(HERE / "src/data/trust.json", dict(total=len(d), collected=str(d.collected_at.iloc[0].date()), combos=combos))


def films(root: Path) -> None:
    sys.path.insert(0, str(root / "MRS/ml-service"))
    from app.config import Settings
    from app.schemas import Strategy
    from app.services.engine import RecommendationEngine

    engine = RecommendationEngine.from_artifacts(Settings.from_env())
    f = engine.catalog.frame
    known = [i for i in f.sort_values("vote_count", ascending=False).index
             if engine.collab.has_item(int(f.at[i, "tmdb_id"]))][:FILMS]
    methods = [Strategy.hybrid, Strategy.content, Strategy.collaborative]
    index: dict[int, int] = {}
    table: list = []
    reasons: dict[str, int] = {}

    def ref(row: int) -> int:
        if row not in index:
            m = f.iloc[row]
            index[row] = len(table)
            table.append([m.title, int(m.release_year), m.poster_path or ""])
        return index[row]

    def why(a: int, b: int, method) -> int:
        """The plainest true thing two films share."""
        x, y = f.iloc[a], f.iloc[b]
        directors = [n for n in x.directors if n in list(y.directors)]
        cast = [c["name"] for c in x.cast if c["name"] in {o["name"] for o in y.cast}]
        genres = [g for g in x.genres if g in list(y.genres)]
        if directors:
            text = f"Also directed by {directors[0]}"
        elif cast:
            text = f"Also stars {cast[0]}"
        elif genres:
            text = "Also " + " and ".join(genres[:2]).lower().replace("tv movie", "TV movie")
        else:
            text = "Similar themes" if method is Strategy.content else "Loved by the same people"
        return reasons.setdefault(text, len(reasons))

    rows = [f.index.get_loc(i) for i in known]
    for r in rows:
        ref(r)
    recs = [[[[ref(r), why(row, r, s)] for r, _ in engine.similar(s, int(f.iloc[row].tmdb_id)).ranked[:PER_LIST]]
             for s in methods] for row in rows]
    dump(HERE / "public/data/films.json", dict(films=table, reasons=list(reasons), recs=recs))


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", type=Path, default=HERE.parent)
    ap.add_argument("--only", choices=["calls", "trust", "films"])
    args = ap.parse_args()
    for step in (calls, trust, films):
        if args.only in (None, step.__name__):
            step(args.root.resolve())
