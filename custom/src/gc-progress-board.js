/**
 * Copyright 2026 HAX growth teacher site
 * @license Apache-2.0, see LICENSE for full text.
 */
/**
 * `gc-progress-board`
 * Papan progres Google Classroom anonim (kode AY-01..AY-nn) untuk HAXcms.
 * Sumber data: files/payload.json skema v2 hasil gc_sync.py:
 *   {kelas: {id, nama, kkm}, siswa: [{kode}], tugas: [{id, judul, deskripsi,
 *    tenggat, url_materi, url_classroom}], status: [{kode, id_tugas, status, nilai}]}
 *
 * Aturan baku: nilai hanya angka bila status "dinilai"; rata-rata hanya dari
 * tugas "dinilai" bernilai numerik; tugas kosong = status "belum"; di bawah
 * KKM = status "dinilai" dan nilai < kelas.kkm.
 *
 * 3 mode view: summary | matrix | remedy.
 * Nama asli siswa TIDAK pernah masuk payload.json; guru dapat memuat pemetaan
 * nama lokal (localStorage key gc_roster_map) via pemuat file yang tersembunyi
 * saat @media print.
 */
import { LitElement, html, css } from 'lit'
import { DDDSuper } from '@haxtheweb/d-d-d/d-d-d.js'

const ROSTER_KEY = 'gc_roster_map'
const SYMBOL = {
  belum: '·',
  menunggu_review: '⏳',
  dinilai: '✓',
  dikembalikan: '↩',
  belum_ditugaskan: '–',
}

const STATUS_LABEL = {
  belum: 'belum',
  menunggu_review: 'menunggu review',
  dinilai: 'dinilai',
  dikembalikan: 'dikembalikan',
  belum_ditugaskan: 'tidak ditugaskan',
}

class GcProgressBoard extends DDDSuper(LitElement) {
  static get tag() {
    return 'gc-progress-board'
  }

  static get properties() {
    return {
      ...super.properties,
      src: { type: String, reflect: true },
      view: { type: String, reflect: true },
      kkm: { type: Number, reflect: true },
      data: { type: Object, state: true },
      rosterMap: { type: Object, state: true },
      error: { type: String, state: true },
      selectedId: { type: String, state: true },
    }
  }

  constructor() {
    super()
    this.src = 'files/payload.json'
    this.view = 'summary'
    this.kkm = 75
    this.data = null
    this.rosterMap = null
    this.error = ''
    this._loadedSrc = null
    this.selectedId = ''
  }

  // HAX integration: blok dapat dikonfigurasi langsung dari editor visual HAXcms.
  static get haxProperties() {
    return {
      canScale: true,
      canPosition: false,
      canEditSource: true,
      gizmo: {
        title: 'Papan Progres Kelas',
        description:
          'Ringkasan, matriks progres, dan remidi siswa dari data Google Classroom anonim (payload.json).',
        icon: 'icons:assignment',
        color: 'green',
        tags: ['pendidikan', 'classroom', 'progres'],
        groups: [],
        handles: [],
        meta: { author: 'gc-progress-board' },
      },
      settings: {
        configure: [
          {
            property: 'src',
            title: 'Sumber data',
            description: 'Path payload.json relatif akar situs',
            inputMethod: 'textfield',
          },
          {
            property: 'view',
            title: 'Mode tampilan',
            description: 'Ringkasan kelas, matriks per siswa, atau daftar remidi',
            inputMethod: 'select',
            options: {
              summary: 'Ringkasan',
              matrix: 'Matriks siswa',
              remedy: 'Remidi',
            },
          },
          {
            property: 'kkm',
            title: 'KKM',
            description: 'Kriteria ketercapaian minimal (default dari kelas.kkm / 75)',
            inputMethod: 'number',
          },
        ],
        advanced: [],
      },
      demoSchema: [
        {
          tag: 'gc-progress-board',
          properties: {
            src: 'files/payload.json',
            view: 'summary',
            kkm: 75,
          },
          content: '',
        },
      ],
    }
  }

  connectedCallback() {
    super.connectedCallback()
    this.loadRoster()
    if (this._loadedSrc !== this.src) {
      this.loadData()
    }
  }

  updated(changedProperties) {
    if (
      changedProperties.has('src') &&
      this._loadedSrc !== this.src
    ) {
      this.loadData()
    }
  }

  async loadData() {
    this.error = ''
    this.data = null
    try {
      const response = await fetch(this.src)
      if (!response.ok) {
        throw new Error('HTTP ' + response.status + ' saat memuat ' + this.src)
      }
      const json = await response.json()
      // Normalisasi: kelas mungkin tidak punya kkm -> pakai atribut/75.
      if (!json.kelas) {
        json.kelas = { id: 'kelas', nama: 'Kelas', kkm: this.kkm }
      }
      this.data = json
      // Sinkronkan kkm prop dengan kelas.kkm bila prop masih default.
      const kkmKelas = Number((json.kelas && json.kelas.kkm) || 0)
      if (kkmKelas > 0 && this.kkm === 75 && kkmKelas !== 75) {
        this.kkm = kkmKelas
      }
      this._loadedSrc = this.src
    } catch (err) {
      this.error = String(err)
    }
  }

  loadRoster() {
    try {
      const raw = globalThis.localStorage.getItem(ROSTER_KEY)
      this.rosterMap = raw ? JSON.parse(raw) : null
    } catch (err) {
      this.rosterMap = null
    }
  }

  displayName(id) {
    if (this.rosterMap && this.rosterMap[id]) {
      return this.rosterMap[id]
    }
    return ''
  }

  onRosterFile(event) {
    const input = event.target
    const file = input.files && input.files[0]
    if (!file) {
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const map = JSON.parse(String(reader.result))
        globalThis.localStorage.setItem(ROSTER_KEY, JSON.stringify(map))
        this.loadRoster()
      } catch (err) {
        this.error = 'Roster JSON tidak valid: ' + String(err)
      }
    }
    reader.readAsText(file)
  }

  clearRoster() {
    globalThis.localStorage.removeItem(ROSTER_KEY)
    this.loadRoster()
  }

  // --- interaksi klik nama (drill-down rincian tugas/nilai/status) ----------

  toggleDetail(id) {
    this.selectedId = this.selectedId === id ? '' : id
  }

  // --- turunan data (skema v2) ----------------------------------------------

  get kelas() {
    return (this.data && this.data.kelas) || { kkm: this.kkm }
  }

  get tugasList() {
    return (this.data && this.data.tugas) || []
  }

  get siswaList() {
    return (this.data && this.data.siswa) || []
  }

  /** kode -> { id_tugas -> {status, nilai} } */
  statusIndex() {
    const index = {}
    ;(this.data && this.data.status) || []
    ;((this.data && this.data.status) || []).forEach(function (s) {
      if (!index[s.kode]) {
        index[s.kode] = {}
      }
      index[s.kode][s.id_tugas] = { status: s.status, nilai: s.nilai }
    })
    return index
  }

  stateOf(kode, tid) {
    const idx = this._statusIdx
    const cell = (idx[kode] || {})[tid]
    return cell || { status: 'belum_ditugaskan', nilai: null }
  }

  workLabel(t) {
    // Judul tampilan = id (tugas-01..); judul Classroom masih data uji
    // ("jkjkjk" dst.) dan tetap muncul di title/panel rincian.
    return t.id || 'Tugas'
  }

  fmt(n) {
    return Math.round(n * 10) / 10
  }

  fmtNilai(n) {
    if (n === null || n === undefined || n === '') {
      return '–'
    }
    return String(Math.round(n * 10) / 10)
  }

  average(kode) {
    // Rata-rata HANYA dari status "dinilai" dengan nilai numerik.
    const rows = ((this.data && this.data.status) || []).filter(function (s) {
      return (
        s.kode === kode &&
        s.status === 'dinilai' &&
        typeof s.nilai === 'number'
      )
    })
    if (!rows.length) {
      return null
    }
    const total = rows.reduce(function (a, s) {
      return a + s.nilai
    }, 0)
    return total / rows.length
  }

  perSiswa(kode) {
    const detail = {
      avg: this.average(kode),
      kosong: [], // status "belum"
      remidi: [], // status "dinilai" dan nilai < KKM
      tunggu: [], // status "menunggu_review"
      dikembalikan: [],
    }
    const self = this
    this.tugasList.forEach(function (t) {
      const st = self.stateOf(kode, t.id)
      if (st.status === 'belum') {
        detail.kosong.push(t.id)
      } else if (st.status === 'menunggu_review') {
        detail.tunggu.push(t.id)
      } else if (st.status === 'dinilai') {
        if (typeof st.nilai === 'number' && st.nilai < self.kkm) {
          detail.remidi.push(t.id + ' (' + self.fmtNilai(st.nilai) + ')')
        }
      } else if (st.status === 'dikembalikan') {
        detail.dikembalikan.push(t.id)
      }
    })
    detail.perluRemidi = detail.kosong.length > 0 || (detail.avg !== null && detail.avg < this.kkm)
    detail.selesai = this.tugasList.length
      ? Math.round(
          ((this.tugasList.length - detail.kosong.length) /
            this.tugasList.length) * 100
        )
      : 0
    return detail
  }

  remedyStudents() {
    const out = []
    const self = this
    this.siswaList.forEach(function (s) {
      const detail = self.perSiswa(s.kode)
      if (detail.perluRemidi) {
        out.push({ kode: s.kode, detail: detail })
      }
    })
    return out
  }

  waitingTotal() {
    return ((this.data && this.data.status) || []).filter(function (s) {
      return s.status === 'menunggu_review'
    }).length
  }

  renderDetail(kode) {
    const self = this
    return html`<table class="detail-table">
      <thead>
        <tr>
          <th scope="col">Tugas</th>
          <th scope="col">Judul Classroom</th>
          <th scope="col">Status</th>
          <th scope="col">Nilai</th>
          <th scope="col">Tautan</th>
        </tr>
      </thead>
      <tbody>
        ${this.tugasList.map(function (t) {
          const st = self.stateOf(kode, t.id)
          const ada = st.status !== 'belum_ditugaskan'
          const link = t.url_classroom
            ? html`<a
                href="${t.url_classroom}"
                target="_blank"
                rel="noopener"
                >Kumpulkan tugas</a
              >`
            : ''
          return html`<tr>
            <td>${self.workLabel(t)}</td>
            <td>${t.judul || '–'}</td>
            <td
              title="${ada ? STATUS_LABEL[st.status] || st.status : 'tidak ditugaskan'}"
            >
              ${SYMBOL[st.status] || '·'}
              ${ada ? STATUS_LABEL[st.status] || st.status : 'tidak ditugaskan'}
            </td>
            <td>${self.fmtNilai(st.nilai)}</td>
            <td>${link}</td>
          </tr>`
        })}
      </tbody>
    </table>`
  }

  // --- render --------------------------------------------------------------

  render() {
    if (this.error) {
      return html`<p class="state" role="alert">Gagal memuat data: ${this.error}</p>`
    }
    if (!this.data) {
      return html`<p class="state">Memuat data progres…</p>`
    }
    this._statusIdx = this.statusIndex()
    let body = html``
    if (this.view === 'matrix') {
      body = this.renderMatrix()
    } else if (this.view === 'remedy') {
      body = this.renderRemedy()
    } else {
      body = this.renderSummary()
    }
    return html`${this.renderLoader()}${body}`
  }

  renderLoader() {
    const names = this.rosterMap
      ? Object.keys(this.rosterMap).length + ' nama lokal aktif'
      : 'belum ada nama lokal'
    return html`<div class="loader" part="loader">
      <label>
        Muat roster lokal (JSON {"AY-01": "Nama"}):
        <input type="file" accept=".json,application/json" @change="${this.onRosterFile}" />
      </label>
      <button @click="${this.clearRoster}">Hapus roster lokal</button>
      <span class="loader-status">${names}</span>
    </div>`
  }

  renderSummary() {
    const cards = [
      { label: 'Total siswa', value: this.siswaList.length },
      { label: 'Jumlah tugas', value: this.tugasList.length },
      { label: 'Menunggu review', value: this.waitingTotal(), tone: 'wait' },
      {
        label: 'Perlu remidi (KKM ' + this.kkm + ')',
        value: this.remedyStudents().length,
        tone: 'remedy',
      },
    ]
    return html`<div class="cards">
      ${cards.map(
        (c) => html`<div class="card ${c.tone || ''}">
          <div class="card-value">${c.value}</div>
          <div class="card-label">${c.label}</div>
        </div>`
      )}
    </div>`
  }

  renderMatrix() {
    const works = this.tugasList
    const siswa = this.siswaList
    const self = this
    return html`<table>
      <caption>Matriks progres siswa — simbol: ✓ dinilai, ⏳ menunggu review, · belum, ↩ dikembalikan, – tidak ditugaskan</caption>
      <thead>
        <tr>
          <th scope="col">Kode</th>
          ${works.map(function (t) {
            return html`<th scope="col" title="${t.judul || ''}">${self.workLabel(t)}</th>`
          })}
          <th scope="col">Selesai</th>
          <th scope="col">Rata-rata</th>
        </tr>
      </thead>
      <tbody>
        ${siswa.map(function (s) {
          const kode = s.kode
          const avg = self.average(kode)
          const detail = self.perSiswa(kode)
          const name = self.displayName(kode)
          return html`<tr>
            <td class="code">
              <button
                class="code"
                @click="${() => self.toggleDetail(kode)}"
                aria-expanded="${self.selectedId === kode ? 'true' : 'false'}"
              >
                ${kode}
              </button>
              ${name ? html`<span class="name"> ${name}</span>` : html``}
            </td>
            ${works.map(function (t) {
              const st = self.stateOf(kode, t.id)
              const ada = st.status !== 'belum_ditugaskan'
              return html`<td class="cell-${SYMBOL[st.status] || '·'}"
                title="${ada ? STATUS_LABEL[st.status] || st.status : 'tidak ditugaskan'}">${
                ada ? (st.status === 'dinilai' && typeof st.nilai === 'number'
                  ? self.fmtNilai(st.nilai)
                  : SYMBOL[st.status] || '·') : '–'
              }</td>`
            })}
            <td>${detail.selesai}%</td>
            <td>${avg === null ? '–' : self.fmt(avg)}</td>
          </tr>
          ${self.selectedId === kode
            ? html`<tr class="detail">
                <td colspan="${works.length + 3}">${self.renderDetail(kode)}</td>
              </tr>`
            : html``}`
        })}
      </tbody>
    </table>`
  }

  renderRemedy() {
    const entries = this.remedyStudents()
    if (!entries.length) {
      return html`<p class="state">Tidak ada siswa yang perlu remidi.</p>`
    }
    const self = this
    return html`<ul class="remedy-list">
      ${entries.map(function (entry) {
        const kode = entry.kode
        const d = entry.detail
        const name = self.displayName(kode)
        return html`<li>
          <div class="code">
            <button
              class="code"
              @click="${() => self.toggleDetail(kode)}"
              aria-expanded="${self.selectedId === kode ? 'true' : 'false'}"
            >
              ${kode}
            </button>
            ${name ? html`<span class="name"> ${name}</span>` : html``}
          </div>
          ${self.selectedId === kode ? self.renderDetail(kode) : html``}
          <p class="reason">
            ${d.avg !== null && d.avg < self.kkm
              ? html`<span>Rata-rata ${self.fmt(d.avg)} &lt; KKM ${self.kkm}</span>`
              : html``}
            ${d.kosong.length ? html`<span>${d.kosong.length} tugas kosong</span>` : html``}
          </p>
          <ul class="fix">
            ${d.kosong.length ? html`<li>Tugas kosong (belum dikumpulkan): ${d.kosong.join('; ')}</li>` : html``}
            ${d.remidi.length ? html`<li>Nilai di bawah KKM: ${d.remidi.join('; ')}</li>` : html``}
            ${d.tunggu.length ? html`<li>Menunggu review: ${d.tunggu.join('; ')}</li>` : html``}
            ${d.dikembalikan.length ? html`<li>Dikembalikan (perlu dikerjakan ulang): ${d.dikembalikan.join('; ')}</li>` : html``}
          </ul>
        </li>`
      })}
    </ul>`
  }

  // --- styles --------------------------------------------------------------

  static get styles() {
    return [
      super.styles,
      css`
        :host {
          display: block;
          font-family: var(--ddd-font-primary, sans-serif);
          color: var(--ddd-theme-default-coalyGray);
          background-color: var(--ddd-theme-default-white);
          border: var(--ddd-border-sm) solid var(--ddd-theme-default-limestoneLight);
          border-radius: var(--ddd-radius-md);
          padding: var(--ddd-spacing-4);
        }
        .loader {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: var(--ddd-spacing-3);
          padding: var(--ddd-spacing-2) 0 var(--ddd-spacing-3);
          font-size: var(--ddd-font-size-xs);
          color: var(--ddd-theme-default-slateGray);
          border-bottom: var(--ddd-border-sm) solid var(--ddd-theme-default-limestoneLight);
          margin-bottom: var(--ddd-spacing-3);
        }
        .loader input[type='file'] {
          font: inherit;
        }
        .loader button {
          font: inherit;
          border: var(--ddd-border-sm) solid var(--ddd-theme-default-limestoneLight);
          border-radius: var(--ddd-radius-sm);
          background-color: var(--ddd-theme-default-white);
          color: var(--ddd-theme-default-coalyGray);
          padding: var(--ddd-spacing-1) var(--ddd-spacing-2);
          cursor: pointer;
        }
        .loader button:hover,
        .loader button:focus-visible {
          background-color: var(--ddd-theme-default-limestoneLight);
        }
        .loader-status {
          color: var(--ddd-theme-default-success);
        }
        .state {
          padding: var(--ddd-spacing-3) 0;
        }
        .cards {
          display: flex;
          flex-wrap: wrap;
          gap: var(--ddd-spacing-3);
        }
        .card {
          flex: 1 1 140px;
          border: var(--ddd-border-sm) solid var(--ddd-theme-default-limestoneLight);
          border-radius: var(--ddd-radius-md);
          padding: var(--ddd-spacing-3);
          text-align: center;
          background-color: var(--ddd-theme-default-limestoneMaxLight);
        }
        .card-value {
          font-family: var(--ddd-font-heading, inherit);
          font-size: var(--ddd-font-size-xxl);
          font-weight: var(--ddd-font-weight-bold);
          color: var(--ddd-theme-default-nittanyNavy);
        }
        .card.wait .card-value {
          color: var(--ddd-theme-default-warning);
        }
        .card.remedy .card-value {
          color: var(--ddd-theme-default-error);
        }
        .card-label {
          font-size: var(--ddd-font-size-xs);
          color: var(--ddd-theme-default-slateGray);
        }
        table {
          width: 100%;
          border-collapse: collapse;
        }
        caption {
          text-align: left;
          font-size: var(--ddd-font-size-xs);
          color: var(--ddd-theme-default-slateGray);
          padding-bottom: var(--ddd-spacing-2);
        }
        th,
        td {
          border: var(--ddd-border-xs) solid var(--ddd-theme-default-limestoneLight);
          padding: var(--ddd-spacing-2) var(--ddd-spacing-3);
          font-size: var(--ddd-font-size-xs);
          text-align: left;
          vertical-align: top;
        }
        th {
          background-color: var(--ddd-theme-default-limestoneLight);
          font-weight: var(--ddd-font-weight-medium);
        }
        .cell-✓ {
          color: var(--ddd-theme-default-success);
          text-align: center;
        }
        .cell-⏳ {
          color: var(--ddd-theme-default-warning);
          text-align: center;
        }
        .cell-· {
          color: var(--ddd-theme-default-slateLight);
          text-align: center;
        }
        .cell-↩ {
          color: var(--ddd-theme-default-info);
          text-align: center;
        }
        .cell-– {
          color: var(--ddd-theme-default-slateLight);
          text-align: center;
        }
        .name {
          color: var(--ddd-theme-default-slateGray);
          font-style: italic;
        }
        .remedy-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: var(--ddd-spacing-3);
        }
        .remedy-list > li {
          border: var(--ddd-border-sm) solid var(--ddd-theme-default-limestoneLight);
          border-left: var(--ddd-border-lg) solid var(--ddd-theme-default-error);
          border-radius: var(--ddd-radius-sm);
          padding: var(--ddd-spacing-3);
        }
        .reason {
          display: flex;
          gap: var(--ddd-spacing-3);
          flex-wrap: wrap;
          font-weight: var(--ddd-font-weight-medium);
          margin: var(--ddd-spacing-1) 0;
        }
        .fix {
          margin: 0;
          padding-left: var(--ddd-spacing-5);
          font-size: var(--ddd-font-size-xs);
        }
        .code button {
          font: inherit;
          border: none;
          background: none;
          padding: 0;
          color: var(--ddd-theme-default-link);
          cursor: pointer;
          text-decoration: underline;
        }
        .code button:hover,
        .code button:focus-visible {
          color: var(--ddd-theme-default-navy);
        }
        .detail > td {
          background-color: var(--ddd-theme-default-limestoneMaxLight);
        }
        .detail-table {
          width: 100%;
          border-collapse: collapse;
          margin: var(--ddd-spacing-1) 0;
        }
        .detail-table th,
        .detail-table td {
          border: var(--ddd-border-xs) solid var(--ddd-theme-default-limestoneLight);
          padding: var(--ddd-spacing-1) var(--ddd-spacing-2);
          font-size: var(--ddd-font-size-xs);
        }
        .detail-table a {
          color: var(--ddd-theme-default-link);
        }
        @media print {
          .loader,
          .detail {
            display: none;
          }
        }
      `,
    ]
  }
}

globalThis.customElements.define(GcProgressBoard.tag, GcProgressBoard)

export { GcProgressBoard }
