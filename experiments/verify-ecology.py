"""Independent implementation of finite partition and route checks; not external replication."""
import itertools
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parent

def repertoire(mask):
    groups={}
    for w in range(8):
        groups.setdefault(w & mask, []).append(w)
    return {sum(v << w for g,v in zip(groups.values(), vals) for w in g)
            for vals in itertools.product((0,1), repeat=len(groups))}
sets=[repertoire(m) for m in range(8)]
assert list(map(len,sets))==[2,4,4,16,4,16,16,256]
graphs={"none":[],"direct":[(0,1),(2,1)],"relay":[(0,2),(2,1)],"full":[(a,b) for a in range(3) for b in range(3) if a!=b]}
assignments={"intact":[0,1,2],"redundant":[0,1,0],"uniform":[1,1,1],"A-lost":[None,1,2],"A-cloned-B":[1,1,2],"A-restored":[0,1,2],"C-lost":[0,1,None],"C-cloned-B":[0,1,1],"C-restored":[0,1,2]}
ec=json.loads((ROOT/"CE01-results.json").read_text())
assert len(ec["rows"])==180
assert len({(r["condition"],r["topology"],r["budget"]) for r in ec["rows"]})==180
for r in ec["rows"]:
    a=assignments[r["condition"]]
    assert a==r["assignment"]
    start=tuple(0 if x is None else 1<<x for x in a)
    edges=[(i,j) for i,j in graphs[r["topology"]] if a[i] is not None and a[j] is not None]
    states={start}
    for _ in range(r["budget"]):
        for st in tuple(states):
            for i,j in edges:
                for b in (1,2,4):
                    if st[i]&b:
                        nxt=list(st);nxt[j]|=b;states.add(tuple(nxt))
    best=max(len(sets[st[1]]) for st in states)
    witness=list(start)
    assert r["used"]==len(r["schedule"])<=r["budget"]
    for msg in r["schedule"]:
        i,j,b=msg["from"],msg["to"],1<<msg["bit"]
        assert (i,j) in edges and witness[i]&b and not witness[j]&b
        witness[j]|=b
    assert witness[1]==r["receiverMask"]
    reach=sets[witness[1]];pool=start[0]|start[1]|start[2]
    solo=set().union(*(sets[m] for m,x in zip(start,a) if x is not None))
    assert best==len(reach)==r["receiverReach"]
    assert r["poolMask"]==pool and r["pooledReach"]==len(sets[pool])
    assert r["soloUnion"]==len(solo)
    assert r["synergy"]==len(reach-solo) and r["lostSolo"]==len(solo-reach)
    assert r["unreachableFromPool"]==256-len(sets[pool])
    assert r["routingGap"]==len(sets[pool])-len(reach)
    assert r["parity"]==(150 in reach)
s=json.loads((ROOT/"S004-P1-results.json").read_text())
assert len(s["rows"])==12
for r in s["rows"]:
    obs=r["observations"]
    solo=set().union(*(sets[1<<i] for i in obs))
    senders={"none":[],"A-to-B":[0],"C-to-B":[2],"both-to-B":[0,2]}[r["routing"]]
    mask=1<<obs[1]
    for i in senders: mask|=1<<obs[i]
    assert set(r["individualUnion"])==solo and set(r["reachable"])==sets[mask]
    assert set(r["synergy"])==sets[mask]-solo and set(r["lostSolo"])==solo-sets[mask]
    assert r["communicationBits"]==len(senders)
print("PASS independent partition and bounded routing checker: 180 CE01 + 12 S004-P1 conditions")
