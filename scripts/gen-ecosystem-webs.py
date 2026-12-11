#!/usr/bin/env python3
"""gen-ecosystem-webs.py — regenerasi files/ecosystem-webs.json dari files/payload.json.

Jalankan setelah gc_sync.py --course-id agar graf ekosistem selalu sinkron:
    python3 scripts/gen-ecosystem-webs.py

Format sesuai bundle PRAW yang dibaca @haxtheweb/ecosystem-web:
    {"order": [...], "webs": {"<id>": {"mmd": "<Mermaid + %%@>", "json": {"meta","nodes"}}}}
"""
import json
import time

SITE = "/opt/data/home/hax-growth-teacher-haxcms"
P = SITE + "/files/payload.json"
OUT = SITE + "/files/ecosystem-webs.json"

payload = json.load(open(P))
students = payload["roster"]
work = payload["courseWork"]
st = {s["id"]: s for s in payload["students"]}

SYM = {0: "belum", 1: "menunggu review", 2: "dinilai", 3: "ditarik"}
grade = {}
for sid, s in st.items():
    for g in s.get("gradeByIdx", []):
        grade[(sid, g["idx"])] = g["grade"]

lines = [
    "flowchart TB",
    '  subgraph kelas ["Kelas Tess"]',
    '    main(("Kelas Tess"))',
    "  end",
    '  subgraph siswa ["Siswa"]',
]
for i, s in enumerate(students):
    lines.append('    s%d(("%s"))' % (i, s["id"]))
lines += ["  end", '  subgraph tugas ["Tugas"]']
for i, w in enumerate(work):
    lines.append('    t%d["%s"]' % (i, w["title"]))
lines.append("  end")
lines.append("  %%@ group kelas tier=0")
lines.append("  %%@ group siswa tier=1")
lines.append("  %%@ group tugas tier=2")
lines.append("  %%@ node main icon=hax:site-map color=beaverBlue motion=pulse")
for i in range(len(students)):
    lines.append("  %%@ node s%d icon=icons:face color=skyBlue motion=pop" % i)
for i in range(len(work)):
    lines.append("  %%@ node t%d icon=icons:assignment color=wonderPurple motion=lift" % i)
for i in range(len(students)):
    lines.append("  main ==>|memiliki| s%d" % i)
for i in range(len(work)):
    lines.append("  main -->|menugaskan| t%d" % i)
for sid, s in st.items():
    si = [x["id"] for x in students].index(sid)
    for x in s.get("states", []):
        idx = x["idx"]
        lab = SYM.get(x["state"], "belum")
        g = grade.get((sid, idx))
        if isinstance(g, (int, float)):
            lab += ": %d" % g
        lines.append("  s%d -->|%s| t%d" % (si, lab, idx))

nodes = {
    "main": {
        "desc": "Kelas Tess: %d siswa, %d tugas (payload anonim)"
        % (len(students), len(work)),
        "source": {"label": "files/payload.json", "url": "files/payload.json"},
        "always": True,
    }
}
for i, s in enumerate(students):
    d = st[s["id"]]
    gs = [g["grade"] for g in d.get("gradeByIdx", [])]
    avg = round(sum(gs) / len(gs), 1) if gs else None
    nodes["s%d" % i] = {
        "desc": "Selesai %s%% dari %d target%s"
        % (
            d.get("completionRate", 0),
            len(d.get("targetIdx", [])),
            " | rata-rata %s" % avg if avg is not None else "",
        ),
        "source": {"label": "files/payload.json", "url": "files/payload.json"},
    }
for i, w in enumerate(work):
    nodes["t%d" % i] = {
        "desc": ("Tenggat %s" % w["due"]) if w.get("due") else "Tanpa tenggat",
        "source": {"label": "files/payload.json", "url": "files/payload.json"},
    }

bundle = {
    "order": ["main"],
    "webs": {
        "main": {
            "mmd": "\n".join(lines),
            "json": {
                "meta": {
                    "name": "Kelas Tess",
                    "updated": time.strftime("%Y-%m-%d"),
                    "about": "Graf ekosistem kelas dari files/payload.json (anonim AY-01). Struktur di mmd; deskripsi di nodes.",
                },
                "nodes": nodes,
            },
        }
    },
}
open(OUT, "w").write(json.dumps(bundle, indent=1, ensure_ascii=False))
edges = sum(1 for l in lines if " -->|" in l or " ==>" in l)
print("WRITTEN:", OUT, "| edges:", edges, "| nodes:", len(nodes))
