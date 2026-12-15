"""Aggregate synthetic bank customers; standard library only."""
import csv, collections, pathlib
source=pathlib.Path(__file__).resolve().parents[1]/'data'/'bank.csv'
with source.open() as f: rows=list(csv.DictReader(f))
assert len({r['customer_id'] for r in rows})==len(rows)
groups=collections.defaultdict(list)
for r in rows:
    assert int(r['transactions'])>=0 and int(r['balance_zar'])>=0
    groups[r['segment']].append(r)
print('Segment, Customers, Mean transactions, Mean balance (ZAR), Digital adoption (%)')
for segment, group in sorted(groups.items()):
    n=len(group)
    print(f"{segment}, {n}, {sum(int(r['transactions']) for r in group)/n:.2f}, {sum(int(r['balance_zar']) for r in group)/n:.2f}, {100*sum(r['digital']=='Yes' for r in group)/n:.1f}")
