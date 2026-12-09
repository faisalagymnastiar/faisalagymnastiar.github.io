/* ==========================================================================
   macOS / iOS Floating Glass Inspector & GitHub Auto-Publish (?admin=1 Only)
   - Lazy-loads styles/studio.css
   - Undo / Redo (up to 10 steps) + Unsaved Changes Indicator
   - Dedicated social_grid Editor + Segmented Controls + Click-to-Select
   - Targets data/config.json via GitHub REST API (Anti-Cache + 3x 409 Retry)
   ========================================================================== */

const GH_CREDS_KEY = 'ios_bento_gh_creds_v1';
const MAX_HISTORY = 10;
const IPHONE_EMOTES = [
  '✨', '🚀', '💼', '🏆', '🎙️', '📊', '🧭', '⚡', '🔐', '💬', '📣', '🤝',
  '📚', '🎓', '💡', '🌐', '📄', '📅', '🎯', '💎', '🌿', '🫧', '🍏', '⭐',
  '🔥', '📌', '🧠', '📈', '🛡️', '✉️', '🎬', '🏅', '🧩', '🎨', '🪄', '✅'
];

let ctx = null;
let wasAdminInThisTab = false;
let dragSrcCardId = null;
let isPublishingGitHub = false;

let historyPast = [];
let historyFuture = [];
let lastDebounceKey = '';
let lastDebounceTime = 0;
let publishedBaselineHash = '';

function ensureStudioCss() {
  if (document.querySelector('link[data-studio-css="true"]')) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'styles/studio.css';
  link.setAttribute('data-studio-css', 'true');
  document.head.appendChild(link);
}

function normalizedSnapshot(cfg) {
  const copy = ctx.cloneObj(cfg || {});
  delete copy.updatedAt;
  delete copy.publicMode;
  if (copy.privacy) {
    delete copy.privacy.adminPin;
    delete copy.privacy.allowAvatarTapAdmin;
  }
  return copy;
}

function updateHistoryButtons() {
  const undoBtn = document.getElementById('studio-undo-btn');
  const redoBtn = document.getElementById('studio-redo-btn');
  if (undoBtn) {
    undoBtn.disabled = historyPast.length === 0;
    undoBtn.title = historyPast.length ? `Undo (${historyPast.length})` : 'Tidak ada riwayat Undo';
  }
  if (redoBtn) {
    redoBtn.disabled = historyFuture.length === 0;
    redoBtn.title = historyFuture.length ? `Redo (${historyFuture.length})` : 'Tidak ada riwayat Redo';
  }
}

function updateUnsavedIndicator() {
  if (!ctx || !publishedBaselineHash) return;
  const currentHash = JSON.stringify(normalizedSnapshot(ctx.state.config));
  const isDirty = currentHash !== publishedBaselineHash;

  document.getElementById('unsaved-dot')?.classList.toggle('visible', isDirty);
  document.getElementById('unsaved-badge')?.classList.toggle('visible', isDirty);
  document.getElementById('quick-publish-btn')?.classList.toggle('has-unsaved', isDirty);

  const mainBtn = document.getElementById('btn-gh-publish-main');
  if (mainBtn && !isPublishingGitHub) {
    mainBtn.innerHTML = isDirty ? '☁️ Publish Live • Perubahan Baru' : '☁️ Publish Live ke GitHub';
  }
}

function recordHistory(debounceKey = '') {
  const now = Date.now();
  if (debounceKey && debounceKey === lastDebounceKey && now - lastDebounceTime < 500) {
    lastDebounceTime = now;
    return;
  }
  lastDebounceKey = debounceKey;
  lastDebounceTime = now;

  const snap = JSON.stringify(ctx.state.config);
  if (historyPast.length && historyPast[historyPast.length - 1] === snap) return;
  historyPast.push(snap);
  if (historyPast.length > MAX_HISTORY) {
    historyPast.shift();
  }
  historyFuture = [];
  updateHistoryButtons();
}

function applyRestoredSnapshot(snapStr) {
  const parsed = JSON.parse(snapStr);
  ctx.state.config = parsed;
  ctx.state.config.publicMode = false;
  ctx.clearVisitorThemeOverrides();
  ctx.saveConfig();
  ctx.applyTheme();
  ctx.applyLayout();
  ctx.renderProfile();
  ctx.renderDockTabs();
  ctx.renderBentoGrid();
  populateStudioUI();
  updateHistoryButtons();
  updateUnsavedIndicator();
}

function undoHistory() {
  if (!historyPast.length) return;
  const currentSnap = JSON.stringify(ctx.state.config);
  historyFuture.push(currentSnap);
  if (historyFuture.length > MAX_HISTORY) historyFuture.shift();
  const prevSnap = historyPast.pop();
  lastDebounceKey = '';
  applyRestoredSnapshot(prevSnap);
  ctx.showIslandToast('Perubahan dibatalkan (Undo)', '↩');
}

function redoHistory() {
  if (!historyFuture.length) return;
  const currentSnap = JSON.stringify(ctx.state.config);
  historyPast.push(currentSnap);
  if (historyPast.length > MAX_HISTORY) historyPast.shift();
  const nextSnap = historyFuture.pop();
  lastDebounceKey = '';
  applyRestoredSnapshot(nextSnap);
  ctx.showIslandToast('Perubahan dikembalikan (Redo)', '↪');
}

function mountStudioDom() {
  const barSlot = document.getElementById('admin-bar-slot');
  if (barSlot && !document.getElementById('builder-bar')) {
    barSlot.innerHTML = `
      <section id="builder-bar" class="builder-bar liquid-glass">
        <div class="builder-bar-title">✨ Inspector Mode — Klik kartu untuk edit atau seret ⋮⋮ untuk atur urutan</div>
        <div class="builder-bar-actions">
          <button type="button" id="bb-add-card" class="mini-btn primary">+ Kartu</button>
          <button type="button" id="bb-glass-all" class="mini-btn">🫧 Glass Semua</button>
          <button type="button" id="bb-public-preview" class="mini-btn">👁️ Uji Publik</button>
          <button type="button" id="bb-open-studio" class="mini-btn">🛠️ Inspector</button>
        </div>
      </section>
    `;
  }

  const portal = document.getElementById('studio-portal');
  if (portal && !document.getElementById('studio-drawer')) {
    portal.innerHTML = `
      <button type="button" id="return-studio-pill" class="return-studio-pill">🛠️ Kembali ke Inspector</button>

      <aside id="studio-drawer" class="studio-drawer" aria-label="macOS / iOS Inspector">
        <div id="inspector-grabber-zone" class="inspector-grabber-zone" title="Geser atau ketuk untuk perkecil/perbesar">
          <div class="inspector-grabber"></div>
        </div>

        <div class="studio-header">
          <div class="inspector-title-wrap">
            <span id="unsaved-dot" class="unsaved-dot" title="Ada perubahan belum dipublikasikan"></span>
            <h2 class="studio-title">🛠️ Inspector</h2>
          </div>
          <div class="btn-row">
            <button type="button" id="studio-undo-btn" class="icon-tool-btn" disabled title="Undo">↩</button>
            <button type="button" id="studio-redo-btn" class="icon-tool-btn" disabled title="Redo">↪</button>
            <button type="button" id="quick-publish-btn" class="publish-pill-btn" title="Publish ke data/config.json">☁️ Publish</button>
            <button type="button" id="studio-peek-btn" class="icon-tool-btn" title="Intip Mode Publik">👁️</button>
            <button type="button" id="studio-close-btn" class="icon-tool-btn" title="Tutup Inspector">✕</button>
          </div>
        </div>

        <div class="studio-nav-wrap">
          <div class="inspector-segmented" role="tablist" aria-label="Navigasi Inspector">
            <button type="button" class="studio-tab-btn active" data-pane="profile">Profil</button>
            <button type="button" class="studio-tab-btn" data-pane="appearance">Tema</button>
            <button type="button" class="studio-tab-btn" data-pane="tabs">Tab</button>
            <button type="button" class="studio-tab-btn" data-pane="cards">Kartu</button>
            <button type="button" class="studio-tab-btn" data-pane="publish">Publikasi</button>
          </div>
        </div>

        <div class="studio-body">
          <!-- PANE 1: PROFIL & PRIVASI -->
          <div id="pane-profile" class="studio-pane active">
            <div class="studio-group">
              <h3 class="studio-group-title">👤 Identitas Publik</h3>
              <div class="two-col">
                <label class="field-label">Nama Tampilan
                  <input id="edit-name" class="field-input" autocomplete="off">
                </label>
                <label class="field-label">Inisial Avatar
                  <input id="edit-initials" class="field-input" maxlength="3" autocomplete="off">
                </label>
              </div>
              <label class="field-label">Role / Tagline
                <input id="edit-role" class="field-input" autocomplete="off">
              </label>
              <label class="field-label">Bio Singkat (ID)
                <textarea id="edit-bio-id" class="field-textarea"></textarea>
              </label>
              <label class="field-label">Bio Singkat (EN)
                <textarea id="edit-bio-en" class="field-textarea"></textarea>
              </label>
              <div class="two-col">
                <label class="field-label">Status Dynamic Island
                  <input id="edit-status" class="field-input" autocomplete="off">
                </label>
                <label class="field-label">URL LinkedIn Publik
                  <input id="edit-linkedin" class="field-input" autocomplete="off">
                </label>
              </div>
              <div class="two-col">
                <label class="mini-btn" style="cursor:pointer;">📸 Unggah Foto
                  <input id="upload-avatar-input" type="file" accept="image/*" style="display:none;">
                </label>
                <button type="button" id="clear-avatar-btn" class="mini-btn danger">Hapus Foto</button>
              </div>
            </div>

            <div class="studio-group">
              <h3 class="studio-group-title">🛡️ Privasi &amp; Keamanan</h3>
              <div class="switch-row">
                <span>Tampilkan Email di Publik</span>
                <label class="ios-switch"><input id="priv-show-email" type="checkbox"><span class="ios-slider"></span></label>
              </div>
              <label class="field-label">Alamat Email (Disembunyikan jika OFF)
                <input id="priv-email" class="field-input" placeholder="nama@domain.com" autocomplete="off">
              </label>

              <div class="switch-row">
                <span>Tampilkan Nomor Telepon / WA</span>
                <label class="ios-switch"><input id="priv-show-phone" type="checkbox"><span class="ios-slider"></span></label>
              </div>
              <label class="field-label">Nomor Telepon / WA (Disembunyikan jika OFF)
                <input id="priv-phone" class="field-input" placeholder="+62812..." autocomplete="off">
              </label>

              <div class="switch-row">
                <span>Aktifkan Unduh Kontak .vcf</span>
                <label class="ios-switch"><input id="priv-show-vcf" type="checkbox"><span class="ios-slider"></span></label>
              </div>

              <label class="field-label">PIN Kartu Akses Terbatas Recruiter
                <input id="priv-recruiter-pin" class="field-input" maxlength="6" placeholder="1234" autocomplete="off">
              </label>
              <label class="field-label">Isi Rahasia Setelah PIN Terbuka
                <textarea id="priv-secret-note" class="field-textarea"></textarea>
              </label>

              <hr style="border:0;border-top:1px solid var(--divider-line);margin:2px 0;">

              <label class="field-label">Kunci PIN Masuk Studio (?admin=1)
                <input id="priv-admin-pin" class="field-input token-input token-masked" maxlength="6" placeholder="Opsional (4–6 angka)" autocomplete="off">
              </label>
              <div id="admin-pin-status" style="font-size:0.7rem;color:var(--text-muted);">Status PIN Admin: Tidak aktif</div>
            </div>

            <div class="studio-group">
              <h3 class="studio-group-title">📐 Tata Letak Header &amp; Chrome iOS</h3>
              <div class="two-col">
                <label class="field-label">Gaya Header
                  <select id="layout-header" class="field-select">
                    <option value="side">Samping Klasik</option>
                    <option value="centered">Tengah Klasik</option>
                    <option value="hero">Kartu Hero Lebar</option>
                  </select>
                </label>
                <label class="field-label">Bentuk Foto
                  <select id="layout-avatar-shape" class="field-select">
                    <option value="circle">Lingkaran</option>
                    <option value="squircle">Squircle iPhone</option>
                    <option value="banner">Kartu Penuh</option>
                  </select>
                </label>
              </div>
              <div class="two-col">
                <label class="field-label">Posisi Floating Dock
                  <select id="layout-dock-pos" class="field-select">
                    <option value="bottom">Melayang di Bawah</option>
                    <option value="top">Melayang di Atas</option>
                    <option value="inline">Menyatu di Atas Grid</option>
                  </select>
                </label>
                <label class="field-label">Dynamic Island
                  <select id="layout-island" class="field-select">
                    <option value="true">Tampilkan</option>
                    <option value="false">Sembunyikan</option>
                  </select>
                </label>
              </div>
            </div>
          </div>

          <!-- PANE 2: TEMA & WARNA -->
          <div id="pane-appearance" class="studio-pane">
            <div class="studio-group">
              <h3 class="studio-group-title">🎨 Live Color Swatch &amp; Mode Bawaan</h3>
              <div class="swatch-grid">
                <button type="button" class="swatch-btn" data-studio-preset="bloom"><span class="swatch-dot" style="background:linear-gradient(135deg,#dbeafe,#60a5fa)"></span>Bloom</button>
                <button type="button" class="swatch-btn" data-studio-preset="rose"><span class="swatch-dot" style="background:linear-gradient(135deg,#ffe4e6,#fb7185)"></span>Rose</button>
                <button type="button" class="swatch-btn" data-studio-preset="mint"><span class="swatch-dot" style="background:linear-gradient(135deg,#d1fae5,#34d399)"></span>Mint</button>
                <button type="button" class="swatch-btn" data-studio-preset="lavender"><span class="swatch-dot" style="background:linear-gradient(135deg,#ede9fe,#a78bfa)"></span>Lavender</button>
                <button type="button" class="swatch-btn" data-studio-preset="peach"><span class="swatch-dot" style="background:linear-gradient(135deg,#ffedd5,#fb923c)"></span>Peach</button>
              </div>
              <div class="switch-row">
                <span>🌙 Mode Gelap Liquid Glass (Default)</span>
                <label class="ios-switch"><input id="app-dark-mode" type="checkbox"><span class="ios-slider"></span></label>
              </div>
              <div class="two-col">
                <label class="field-label">Warna Aksen Kustom
                  <input id="app-accent" type="color" class="field-input" style="height:36px;padding:2px;">
                </label>
                <label class="field-label">Gaya Font iOS
                  <select id="app-font" class="field-select">
                    <option value="sf">Apple SF Pro (Default)</option>
                    <option value="rounded">SF Pro Rounded</option>
                    <option value="serif">Apple New York Serif</option>
                    <option value="mono">Apple SF Mono</option>
                  </select>
                </label>
              </div>
              <label class="field-label">
                <span>Intensitas Blur Kaca (<span id="lbl-blur">24</span>px)</span>
                <input id="app-blur" type="range" min="8" max="40" value="24">
              </label>
              <label class="field-label">
                <span>Radius Sudut Kartu (<span id="lbl-radius">26</span>px)</span>
                <input id="app-radius" type="range" min="14" max="36" value="26">
              </label>
              <div class="switch-row">
                <span>🍏 Gunakan Emote iPhone (Apple Emoji)</span>
                <label class="ios-switch"><input id="app-apple-emoji" type="checkbox"><span class="ios-slider"></span></label>
              </div>
              <div class="switch-row">
                <span>Kurangi Animasi (Low Motion Default)</span>
                <label class="ios-switch"><input id="app-reduced-motion" type="checkbox"><span class="ios-slider"></span></label>
              </div>
              <div class="two-col">
                <label class="mini-btn" style="cursor:pointer;">🖼️ Unggah Wallpaper
                  <input id="upload-wallpaper-input" type="file" accept="image/*" style="display:none;">
                </label>
                <button type="button" id="clear-wallpaper-btn" class="mini-btn danger">Reset Wallpaper</button>
              </div>
            </div>
          </div>

          <!-- PANE 3: TAB NAVIGASI -->
          <div id="pane-tabs" class="studio-pane">
            <div class="studio-group">
              <h3 class="studio-group-title">🗂️ Kategori Floating Dock</h3>
              <div id="studio-tabs-list" style="display:flex;flex-direction:column;gap:6px;"></div>
              <div class="two-col">
                <input id="new-tab-icon" class="field-input" placeholder="Emote (misal: 📁)" value="📁">
                <input id="new-tab-label" class="field-input" placeholder="Nama Tab Baru">
              </div>
              <button type="button" id="add-tab-btn" class="mini-btn primary">+ Tambah Tab</button>
            </div>
          </div>

          <!-- PANE 4: KARTU BENTO & INSPECTOR KARTU -->
          <div id="pane-cards" class="studio-pane">
            <div class="studio-group">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <h3 class="studio-group-title">🧩 Daftar Kartu &amp; Blok</h3>
                <button type="button" id="cards-add-btn" class="mini-btn primary">+ Tambah</button>
              </div>
              <div class="two-col">
                <button type="button" id="cards-glass-all" class="mini-btn">🫧 Glass Semua</button>
                <button type="button" id="cards-emoji-all" class="mini-btn">🍏 Emote iPhone</button>
              </div>
              <div id="studio-cards-list" style="display:flex;flex-direction:column;gap:7px;"></div>
            </div>

            <div id="card-editor-box" class="studio-group" style="display:none;">
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <h3 class="studio-group-title">🎨 Inspector Kartu Terpilih</h3>
                <button type="button" id="ce-close-btn" class="mini-btn">Tutup</button>
              </div>
              <input type="hidden" id="ce-id">

              <div class="field-label">
                <span>Ukuran Bento</span>
                <div id="ce-size-segmented" class="size-segmented" role="group" aria-label="Ukuran Kartu Bento">
                  <button type="button" class="size-seg-btn" data-ce-size="1x1">1×1</button>
                  <button type="button" class="size-seg-btn" data-ce-size="2x1">2×1</button>
                  <button type="button" class="size-seg-btn" data-ce-size="2x2">2×2</button>
                  <button type="button" class="size-seg-btn" data-ce-size="1x2">1×2</button>
                  <button type="button" class="size-seg-btn" data-ce-size="full">Full</button>
                </div>
              </div>

              <div class="two-col">
                <label class="field-label">Jenis Blok
                  <select id="ce-type" class="field-select">
                    <option value="link">Tautan / Tombol</option>
                    <option value="social_grid">Sosial Media (2×2)</option>
                    <option value="metrics">Pencapaian (Metrics)</option>
                    <option value="skills">Fokus &amp; Keahlian</option>
                    <option value="story">Rich Story / Detail Sheet</option>
                    <option value="timeline">Linimasa / Pengalaman</option>
                    <option value="embed">Universal Embed (YT/Canva)</option>
                    <option value="testimonial">Testimoni Geser</option>
                    <option value="countdown">Pengumuman &amp; Countdown</option>
                    <option value="pin_vault">Kartu Akses Terbatas PIN</option>
                    <option value="contact_sheet">Sheet Pesan Profesional</option>
                    <option value="divider">Pemisah Seksi (Divider)</option>
                  </select>
                </label>
                <label class="field-label">Skin / Material
                  <select id="ce-skin" class="field-select">
                    <option value="glass">Liquid Glass</option>
                    <option value="solid">Solid Matte</option>
                    <option value="gradient">Pastel Gradient</option>
                    <option value="photo">Full Photo Card</option>
                    <option value="outline">Outline Minimalis</option>
                    <option value="accent">Highlight Accent</option>
                  </select>
                </label>
              </div>

              <div class="two-col">
                <label class="field-label">Badge Status
                  <input id="ce-badge" class="field-input" placeholder="UNGGULAN / SOSMED">
                </label>
                <label class="field-label">Emote / Teks Ikon
                  <input id="ce-emoji" class="field-input" placeholder="🚀">
                </label>
              </div>

              <label class="field-label">Atau Ikon Vektor SVG
                <select id="ce-svg" class="field-select">
                  <option value="">(Pakai Emote / Logo)</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="github">GitHub</option>
                  <option value="scholar">Google Scholar</option>
                  <option value="globe">Website / Globe</option>
                  <option value="doc">Dokumen / PDF</option>
                  <option value="calendar">Kalender / Meeting</option>
                  <option value="award">Penghargaan / Trophy</option>
                  <option value="chart">Grafik / Riset</option>
                  <option value="mic">Speaker / Podcast</option>
                  <option value="sparkles">Sparkles / Sorotan</option>
                  <option value="lock">Kunci / PIN</option>
                  <option value="mail">Pesan / Email</option>
                </select>
              </label>

              <div class="emote-picker-grid" id="ce-emote-picker"></div>

              <div class="two-col">
                <label class="mini-btn" style="cursor:pointer;">🖼️ Logo Ikon
                  <input id="ce-logo-upload" type="file" accept="image/*" style="display:none;">
                </label>
                <label class="mini-btn" style="cursor:pointer;">🌄 Foto Latar
                  <input id="ce-photo-upload" type="file" accept="image/*" style="display:none;">
                </label>
              </div>

              <label class="field-label">Judul Kartu
                <input id="ce-title" class="field-input">
              </label>
              <label class="field-label">Deskripsi Singkat
                <textarea id="ce-sub" class="field-textarea"></textarea>
              </label>
              <label class="field-label">URL Tautan / Embed / Target
                <input id="ce-url" class="field-input" placeholder="https://...">
              </label>
              <label class="field-label">Tab Kategori (pisahkan koma)
                <input id="ce-tabs" class="field-input">
              </label>

              <div class="two-col">
                <label class="field-label">Perataan Teks
                  <select id="ce-align" class="field-select">
                    <option value="left">Rata Kiri</option>
                    <option value="center">Rata Tengah</option>
                  </select>
                </label>
                <label class="field-label">Posisi Ikon
                  <select id="ce-icon-pos" class="field-select">
                    <option value="top">Atas (Klasik)</option>
                    <option value="side">Samping Judul</option>
                    <option value="watermark">Watermark Belakang</option>
                  </select>
                </label>
              </div>

              <div class="switch-row">
                <span>Efek Shimmer Glow</span>
                <label class="ios-switch"><input id="ce-shimmer" type="checkbox"><span class="ios-slider"></span></label>
              </div>
              <div class="switch-row">
                <span>Sembunyikan (Draft)</span>
                <label class="ios-switch"><input id="ce-hidden" type="checkbox"><span class="ios-slider"></span></label>
              </div>

              <label class="field-label" id="ce-extra-wrap">Data Konten Khusus (Story / Keahlian koma / Linimasa / YYYY-MM-DD)
                <textarea id="ce-extra" class="field-textarea"></textarea>
              </label>

              <!-- Dedicated Editor for social_grid -->
              <div id="ce-social-editor" class="social-editor-wrap">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                  <span class="studio-group-title">🌐 Platform Sosial Media (Grid 2×2)</span>
                  <button type="button" id="ce-add-social-btn" class="mini-btn primary">+ Tambah Platform</button>
                </div>
                <div id="ce-social-list" class="social-editor-list"></div>
              </div>
            </div>
          </div>

          <!-- PANE 5: PUBLIKASI & GITHUB AUTO-PUBLISH -->
          <div id="pane-publish" class="studio-pane">
            <div class="studio-group">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                <h3 class="studio-group-title">☁️ GitHub Auto-Publish (data/config.json)</h3>
                <span id="unsaved-badge" class="unsaved-badge">● Belum Dipublikasi</span>
              </div>
              <div class="two-col">
                <label class="field-label">GitHub Username
                  <input id="gh-owner" class="field-input" placeholder="faisalagymnastiar" autocomplete="off" spellcheck="false" data-lpignore="true">
                </label>
                <label class="field-label">Nama Repository
                  <input id="gh-repo" class="field-input" placeholder="faisalagymnastiar.github.io" autocomplete="off" spellcheck="false" data-lpignore="true">
                </label>
              </div>
              <div class="two-col">
                <label class="field-label">Branch
                  <input id="gh-branch" class="field-input" value="main" autocomplete="off" spellcheck="false">
                </label>
                <label class="field-label">File Path
                  <input id="gh-path" class="field-input" value="data/config.json" autocomplete="off" spellcheck="false">
                </label>
              </div>
              <label class="field-label">Fine-Grained Token (github_pat_...)
                <div style="display:flex;gap:6px;">
                  <input id="gh-token" type="text" name="gh-fg-pat-field" class="field-input token-input token-masked" placeholder="github_pat_..." autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-form-type="other" readonly>
                  <button type="button" id="gh-token-toggle" class="mini-btn" title="Intip/Sembunyikan Token">👁️</button>
                  <button type="button" id="gh-creds-clear" class="mini-btn danger" title="Hapus Token">🗑️</button>
                </div>
              </label>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <button type="button" id="gh-test-btn" class="mini-btn">🔌 Tes Koneksi</button>
                <button type="button" id="btn-gh-publish-main" class="mini-btn primary">☁️ Publish Live ke GitHub</button>
              </div>
              <div id="gh-status-box" style="margin-top:4px;padding:8px 10px;border-radius:12px;font-size:0.72rem;background:rgba(52,199,89,0.14);color:#15803d;">Status: Belum terhubung ke GitHub.</div>
            </div>

            <div class="studio-group">
              <h3 class="studio-group-title">🚀 Ekspor config.json &amp; Cadangan</h3>
              <div class="switch-row">
                <span>Hapus permanen email/telepon tersembunyi saat publish</span>
                <label class="ios-switch"><input id="exp-strip-private" type="checkbox" checked><span class="ios-slider"></span></label>
              </div>
              <button type="button" id="export-config-btn" class="mini-btn primary">⬇️ Unduh data/config.json Siap Commit</button>
              <div class="two-col">
                <button type="button" id="export-backup-btn" class="mini-btn">⬇️ Cadangan .json</button>
                <label class="mini-btn" style="cursor:pointer;">⬆️ Pulihkan .json
                  <input id="import-backup-input" type="file" accept=".json,application/json" style="display:none;">
                </label>
              </div>
            </div>

            <div class="studio-group">
              <h3 class="studio-group-title">📊 Google Sheets Live Sync (CSV)</h3>
              <label class="field-label">URL CSV Publikasi Google Sheets
                <input id="sheets-csv-url" class="field-input" placeholder="https://docs.google.com/spreadsheets/d/.../pub?output=csv" autocomplete="off">
              </label>
              <div class="two-col">
                <button type="button" id="sheets-sync-btn" class="mini-btn primary">🔄 Sinkron Sekarang</button>
                <button type="button" id="sheets-tpl-btn" class="mini-btn">📥 Template CSV</button>
              </div>
              <button type="button" id="reset-defaults-btn" class="mini-btn danger" style="margin-top:6px;">↺ Reset Semua ke Default</button>
            </div>
          </div>
        </div>
      </aside>

      <div id="add-card-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="add-card-modal-title">
        <div class="ios-sheet">
          <div class="sheet-grabber"></div>
          <div class="sheet-header">
            <h3 id="add-card-modal-title" class="sheet-title">➕ Tambah Kartu / Blok Bento</h3>
            <button type="button" class="sheet-close" data-close-modal="add-card-modal" aria-label="Tutup">✕</button>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <button type="button" class="mini-btn" data-add-card-type="social_grid">🌐 Sosial Media (2×2)</button>
            <button type="button" class="mini-btn" data-add-card-type="link">🔗 Tautan / Tombol</button>
            <button type="button" class="mini-btn" data-add-card-type="metrics">🏆 Pencapaian (Metrics)</button>
            <button type="button" class="mini-btn" data-add-card-type="skills">⚡ Fokus &amp; Keahlian</button>
            <button type="button" class="mini-btn" data-add-card-type="story">🎙️ Rich Story Sheet</button>
            <button type="button" class="mini-btn" data-add-card-type="timeline">🧭 Linimasa / Karir</button>
            <button type="button" class="mini-btn" data-add-card-type="embed">🎬 Universal Embed</button>
            <button type="button" class="mini-btn" data-add-card-type="testimonial">💬 Testimoni Geser</button>
            <button type="button" class="mini-btn" data-add-card-type="countdown">📣 Pengumuman &amp; Countdown</button>
            <button type="button" class="mini-btn" data-add-card-type="pin_vault">🔐 Kartu Akses PIN</button>
            <button type="button" class="mini-btn" data-add-card-type="divider">➖ Pemisah Seksi</button>
          </div>
        </div>
      </div>
    `;
  }
}

function hasAdminPinEnabled() {
  const priv = ctx.state.config.privacy;
  return Boolean((priv.adminPin && priv.adminPin.trim().length >= 4) || priv.adminPinHash);
}

function requestAdminAccess() {
  if (hasAdminPinEnabled()) {
    ctx.openPinModal('admin');
  } else {
    activateAdminSession();
  }
}

function activateAdminSession() {
  ctx.state.isAdminSession = true;
  wasAdminInThisTab = true;
  ctx.state.config.publicMode = false;
  document.body.classList.add('admin-mode');
  document.getElementById('return-studio-pill')?.classList.remove('visible');
  ctx.applyTheme();
  ctx.applyLayout();
  ctx.renderBentoGrid();
  openStudio();
  ctx.showIslandToast('Inspector Mode Aktif', '🛠️');
}

function enterPublicPreview() {
  ctx.state.isAdminSession = false;
  ctx.state.selectedCardId = null;
  document.body.classList.remove('admin-mode', 'studio-open', 'studio-peek');
  if (wasAdminInThisTab) {
    document.getElementById('return-studio-pill')?.classList.add('visible');
  }
  ctx.applyTheme();
  ctx.applyLayout();
  ctx.renderBentoGrid();
  ctx.showIslandToast('Pratinjau Mode Publik (Terkunci)', '👁️');
}

function returnFromPublicPreview() {
  if (!wasAdminInThisTab) return;
  activateAdminSession();
}

function openStudio(tabName) {
  if (!ctx.state.isAdminSession) return;
  document.body.classList.add('studio-open');
  document.body.classList.remove('studio-peek');
  populateStudioUI();
  if (tabName) switchStudioTab(tabName);
}

function closeStudio() {
  ctx.state.selectedCardId = null;
  document.body.classList.remove('studio-open', 'studio-peek');
  ctx.renderBentoGrid();
}

function toggleStudioPeek() {
  document.body.classList.toggle('studio-peek');
}

function switchStudioTab(paneKey) {
  document.querySelectorAll('.studio-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-pane') === paneKey);
  });
  document.querySelectorAll('.studio-pane').forEach(pane => {
    pane.classList.toggle('active', pane.id === `pane-${paneKey}`);
  });
}

function renderAdminPinStatus() {
  const el = document.getElementById('admin-pin-status');
  if (!el) return;
  if (hasAdminPinEnabled()) {
    el.style.color = '#15803d';
    const priv = ctx.state.config.privacy;
    const len = priv.adminPin?.trim().length >= 4 ? priv.adminPin.trim().length : priv.adminPinLen || 4;
    el.textContent = `✅ PIN Admin Aktif (${len} digit — tersimpan ter-hash saat publish)`;
  } else {
    el.style.color = 'var(--text-muted)';
    el.textContent = 'Status PIN Admin: Tidak aktif (isi minimal 4 angka untuk mengaktifkan)';
  }
}

function updateAdminPin(val) {
  recordHistory('admin-pin');
  const clean = String(val || '').replace(/[^0-9]/g, '').slice(0, 6);
  const inp = document.getElementById('priv-admin-pin');
  if (inp) inp.value = clean;
  const priv = ctx.state.config.privacy;
  if (clean.length >= 4) {
    priv.adminPin = clean;
    priv.adminPinHash = ctx.hashPin(clean);
    priv.adminPinLen = clean.length;
  } else if (clean.length === 0) {
    priv.adminPin = '';
    priv.adminPinHash = '';
    priv.adminPinLen = 0;
  }
  ctx.saveConfig();
  renderAdminPinStatus();
  updateUnsavedIndicator();
}

function syncAppearanceInputs() {
  const a = ctx.state.config.appearance;
  const activePreset = a.preset || 'bloom';
  document.querySelectorAll('#pane-appearance .swatch-btn[data-studio-preset]').forEach(btn => {
    const isMatch = btn.getAttribute('data-studio-preset') === activePreset;
    btn.classList.toggle('active', isMatch);
    btn.setAttribute('aria-pressed', String(isMatch));
  });
  const darkEl = document.getElementById('app-dark-mode');
  if (darkEl) darkEl.checked = a.mode === 'dark';
  const accentEl = document.getElementById('app-accent');
  if (accentEl) accentEl.value = a.accent || '#007aff';
  const fontEl = document.getElementById('app-font');
  if (fontEl) fontEl.value = a.fontFamily || 'sf';
  const blurEl = document.getElementById('app-blur');
  if (blurEl) blurEl.value = a.blur || 24;
  const lblBlur = document.getElementById('lbl-blur');
  if (lblBlur) lblBlur.textContent = a.blur || 24;
  const radiusEl = document.getElementById('app-radius');
  if (radiusEl) radiusEl.value = a.radius || 26;
  const lblRadius = document.getElementById('lbl-radius');
  if (lblRadius) lblRadius.textContent = a.radius || 26;
  const emojiEl = document.getElementById('app-apple-emoji');
  if (emojiEl) emojiEl.checked = a.useAppleEmoji !== false;
  const reducedEl = document.getElementById('app-reduced-motion');
  if (reducedEl) reducedEl.checked = Boolean(a.reducedMotion);
}

function populateStudioUI() {
  const cfg = ctx.state.config;
  const p = cfg.profile;
  const priv = cfg.privacy;
  const l = cfg.layout;

  document.getElementById('edit-name').value = p.name || '';
  document.getElementById('edit-initials').value = p.initials || '';
  document.getElementById('edit-role').value = p.role || '';
  document.getElementById('edit-bio-id').value = p.bioId || '';
  document.getElementById('edit-bio-en').value = p.bioEn || '';
  document.getElementById('edit-status').value = p.statusText || '';
  document.getElementById('edit-linkedin').value = p.linkedinUrl || '';

  document.getElementById('priv-show-email').checked = Boolean(priv.showEmail);
  document.getElementById('priv-email').value = priv.email || '';
  document.getElementById('priv-show-phone').checked = Boolean(priv.showPhone);
  document.getElementById('priv-phone').value = priv.phone || '';
  document.getElementById('priv-show-vcf').checked = Boolean(priv.showVcf);
  document.getElementById('priv-recruiter-pin').value = priv.recruiterPin || '1234';
  document.getElementById('priv-secret-note').value = priv.secretNote || '';
  document.getElementById('priv-admin-pin').value = priv.adminPin || '';
  renderAdminPinStatus();

  document.getElementById('layout-header').value = l.headerStyle || 'side';
  document.getElementById('layout-avatar-shape').value = l.avatarShape || 'circle';
  document.getElementById('layout-dock-pos').value = l.dockPosition || 'bottom';
  document.getElementById('layout-island').value = String(l.showIsland !== false);

  syncAppearanceInputs();

  document.getElementById('sheets-csv-url').value = cfg.sheetsCsvUrl || '';

  renderStudioTabsList();
  renderStudioCardsList();
  populateEmotePicker();
  loadGitHubCredsIntoUI();
  updateHistoryButtons();
  updateUnsavedIndicator();

  if (ctx.state.selectedCardId) {
    const stillExists = cfg.cards.some(c => c.id === ctx.state.selectedCardId);
    if (stillExists) {
      populateCardEditor(ctx.state.selectedCardId, false);
    } else {
      ctx.state.selectedCardId = null;
      document.getElementById('card-editor-box').style.display = 'none';
    }
  }
}

function applyThemePreset(name) {
  const p = ctx.THEME_PRESETS[name];
  if (!p) return;
  recordHistory();
  ctx.clearVisitorThemeOverrides();
  ctx.state.config.appearance.preset = name;
  Object.assign(ctx.state.config.appearance, {
    accent: p.accent,
    bgBase: p.bgBase,
    bgGrad1: p.bgGrad1,
    bgGrad2: p.bgGrad2,
    bgGrad3: p.bgGrad3
  });
  ctx.saveConfig();
  ctx.applyTheme();
  syncAppearanceInputs();
  updateUnsavedIndicator();
  ctx.showIslandToast(`Palet ${p.label} diterapkan`, '🎨');
}

function applyLiquidGlassAll() {
  recordHistory();
  ctx.state.config.cards.forEach(c => {
    c.skin = 'glass';
  });
  ctx.saveConfig();
  ctx.renderBentoGrid();
  updateUnsavedIndicator();
  ctx.showIslandToast('Semua kartu diseragamkan ke Liquid Glass', '🫧');
}

function applyAppleEmojiAll() {
  recordHistory();
  ctx.state.config.appearance.useAppleEmoji = true;
  ctx.saveConfig();
  ctx.renderProfile();
  ctx.renderDockTabs();
  ctx.renderBentoGrid();
  syncAppearanceInputs();
  updateUnsavedIndicator();
  ctx.showIslandToast('Emote iPhone aktif di seluruh halaman', '🍏');
}

/* Image Compression Utility */
function compressImageFile(file, maxDim, quality, callback) {
  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      let w = img.width;
      let h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        } else {
          w = Math.round((w * maxDim) / h);
          h = maxDim;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      callback(canvas.toDataURL('image/jpeg', quality));
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

/* Tabs Manager */
function renderStudioTabsList() {
  const wrap = document.getElementById('studio-tabs-list');
  if (!wrap) return;
  wrap.innerHTML = ctx.state.config.tabs
    .map(
      t => `
    <div class="studio-card-item">
      <span style="font-size:0.8rem;font-weight:700;">${ctx.escapeHtml(t.icon)} ${ctx.escapeHtml(t.label)}</span>
      ${
        t.id !== 'all'
          ? `<button type="button" class="mini-btn danger" data-delete-tab="${ctx.escapeHtml(t.id)}">Hapus</button>`
          : '<span style="font-size:0.7rem;color:var(--text-muted);">Utama</span>'
      }
    </div>
  `
    )
    .join('');
}

function addCustomTab() {
  const icon = document.getElementById('new-tab-icon').value.trim() || '📁';
  const label = document.getElementById('new-tab-label').value.trim();
  if (!label) return;
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  if (ctx.state.config.tabs.some(t => t.id === id)) return;
  recordHistory();
  ctx.state.config.tabs.push({ id, label, icon });
  document.getElementById('new-tab-label').value = '';
  ctx.saveConfig();
  ctx.renderDockTabs();
  renderStudioTabsList();
  updateUnsavedIndicator();
  ctx.showIslandToast(`Tab "${label}" ditambahkan`, icon);
}

function deleteCustomTab(tabId) {
  recordHistory();
  ctx.state.config.tabs = ctx.state.config.tabs.filter(t => t.id !== tabId);
  if (ctx.state.config.activeTab === tabId) ctx.state.config.activeTab = 'all';
  ctx.saveConfig();
  ctx.renderDockTabs();
  renderStudioTabsList();
  ctx.renderBentoGrid();
  updateUnsavedIndicator();
}

/* Cards Manager, Social Editor & Card Inspector */
function renderStudioCardsList() {
  const list = document.getElementById('studio-cards-list');
  if (!list) return;
  list.innerHTML = ctx.state.config.cards
    .map(
      c => `
    <div class="studio-card-item ${ctx.state.selectedCardId === c.id ? 'selected' : ''}" data-select-card="${ctx.escapeHtml(c.id)}">
      <div style="min-width:0;flex:1;">
        <div style="font-size:0.78rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
          ${ctx.escapeHtml(c.emoji || '✨')} ${ctx.escapeHtml(c.title || 'Tanpa Judul')}
        </div>
        <div style="font-size:0.68rem;color:var(--text-muted);">${ctx.escapeHtml(c.type)} • ${ctx.escapeHtml(c.size || '1x1')} • ${ctx.escapeHtml(c.skin || 'glass')}</div>
      </div>
      <div class="btn-row">
        <button type="button" class="mini-btn" data-edit-card="${ctx.escapeHtml(c.id)}" title="Edit">✏️</button>
        <button type="button" class="mini-btn danger" data-del-card="${ctx.escapeHtml(c.id)}" title="Hapus">✕</button>
      </div>
    </div>
  `
    )
    .join('');
}

function populateEmotePicker() {
  const grid = document.getElementById('ce-emote-picker');
  if (!grid) return;
  grid.innerHTML = IPHONE_EMOTES.map(em => `<button type="button" class="emote-pick-btn" data-pick-emote="${em}">${em}</button>`).join('');
}

function addBentoCard(type) {
  recordHistory();
  const defaults = {
    social_grid: {
      emoji: '🌐',
      badge: 'SOSMED',
      title: 'Sosial Media',
      sub: 'Terhubung langsung di kanal resmi.',
      size: '1x1',
      socials: [
        { id: 'soc-ig-' + Date.now(), platform: 'instagram', label: '@faisal.agym', url: 'https://instagram.com', enabled: true },
        { id: 'soc-tt-' + Date.now(), platform: 'tiktok', label: '@faisal.agym', url: 'https://tiktok.com', enabled: true },
        { id: 'soc-li-' + Date.now(), platform: 'linkedin', label: 'Faisal', url: 'https://linkedin.com', enabled: true },
        { id: 'soc-fb-' + Date.now(), platform: 'facebook', label: 'Faisal Hub', url: 'https://facebook.com', enabled: true }
      ]
    },
    link: { emoji: '🔗', title: 'Tautan Baru', sub: 'Klik untuk membuka halaman.', size: '1x1', url: 'https://linkedin.com' },
    metrics: { emoji: '🏆', title: 'Pencapaian Utama', size: '1x1', metrics: [{ val: '10+', lbl: 'Proyek' }, { val: '5+', lbl: 'Penghargaan' }, { val: '100%', lbl: 'Komitmen' }] },
    skills: { emoji: '⚡', title: 'Keahlian Inti', size: '1x1', extra: 'Strategy, Research, Leadership, Communication' },
    story: { emoji: '🎙️', title: 'Ringkasan Profil & Topik', sub: 'Ketuk untuk membaca selengkapnya.', size: '1x1', extra: 'Tuliskan cerita lengkap, daftar topik pembicara, atau studi kasus di sini.' },
    timeline: { emoji: '🧭', title: 'Perjalanan Karir', size: '1x2', extra: '2025 – Sekarang | Peran Utama | Organisasi\n2024 – 2025 | Peran Sebelumnya | Institusi' },
    embed: { emoji: '🎬', title: 'Pratinjau Karya / Presentasi', sub: 'Tampilan interaktif langsung di halaman.', size: '2x1', url: '' },
    testimonial: { emoji: '💬', title: 'Apresiasi Rekan', size: '2x1', testimonials: [{ quote: '“Sangat profesional dan berorientasi pada solusi.”', author: 'Rekan Tim' }] },
    countdown: { emoji: '📣', title: 'Agenda & Ketersediaan', sub: 'Terbuka untuk kolaborasi berikutnya.', size: '2x1', extra: '2026-12-31' },
    pin_vault: { emoji: '🔐', title: 'Dokumen Rahasia (PIN)', sub: 'Khusus rekruter & mitra terverifikasi.', size: '1x1' },
    divider: { emoji: '✨', title: 'Seksi Baru', size: 'full' }
  };
  const base = defaults[type] || defaults.link;
  const activeTab = ctx.state.config.activeTab;
  const newCard = {
    id: 'card-' + Date.now(),
    type,
    skin: 'glass',
    svgIcon: '',
    logoUrl: '',
    photoUrl: '',
    badge: '',
    tabs: activeTab !== 'all' ? [activeTab] : ['portofolio'],
    align: 'left',
    iconPos: 'top',
    shimmer: false,
    hidden: false,
    ...base
  };
  ctx.state.config.cards.push(newCard);
  ctx.saveConfig();
  ctx.closeModal('add-card-modal');
  openCardEditor(newCard.id);
  updateUnsavedIndicator();
  ctx.showIslandToast('Kartu baru ditambahkan', newCard.emoji);
}

function renderSocialEditor(card) {
  const wrap = document.getElementById('ce-social-editor');
  const list = document.getElementById('ce-social-list');
  const extraWrap = document.getElementById('ce-extra-wrap');
  if (!wrap || !list) return;

  const isSocial = card.type === 'social_grid';
  wrap.classList.toggle('visible', isSocial);
  if (extraWrap) extraWrap.style.display = isSocial ? 'none' : 'flex';
  if (!isSocial) return;

  if (!Array.isArray(card.socials)) {
    card.socials = [
      { id: 'soc-ig', platform: 'instagram', label: '@faisal.agym', url: 'https://instagram.com', enabled: true },
      { id: 'soc-tt', platform: 'tiktok', label: '@faisal.agym', url: 'https://tiktok.com', enabled: true },
      { id: 'soc-li', platform: 'linkedin', label: 'Faisal', url: 'https://linkedin.com', enabled: true },
      { id: 'soc-fb', platform: 'facebook', label: 'Faisal Hub', url: 'https://facebook.com', enabled: true }
    ];
  }

  const platformKeys = Object.keys(ctx.SOCIAL_PLATFORMS || { instagram: { name: 'Instagram' } });

  list.innerHTML = card.socials
    .map(
      (s, idx) => `
    <div class="social-editor-item" data-social-idx="${idx}">
      <div class="social-editor-top">
        <select class="field-select" data-soc-field="platform" data-soc-idx="${idx}" style="max-width:130px;padding:5px 8px;font-size:0.74rem;">
          ${platformKeys
            .map(
              k => `<option value="${k}" ${String(s.platform).toLowerCase() === k ? 'selected' : ''}>${ctx.escapeHtml(ctx.SOCIAL_PLATFORMS[k].name)}</option>`
            )
            .join('')}
        </select>
        <div class="btn-row">
          <label class="ios-switch" title="Aktif/Nonaktif">
            <input type="checkbox" data-soc-field="enabled" data-soc-idx="${idx}" ${s.enabled !== false ? 'checked' : ''}>
            <span class="ios-slider"></span>
          </label>
          <button type="button" class="mini-btn danger" data-soc-remove="${idx}" title="Hapus platform" style="padding:4px 8px;">✕</button>
        </div>
      </div>
      <div class="two-col">
        <input class="field-input" data-soc-field="label" data-soc-idx="${idx}" value="${ctx.escapeHtml(s.label || '')}" placeholder="@username" style="padding:6px 8px;font-size:0.74rem;">
        <input class="field-input" data-soc-field="url" data-soc-idx="${idx}" value="${ctx.escapeHtml(s.url || '')}" placeholder="https://..." style="padding:6px 8px;font-size:0.74rem;">
      </div>
    </div>
  `
    )
    .join('');
}

function syncSizeSegmented(sizeVal) {
  const active = sizeVal || '1x1';
  document.querySelectorAll('#ce-size-segmented .size-seg-btn').forEach(btn => {
    const isMatch = btn.getAttribute('data-ce-size') === active;
    btn.classList.toggle('active', isMatch);
    btn.setAttribute('aria-pressed', String(isMatch));
  });
}

function populateCardEditor(cardId, scrollIntoView = true) {
  const card = ctx.state.config.cards.find(c => c.id === cardId);
  if (!card) return;
  const box = document.getElementById('card-editor-box');
  box.style.display = 'flex';
  document.getElementById('ce-id').value = card.id;
  syncSizeSegmented(card.size || '1x1');
  document.getElementById('ce-type').value = card.type || 'link';
  document.getElementById('ce-skin').value = card.skin || 'glass';
  document.getElementById('ce-badge').value = card.badge || '';
  document.getElementById('ce-emoji').value = card.emoji || '';
  document.getElementById('ce-svg').value = card.svgIcon || '';
  document.getElementById('ce-title').value = card.title || '';
  document.getElementById('ce-sub').value = card.sub || '';
  document.getElementById('ce-url').value = card.url || '';
  document.getElementById('ce-tabs').value = (card.tabs || []).join(', ');
  document.getElementById('ce-align').value = card.align || 'left';
  document.getElementById('ce-icon-pos').value = card.iconPos || 'top';
  document.getElementById('ce-shimmer').checked = Boolean(card.shimmer);
  document.getElementById('ce-hidden').checked = Boolean(card.hidden);
  document.getElementById('ce-extra').value = card.extra || '';
  renderSocialEditor(card);
  if (scrollIntoView) {
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function openCardEditor(cardId) {
  ctx.state.selectedCardId = cardId;
  if (!document.body.classList.contains('studio-open')) {
    document.body.classList.add('studio-open');
  }
  document.body.classList.remove('studio-peek');
  switchStudioTab('cards');
  renderStudioCardsList();
  ctx.renderBentoGrid();
  populateCardEditor(cardId, true);
}

function saveCardEditor(debounceKey = 'ce-edit') {
  const id = document.getElementById('ce-id').value;
  const card = ctx.state.config.cards.find(c => c.id === id);
  if (!card) return;
  recordHistory(debounceKey);
  const prevType = card.type;
  card.type = document.getElementById('ce-type').value;
  card.skin = document.getElementById('ce-skin').value;
  card.badge = document.getElementById('ce-badge').value;
  card.emoji = document.getElementById('ce-emoji').value;
  card.svgIcon = document.getElementById('ce-svg').value;
  if (card.svgIcon) card.logoUrl = '';
  card.title = document.getElementById('ce-title').value;
  card.sub = document.getElementById('ce-sub').value;
  card.url = document.getElementById('ce-url').value;
  card.tabs = document
    .getElementById('ce-tabs')
    .value.split(',')
    .map(s => s.trim().toLowerCase())
    .filter(Boolean);
  card.align = document.getElementById('ce-align').value;
  card.iconPos = document.getElementById('ce-icon-pos').value;
  card.shimmer = document.getElementById('ce-shimmer').checked;
  card.hidden = document.getElementById('ce-hidden').checked;
  card.extra = document.getElementById('ce-extra').value;
  if (prevType !== card.type) {
    renderSocialEditor(card);
  }
  ctx.saveConfig();
  ctx.renderBentoGrid();
  renderStudioCardsList();
  updateUnsavedIndicator();
}

function setCardSize(cardId, nextSize) {
  const card = ctx.state.config.cards.find(c => c.id === cardId);
  if (!card || card.size === nextSize) return;
  recordHistory();
  card.size = nextSize;
  syncSizeSegmented(nextSize);
  ctx.saveConfig();
  ctx.renderBentoGrid();
  renderStudioCardsList();
  updateUnsavedIndicator();
}

function cycleCardSize(cardId) {
  const card = ctx.state.config.cards.find(c => c.id === cardId);
  if (!card) return;
  const order = ['1x1', '2x1', '2x2', '1x2', 'full'];
  const next = order[(order.indexOf(card.size || '1x1') + 1) % order.length];
  setCardSize(cardId, next);
}

function duplicateCard(cardId) {
  const cards = ctx.state.config.cards;
  const idx = cards.findIndex(c => c.id === cardId);
  if (idx === -1) return;
  recordHistory();
  const copy = ctx.cloneObj(cards[idx]);
  copy.id = 'card-' + Date.now();
  copy.title = `${copy.title} (Salinan)`;
  cards.splice(idx + 1, 0, copy);
  ctx.saveConfig();
  ctx.renderBentoGrid();
  renderStudioCardsList();
  updateUnsavedIndicator();
  ctx.showIslandToast('Kartu diduplikasi', '⧉');
}

function toggleCardHidden(cardId) {
  const card = ctx.state.config.cards.find(c => c.id === cardId);
  if (!card) return;
  recordHistory();
  card.hidden = !card.hidden;
  ctx.saveConfig();
  ctx.renderBentoGrid();
  renderStudioCardsList();
  if (ctx.state.selectedCardId === cardId) {
    const chk = document.getElementById('ce-hidden');
    if (chk) chk.checked = Boolean(card.hidden);
  }
  updateUnsavedIndicator();
}

function deleteCard(cardId) {
  recordHistory();
  ctx.state.config.cards = ctx.state.config.cards.filter(c => c.id !== cardId);
  if (ctx.state.selectedCardId === cardId) {
    ctx.state.selectedCardId = null;
    document.getElementById('card-editor-box').style.display = 'none';
  }
  ctx.saveConfig();
  ctx.renderBentoGrid();
  renderStudioCardsList();
  updateUnsavedIndicator();
  ctx.showIslandToast('Kartu dihapus', '🗑️');
}

/* Sanitized config.json Builder */
function buildSanitizedPublicConfig() {
  const exportCfg = ctx.cloneObj(ctx.state.config);
  exportCfg.publicMode = true;
  exportCfg.updatedAt = Date.now();

  const stripPrivate = document.getElementById('exp-strip-private')?.checked !== false;
  if (stripPrivate) {
    if (!exportCfg.privacy.showEmail) exportCfg.privacy.email = '';
    if (!exportCfg.privacy.showPhone) exportCfg.privacy.phone = '';
  }

  if (exportCfg.privacy.adminPin && exportCfg.privacy.adminPin.trim().length >= 4) {
    exportCfg.privacy.adminPinHash = ctx.hashPin(exportCfg.privacy.adminPin.trim());
    exportCfg.privacy.adminPinLen = exportCfg.privacy.adminPin.trim().length;
  }
  exportCfg.privacy.adminPin = '';
  exportCfg.privacy.allowAvatarTapAdmin = false;

  return exportCfg;
}

function exportPublishedConfigJson() {
  const jsonText = JSON.stringify(buildSanitizedPublicConfig(), null, 2);
  const blob = new Blob([jsonText], { type: 'application/json;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'config.json';
  a.click();
  ctx.showIslandToast('File data/config.json siap commit diunduh!', '🚀');
}

function exportBackupJSON() {
  const blob = new Blob([JSON.stringify(ctx.state.config, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'backup-ios26-bento.json';
  a.click();
  ctx.showIslandToast('Cadangan .json diunduh', '⬇️');
}

function importBackupJSON(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const parsed = JSON.parse(ev.target.result);
      if (!parsed || !parsed.profile) throw new Error('Format JSON tidak valid');
      recordHistory();
      ctx.state.config = { ...ctx.cloneObj(ctx.DEFAULT_CONFIG), ...parsed };
      ctx.saveConfig();
      ctx.applyTheme();
      ctx.applyLayout();
      ctx.renderProfile();
      ctx.renderDockTabs();
      ctx.renderBentoGrid();
      populateStudioUI();
      ctx.showIslandToast('Konfigurasi berhasil dipulihkan!', '✅');
    } catch (_) {
      ctx.showIslandToast('Gagal membaca file JSON', '⚠️');
    }
  };
  reader.readAsText(file);
}

function downloadCsvTemplate() {
  const csv = [
    'type,size,skin,emoji,badge,title,sub,url,tabs,extra',
    'link,1x1,glass,💼,Utama,LinkedIn,Profil profesional lengkap,https://linkedin.com,portofolio|kolaborasi,',
    'story,1x1,glass,🎙️,UNGGULAN,Topik Pembicara,Ketuk untuk detail topik diskusi,,keahlian|kolaborasi,Topik riset & kepemimpinan strategis.'
  ].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'template-bio-bento.csv';
  a.click();
}

function resetToDefaults() {
  recordHistory();
  ctx.clearVisitorThemeOverrides();
  ctx.state.config = ctx.cloneObj(ctx.DEFAULT_CONFIG);
  ctx.state.config.publicMode = false;
  ctx.state.selectedCardId = null;
  ctx.saveConfig();
  ctx.applyTheme();
  ctx.applyLayout();
  ctx.renderProfile();
  ctx.renderDockTabs();
  ctx.renderBentoGrid();
  populateStudioUI();
  ctx.showIslandToast('Direset ke pengaturan default', '↺');
}

/* GitHub Auto-Publish (Targeting data/config.json with Anti-Cache & 3x HTTP 409 Retry) */
function getGitHubCreds() {
  try {
    const raw = localStorage.getItem(GH_CREDS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      owner: parsed.owner || '',
      repo: parsed.repo || '',
      branch: parsed.branch || 'main',
      path: !parsed.path || parsed.path === 'index.html' ? 'data/config.json' : parsed.path,
      token: parsed.token || ''
    };
  } catch (_) {
    return { owner: '', repo: '', branch: 'main', path: 'data/config.json', token: '' };
  }
}

function saveGitHubCreds() {
  const creds = {
    owner: (document.getElementById('gh-owner')?.value || '').trim(),
    repo: (document.getElementById('gh-repo')?.value || '').trim(),
    branch: (document.getElementById('gh-branch')?.value || 'main').trim() || 'main',
    path: (document.getElementById('gh-path')?.value || 'data/config.json').trim() || 'data/config.json',
    token: (document.getElementById('gh-token')?.value || '').trim()
  };
  try {
    localStorage.setItem(GH_CREDS_KEY, JSON.stringify(creds));
  } catch (_) {}
}

function loadGitHubCredsIntoUI() {
  const creds = getGitHubCreds();
  if (document.getElementById('gh-owner')) document.getElementById('gh-owner').value = creds.owner || '';
  if (document.getElementById('gh-repo')) document.getElementById('gh-repo').value = creds.repo || '';
  if (document.getElementById('gh-branch')) document.getElementById('gh-branch').value = creds.branch || 'main';
  if (document.getElementById('gh-path')) document.getElementById('gh-path').value = creds.path || 'data/config.json';
  if (document.getElementById('gh-token')) document.getElementById('gh-token').value = creds.token || '';
}

function clearGitHubCreds() {
  try {
    localStorage.removeItem(GH_CREDS_KEY);
  } catch (_) {}
  loadGitHubCredsIntoUI();
  const box = document.getElementById('gh-status-box');
  if (box) {
    box.style.background = 'rgba(120,120,128,0.12)';
    box.style.color = 'var(--text-secondary)';
    box.textContent = 'Status: Kredensial GitHub dihapus dari perangkat ini.';
  }
}

function toggleTokenVisibility() {
  const inp = document.getElementById('gh-token');
  if (!inp) return;
  inp.classList.toggle('token-masked');
}

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

async function testGitHubConnection() {
  const creds = getGitHubCreds();
  const box = document.getElementById('gh-status-box');
  if (!creds.owner || !creds.repo || !creds.token) {
    if (box) box.innerHTML = '⚠️ Lengkapi Username, Nama Repository, dan Token terlebih dahulu.';
    return;
  }
  if (box) box.innerHTML = '⏳ Menguji koneksi ke GitHub...';
  try {
    const res = await fetch(`https://api.github.com/repos/${encodeURIComponent(creds.owner)}/${encodeURIComponent(creds.repo)}?_t=${Date.now()}`, {
      cache: 'no-store',
      headers: {
        Authorization: `Bearer ${creds.token}`,
        Accept: 'application/vnd.github+json'
      }
    });
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        throw new Error(`HTTP ${res.status} — Token tidak valid, kedaluwarsa, atau belum diberi izin Contents (Read and write).`);
      }
      if (res.status === 404) {
        throw new Error(`HTTP 404 — Repository "${creds.owner}/${creds.repo}" tidak ditemukan.`);
      }
      throw new Error(`HTTP ${res.status} — Gagal terhubung ke GitHub.`);
    }
    const liveUrl =
      creds.repo.toLowerCase() === `${creds.owner.toLowerCase()}.github.io`
        ? `https://${creds.owner}.github.io/`
        : `https://${creds.owner}.github.io/${creds.repo}/`;
    if (box) {
      box.style.background = 'rgba(52, 199, 89, 0.14)';
      box.style.color = '#15803d';
      box.innerHTML = `✅ Terhubung ke <strong>${ctx.escapeHtml(creds.owner)}/${ctx.escapeHtml(creds.repo)}</strong> • Target: <code>${ctx.escapeHtml(creds.path)}</code> • <a href="${liveUrl}" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline;">${liveUrl}</a>`;
    }
    ctx.showIslandToast('Koneksi GitHub berhasil!', '✅');
  } catch (err) {
    if (box) {
      box.style.background = 'rgba(255, 59, 48, 0.12)';
      box.style.color = '#b91c1c';
      box.innerHTML = `❌ ${ctx.escapeHtml(err.message || 'Gagal terhubung ke GitHub.')}`;
    }
  }
}

function setPublishButtonsBusy(busy) {
  isPublishingGitHub = busy;
  const topBtn = document.getElementById('quick-publish-btn');
  const mainBtn = document.getElementById('btn-gh-publish-main');
  if (topBtn) {
    topBtn.disabled = busy;
    topBtn.style.opacity = busy ? '0.68' : '1';
    topBtn.innerHTML = busy ? '⏳ ...' : '☁️ Publish';
  }
  if (mainBtn) {
    mainBtn.disabled = busy;
    mainBtn.style.opacity = busy ? '0.68' : '1';
    mainBtn.innerHTML = busy ? '⏳ Mengunggah config.json...' : '☁️ Publish Live ke GitHub';
  }
}

async function publishToGitHub() {
  if (isPublishingGitHub) return;
  const creds = getGitHubCreds();
  const box = document.getElementById('gh-status-box');
  if (!creds.owner || !creds.repo || !creds.token) {
    openStudio('publish');
    if (box) box.innerHTML = '⚠️ Isi kredensial GitHub Auto-Publish terlebih dahulu.';
    ctx.showIslandToast('Lengkapi kredensial GitHub dulu', '⚠️');
    return;
  }

  setPublishButtonsBusy(true);
  if (box) {
    box.style.background = 'rgba(0, 122, 255, 0.1)';
    box.style.color = 'var(--text-primary)';
    box.innerHTML = '⏳ Menyiapkan data/config.json &amp; menyelaraskan SHA GitHub...';
  }

  try {
    const sanitizedCfg = buildSanitizedPublicConfig();
    const jsonPayload = JSON.stringify(sanitizedCfg, null, 2) + '\n';
    const encodedContent = utf8ToBase64(jsonPayload);
    const cleanPath = (creds.path || 'data/config.json').replace(/^\/+/, '');
    const encodedPath = cleanPath.split('/').map(encodeURIComponent).join('/');
    const branch = creds.branch || 'main';
    const baseApiUrl = `https://api.github.com/repos/${encodeURIComponent(creds.owner)}/${encodeURIComponent(creds.repo)}/contents/${encodedPath}`;
    const authHeaders = {
      Authorization: `Bearer ${creds.token}`,
      Accept: 'application/vnd.github+json'
    };

    const maxAttempts = 3;
    let publishedOk = false;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      let currentSha = null;
      const getRes = await fetch(`${baseApiUrl}?ref=${encodeURIComponent(branch)}&_t=${Date.now()}`, {
        cache: 'no-store',
        headers: authHeaders
      });

      if (getRes.ok) {
        const fileMeta = await getRes.json();
        currentSha = fileMeta.sha || null;
      } else if (getRes.status === 401 || getRes.status === 403) {
        throw new Error(`HTTP ${getRes.status} — Token ditolak atau belum memiliki izin Contents (Read and write).`);
      } else if (getRes.status !== 404) {
        throw new Error(`HTTP ${getRes.status} — Gagal membaca versi file terbaru di GitHub.`);
      }

      const payload = {
        message: `Update ${cleanPath} via Inspector (${new Date().toLocaleString('id-ID')})`,
        content: encodedContent,
        branch
      };
      if (currentSha) payload.sha = currentSha;

      const putRes = await fetch(`${baseApiUrl}?_t=${Date.now()}`, {
        method: 'PUT',
        cache: 'no-store',
        headers: {
          ...authHeaders,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (putRes.ok) {
        publishedOk = true;
        break;
      }

      if (putRes.status === 409 && attempt < maxAttempts) {
        if (box) {
          box.innerHTML = `🔄 Konflik SHA (HTTP 409) — menyelaraskan ulang (${attempt + 1}/${maxAttempts})...`;
        }
        await new Promise(resolve => setTimeout(resolve, 900 * attempt));
        continue;
      }

      if (putRes.status === 401 || putRes.status === 403) {
        throw new Error(`HTTP ${putRes.status} — Token tidak memiliki izin menulis (Contents: Read and write).`);
      }
      if (putRes.status === 404) {
        throw new Error(`HTTP 404 — Repository "${creds.owner}/${creds.repo}" atau branch "${branch}" tidak ditemukan.`);
      }
      if (putRes.status === 409) {
        throw new Error('HTTP 409 — GitHub masih menyinkronkan pembaruan sebelumnya. Tunggu ~15 detik lalu coba lagi.');
      }
      throw new Error(`HTTP ${putRes.status} — Gagal mengunggah ${cleanPath} ke GitHub.`);
    }

    if (publishedOk) {
      publishedBaselineHash = JSON.stringify(normalizedSnapshot(sanitizedCfg));
      updateUnsavedIndicator();

      const liveUrl =
        creds.repo.toLowerCase() === `${creds.owner.toLowerCase()}.github.io`
          ? `https://${creds.owner}.github.io/`
          : `https://${creds.owner}.github.io/${creds.repo}/`;
      const nowStr = new Date().toLocaleTimeString('id-ID');
      if (box) {
        box.style.background = 'rgba(52, 199, 89, 0.14)';
        box.style.color = '#15803d';
        box.innerHTML = `✅ <strong>${ctx.escapeHtml(cleanPath)} dipublikasikan!</strong> (${nowStr}) • Live di <a href="${liveUrl}" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline;">${liveUrl}</a>`;
      }
      ctx.showIslandToast('Berhasil Publish config.json ke GitHub!', '🚀');
    }
  } catch (err) {
    if (box) {
      box.style.background = 'rgba(255, 59, 48, 0.12)';
      box.style.color = '#b91c1c';
      box.innerHTML = `❌ ${ctx.escapeHtml(err.message || 'Gagal mempublikasikan ke GitHub.')}`;
    }
    ctx.showIslandToast('Gagal Publish ke GitHub', '⚠️');
  } finally {
    setPublishButtonsBusy(false);
    updateUnsavedIndicator();
  }
}

/* Mobile Draggable Bottom Sheet Grabber */
function setupBottomSheetGrabber() {
  const zone = document.getElementById('inspector-grabber-zone');
  const drawer = document.getElementById('studio-drawer');
  if (!zone || !drawer) return;

  let startY = 0;
  let deltaY = 0;

  zone.addEventListener(
    'touchstart',
    e => {
      if (e.touches.length !== 1) return;
      startY = e.touches[0].clientY;
      deltaY = 0;
      drawer.style.transition = 'none';
    },
    { passive: true }
  );

  zone.addEventListener(
    'touchmove',
    e => {
      if (e.touches.length !== 1) return;
      deltaY = e.touches[0].clientY - startY;
      if (deltaY > 0 && !document.body.classList.contains('studio-peek')) {
        drawer.style.transform = `translateY(${Math.min(deltaY, 260)}px)`;
      }
    },
    { passive: true }
  );

  zone.addEventListener('touchend', () => {
    drawer.style.transition = '';
    drawer.style.transform = '';
    if (deltaY > 64) {
      document.body.classList.add('studio-peek');
    } else if (deltaY < -44) {
      document.body.classList.remove('studio-peek');
    }
  });

  zone.addEventListener('click', () => {
    if (window.innerWidth < 960) {
      toggleStudioPeek();
    }
  });
}

function bindStudioEvents() {
  // Builder bar
  document.getElementById('bb-add-card')?.addEventListener('click', () => ctx.openModal('add-card-modal'));
  document.getElementById('bb-glass-all')?.addEventListener('click', applyLiquidGlassAll);
  document.getElementById('bb-public-preview')?.addEventListener('click', enterPublicPreview);
  document.getElementById('bb-open-studio')?.addEventListener('click', () => openStudio());
  document.getElementById('return-studio-pill')?.addEventListener('click', returnFromPublicPreview);

  // Inspector header & Undo/Redo
  document.getElementById('studio-undo-btn')?.addEventListener('click', undoHistory);
  document.getElementById('studio-redo-btn')?.addEventListener('click', redoHistory);
  document.getElementById('quick-publish-btn')?.addEventListener('click', publishToGitHub);
  document.getElementById('studio-peek-btn')?.addEventListener('click', toggleStudioPeek);
  document.getElementById('studio-close-btn')?.addEventListener('click', closeStudio);

  document.querySelector('.inspector-segmented')?.addEventListener('click', e => {
    const btn = e.target.closest('.studio-tab-btn[data-pane]');
    if (btn) switchStudioTab(btn.getAttribute('data-pane'));
  });

  // Keyboard shortcuts Cmd/Ctrl+Z and Cmd/Ctrl+Shift+Z inside Admin session
  document.addEventListener('keydown', e => {
    if (!ctx.state.isAdminSession) return;
    const tag = (e.target && e.target.tagName) || '';
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      if (e.shiftKey) redoHistory();
      else undoHistory();
    }
  });

  setupBottomSheetGrabber();

  const bindVal = (id, handler) => {
    document.getElementById(id)?.addEventListener('input', e => handler(e.target.value));
  };
  const bindChecked = (id, handler) => {
    document.getElementById(id)?.addEventListener('change', e => handler(e.target.checked));
  };
  const bindSelect = (id, handler) => {
    document.getElementById(id)?.addEventListener('change', e => handler(e.target.value));
  };

  // Profile fields
  const updateProfile = (key, val) => {
    recordHistory(`profile-${key}`);
    ctx.state.config.profile[key] = val;
    ctx.saveConfig();
    ctx.renderProfile();
    updateUnsavedIndicator();
  };
  bindVal('edit-name', v => updateProfile('name', v));
  bindVal('edit-initials', v => updateProfile('initials', v));
  bindVal('edit-role', v => updateProfile('role', v));
  bindVal('edit-bio-id', v => updateProfile('bioId', v));
  bindVal('edit-bio-en', v => updateProfile('bioEn', v));
  bindVal('edit-status', v => updateProfile('statusText', v));
  bindVal('edit-linkedin', v => updateProfile('linkedinUrl', v));

  document.getElementById('upload-avatar-input')?.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    compressImageFile(file, 360, 0.84, dataUrl => {
      recordHistory();
      ctx.state.config.profile.avatarDataUrl = dataUrl;
      ctx.saveConfig();
      ctx.renderProfile();
      updateUnsavedIndicator();
      ctx.showIslandToast('Foto profil diperbarui', '📸');
    });
  });
  document.getElementById('clear-avatar-btn')?.addEventListener('click', () => {
    recordHistory();
    ctx.state.config.profile.avatarDataUrl = '';
    ctx.saveConfig();
    ctx.renderProfile();
    updateUnsavedIndicator();
  });

  // Privacy fields
  const updatePrivacy = (key, val) => {
    recordHistory(`priv-${key}`);
    ctx.state.config.privacy[key] = val;
    ctx.saveConfig();
    ctx.renderProfile();
    ctx.applyLayout();
    updateUnsavedIndicator();
  };
  bindChecked('priv-show-email', v => updatePrivacy('showEmail', v));
  bindVal('priv-email', v => updatePrivacy('email', v));
  bindChecked('priv-show-phone', v => updatePrivacy('showPhone', v));
  bindVal('priv-phone', v => updatePrivacy('phone', v));
  bindChecked('priv-show-vcf', v => updatePrivacy('showVcf', v));
  bindVal('priv-recruiter-pin', v => updatePrivacy('recruiterPin', v));
  bindVal('priv-secret-note', v => updatePrivacy('secretNote', v));
  bindVal('priv-admin-pin', updateAdminPin);

  // Layout fields
  const updateLayout = (key, val) => {
    recordHistory();
    ctx.state.config.layout[key] = val;
    ctx.saveConfig();
    ctx.applyLayout();
    updateUnsavedIndicator();
  };
  bindSelect('layout-header', v => updateLayout('headerStyle', v));
  bindSelect('layout-avatar-shape', v => updateLayout('avatarShape', v));
  bindSelect('layout-dock-pos', v => updateLayout('dockPosition', v));
  bindSelect('layout-island', v => updateLayout('showIsland', v === 'true'));

  // Appearance fields
  document.querySelector('#pane-appearance .swatch-grid')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-studio-preset]');
    if (btn) applyThemePreset(btn.getAttribute('data-studio-preset'));
  });

  const updateAppearance = (key, val, debounce = '') => {
    recordHistory(debounce);
    ctx.clearVisitorThemeOverrides();
    ctx.state.config.appearance[key] = val;
    if (key === 'blur') document.getElementById('lbl-blur').textContent = val;
    if (key === 'radius') document.getElementById('lbl-radius').textContent = val;
    ctx.saveConfig();
    ctx.applyTheme();
    syncAppearanceInputs();
    updateUnsavedIndicator();
    if (key === 'useAppleEmoji' || key === 'fontFamily' || key === 'radius' || key === 'blur') {
      ctx.renderProfile();
      ctx.renderDockTabs();
      ctx.renderBentoGrid();
    }
  };

  bindChecked('app-dark-mode', checked => updateAppearance('mode', checked ? 'dark' : 'light'));
  const handleAccentInput = v => {
    recordHistory('app-accent');
    ctx.clearVisitorThemeOverrides();
    ctx.state.config.appearance.preset = 'custom';
    ctx.state.config.appearance.accent = v;
    ctx.saveConfig();
    ctx.applyTheme();
    syncAppearanceInputs();
    updateUnsavedIndicator();
  };
  bindVal('app-accent', handleAccentInput);
  document.getElementById('app-accent')?.addEventListener('change', e => handleAccentInput(e.target.value));
  bindSelect('app-font', v => updateAppearance('fontFamily', v));
  bindVal('app-blur', v => updateAppearance('blur', Number(v), 'app-blur'));
  bindVal('app-radius', v => updateAppearance('radius', Number(v), 'app-radius'));
  bindChecked('app-apple-emoji', v => updateAppearance('useAppleEmoji', v));
  bindChecked('app-reduced-motion', v => updateAppearance('reducedMotion', v));

  document.getElementById('upload-wallpaper-input')?.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    compressImageFile(file, 1280, 0.78, dataUrl => {
      recordHistory();
      ctx.state.config.appearance.wallpaperDataUrl = dataUrl;
      ctx.saveConfig();
      ctx.applyTheme();
      updateUnsavedIndicator();
      ctx.showIslandToast('Wallpaper diperbarui', '🖼️');
    });
  });
  document.getElementById('clear-wallpaper-btn')?.addEventListener('click', () => {
    recordHistory();
    ctx.state.config.appearance.wallpaperDataUrl = '';
    ctx.saveConfig();
    ctx.applyTheme();
    updateUnsavedIndicator();
  });

  // Tabs manager
  document.getElementById('add-tab-btn')?.addEventListener('click', addCustomTab);
  document.getElementById('studio-tabs-list')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-delete-tab]');
    if (btn) deleteCustomTab(btn.getAttribute('data-delete-tab'));
  });

  // Cards manager
  document.getElementById('cards-add-btn')?.addEventListener('click', () => ctx.openModal('add-card-modal'));
  document.getElementById('cards-glass-all')?.addEventListener('click', applyLiquidGlassAll);
  document.getElementById('cards-emoji-all')?.addEventListener('click', applyAppleEmojiAll);
  document.getElementById('studio-cards-list')?.addEventListener('click', e => {
    const delBtn = e.target.closest('[data-del-card]');
    if (delBtn) {
      e.stopPropagation();
      deleteCard(delBtn.getAttribute('data-del-card'));
      return;
    }
    const editBtn = e.target.closest('[data-edit-card]');
    if (editBtn) {
      e.stopPropagation();
      openCardEditor(editBtn.getAttribute('data-edit-card'));
      return;
    }
    const item = e.target.closest('[data-select-card]');
    if (item) {
      openCardEditor(item.getAttribute('data-select-card'));
    }
  });

  document.getElementById('add-card-modal')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-add-card-type]');
    if (btn) addBentoCard(btn.getAttribute('data-add-card-type'));
  });

  // Card editor fields & Segmented Size
  document.getElementById('ce-close-btn')?.addEventListener('click', () => {
    ctx.state.selectedCardId = null;
    document.getElementById('card-editor-box').style.display = 'none';
    renderStudioCardsList();
    ctx.renderBentoGrid();
  });
  document.getElementById('ce-size-segmented')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-ce-size]');
    const cardId = document.getElementById('ce-id').value;
    if (btn && cardId) {
      setCardSize(cardId, btn.getAttribute('data-ce-size'));
    }
  });

  ['ce-type', 'ce-skin', 'ce-svg', 'ce-align', 'ce-icon-pos', 'ce-shimmer', 'ce-hidden'].forEach(id => {
    document.getElementById(id)?.addEventListener('change', () => saveCardEditor(''));
  });
  ['ce-badge', 'ce-emoji', 'ce-title', 'ce-sub', 'ce-url', 'ce-tabs', 'ce-extra'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => saveCardEditor(`ce-${id}`));
  });
  document.getElementById('ce-emote-picker')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-pick-emote]');
    if (!btn) return;
    document.getElementById('ce-emoji').value = btn.getAttribute('data-pick-emote');
    document.getElementById('ce-svg').value = '';
    saveCardEditor('');
  });
  document.getElementById('ce-logo-upload')?.addEventListener('change', e => {
    const file = e.target.files?.[0];
    const id = document.getElementById('ce-id').value;
    const card = ctx.state.config.cards.find(c => c.id === id);
    if (!file || !card) return;
    compressImageFile(file, 180, 0.85, dataUrl => {
      recordHistory();
      card.logoUrl = dataUrl;
      ctx.saveConfig();
      ctx.renderBentoGrid();
      updateUnsavedIndicator();
      ctx.showIslandToast('Logo kartu diunggah', '🖼️');
    });
  });
  document.getElementById('ce-photo-upload')?.addEventListener('change', e => {
    const file = e.target.files?.[0];
    const id = document.getElementById('ce-id').value;
    const card = ctx.state.config.cards.find(c => c.id === id);
    if (!file || !card) return;
    compressImageFile(file, 720, 0.8, dataUrl => {
      recordHistory();
      card.photoUrl = dataUrl;
      card.skin = 'photo';
      document.getElementById('ce-skin').value = 'photo';
      ctx.saveConfig();
      ctx.renderBentoGrid();
      updateUnsavedIndicator();
      ctx.showIslandToast('Foto latar kartu dipasang', '🌄');
    });
  });

  // Dedicated social_grid editor delegation
  const socialList = document.getElementById('ce-social-list');
  if (socialList) {
    const handleSocialChange = (target, debounce) => {
      const idx = Number(target.getAttribute('data-soc-idx'));
      const field = target.getAttribute('data-soc-field');
      const cardId = document.getElementById('ce-id').value;
      const card = ctx.state.config.cards.find(c => c.id === cardId);
      if (!card || !Array.isArray(card.socials) || !card.socials[idx]) return;

      recordHistory(debounce ? `soc-${idx}-${field}` : '');
      card.socials[idx][field] = field === 'enabled' ? target.checked : target.value;
      ctx.saveConfig();
      ctx.renderBentoGrid();
      updateUnsavedIndicator();
    };

    socialList.addEventListener('input', e => {
      const el = e.target.closest('[data-soc-field]');
      if (el && el.tagName === 'INPUT' && el.type !== 'checkbox') {
        handleSocialChange(el, true);
      }
    });
    socialList.addEventListener('change', e => {
      const el = e.target.closest('[data-soc-field]');
      if (el && (el.tagName === 'SELECT' || el.type === 'checkbox')) {
        handleSocialChange(el, false);
      }
    });
    socialList.addEventListener('click', e => {
      const rmBtn = e.target.closest('[data-soc-remove]');
      if (!rmBtn) return;
      const idx = Number(rmBtn.getAttribute('data-soc-remove'));
      const cardId = document.getElementById('ce-id').value;
      const card = ctx.state.config.cards.find(c => c.id === cardId);
      if (!card || !Array.isArray(card.socials)) return;
      recordHistory();
      card.socials.splice(idx, 1);
      ctx.saveConfig();
      renderSocialEditor(card);
      ctx.renderBentoGrid();
      updateUnsavedIndicator();
    });
  }

  document.getElementById('ce-add-social-btn')?.addEventListener('click', () => {
    const cardId = document.getElementById('ce-id').value;
    const card = ctx.state.config.cards.find(c => c.id === cardId);
    if (!card) return;
    recordHistory();
    if (!Array.isArray(card.socials)) card.socials = [];
    card.socials.push({
      id: 'soc-' + Date.now(),
      platform: 'youtube',
      label: '@faisal.agym',
      url: 'https://youtube.com',
      enabled: true
    });
    ctx.saveConfig();
    renderSocialEditor(card);
    ctx.renderBentoGrid();
    updateUnsavedIndicator();
  });

  // Anti-autofill protection on #gh-token
  const ghToken = document.getElementById('gh-token');
  if (ghToken) {
    const unlockToken = () => ghToken.removeAttribute('readonly');
    ghToken.addEventListener('pointerdown', unlockToken);
    ghToken.addEventListener('focus', unlockToken);
    ghToken.addEventListener('keydown', unlockToken);
  }

  // Publish & backup
  ['gh-owner', 'gh-repo', 'gh-branch', 'gh-path', 'gh-token'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', saveGitHubCreds);
  });
  document.getElementById('gh-token-toggle')?.addEventListener('click', toggleTokenVisibility);
  document.getElementById('gh-creds-clear')?.addEventListener('click', clearGitHubCreds);
  document.getElementById('gh-test-btn')?.addEventListener('click', testGitHubConnection);
  document.getElementById('btn-gh-publish-main')?.addEventListener('click', publishToGitHub);
  document.getElementById('export-config-btn')?.addEventListener('click', exportPublishedConfigJson);
  document.getElementById('export-backup-btn')?.addEventListener('click', exportBackupJSON);
  document.getElementById('import-backup-input')?.addEventListener('change', importBackupJSON);

  // Sheets & Reset
  bindVal('sheets-csv-url', v => {
    recordHistory('sheets-url');
    ctx.state.config.sheetsCsvUrl = v.trim();
    ctx.saveConfig();
    updateUnsavedIndicator();
  });
  document.getElementById('sheets-sync-btn')?.addEventListener('click', () => ctx.syncFromGoogleSheets(false));
  document.getElementById('sheets-tpl-btn')?.addEventListener('click', downloadCsvTemplate);
  document.getElementById('reset-defaults-btn')?.addEventListener('click', resetToDefaults);
}

export function initStudio(appContext) {
  ctx = appContext;
  ensureStudioCss();
  publishedBaselineHash = JSON.stringify(normalizedSnapshot(ctx.state.publishedSnapshot || ctx.DEFAULT_CONFIG));

  mountStudioDom();
  bindStudioEvents();

  ctx.state.studioHooks = {
    activateAdminSession,
    renderStudioCardsList,
    selectCardFromCanvas(cardId) {
      openCardEditor(cardId);
    },
    syncAppearanceUI() {
      syncAppearanceInputs();
      updateUnsavedIndicator();
    },
    handleQuickControl(action, cardId) {
      if (action === 'size') cycleCardSize(cardId);
      else if (action === 'dup') duplicateCard(cardId);
      else if (action === 'hide') toggleCardHidden(cardId);
      else if (action === 'edit') openCardEditor(cardId);
      else if (action === 'del') deleteCard(cardId);
    },
    onCardDragStart(e, cardId) {
      dragSrcCardId = cardId;
      if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
    },
    onCardDragOver(e, el) {
      e.preventDefault();
      el.classList.add('drag-over');
    },
    onCardDragLeave(el) {
      el.classList.remove('drag-over');
    },
    onCardDrop(e, el, targetId) {
      e.preventDefault();
      el.classList.remove('drag-over');
      if (!dragSrcCardId || dragSrcCardId === targetId) return;
      const cards = ctx.state.config.cards;
      const fromIdx = cards.findIndex(c => c.id === dragSrcCardId);
      const toIdx = cards.findIndex(c => c.id === targetId);
      if (fromIdx === -1 || toIdx === -1) return;
      recordHistory();
      const [moved] = cards.splice(fromIdx, 1);
      cards.splice(toIdx, 0, moved);
      ctx.saveConfig();
      ctx.renderBentoGrid();
      renderStudioCardsList();
      updateUnsavedIndicator();
      ctx.showIslandToast('Urutan kartu diperbarui', '✨');
    }
  };

  requestAdminAccess();
}
