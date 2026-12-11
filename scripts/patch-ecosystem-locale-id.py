#!/usr/bin/env python3
"""patch-ecosystem-locale-id.py — terjemahkan string UI default @haxtheweb/ecosystem-web ke bahasa Indonesia.

Mengapa: ecosystem-web menarik locale via registerLocalization (localesPath dari
import.meta.url) yang TIDAK bisa diisi situs statis; string default Inggris
tertanam di source node_modules dan ter-bake ke custom/build/custom.es6.js saat
rebuild. Patch node_modules harus dijalankan ULANG setiap kali `npm install` —
jalankan skrip ini sebelum `npx rollup -c`:

    python3 scripts/patch-ecosystem-locale-id.py && (cd custom && npx rollup -c)

Aman dijalankan berulang (idempoten): hanya mengganti nilai berdasar pasangan
kunci+nilai, diproses per baris di dalam blok `this.t = { ... };`.
"""
import re
import sys

P = "/opt/data/home/hax-growth-teacher-haxcms/node_modules/@haxtheweb/ecosystem-web/ecosystem-web.js"

T = {
 "interactiveWeb":"Web interaktif","ecosystemWeb":"Web ekosistem","loading":"Memuat web…",
 "loadError":"Web gagal dimuat.","tours":"Tur","tourFor":"Tur untuk","followAStory":"Ikuti sebuah cerita",
 "overview":"Ikhtisar","pressPlay":"Tekan Putar untuk tur","play":"Putar","pause":"Jeda","replay":"Ulangi",
 "previous":"Langkah sebelumnya","next":"Langkah berikutnya","showAll":"Tampilkan semua","stepOf":"dari",
 "zoomIn":"Perbesar","zoomOut":"Perkecil","fit":"Setel ulang zoom","listView":"Tampilan daftar",
 "webView":"Tampilan web","open":"Buka","showIn":"Tampilkan di","backTo":"Kembali ke",
 "clear":"Hapus pilihan","howToRead":"Cara membaca web",
 "howToReadText":"Cincin menyebar dari pusat ke luar. Pilih ubin untuk melihat apa itu dan apa yang terhubung dengannya; ubin dengan lencana di sudut membuka web-nya sendiri.",
 "source":"Sumber","whenContributing":"Saat berkontribusi","newTab":"(terbuka di tab baru)",
 "connects":"terhubung ke","pillar":"Pilar","contrib":"Orang","org":"Organisasi dan ekosistem",
 "schema":"Kontrak skema","rel":"Relasi","dragHint":"Geser untuk pan · cubit atau Ctrl + gulir untuk zoom",
 "prerelease":"Pra-rilis","planned":"Direncanakan","gap":"Celah","inProgress":"Sedang berjalan",
 "overTime":"Dari waktu ke waktu","growTheWeb":"Tekan Putar untuk menumbuhkan web tahun demi tahun.",
 "today":"Hari ini","todayCaption":"Seluruh web dalam keadaannya hari ini.","nextYear":"Berikutnya",
 "nextCaption":"Rencana berikutnya:","everythingElse":"Sisanya","everythingElseCaption":"Sisa web ini.",
 "personJoins":"1 orang bergabung","peopleJoin":"{n} orang bergabung","andMore":"dan {n} lagi",
 "layers":"Lapisan","show":"Koneksi","readBy":"Lapisan","connectionsOnly":"Tidak ada","tour":"Tur",
 "endTour":"Akhiri tur","layer":"Lapisan","prevLayer":"Lapisan sebelumnya","nextLayer":"Lapisan berikutnya",
 "layerOff":"Matikan lapisan","aboutLayer":"Yang ditampilkan lapisan ini","siteMenu":"Menu situs",
 "search":"Cari","webs":"Web","websLabel":"Lompat ke sebuah web","websFromHere":"Terbuka dari sini",
 "websAll":"Semua web","searchLabel":"Cari di web","searchPlaceholder":"Cari orang, bagian, relasi",
 "searchMatches":"kecocokan","searchMatch":"kecocokan",
 "searchNone":'Tidak ada yang cocok. Coba orang, grup, ikon, atau kata kerja seperti "gaya".',
 "searchHelp":'Ketik nama, grup, ikon, atau kata kerja seperti "gaya".',
 "links":"tautan","present":"Layar penuh","layout":"Tata letak","layoutSide":"Samping",
 "layoutBelow":"Bawah","exitPresent":"Keluar layar penuh","notMeasured":"Belum diukur untuk ubin ini.",
 "faded":"redup: belum diukur","lensFresh":"Kesegaran","lensBus":"Bus factor","lensImpact":"Dampak",
 "lensEvidence":"Bukti","lensParity":"Paritas","lensReuse":"Pemanfaatan ulang","lensWeight":"Berat",
 "freshAbout":"Seberapa baru kode di balik ubin berubah: commit terakhir di main untuk path-nya. Titik sudut terisi berarti main berubah lebih dari 14 hari setelah rilis terakhir, jadi rilis perlu. Ubin redup tidak punya path kode untuk diperiksa.",
 "freshA":"Berubah dalam 90 hari terakhir","freshB":"Berubah tahun ini","freshC":"Sunyi lebih dari setahun",
 "freshText":"Perubahan terakhir di main {date}, {ago}.","freshReleased":"Rilis terakhir {date}.",
 "freshDue":"Main berubah sejak rilis terakhir.",
 "freshDueKey":"rilis tertunggu: main berubah 14+ hari setelah rilis terakhir","today0":"hari ini",
 "dayAgo":"sehari yang lalu","daysAgo":"{n} hari yang lalu","monthsAgo":"{n} bulan yang lalu",
 "busAbout":"Berapa banyak orang selain pemelihara yang terhubung ke tiap bagian kode, melalui koneksi apa pun di web mana pun. Hanya bagian kode yang dihitung (tautan repo atau npm, atau rilis); ubin lain redup. Lencana sudut menunjukkan jumlahnya.",
 "busA":"Dua orang atau lebih","busB":"Satu orang lain","busC":"Hanya pemelihara",
 "busText":"Selain pemelihara: {who}.","busNone":"Hanya pemelihara yang terhubung ke sana.",
 "impactAbout":"Seberapa banyak yang menyentuh sebuah ubin: koneksi uniknya di setiap web tempat ia muncul. Pita membagi web ini menjadi tiga.",
 "impactA":"Sepertiga paling terhubung","impactB":"Sepertiga tengah","impactC":"Sepertiga paling sedikit terhubung",
 "impactText":"{n} koneksi unik di {w} web.","impactText1":"{n} koneksi unik di 1 web.",
 "evidenceAbout":"Seberapa baik sebuah ubin didukung: sumber berkutat, tautan, dan bukti pada koneksinya.",
 "evidenceA":"Kuat: tiga atau lebih","evidenceB":"Cukup: satu atau dua","evidenceC":"Belum ada",
 "evidenceText":"{n} bukti: sumber, tautan, dan bukti koneksi.",
 "evidenceNone":"Belum ada sumber, tautan, atau bukti koneksi.",
 "parityAbout":"Dari run paritas: tiga titik per fitur, kiri ke kanan: pasangan API (Node.js dan PHP), CLI, Agen. Titik terisi cocok; titik kosong punya celah. Permukaan yang dibandingkan mendapat cincin polos; bagian yang direncanakan cincin putus-putus.",
 "parityApiAbout":"Untuk tiap operasi API: apakah backend PHP dan Node.js sama-sama mengimplementasikannya, dan apakah CLI serta server MCP memanggilnya. Ubin redup bukan operasi API.",
 "parityA":"Cocok di semua permukaan terukur","parityB":"Cocok sebagian","parityC":"Berkelah di semua permukaan terukur",
 "parityS":"Salah satu permukaan yang dibandingkan","parityP":"Direncanakan: perlu paritas",
 "paritySurface":"Salah satu permukaan yang dibandingkan run paritas: operasi seed yang sama dikirim ke masing-masing, dan situs yang ditulisnya dibandingkan.",
 "parityPlanned":"Direncanakan. Saat masuk, ia bergabung dengan run paritas di semua permukaan.",
 "parityMatch":"cocok","parityGap":"celah","parityNone":"belum diukur",
 "parityDotsKey":"terisi cocok, kosong bercelah, kecil belum diukur",
 "parityOp":"Backend PHP: {php}. Backend Node.js: {nodejs}. Dipanggil CLI: {cli}. Dipanggil MCP: {mcp}.",
 "reuseAbout":"Seberapa banyak HAX dibangun di atas kode sebuah ubin: berapa banyak paket elemen lain mengimpor paketnya, dan berapa banyak tema memuat file-nya. Hanya ubin yang berupa paket elemen yang diukur; ubin lain redup. Lencana sudut menunjukkan jumlah paket.",
 "reuseA":"Dipakai luas: 5+ paket atau mayoritas tema","reuseB":"Dipakai beberapa paket atau tema",
 "reuseC":"Belum ada yang mengimpor",
 "reuseText":"{package} diimpor {n} paket lain dan dimuat {themes} dari {total} tema.",
 "weightAbout":"Berapa biaya kode sebuah ubin bagi pengunjung: semua yang dimuat file utama paketnya, gzipped, tanpa kode pihak ketiga, dan bagian yang belum dimiliki situs dengan core tema bersama. Pita mengikuti bagian tambahan itu. Hanya ubin yang berupa paket elemen yang diukur; ubin lain redup.",
 "weightA":"Menambah 10 KB atau kurang","weightB":"Menambah 10 sampai 40 KB","weightC":"Menambah lebih dari 40 KB",
 "weightText":"{package}: filenya sendiri {gz}; memuat {load} semuanya, {adds} di luar core bersama.",
 "kb":"{n} KB","yes":"ya","no":"tidak","authorSource":"Sumber web",
 "authorHelp":"Web ini dua file di PRAW: Mermaid untuk strukturnya dan JSON untuk deskripsi, tautan, bukti, tur, dan tahun. Sunting di sana; tampilan ini menunjukkan apa yang dibaca elemen.",
 "copy":"Salin file ini","copied":"Tersalin","problems":"Masalah di web ini",
 "noProblems":"Tidak ada masalah ditemukan di web ini.",
}


def main():
    try:
        lines = open(P).read().splitlines(keepends=True)
    except FileNotFoundError:
        print("FILE TIDAK ADA:", P, file=sys.stderr)
        sys.exit(2)

    start = next((i for i, l in enumerate(lines) if "this.t = {" in l), None)
    if start is None:
        print("blok this.t tidak ditemukan — struktur paket berubah?", file=sys.stderr)
        sys.exit(3)
    end = next((i for i in range(start, len(lines))
                if re.match(r"^\s{4}\};\s*$", lines[i])), None)
    if end is None:
        print("penutup blok tidak ditemukan", file=sys.stderr)
        sys.exit(3)

    n = 0
    i = start
    while i <= end:
        l = lines[i]
        m = re.match(r'^(\s+)(\w+): "(.*)",\s*$', l)
        if m and m.group(2) in T:
            lines[i] = '%s%s: "%s",\n' % (m.group(1), m.group(2), T[m.group(2)])
            n += 1
        else:
            m2 = re.match(r'^(\s+)(\w+):\s*$', l)
            if m2 and m2.group(2) in T and i + 1 <= end:
                m3 = re.match(r'^(\s+)"(.*)",\s*$', lines[i + 1])
                if m3:
                    lines[i + 1] = '%s"%s",\n' % (m3.group(1), T[m2.group(2)])
                    n += 1
        i += 1

    src = "".join(lines)
    src = src.replace('\'Nothing matches. Try a person, a group, an icon or a verb like "styles".\'',
                      "'" + T["searchNone"] + "'")
    src = src.replace('\'Type a name, a group, an icon or a verb like "styles".\'',
                      "'" + T["searchHelp"] + "'")
    src = src.replace('parityDots: ["API pair (Node.js dan PHP)", "CLI", "Agent"]',
                      'parityDots: ["Pasangan API (Node.js dan PHP)", "CLI", "Agen"]')
    src = src.replace('parityDots: ["API pair (Node.js and PHP)", "CLI", "Agent"]',
                      'parityDots: ["Pasangan API (Node.js dan PHP)", "CLI", "Agen"]')
    open(P, "w").write(src)
    print("PATCH_OK baris kunci diproses:", n)


if __name__ == "__main__":
    main()
