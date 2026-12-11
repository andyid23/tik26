/**
 * Copyright 2026 HAX growth teacher site
 * @license Apache-2.0, see LICENSE for full text.
 */
/**
 * `gc-progress-board`
 * Papan progres Google Classroom anonim (kode AY-01..AY-nn) untuk HAXcms.
 * Sumber data: payload.json (schema classroom-progress/v1) hasil gc_sync.py.
 *
 * 3 mode view: summary | matrix | remedy. KKM default 75.
 * Nama asli siswa TIDAK pernah masuk payload.json; guru dapat memuat pemetaan
 * nama lokal (localStorage key gc_roster_map) via pemuat file yang tersembunyi
 * saat @media print.
 */
import { LitElement, html, css } from 'lit'
import { DDDSuper } from '@haxtheweb/d-d-d/d-d-d.js'

const ROSTER_KEY = 'gc_roster_map'
const SYMBOL = {
  NONE: '·',
  DONE: '✓',
  WAIT: '⏳',
  RECLAIM: '↩',
  LATE: '⏰',
  NA: '–',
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
            description: 'Kriteria ketercapaian minimal (default 75)',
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
      this.data = await response.json()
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

  gradeFor(student, idx) {
    const entry = (student.gradeByIdx || []).find(function (g) {
      return g.idx === idx
    })
    return entry ? entry.grade : null
  }

  renderDetail(student) {
    return html`<table class="detail-table">
      <thead>
        <tr>
          <th scope="col">Tugas</th>
          <th scope="col">Status</th>
          <th scope="col">Nilai</th>
        </tr>
      </thead>
      <tbody>
        ${(student.targetIdx || []).map((idx) => {
          const cell = this.symbolFor(student, idx)
          const grade = this.gradeFor(student, idx)
          return html`<tr>
            <td>${this.workTitle(idx)}</td>
            <td title="${cell.title}">${cell.symbol} ${cell.title}</td>
            <td>${grade === null ? '–' : grade}</td>
          </tr>`
        })}
      </tbody>
    </table>`
  }

  // --- turunan data --------------------------------------------------------

  workTitle(idx) {
    const work = (this.data && this.data.courseWork[idx]) || null
    return work ? work.title : 'Tugas ' + (idx + 1)
  }

  symbolFor(student, idx) {
    const target = student.targetIdx || []
    if (target.indexOf(idx) === -1) {
      return { symbol: SYMBOL.NA, title: 'tidak ditugaskan' }
    }
    if ((student.lateIdx || []).indexOf(idx) !== -1) {
      return { symbol: SYMBOL.LATE, title: 'terlambat' }
    }
    const entry = (student.states || []).find(function (s) {
      return s.idx === idx
    })
    const state = entry ? entry.state : 0
    if (state === 2) {
      return { symbol: SYMBOL.DONE, title: 'dinilai / dikembalikan' }
    }
    if (state === 1) {
      return { symbol: SYMBOL.WAIT, title: 'menunggu review' }
    }
    if (state === 3) {
      return { symbol: SYMBOL.RECLAIM, title: 'ditarik siswa' }
    }
    const work = (this.data && this.data.courseWork[idx]) || {}
    if (work.due && new Date(work.due).getTime() < Date.now()) {
      return { symbol: SYMBOL.LATE, title: 'lewat tenggat, belum dikumpulkan' }
    }
    return { symbol: SYMBOL.NONE, title: 'belum ada aksi' }
  }

  average(student) {
    const grades = (student.gradeByIdx || []).map(function (g) {
      return g.grade
    })
    if (!grades.length) {
      return null
    }
    return grades.reduce(function (a, b) {
      return a + b
    }, 0) / grades.length
  }

  fmt(n) {
    return Math.round(n * 10) / 10
  }

  missingIdx(student) {
    const target = student.targetIdx || []
    const states = student.states || []
    return target.filter(function (idx) {
      const entry = states.find(function (s) {
        return s.idx === idx
      })
      return !entry || entry.state === 0
    })
  }

  remedyDetail(student) {
    const work = (this.data && this.data.courseWork) || []
    const avg = this.average(student)
    const detail = {
      avg: avg,
      lowAvg: avg !== null && avg < this.kkm,
      kosong: [],
      remidi: [],
      tunggu: [],
      telat: [],
    }
    this.missingIdx(student).forEach(function (idx) {
      detail.kosong.push(work[idx] ? work[idx].title : 'Tugas ' + (idx + 1))
    })
    ;(student.gradeByIdx || []).forEach(function (g) {
      if (g.grade < this.kkm) {
        detail.remidi.push(
          (work[g.idx] ? work[g.idx].title : 'Tugas ' + (g.idx + 1)) +
            ' (' + g.grade + ')'
        )
      }
    }, this)
    ;(student.waitingReviewIdx || []).forEach(function (idx) {
      detail.tunggu.push(work[idx] ? work[idx].title : 'Tugas ' + (idx + 1))
    })
    ;(student.lateIdx || []).forEach(function (idx) {
      detail.telat.push(work[idx] ? work[idx].title : 'Tugas ' + (idx + 1))
    })
    return detail
  }

  remedyStudents() {
    const self = this
    const out = []
    ;(this.data.students || []).forEach(function (student) {
      const detail = self.remedyDetail(student)
      if (detail.lowAvg || detail.kosong.length) {
        out.push({ student: student, detail: detail })
      }
    })
    return out
  }

  waitingTotal() {
    return (this.data.students || []).reduce(function (sum, s) {
      return sum + (s.waitingReviewIdx || []).length
    }, 0)
  }

  // --- render --------------------------------------------------------------

  render() {
    if (this.error) {
      return html`<p class="state" role="alert">Gagal memuat data: ${this.error}</p>`
    }
    if (!this.data) {
      return html`<p class="state">Memuat data progres…</p>`
    }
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
      { label: 'Total siswa', value: (this.data.roster || []).length },
      { label: 'Jumlah tugas', value: (this.data.courseWork || []).length },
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
    const works = this.data.courseWork || []
    const students = this.data.students || []
    const self = this
    return html`<table>
      <caption>Matriks progres siswa — simbol: ✓ dinilai, ⏳ menunggu review, · belum ada aksi, ↩ ditarik, – tidak ditugaskan, ⏰ terlambat/lewat tenggat</caption>
      <thead>
        <tr>
          <th scope="col">Kode</th>
          ${works.map(function (w, i) {
            return html`<th scope="col" title="${w.title || ''}">${self.workTitle(i)}</th>`
          })}
          <th scope="col">Nilai</th>
          <th scope="col">Selesai</th>
          <th scope="col">Rata-rata</th>
        </tr>
      </thead>
      <tbody>
        ${students.map(function (student) {
          const avg = self.average(student)
          const name = self.displayName(student.id)
          return html`<tr>
            <td class="code">
              <button
                class="code"
                @click="${() => self.toggleDetail(student.id)}"
                aria-expanded="${self.selectedId === student.id ? 'true' : 'false'}"
              >
                ${student.id}
              </button>
              ${name ? html`<span class="name"> ${name}</span>` : html``}
            </td>
            ${works.map(function (w, idx) {
              const cell = self.symbolFor(student, idx)
              return html`<td class="cell-${cell.symbol}"
                title="${cell.title}">${cell.symbol}</td>`
            })}
            <td>
              ${(student.gradeByIdx || [])
                .map(function (g) { return g.grade })
                .join(', ') || '–'}
            </td>
            <td>${self.fmt(student.completionRate || 0)}%</td>
            <td>${avg === null ? '–' : self.fmt(avg)}</td>
          </tr>
          ${self.selectedId === student.id
            ? html`<tr class="detail">
                <td colspan="${works.length + 4}">${self.renderDetail(student)}</td>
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
        const s = entry.student
        const d = entry.detail
        const name = self.displayName(s.id)
        return html`<li>
          <div class="code">
            <button
              class="code"
              @click="${() => self.toggleDetail(s.id)}"
              aria-expanded="${self.selectedId === s.id ? 'true' : 'false'}"
            >
              ${s.id}
            </button>
            ${name ? html`<span class="name"> ${name}</span>` : html``}
          </div>
          ${self.selectedId === s.id ? self.renderDetail(s) : html``}
          <p class="reason">
            ${d.lowAvg ? html`<span>Rata-rata ${self.fmt(d.avg)} &lt; KKM ${self.kkm}</span>` : html``}
            ${d.kosong.length ? html`<span>${d.kosong.length} tugas kosong</span>` : html``}
          </p>
          <ul class="fix">
            ${d.kosong.length
              ? html`<li>Tugas kosong: ${d.kosong.join('; ')}</li>`
              : html``}
            ${d.remidi.length ? html`<li>Nilai di bawah KKM: ${d.remidi.join('; ')}</li>` : html``}
            ${d.tunggu.length ? html`<li>Menunggu review: ${d.tunggu.join('; ')}</li>` : html``}
            ${d.telat.length ? html`<li>Terlambat: ${d.telat.join('; ')}</li>` : html``}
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
        .cell-⏰ {
          color: var(--ddd-theme-default-error);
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
        .detail-row > td,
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
        @media print {
          .loader,
          .detail-row,
          .detail-table {
            display: none;
          }
        }
      `,
    ]
  }
}

globalThis.customElements.define(GcProgressBoard.tag, GcProgressBoard)

export { GcProgressBoard }
