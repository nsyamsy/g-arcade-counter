const $ = (id) => document.getElementById(id)

/* ================= i18n ================= */

const I18N = {
  id: {
    brandSub: 'Kalkulator poin lokal Google Cloud Arcade & pendamping Fasilitator',
    langAria: 'Pilih bahasa',
    themeAria: 'Ganti tema terang/gelap',
    themeLight: 'Terang',
    themeDark: 'Gelap',
    lookupHeading: 'Cek Profil Cloud Skills Boost',
    lookupDesc: 'Tempel tautan profil publikmu dan hitung poin Season 2026 secara instan.',
    profileLabel: 'URL Profil Publik atau UUID',
    profilePlaceholder: 'https://www.cloudskillsboost.google/public_profiles/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
    submit: 'Hitung Poin',
    submitLoading: 'Menghitung…',
    profileHint: 'Pastikan visibilitas profilmu sudah diatur ke <strong>Public</strong> di Cloud Skills Boost.',
    emptyTitle: 'Siap Menghitung Poin Arcade 2026',
    emptyDesc:
      'Tempel tautan profil publik Google Cloud Skills Boost kamu di atas untuk menghitung poin Season 2026, progres Milestone Fasilitator, Bonus AI Agent, dan Arcade Build-a-thon.',
    ruleBaseTitle: 'Base Poin',
    ruleBaseDesc: '1 Arcade Game = 1 poin (game spesial Jan–Jun bernilai 2–3 poin). 2 Skill Badge resmi = 1 poin.',
    ruleMilestoneTitle: 'Milestone Fasilitator',
    ruleMilestoneDesc: 'M1 (+7), M2 (+18), M3 (+29), Ultimate (+40). Hanya bonus tertinggi yang dihitung.',
    ruleBonusTitle: 'Bonus Tambahan',
    ruleBonusDesc: 'Proyek AI Agent (+10 poin) dan Arcade Build-a-thon (+6 s.d. +7 poin).',
    loadingText: 'Mengambil dan menghitung badge dari profil publik…',
    errorTitle: 'Gagal Memuat Profil',
    retry: 'Coba Lagi',
    openProfile: 'Buka profil publik',
    summaryAria: 'Ringkasan Poin',
    grandTotalLabel: 'Grand Total Poin',
    tierNone: 'Belum Masuk Tier',
    cellGame: 'Arcade Game (Season)',
    cellSkill: 'Skill Badge (Season)',
    cellMilestone: 'Bonus Milestone',
    cellManual: 'Bonus Klaim Manual',
    milestoneHeading: 'Milestone Fasilitator',
    milestoneDesc:
      'Dihitung dari badge yang diselesaikan selama periode Fasilitator (13 Jul – 29 Sep 2026). Bonus tidak akumulatif.',
    bonusHeading: 'Bonus Milestone & Build-a-thon',
    bonusDesc: 'Centang klaim yang sudah kamu selesaikan & verifikasi. Tersimpan otomatis di browser lokal.',
    aiAgentTitle: 'Bonus Milestone AI Agent',
    aiAgentPts: '+10 poin',
    aiAgentSub: 'Syarat: terdaftar kohort, M1 terbuka, 4 badge GEAR selesai, dan form terverifikasi.',
    buildathonTitle: 'Arcade Build-a-thon: Deploy Your AI Agent',
    buildathonPts: '+6 poin',
    buildathonSubDefault: 'Build, deploy public AI agent ke Cloud Run, dan isi form verifikasi.',
    buildathonSubDetected: (t) => `Terdeteksi di profil (${t}). Pastikan form verifikasi sudah diisi.`,
    socialTitle: 'Bonus Demo Media Sosial Build-a-thon',
    socialPts: '+1 poin',
    socialSub: 'Posting screen recording demo live agent dengan tagar resmi (#GoogleCloudArcade #GEAR #Arcadebuildathon).',
    tiersHeading: 'Tier Hadiah Arcade 2026',
    tiersDesc: 'Sistem waterfall dengan kuota terbatas — makin awal poinmu terkunci, makin aman posisimu.',
    badgesHeading: 'Rincian Badge Season 2026',
    badgeSummaryDefault: 'Menampilkan badge dalam periode Januari–Desember 2026.',
    searchLabel: 'Cari nama badge',
    searchPlaceholder: 'Cari badge…',
    filterAll: 'Semua',
    filterGame: 'Arcade Game',
    filterSkill: 'Skill Badge',
    filterBuildathon: 'Build-a-thon',
    filterUnknown: 'Tidak Berpoin',
    footerHtml:
      'Berjalan 100% lokal di perangkatmu. Aturan poin mengacu pada dokumentasi <a href="https://arcadehub.web.id/" target="_blank" rel="noopener noreferrer">Arcade Hub</a> & <a href="https://go.skills.google/arcade" target="_blank" rel="noopener noreferrer">Google Cloud Arcade</a>.',
    // dynamic strings
    pointsUnit: 'poin',
    facilCounts: (g, s) => `${g} Game · ${s} Skill Badge`,
    msActive: 'Aktif',
    msDone: 'Tercapai',
    msSeasonToggle: 'Simulasi hitung semua badge Season 2026 (Jan-Des)',
    msNeedBoth: (g, s) => `Kurang ${g} Game & ${s} Skill Badge`,
    msNeedGame: (g) => `Kurang ${g} Game`,
    msNeedSkill: (s) => `Kurang ${s} Skill Badge`,
    msOutsideNote: (g, s) => `Info: Di luar periode Fasilitator (13 Jul-29 Sep), ada ${g} Game & ${s} Skill Badge tambahan di Season 2026.`,
    msBonus: (b) => `+${b} poin`,
    tierReached: 'Tercapai',
    tierNeed: (d) => `Kurang ${d} poin`,
    tierRange: (min, max) => ` (${min}${max === Infinity ? '+' : `–${max}`} poin, kuota ${max === Infinity ? '∞' : max})`,
    tierSpots: (n) => n.toLocaleString('id-ID'),
    badgeSummary: (total, unknown) => `Total ${total} badge di Season 2026 (${unknown} tidak berpoin / course biasa).`,
    noBadges: 'Tidak ada badge yang cocok dengan filter ini.',
    invalidDate: 'Tanggal tidak terbaca',
    errorNetwork: 'Terjadi kesalahan jaringan.',
    errorCalc: 'Gagal menghitung profil.',
    errorEmptyInput: 'Masukkan URL profil publik atau UUID terlebih dahulu.',
    // toasts
    toastSuccessTitle: 'Poin berhasil dihitung!',
    toastSuccessMsg: (n, t) => `Grand total ${n} poin${t ? ` — tier ${t}` : ''}.`,
    toastErrorTitle: 'Gagal memuat profil',
    toastWarnTitle: 'Input kosong',
    toastSavedTitle: 'Tersimpan',
    toastSavedMsg: 'Klaim bonus diperbarui di browser lokal.',
    toastThemeTitle: 'Tema diubah',
    toastLangTitle: 'Language',
    toastLangMsg: (l) => (l === 'id' ? 'Bahasa Indonesia aktif.' : 'English enabled.'),
  },
  en: {
    brandSub: 'Local Google Cloud Arcade points calculator & Facilitator companion',
    langAria: 'Select language',
    themeAria: 'Toggle light/dark theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    lookupHeading: 'Check Cloud Skills Boost Profile',
    lookupDesc: 'Paste your public profile link and instantly calculate your 2026 Season points.',
    profileLabel: 'Public Profile URL or UUID',
    profilePlaceholder: 'https://www.cloudskillsboost.google/public_profiles/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
    submit: 'Calculate Points',
    submitLoading: 'Calculating…',
    profileHint: 'Make sure your profile visibility is set to <strong>Public</strong> on Cloud Skills Boost.',
    emptyTitle: 'Ready to Count Your Arcade 2026 Points',
    emptyDesc:
      'Paste your public Google Cloud Skills Boost profile link above to calculate your 2026 Season points, Facilitator Milestone progress, AI Agent Bonus, and Arcade Build-a-thon.',
    ruleBaseTitle: 'Base Points',
    ruleBaseDesc: '1 Arcade Game = 1 point (special Jan–Jun games worth 2–3 points). 2 official Skill Badges = 1 point.',
    ruleMilestoneTitle: 'Facilitator Milestone',
    ruleMilestoneDesc: 'M1 (+7), M2 (+18), M3 (+29), Ultimate (+40). Only the highest bonus counts.',
    ruleBonusTitle: 'Extra Bonuses',
    ruleBonusDesc: 'AI Agent project (+10 pts) and Arcade Build-a-thon (+6 up to +7 pts).',
    loadingText: 'Fetching and counting badges from the public profile…',
    errorTitle: 'Failed to Load Profile',
    retry: 'Try Again',
    openProfile: 'Open public profile',
    summaryAria: 'Points summary',
    grandTotalLabel: 'Grand Total Points',
    tierNone: 'No Tier Yet',
    cellGame: 'Arcade Games (Season)',
    cellSkill: 'Skill Badges (Season)',
    cellMilestone: 'Milestone Bonus',
    cellManual: 'Manual Claim Bonus',
    milestoneHeading: 'Facilitator Milestone',
    milestoneDesc:
      'Counted from badges completed during the Facilitator period (Jul 13 – Sep 29, 2026). Bonuses are not cumulative.',
    bonusHeading: 'Milestone Bonus & Build-a-thon',
    bonusDesc: 'Tick the claims you have completed & verified. Saved automatically in your local browser.',
    aiAgentTitle: 'AI Agent Milestone Bonus',
    aiAgentPts: '+10 pts',
    aiAgentSub: 'Requirements: enrolled in cohort, M1 unlocked, 4 GEAR badges completed, and a verified form.',
    buildathonTitle: 'Arcade Build-a-thon: Deploy Your AI Agent',
    buildathonPts: '+6 pts',
    buildathonSubDefault: 'Build, deploy a public AI agent to Cloud Run, and fill in the verification form.',
    buildathonSubDetected: (t) => `Detected on your profile (${t}). Make sure the verification form is filled in.`,
    socialTitle: 'Build-a-thon Social Media Demo Bonus',
    socialPts: '+1 pt',
    socialSub: 'Post a screen recording of your live agent demo with the official hashtags (#GoogleCloudArcade #GEAR #Arcadebuildathon).',
    tiersHeading: 'Arcade 2026 Prize Tiers',
    tiersDesc: 'Waterfall system with limited quota — the earlier your points lock in, the safer your position.',
    badgesHeading: '2026 Season Badge Breakdown',
    badgeSummaryDefault: 'Showing badges earned within January–December 2026.',
    searchLabel: 'Search badge name',
    searchPlaceholder: 'Search badges…',
    filterAll: 'All',
    filterGame: 'Arcade Games',
    filterSkill: 'Skill Badges',
    filterBuildathon: 'Build-a-thon',
    filterUnknown: 'No Points',
    footerHtml:
      'Runs 100% locally on your device. Point rules follow the <a href="https://arcadehub.web.id/" target="_blank" rel="noopener noreferrer">Arcade Hub</a> & <a href="https://go.skills.google/arcade" target="_blank" rel="noopener noreferrer">Google Cloud Arcade</a> documentation.',
    // dynamic strings
    pointsUnit: 'pts',
    facilCounts: (g, s) => `${g} Games · ${s} Skill Badges`,
    msActive: 'Active',
    msDone: 'Reached',
    msSeasonToggle: 'Simulate using all Season 2026 badges (Jan-Dec)',
    msNeedBoth: (g, s) => `Need ${g} Games & ${s} Skill Badges`,
    msNeedGame: (g) => `Need ${g} more Games`,
    msNeedSkill: (s) => `Need ${s} more Skill Badges`,
    msOutsideNote: (g, s) => `Note: Outside the Facilitator window (Jul 13-Sep 29), you have ${g} extra Games & ${s} Skill Badges in Season 2026.`,
    msBonus: (b) => `+${b} pts`,
    tierReached: 'Reached',
    tierNeed: (d) => `${d} pts to go`,
    tierRange: (min, max) => ` (${min}${max === Infinity ? '+' : `–${max}`} pts, quota ${max === Infinity ? '∞' : max})`,
    tierSpots: (n) => n.toLocaleString('en-US'),
    badgeSummary: (total, unknown) => `${total} badges in the 2026 Season (${unknown} non-scoring / regular courses).`,
    noBadges: 'No badges match this filter.',
    invalidDate: 'Unknown date',
    errorNetwork: 'A network error occurred.',
    errorCalc: 'Failed to calculate profile.',
    errorEmptyInput: 'Please enter a public profile URL or UUID first.',
    // toasts
    toastSuccessTitle: 'Points calculated!',
    toastSuccessMsg: (n, t) => `Grand total ${n} points${t ? ` — ${t} tier` : ''}.`,
    toastErrorTitle: 'Failed to load profile',
    toastWarnTitle: 'Empty input',
    toastSavedTitle: 'Saved',
    toastSavedMsg: 'Bonus claims updated in local browser storage.',
    toastThemeTitle: 'Theme changed',
    toastLangTitle: 'Language',
    toastLangMsg: (l) => (l === 'id' ? 'Bahasa Indonesia aktif.' : 'English enabled.'),
  },
}

const state = {
  data: null,
  filter: 'all',
  search: '',
  useSeasonMilestone: false,
  lang: localStorage.getItem('arcade_counter_lang') || 'en',
  manual: {
    aiAgent: false,
    buildathon: false,
    buildathonSocial: false,
  },
}

function t(key, ...args) {
  const dict = I18N[state.lang] || I18N.id
  const val = dict[key] ?? I18N.id[key]
  if (typeof val === 'function') return val(...args)
  return val
}

const STORAGE_PREFIX = 'arcade_counter_manual:'
const THEME_KEY = 'arcade_counter_theme'
const LANG_KEY = 'arcade_counter_lang'

/* ================= Toast alerts ================= */

const TOAST_ICONS = {
  success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8h.01"/><path d="M12 12v4"/></svg>',
}

const TOAST_DURATION = 5200

function showToast(type, title, msg, opts = {}) {
  const stack = $('toastStack')
  if (!stack) return null

  // dedupe: replace an identical visible toast instead of stacking copies
  const existing = stack.querySelector(`.toast[data-key="${opts.key}"]`)
  if (existing) dismissToast(existing, true)

  const el = document.createElement('div')
  el.className = `toast ${type}`
  if (opts.key) el.dataset.key = opts.key
  el.setAttribute('role', type === 'error' ? 'alert' : 'status')

  const icon = document.createElement('span')
  icon.className = 'toast-icon'
  icon.innerHTML = TOAST_ICONS[type] || TOAST_ICONS.info

  const body = document.createElement('div')
  body.className = 'toast-body'

  const titleEl = document.createElement('p')
  titleEl.className = 'toast-title'
  titleEl.textContent = title

  const msgEl = document.createElement('p')
  msgEl.className = 'toast-msg'
  msgEl.textContent = msg || ''

  body.appendChild(titleEl)
  if (msg) body.appendChild(msgEl)

  const close = document.createElement('button')
  close.type = 'button'
  close.className = 'toast-close'
  close.setAttribute('aria-label', 'Close')
  close.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'

  const bar = document.createElement('span')
  bar.className = 'toast-bar'
  bar.style.animationDuration = `${TOAST_DURATION}ms`

  el.append(icon, body, close, bar)
  stack.appendChild(el)

  let removed = false
  const timer = setTimeout(() => dismissToast(el), TOAST_DURATION)

  function dismiss(target = el) {
    if (removed) return
    removed = true
    clearTimeout(timer)
    target.classList.add('removing')
    target.addEventListener('animationend', () => target.remove(), { once: true })
    setTimeout(() => target.remove(), 400) // safety
  }

  close.addEventListener('click', () => dismiss())
  el.addEventListener('mouseenter', () => el.classList.add('paused'))
  el.addEventListener('mouseleave', () => el.classList.remove('paused'))

  return el
}

function dismissToast(el, instant) {
  if (!el || !el.parentNode) return
  if (instant) { el.remove(); return }
  el.classList.add('removing')
  el.addEventListener('animationend', () => el.remove(), { once: true })
  setTimeout(() => el.remove(), 400)
}

/* ================= Theme & Language ================= */

function initTheme() {
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  $('themeToggle').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    try { localStorage.setItem(THEME_KEY, next) } catch {}
    showToast('info', t('toastThemeTitle'), next === 'dark' ? t('themeDark') : t('themeLight'), { key: 'theme' })
  })
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  $('themeLabel').textContent = theme === 'dark' ? t('themeDark') : t('themeLight')
}

function initLang() {
  if (!I18N[state.lang]) state.lang = 'en'
  applyLang(state.lang)

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.lang === btn.dataset.lang) return
      state.lang = btn.dataset.lang
      try { localStorage.setItem(LANG_KEY, state.lang) } catch {}
      applyLang(state.lang)
      showToast('info', t('toastLangTitle'), t('toastLangMsg', state.lang), { key: 'lang' })
    })
  })
}

function applyLang(lang) {
  document.documentElement.lang = lang

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === lang
    btn.classList.toggle('active', active)
    btn.setAttribute('aria-pressed', String(active))
  })

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n
    const val = t(key)
    if (typeof val === 'string') el.textContent = val
  })

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml)
  })

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder))
  })

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria))
  })

  // re-render dynamic areas
  applyTheme(document.documentElement.dataset.theme)
  if (state.data) {
    $('buildathonSub').textContent = state.data.hasBuildathon
      ? t('buildathonSubDetected', state.data.buildathonBadge?.title || 'Build-a-thon')
      : t('buildathonSubDefault')
    renderMilestones()
    renderSummary()
  }
}

/* ================= State views ================= */

function showView(view) {
  $('stateEmpty').classList.toggle('hidden', view !== 'empty')
  $('stateLoading').classList.toggle('hidden', view !== 'loading')
  $('stateError').classList.toggle('hidden', view !== 'error')
  $('resultsView').classList.toggle('hidden', view !== 'results')
}

/* ================= Manual bonus state ================= */

function loadManualState(profileUrl, hasBuildathonBadge) {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + profileUrl)
    if (raw) {
      const parsed = JSON.parse(raw)
      state.manual = {
        aiAgent: Boolean(parsed.aiAgent),
        buildathon: parsed.buildathon !== undefined ? Boolean(parsed.buildathon) : Boolean(hasBuildathonBadge),
        buildathonSocial: Boolean(parsed.buildathonSocial),
      }
    } else {
      state.manual = {
        aiAgent: false,
        buildathon: Boolean(hasBuildathonBadge),
        buildathonSocial: false,
      }
    }
  } catch {
    state.manual = { aiAgent: false, buildathon: Boolean(hasBuildathonBadge), buildathonSocial: false }
  }
  $('chkAiAgent').checked = state.manual.aiAgent
  $('chkBuildathon').checked = state.manual.buildathon
  $('chkBuildathonSocial').checked = state.manual.buildathonSocial
  $('chkBuildathonSocial').disabled = !state.manual.buildathon
}

function saveManualState() {
  if (!state.data?.profileUrl) return
  try {
    localStorage.setItem(STORAGE_PREFIX + state.data.profileUrl, JSON.stringify(state.manual))
  } catch {
    // Ignore storage quota errors
  }
}

function getManualBonusPoints() {
  const cfg = state.data.bonusConfig
  let pts = 0
  if (state.manual.aiAgent) pts += cfg.aiAgent
  if (state.manual.buildathon) {
    pts += cfg.buildathonBase
    if (state.manual.buildathonSocial) pts += cfg.buildathonSocial
  }
  return pts
}

/* ================= Rendering ================= */

function getMilestoneState() {
  const d = state.data
  const games = state.useSeasonMilestone ? d.seasonGames : d.facilGames
  const skills = state.useSeasonMilestone ? d.seasonSkills : d.facilSkills
  let idx = -1
  for (let i = 0; i < d.milestones.length; i++) {
    if (games >= d.milestones[i].g && skills >= d.milestones[i].s) idx = i
  }
  const bonus = idx >= 0 ? d.milestones[idx].bonus : 0
  return { games, skills, idx, bonus }
}

function renderSummary() {
  const d = state.data
  const ms = getMilestoneState()
  const manualPts = getManualBonusPoints()
  const grandTotal = d.base + ms.bonus + manualPts
  const skillPts = Math.floor(d.seasonSkills / 2)
  const u = t('pointsUnit')

  $('profileName').textContent = d.name
  $('profileLink').href = d.profileUrl

  const avatarBox = $('avatarBox')
  avatarBox.innerHTML = ''
  if (d.avatar) {
    const img = document.createElement('img')
    img.src = d.avatar
    img.alt = ''
    img.width = 52
    img.height = 52
    avatarBox.appendChild(img)
  } else {
    const initials = (d.name || 'PA')
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('')
    avatarBox.textContent = initials || 'PA'
  }

  $('grandTotal').textContent = String(grandTotal)
  $('valGamePts').textContent = `${d.seasonGamePoints} ${u} (${d.seasonGames})`
  $('valSkillPts').textContent = `${skillPts} ${u} (${d.seasonSkills})`
  $('valMilestonePts').textContent = `+${ms.bonus} ${u}`
  $('valManualBonusPts').textContent = `+${manualPts} ${u}`

  // Tier calculation
  let currentTier = null
  for (const tier of d.tiers) {
    if (grandTotal >= tier.min) currentTier = tier
  }
  const tierEl = $('tierBadge')
  if (currentTier) {
    tierEl.textContent = currentTier.n
    tierEl.classList.add('unlocked')
  } else {
    tierEl.textContent = t('tierNone')
    tierEl.classList.remove('unlocked')
  }

  // Giveaway tier jump notice (based on points before Build-a-thon)
  const buildathonPts = state.manual.buildathon
    ? d.bonusConfig.buildathonBase + (state.manual.buildathonSocial ? d.bonusConfig.buildathonSocial : 0)
    : 0
  const preBuildathon = grandTotal - buildathonPts
  const banner = $('giveawayBanner')
  if (state.lang === 'en') {
    if (state.manual.buildathon && preBuildathon >= 18 && preBuildathon <= 49) {
      banner.textContent = `Build-a-thon giveaway: your pre-Build-a-thon points (${preBuildathon}) meet the 18–49 threshold — you qualify for an automatic jump to Arcade Trooper (50 pts).`
      banner.classList.remove('hidden')
    } else if (state.manual.buildathon && preBuildathon >= 55 && preBuildathon <= 74) {
      banner.textContent = `Build-a-thon giveaway: your pre-Build-a-thon points (${preBuildathon}) meet the 55–74 threshold — you qualify for an automatic jump to Arcade Ranger (75 pts).`
      banner.classList.remove('hidden')
    } else {
      banner.classList.add('hidden')
    }
  } else {
    if (state.manual.buildathon && preBuildathon >= 18 && preBuildathon <= 49) {
      banner.textContent = `Giveaway Build-a-thon: poin sebelum Build-a-thon (${preBuildathon}) memenuhi ambang 18–49 poin, berhak naik otomatis ke Arcade Trooper (50 poin).`
      banner.classList.remove('hidden')
    } else if (state.manual.buildathon && preBuildathon >= 55 && preBuildathon <= 74) {
      banner.textContent = `Giveaway Build-a-thon: poin sebelum Build-a-thon (${preBuildathon}) memenuhi ambang 55–74 poin, berhak naik otomatis ke Arcade Ranger (75 poin).`
      banner.classList.remove('hidden')
    } else {
      banner.classList.add('hidden')
    }
  }

  renderTiers(grandTotal)
}

function renderMilestones() {
  const d = state.data
  const ms = getMilestoneState()
  $('facilCounts').textContent = t('facilCounts', ms.games, ms.skills)

  const extraGames = Math.max(0, d.seasonGames - d.facilGames)
  const extraSkills = Math.max(0, d.seasonSkills - d.facilSkills)
  const noteEl = $('facilOutsideNote')
  if (noteEl) {
    if (extraGames > 0 || extraSkills > 0) {
      noteEl.textContent = t('msOutsideNote', extraGames, extraSkills)
      noteEl.classList.remove('hidden')
    } else {
      noteEl.classList.add('hidden')
    }
  }

  const container = $('milestoneList')
  container.innerHTML = ''

  d.milestones.forEach((m, idx) => {
    const gDone = ms.games >= m.g
    const sDone = ms.skills >= m.s
    const done = gDone && sDone
    const isHighest = idx === ms.idx
    const gPct = Math.min(100, Math.round((ms.games / m.g) * 100))
    const sPct = Math.min(100, Math.round((ms.skills / m.s) * 100))
    const needG = Math.max(0, m.g - ms.games)
    const needS = Math.max(0, m.s - ms.skills)

    const card = document.createElement('div')
    card.className = `ms-card${done ? ' done' : ''}`

    const flag = document.createElement('span')
    flag.className = 'ms-flag'
    if (isHighest) flag.textContent = t('msActive')
    else if (done) flag.textContent = t('msDone')
    else if (needG > 0 && needS > 0) flag.textContent = t('msNeedBoth', needG, needS)
    else if (needG > 0) flag.textContent = t('msNeedGame', needG)
    else flag.textContent = t('msNeedSkill', needS)

    const name = document.createElement('span')
    name.className = 'ms-name'
    name.textContent = m.n
    if (flag.textContent) name.appendChild(flag)

    const bonus = document.createElement('span')
    bonus.className = 'ms-bonus'
    bonus.textContent = t('msBonus', m.bonus)

    const top = document.createElement('div')
    top.className = 'ms-top'
    top.append(name, bonus)

    const rowGame = buildProgressRow('Game', gPct, `${ms.games}/${m.g}`, gDone)
    const rowSkill = buildProgressRow('Skill Badge', sPct, `${ms.skills}/${m.s}`, sDone)

    card.append(top, rowGame, rowSkill)
    container.appendChild(card)
  })
}

function buildProgressRow(label, pct, count, isDone = false) {
  const row = document.createElement('div')
  row.className = 'progress-row'

  const labelEl = document.createElement('span')
  labelEl.textContent = label

  const track = document.createElement('div')
  track.className = 'progress-track'
  const fill = document.createElement('div')
  fill.className = `progress-fill${isDone ? ' done' : ''}`
  fill.style.width = `${pct}%`
  track.appendChild(fill)

  const countEl = document.createElement('span')
  countEl.textContent = count

  row.append(labelEl, track, countEl)
  return row
}

function renderTiers(grandTotal) {
  const container = $('tierList')
  container.innerHTML = ''

  state.data.tiers.forEach((tier) => {
    const reached = grandTotal >= tier.min
    const diff = Math.max(0, tier.min - grandTotal)

    const row = document.createElement('div')
    row.className = `tier-row${reached ? ' reached' : ''}`

    const nameWrap = document.createElement('div')
    const name = document.createElement('span')
    name.className = 'tier-name'
    if (reached) {
      const check = document.createElement('span')
      check.className = 'tier-check'
      check.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>'
      check.setAttribute('aria-hidden', 'true')
      name.appendChild(check)
    }
    const strong = document.createElement('strong')
    strong.textContent = tier.n
    name.appendChild(strong)
    nameWrap.appendChild(name)

    const meta = document.createElement('span')
    meta.className = 'tier-meta'
    meta.textContent = t('tierRange', tier.min, tier.max === Infinity ? Infinity : tier.max).replace(
      new RegExp(`quota [∞\\d,.]+$`),
      `quota ${t('tierSpots', tier.spots)}${tier.max === Infinity ? '' : ''}`
    )
    // simpler: rebuild meta text directly
    meta.textContent =
      state.lang === 'en'
        ? `(${tier.min}${tier.max === Infinity ? '+' : `–${tier.max}`} pts · quota ${t('tierSpots', tier.spots)})`
        : `(${tier.min}${tier.max === Infinity ? '+' : `–${tier.max}`} poin · kuota ${t('tierSpots', tier.spots)})`
    nameWrap.appendChild(meta)

    const status = document.createElement('span')
    status.className = 'tier-status'
    status.textContent = reached ? t('tierReached') : t('tierNeed', diff)

    row.append(nameWrap, status)
    container.appendChild(row)
  })
}

/* ================= Fetch ================= */

async function fetchProfile(profileUrl) {
  showView('loading')
  $('submitBtn').disabled = true
  $('submitBtn').classList.add('loading')
  const submitLabel = $('submitBtn').querySelector('[data-i18n="submit"]')
  if (submitLabel) submitLabel.textContent = t('submitLoading')

  try {
    const res = await fetch('/api/count', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profileUrl }),
    })
    const data = await res.json()
    if (!res.ok) {
      throw new Error(data.error || t('errorCalc'))
    }

    state.data = data
    loadManualState(data.profileUrl, data.hasBuildathon)

    $('buildathonSub').textContent = data.hasBuildathon
      ? t('buildathonSubDetected', data.buildathonBadge?.title || 'Build-a-thon')
      : t('buildathonSubDefault')

    renderMilestones()
    renderSummary()
    showView('results')

    // success toast
    let tierName = null
    for (const tier of data.tiers) {
      if (data.total + getManualBonusPoints() >= tier.min) tierName = tier.n
    }
    showToast('success', t('toastSuccessTitle'), t('toastSuccessMsg', data.total + getManualBonusPoints(), tierName), {
      key: 'result',
    })
  } catch (err) {
    const msg = err.message || t('errorNetwork')
    $('errorMessage').textContent = msg
    showView('error')
    showToast('error', t('toastErrorTitle'), msg, { key: 'fetch-error' })
  } finally {
    $('submitBtn').disabled = false
    $('submitBtn').classList.remove('loading')
    if (submitLabel) submitLabel.textContent = t('submit')
  }
}

/* ================= Events ================= */

function bindEvents() {
  $('profileForm').addEventListener('submit', (e) => {
    e.preventDefault()
    const val = $('profileInput').value.trim()
    if (!val) {
      showToast('error', t('toastWarnTitle'), t('errorEmptyInput'), { key: 'input-error' })
      $('profileInput').focus()
      return
    }
    fetchProfile(val)
  })

  $('retryBtn').addEventListener('click', () => {
    const val = $('profileInput').value.trim()
    if (val) fetchProfile(val)
    else showView('empty')
  })

  $('chkAiAgent').addEventListener('change', (e) => {
    state.manual.aiAgent = e.target.checked
    saveManualState()
    renderSummary()
    if (e.target.checked) showToast('success', t('toastSavedTitle'), t('toastSavedMsg'), { key: 'saved' })
  })

  if ($('chkSeasonMilestone')) {
    $('chkSeasonMilestone').addEventListener('change', (e) => {
      state.useSeasonMilestone = e.target.checked
      renderMilestones()
      renderSummary()
    })
  }

  $('chkBuildathon').addEventListener('change', (e) => {
    state.manual.buildathon = e.target.checked
    if (!e.target.checked) {
      state.manual.buildathonSocial = false
      $('chkBuildathonSocial').checked = false
    }
    $('chkBuildathonSocial').disabled = !e.target.checked
    saveManualState()
    renderSummary()
    if (e.target.checked) showToast('success', t('toastSavedTitle'), t('toastSavedMsg'), { key: 'saved' })
  })

  $('chkBuildathonSocial').addEventListener('change', (e) => {
    state.manual.buildathonSocial = e.target.checked
    saveManualState()
    renderSummary()
    if (e.target.checked) showToast('success', t('toastSavedTitle'), t('toastSavedMsg'), { key: 'saved' })
  })
}

/* ================= Init ================= */

initLang()
initTheme()
bindEvents()
showView('empty')
