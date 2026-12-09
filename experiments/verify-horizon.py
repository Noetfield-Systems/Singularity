"""Independent semantic scoring and exact controls, standard library only."""
import json
from pathlib import Path
from collections import Counter
d=json.loads((Path(__file__).resolve().parent/"horizon-validation-results.json").read_text())
def bit(m,x): return (m>>x)&1
def verify(rows):
    out={}
    for r in rows:
        assert 0<=r["pred"]<65536 and len(set(r["observed"]))==10
        errors=sum(bit(r["pred"]^r["target"],x) for x in range(16) if x not in r["observed"])
        assert errors==r["holdoutErrors"] and (r["pred"]==r["target"])==r["exact"]
        v=out.setdefault((r["method"],r["family"]),[0,0,0,0])
        v[0]+=1;v[1]+=r["exact"];v[2]+=r["holdoutErrors"];v[3]+=r["work"]
    return out
for rows,summary in [(d["rows"],d["summary"]),(d["nav"],d["navigation"])]:
    result=verify(rows)
    for method in summary:
        for family in method["byFamily"]:
            assert result[(method["method"],family["family"]) ]==[family["n"],family["exact"],family["errors"],family["work"]]
assert len(d["rows"])==768 and len(d["nav"])==576
for r in d["full"]:
    target=tuple(bit(r["truth"],x) for x in range(4))
    matches=[m for m in range(16) if tuple(bit(m,x) for x in range(4))==target]
    assert matches==[r["truth"]]==r["candidates"] and r["recovered"]
assert len(d["full"])==16
for r in d["access"]:
    groups={}
    for x in range(16):
        groups.setdefault(x&((1<<r["width"])-1),[]).append(bit(r["target"],x))
    assert sum(max(Counter(g).values()) for g in groups.values())==r["knownLawMaxCorrect"]
    assert sum(bit(r["pred"],x)==bit(r["target"],x) for x in range(16))==r["learnedCorrect"]
worlds=range(256)
def truth(w): return ((w>>0)^(w>>1)^(w>>7))&1
def direct(w): return ((w&1)+((w>>1)&1)+((w>>7)&1))%2
full=sum(direct(w)==truth(w) for w in worlds)
partial=sum(direct(w&127)==truth(w) for w in worlds)
recoded=sum(direct((w^85)^85)==truth(w) for w in worlds)
assert (full,partial,recoded)==(256,128,256)
print("PASS Python semantic scoring: 1344 prediction rows, 64 access conditions, 16 full-table identifications")
print("PASS direct S002 control: full 256/256; partial 128/256; recoded 256/256")
