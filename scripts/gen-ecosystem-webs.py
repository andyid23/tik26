#!/usr/bin/env python3
"""gen-ecosystem-webs.py — regenerasi files/ecosystem-webs.json dari files/payload.json.

Jalankan setelah gc_sync.py --course-id agar graf ekosistem selalu sinkron:
    python3 scripts/gen-ecosystem-webs.py

Skema payload v2: {kelas, siswa, tugas, status}. Label tampilan tugas = id
(tugas-01..) karena judul Classroom masih data uji; judul asli tetap muncul
di panel detail. Semua URL tautan wajib absolut http(s) — safeUrl() komponen
ecosystem-web menolak URL relatif (berubah jadi href="#").
"""
import json
import time

SITE = "/opt/data/home/hax-growth-teacher-haxcms"
P = SITE + "/files/payload.json"
OUT = SITE + "/files/ecosystem-webs.json"

BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli",
         "Agustus", "September", "Oktober", "November", "Desember"]
KKM_DEFAULT = 75


def fmt_tanggal(iso: str | None) -> str:
    """2026-12-18 -> 18 Desember 2026; None -> Tanpa tenggat."""
    if not iso:
        return "Tanpa tenggat"
    y, m, d = iso.split("-")
    return "%d %s %s" % (int(d), BULAN[int(m) - 1], y)


payload = json.load(open(P))
kelas = payload.get("kelas") or {}
nama_kelas = kelas.get("nama", "Kelas Tess")
kkm = kelas.get("kkm", KKM_DEFAULT)
siswa = [s["kode"] for s in payload.get("siswa", [])]
tugas = payload.get("tugas", [])

# (kode, id_tugas) -> {status, nilai}
status_map = {
    (s["kode"], s["id_tugas"]): s for s in payload.get("status", [])
}


def state_of(kode: str, tid: str) -> tuple[str, float | None]:
    st = status_map.get((kode, tid)) or {}
    return st.get("status", "belum"), st.get("nilai")


def per_siswa(kode: str) -> dict:
    """Ringkasan satu siswa sesuai aturan baku payload."""
    dinilai = []
    kosong = 0
    menunggu = 0
    remidi = []  # (id_tugas, nilai) di bawah KKM
    for t in tugas:
        st, nl = state_of(kode, t["id"])
        if st == "belum":
            kosong += 1
        elif st == "menunggu_review":
            menunggu += 1
        elif st == "dinilai" and isinstance(nl, (int, float)):
            dinilai.append(nl)
            if nl < kkm:
                remidi.append((t["id"], nl))
    avg = round(sum(dinilai) / len(dinilai), 1) if dinilai else None
    return {"avg": avg, "dinilai": len(dinilai), "kosong": kosong,
            "menunggu": menunggu, "remidi": remidi}


ringkas = {kode: per_siswa(kode) for kode in siswa}
n_remidi = sum(1 for kode in siswa
               if ringkas[kode]["kosong"] or (ringkas[kode]["avg"] is not None
                                              and ringkas[kode]["avg"] < kkm))
n_menunggu = sum(1 for t in tugas for kode in siswa
                 if state_of(kode, t["id"])[0] == "menunggu_review")

lines = [
    "flowchart TB",
    '  subgraph kelas ["%s"]' % nama_kelas,
    '    main(("%s"))' % nama_kelas,
    "  end",
    '  subgraph siswa ["Siswa"]',
]
for i, kode in enumerate(siswa):
    lines.append('    s%d(("%s"))' % (i, kode))
lines += ["  end", '  subgraph tugas ["Tugas"]']
for j, t in enumerate(tugas):
    lines.append('    t%d["%s"]' % (j, t["id"]))  # judul tampilan = id
lines.append("  end")
lines.append("  %%@ group kelas tier=0")
lines.append("  %%@ group siswa tier=1")
lines.append("  %%@ group tugas tier=2")
lines.append("  %%@ node main icon=hax:site-map color=beaverBlue motion=pulse")
for i in range(len(siswa)):
    lines.append("  %%@ node s%d icon=icons:face color=skyBlue motion=pop" % i)
for j in range(len(tugas)):
    lines.append("  %%@ node t%d icon=icons:assignment color=wonderPurple motion=lift" % j)
for i in range(len(siswa)):
    lines.append("  main ==>|memiliki| s%d" % i)
for j in range(len(tugas)):
    lines.append("  main -->|menugaskan| t%d" % j)
for i, kode in enumerate(siswa):
    for j, t in enumerate(tugas):
        st, nl = state_of(kode, t["id"])
        lab = st
        if st == "dinilai" and isinstance(nl, (int, float)):
            lab = "dinilai: %g" % nl  # nilai hanya pada dinilai (aturan baku)
        lines.append("  s%d -->|%s| t%d" % (i, lab, j))

# node main: ringkasan kelas — TANPA field source (tautan relatif = href="#" via safeUrl)
nodes = {
    "main": {
        "desc": "%d siswa, %d tugas. Menunggu review: %d. Perlu remidi (KKM %d / tugas kosong): %d siswa."
                % (len(siswa), len(tugas), n_menunggu, kkm, n_remidi),
        "always": True,
    }
}
for i, kode in enumerate(siswa):
    r = ringkas[kode]
    txt = ("Rata-rata %s (dari %d tugas dinilai). Tugas kosong: %d. "
           "Menunggu review: %d." % (
               ("%g" % r["avg"]) if r["avg"] is not None else "–",
               r["dinilai"], r["kosong"], r["menunggu"]))
    if r["remidi"]:
        txt += " Di bawah KKM: " + ", ".join(
            "%s (%g)" % (tid, nl) for tid, nl in r["remidi"])
    nodes["s%d" % i] = {"desc": txt}
for j, t in enumerate(tugas):
    stat = [state_of(kode, t["id"])[0] for kode in siswa]
    d = "Judul Classroom: %s. Tenggat: %s." % (
        t.get("judul") or "-", fmt_tanggal(t.get("tenggat")))
    if t.get("deskripsi"):
        d += " Instruksi: %s." % t["deskripsi"]
    d += " Status: %d belum, %d menunggu review, %d dinilai." % (
        stat.count("belum"), stat.count("menunggu_review"), stat.count("dinilai"))
    node = {"desc": d}
    links = {}
    if t.get("url_materi"):
        links["Buka materi"] = t["url_materi"]
    if t.get("url_classroom"):
        links["Kumpulkan tugas"] = t["url_classroom"]
    if links:
        node["links"] = links
    nodes["t%d" % j] = node

bundle = {
    "order": ["main"],
    "webs": {
        "main": {
            "mmd": "\n".join(lines),
            "json": {
                "meta": {
                    "name": nama_kelas,
                    "updated": time.strftime("%Y-%m-%d"),
                    "about": "Graf ekosistem kelas dari files/payload.json (anonim AY-01). Struktur di mmd; deskripsi dan tautan di nodes.",
                },
                "nodes": nodes,
            },
        }
    },
}
open(OUT, "w").write(json.dumps(bundle, indent=1, ensure_ascii=False))
edges = sum(1 for l in lines if " -->|" in l or " ==>" in l)
print("WRITTEN:", OUT, "| edges:", edges, "| nodes:", len(nodes),
      "| remidi:", n_remidi, "| menunggu:", n_menunggu)
