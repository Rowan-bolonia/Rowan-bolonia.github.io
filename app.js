/**
 * Rowan Portfolio Interactive Controller (Modern Bento Glass + Dark/Light Theme)
 */
(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("PORTFOLIO_DATA 未加载，请确认 portfolio-data.js 路径正确。");
    return;
  }

  const state = {
    theme: "dark",
    filter: "all", // 'all' | 'ui' | 'ue'
    view: "bento", // 'bento' | 'index'
    activeProjectId: null
  };

  const els = {
    navBrandName: document.getElementById("nav-brand-name"),
    navBrandEdition: document.getElementById("nav-brand-edition"),
    heroBadge: document.getElementById("hero-badge"),
    heroAvailability: document.getElementById("hero-availability"),
    heroTitle: document.getElementById("hero-title"),
    heroRole: document.getElementById("hero-role"),
    heroSubtitle: document.getElementById("hero-subtitle"),
    heroStats: document.getElementById("hero-stats"),
    heroTools: document.getElementById("hero-tools"),
    quickIndex: document.getElementById("quick-index"),
    worksBento: document.getElementById("works-bento"),
    worksIndex: document.getElementById("works-index"),
    indexTable: document.getElementById("index-table"),
    indexPreviewImg: document.getElementById("index-preview-img"),
    indexPreviewCat: document.getElementById("index-preview-cat"),
    indexPreviewTitle: document.getElementById("index-preview-title"),
    indexPreviewCaption: document.getElementById("index-preview-caption"),
    profileStatement: document.getElementById("profile-statement"),
    capabilitiesGrid: document.getElementById("capabilities-grid"),
    experienceList: document.getElementById("experience-list"),
    contactNote: document.getElementById("contact-note"),
    contactActions: document.getElementById("contact-actions"),
    contactGrid: document.getElementById("contact-grid"),
    navResumeBtn: document.getElementById("nav-resume-btn"),
    footerCopy: document.getElementById("footer-copy"),
    footerSocials: document.getElementById("footer-socials"),
    caseModal: document.getElementById("case-modal"),
    caseSheet: document.querySelector(".case-sheet"),
    caseTopbarMeta: document.getElementById("case-topbar-meta"),
    caseBody: document.getElementById("case-body"),
    casePrevBtn: document.getElementById("case-prev-btn"),
    caseNextBtn: document.getElementById("case-next-btn"),
    lightbox: document.getElementById("lightbox"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    lightboxClose: document.getElementById("lightbox-close"),
    toast: document.getElementById("toast"),
    printDossier: document.getElementById("print-dossier"),
    themeToggleBtn: document.getElementById("theme-toggle-btn"),
    themeIcon: document.getElementById("theme-icon"),
    themeLabel: document.getElementById("theme-label"),
    exportPdfBtn: document.getElementById("export-pdf-btn"),
    jumpUeBtn: document.getElementById("jump-ue-btn")
  };

  let toastTimer = null;

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("is-show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      els.toast.classList.remove("is-show");
    }, 2200);
  }

  function getFilteredProjects() {
    if (state.filter === "all") return data.projects;
    return data.projects.filter((p) => p.category === state.filter);
  }

  /* ------------------------------------------------------------------------
     Theme Switcher (Dark / Light with localStorage persistence)
     ------------------------------------------------------------------------ */
  function applyTheme(theme, silent) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    els.themeIcon.textContent = state.theme === "dark" ? "☀" : "☾";
    els.themeLabel.textContent = state.theme === "dark" ? "浅色" : "深色";
    try {
      window.localStorage.setItem("rowan-portfolio-theme", state.theme);
    } catch (_) {
      // Ignore storage error in restricted file:// contexts
    }
    if (!silent) {
      showToast(state.theme === "dark" ? "已切换为深色液态玻璃模式" : "已切换为浅色瓷白玻璃模式");
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = window.localStorage.getItem("rowan-portfolio-theme");
    } catch (_) {}
    applyTheme(saved || "dark", true);
  }

  /* ------------------------------------------------------------------------
     1. Render Hero Bento, Profile, Capabilities & Contact
     ------------------------------------------------------------------------ */
  function renderProfile() {
    const p = data.profile;
    document.title = `${p.name} — Portfolio | UI Design & Unreal Engine`;
    els.navBrandName.textContent = p.name.toUpperCase();
    els.navBrandEdition.textContent = p.edition;
    els.heroBadge.textContent = p.heroBadge;
    els.heroAvailability.innerHTML = `<span class="live-dot"></span><span>${escapeHtml(p.availability)}</span>`;

    els.heroTitle.innerHTML = p.heroTitleLines
      .map((line) => `<span>${escapeHtml(line)}</span>`)
      .join("");
    els.heroRole.textContent = `${p.role}  ·  ${p.roleZh}`;
    els.heroSubtitle.textContent = p.heroSubtitle;

    els.heroStats.innerHTML = (p.stats || [])
      .map(
        (s) => `
      <div class="stat-tile">
        <div class="stat-val">${escapeHtml(s.value)}</div>
        <div class="stat-lbl">${escapeHtml(s.label)}</div>
      </div>
    `
      )
      .join("");

    els.heroTools.innerHTML = (p.toolStack || [])
      .map((t) => `<span class="tool-chip">${escapeHtml(t)}</span>`)
      .join("");

    // 4 个作品快速 Bento 索引条
    els.quickIndex.innerHTML = data.projects
      .map(
        (proj) => `
      <button type="button" class="bento-card quick-chip-card" data-open-project="${escapeHtml(proj.id)}">
        <div class="quick-chip-top">
          <span class="quick-dot-group">
            <span class="project-tint-dot" style="background: ${escapeHtml(proj.themeTint || "#818CF8")};"></span>
            <span class="mono-label">${escapeHtml(proj.number)} / ${escapeHtml(proj.categoryLabel)}</span>
          </span>
          <span class="mono-label muted">${escapeHtml(proj.year)}</span>
        </div>
        <div class="quick-chip-title">${escapeHtml(proj.title)}</div>
        <div class="quick-chip-sub">${escapeHtml(proj.platform)}</div>
      </button>
    `
      )
      .join("");

    // 设计观
    els.profileStatement.textContent = `“${p.statement}”`;

    // 专业能力 Bento 3 栏
    els.capabilitiesGrid.innerHTML = p.capabilities
      .map(
        (cap) => `
      <div class="bento-card cap-card">
        <div class="card-kicker">
          <span class="mono-label">${escapeHtml(cap.index)}</span>
          <span class="glass-pill" style="padding: 3px 9px; font-size: 10px;">${escapeHtml(cap.tag)}</span>
        </div>
        <h3 class="cap-title">${escapeHtml(cap.title)}</h3>
        <p class="cap-desc">${escapeHtml(cap.desc)}</p>
        <ul class="cap-list">
          ${cap.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </div>
    `
      )
      .join("");

    // 经历
    els.experienceList.innerHTML = p.experience
      .map(
        (exp) => `
      <div class="experience-item">
        <div class="exp-period">${escapeHtml(exp.period)}</div>
        <div>
          <h3 class="exp-role">${escapeHtml(exp.role)}</h3>
          <div class="exp-org">${escapeHtml(exp.org)}</div>
          <p class="exp-summary">${escapeHtml(exp.summary)}</p>
        </div>
      </div>
    `
      )
      .join("");

    // 联系与个人简历下载
    const c = p.contact;
    els.contactNote.textContent = c.note;
    if (els.navResumeBtn && c.resumePdf) {
      els.navResumeBtn.href = c.resumePdf;
      els.navResumeBtn.setAttribute("download", c.resumeFilename || "Rowan_Resume.pdf");
    }
    if (els.contactActions && c.resumePdf) {
      const fn = escapeHtml(c.resumeFilename || "Rowan_Resume.pdf");
      const href = escapeHtml(c.resumePdf);
      els.contactActions.innerHTML = `
        <a href="${href}" download="${fn}" class="btn-primary btn-lg" data-resume-download>
          <span>下载个人简历 PDF</span>
          <span aria-hidden="true">↓</span>
        </a>
        <a href="${href}" target="_blank" rel="noopener noreferrer" class="btn-glass btn-lg">
          <span>在线预览简历</span>
          <span aria-hidden="true">↗</span>
        </a>
      `;
    }
    els.contactGrid.innerHTML = `
      <div class="contact-tile">
        <span class="mono-label">EMAIL</span>
        <button type="button" class="contact-value-btn" data-copy="${escapeHtml(c.email)}">
          <span>${escapeHtml(c.email)}</span>
          <span class="copy-pill">复制</span>
        </button>
      </div>
      <div class="contact-tile">
        <span class="mono-label">WECHAT</span>
        <button type="button" class="contact-value-btn" data-copy="${escapeHtml(c.wechat)}">
          <span>${escapeHtml(c.wechat)}</span>
          <span class="copy-pill">复制</span>
        </button>
      </div>
      <div class="contact-tile">
        <span class="mono-label">LOCATION</span>
        <div class="contact-value-btn" style="cursor: default;">
          <span>${escapeHtml(p.location)}</span>
        </div>
      </div>
    `;

    els.footerCopy.textContent = `© ${new Date().getFullYear()} ${p.name.toUpperCase()} · UI DESIGN & UNREAL ENGINE PORTFOLIO`;
    els.footerSocials.innerHTML = c.socials
      .map(
        (s) =>
          `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)} ↗</a>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     2. Render Works (Bento Showcase Grid + Hover Index List)
     ------------------------------------------------------------------------ */
  function buildBentoCard(proj, variant) {
    const isUe = proj.category === "ue";
    const classes = [
      "bento-card",
      "work-bento-card",
      variant === "wide" ? "is-wide" : "",
      isUe ? "is-ue-card" : ""
    ]
      .filter(Boolean)
      .join(" ");

    const paletteBar =
      !isUe && proj.uiSpec?.palette
        ? `
      <div class="work-palette-bar">
        <span class="mini-swatches" aria-label="项目主色板">
          ${proj.uiSpec.palette
            .map((hex) => `<span class="mini-swatch" style="background: ${escapeHtml(hex)};"></span>`)
            .join("")}
        </span>
        <span class="mono-label">${escapeHtml(proj.duration)}</span>
      </div>
    `
        : "";

    const ueMiniSpecs =
      isUe && Array.isArray(proj.ueSpecs)
        ? `
      <div class="ue-mini-specs">
        ${proj.ueSpecs
          .slice(1, 5)
          .map(
            (spec) => `
          <div>
            <span class="ue-mini-spec-label">${escapeHtml(spec.label)}</span>
            <span class="ue-mini-spec-val">${escapeHtml(spec.value)}</span>
          </div>
        `
          )
          .join("")}
      </div>
    `
        : "";

    return `
      <article class="${classes}" tabindex="0" role="button" data-open-project="${escapeHtml(proj.id)}" aria-label="查看作品详情：${escapeHtml(proj.title)}">
        <div class="work-stage">
          <div class="stage-float-tags">
            <span class="stage-pill ${isUe ? "is-ue" : ""}">
              <span class="project-tint-dot" style="background: ${escapeHtml(proj.themeTint || "#818CF8")};"></span>
              ${escapeHtml(proj.number)} · ${escapeHtml(proj.categoryLabel)}
            </span>
            <span class="stage-pill">${escapeHtml(proj.year)}</span>
          </div>
          <img src="${escapeHtml(proj.cover)}" alt="${escapeHtml(proj.title)}" loading="lazy" />
        </div>

        <div class="work-content">
          <div class="work-meta-head">
            <span class="mono-label">${escapeHtml(proj.accentLabel || proj.categoryLabel)}</span>
            <span class="mono-label">${escapeHtml(proj.platform)}</span>
          </div>

          <h3 class="work-title">${escapeHtml(proj.title)}</h3>
          <p class="work-title-en">${escapeHtml(proj.titleEn)}</p>
          <p class="work-desc">${escapeHtml(proj.subtitle)}</p>

          ${paletteBar}

          <div class="work-tags">
            ${proj.tools.map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join("")}
          </div>

          ${ueMiniSpecs}

          <div class="work-footer">
            <div class="work-footer-actions">
              <span class="work-cta-text">查看完整案例 <span aria-hidden="true">→</span></span>
              ${
                proj.liveDemo
                  ? `<a class="demo-launch-pill" href="${escapeHtml(proj.liveDemo.url)}" target="_blank" rel="noopener noreferrer" data-stop-card>▶ ${escapeHtml(proj.liveDemo.label)} ↗</a>`
                  : ""
              }
            </div>
            <span class="circle-arrow" style="${isUe ? "" : "background: var(--bg-subtle); border-color: var(--border-glass); color: var(--ink-primary);"}" aria-hidden="true">↗</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderWorks() {
    const list = getFilteredProjects();
    const uiList = list.filter((p) => p.category === "ui");
    const ueList = list.filter((p) => p.category === "ue");

    let bentoHtml = "";
    if (uiList.length === 5) {
      // 16:9 游戏 UI (12) + B 端企业级 AI 中台 (12) + 移动端旗舰 (12) + 2 并置双卡 (6+6)
      bentoHtml += buildBentoCard(uiList[0], "wide");
      bentoHtml += buildBentoCard(uiList[1], "wide");
      bentoHtml += buildBentoCard(uiList[2], "wide");
      bentoHtml += buildBentoCard(uiList[3], "half");
      bentoHtml += buildBentoCard(uiList[4], "half");
    } else if (uiList.length === 4) {
      bentoHtml += buildBentoCard(uiList[0], "wide");
      bentoHtml += buildBentoCard(uiList[1], "wide");
      bentoHtml += buildBentoCard(uiList[2], "half");
      bentoHtml += buildBentoCard(uiList[3], "half");
    } else if (uiList.length === 3) {
      bentoHtml += buildBentoCard(uiList[0], "wide");
      bentoHtml += buildBentoCard(uiList[1], "half");
      bentoHtml += buildBentoCard(uiList[2], "half");
    } else {
      bentoHtml += uiList.map((p) => buildBentoCard(p, "half")).join("");
    }
    bentoHtml += ueList.map((p) => buildBentoCard(p, "ue")).join("");
    els.worksBento.innerHTML = bentoHtml;

    // 列表视图
    els.indexTable.innerHTML = list
      .map(
        (proj, idx) => `
      <button type="button" class="index-row ${idx === 0 ? "is-active" : ""}" data-open-project="${escapeHtml(proj.id)}" data-preview-id="${escapeHtml(proj.id)}">
        <span class="index-num">${escapeHtml(proj.number)}</span>
        <span>
          <span class="index-title">${escapeHtml(proj.title)}</span>
          <span class="index-sub">${escapeHtml(proj.tools.join(" · "))}</span>
        </span>
        <span class="index-cat">${escapeHtml(proj.categoryLabel)}</span>
        <span class="index-year">${escapeHtml(proj.year)}</span>
        <span class="index-arrow" aria-hidden="true">↗</span>
      </button>
    `
      )
      .join("");

    if (list.length > 0) {
      updateIndexPreview(list[0]);
    }
  }

  function updateIndexPreview(proj) {
    if (!proj) return;
    els.indexPreviewImg.src = proj.cover;
    els.indexPreviewImg.alt = proj.title;
    els.indexPreviewCat.textContent = `${proj.number} / ${proj.categoryLabel} · ${proj.year}`;
    els.indexPreviewTitle.textContent = proj.title;
    els.indexPreviewCaption.textContent = proj.summary;
  }

  /* ------------------------------------------------------------------------
     3. Case Study Glass Modal
     ------------------------------------------------------------------------ */
  function openProjectModal(projectId) {
    const proj = data.projects.find((p) => p.id === projectId);
    if (!proj) return;

    state.activeProjectId = proj.id;
    const isUe = proj.category === "ue";
    els.caseTopbarMeta.textContent = `${proj.number} / ${proj.categoryLabel} · ${proj.year}`;

    const metricsHtml =
      Array.isArray(proj.metrics) && proj.metrics.length
        ? `
      <div class="case-metrics">
        ${proj.metrics
          .map(
            (m) => `
          <div class="metric-card">
            <div class="metric-val">${escapeHtml(m.value)}</div>
            <div class="metric-label">${escapeHtml(m.label)}</div>
          </div>
        `
          )
          .join("")}
      </div>
    `
        : "";

    const uiSpecHtml =
      !isUe && proj.uiSpec
        ? `
      <div class="case-section">
        <div class="case-two-col">
          <div class="mono-label">DESIGN SYSTEM</div>
          <div class="ui-spec-panel">
            <div>
              <div class="mono-label">GRID &amp; LAYOUT</div>
              <div style="margin-top: 6px; font-weight: 600;">${escapeHtml(proj.uiSpec.grid)}</div>
              <div class="mono-label" style="margin-top: 16px;">TYPOGRAPHY</div>
              <div style="margin-top: 6px; font-weight: 600;">${escapeHtml(proj.uiSpec.typography)}</div>
            </div>
            <div>
              <div class="mono-label">COLOR TOKENS</div>
              <div class="swatches">
                ${proj.uiSpec.palette
                  .map(
                    (hex) => `
                  <span class="swatch">
                    <span class="swatch-dot" style="background: ${escapeHtml(hex)};"></span>
                    <span>${escapeHtml(hex)}</span>
                  </span>
                `
                  )
                  .join("")}
              </div>
            </div>
            <ul class="spec-highlights">
              ${proj.uiSpec.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>
    `
        : "";

    const ueSpecHtml =
      Array.isArray(proj.ueSpecs) && proj.ueSpecs.length
        ? `
      <div class="case-section">
        <div class="case-two-col">
          <div class="mono-label">${isUe ? "REAL-TIME PIPELINE" : "UE5 UMG SPEC"}</div>
          <div>
            <div class="ue-spec-panel">
              <div class="ue-spec-head">
                <span class="mono-label">${isUe ? "UNREAL ENGINE 5 TECHNICAL SPECS" : "UNREAL ENGINE 5 UMG &amp; COMMONUI PIPELINE"}</span>
                <span class="mono-label">${isUe ? "REAL-TIME" : "1920×1080 · 16:9"}</span>
              </div>
              <div class="ue-spec-grid">
                ${(proj.ueSpecs || [])
                  .map(
                    (s) => `
                  <div class="ue-spec-row">
                    <span class="ue-spec-key">${escapeHtml(s.label)}</span>
                    <span class="ue-spec-val">${escapeHtml(s.value)}</span>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>

            ${
              proj.video
                ? `
              <div class="ue-video-box">
                ${
                  proj.video.src
                    ? `<video controls playsinline preload="metadata" poster="${escapeHtml(proj.video.poster || proj.cover)}"><source src="${escapeHtml(proj.video.src)}" type="video/mp4" /></video>`
                    : `
                  <div class="ue-video-placeholder">
                    <img src="${escapeHtml(proj.video.poster || proj.cover)}" alt="遗弃之境演示视频占位图" />
                    <div class="ue-video-overlay">
                      <span class="ue-play-ring" aria-hidden="true">▶</span>
                      <span class="mono-label" style="color: var(--ue-accent);">REAL-TIME VIDEO DEMO SLOT</span>
                      <span style="font-size: 13px; color: rgba(245,247,250,0.8);">将《遗弃之境》实机录屏 .mp4 放入 assets/ue-01/ 即可在线播放</span>
                    </div>
                  </div>
                `
                }
                <div class="ue-video-caption">${escapeHtml(proj.video.caption)}</div>
              </div>
            `
                : ""
            }
          </div>
        </div>
      </div>
    `
        : "";

    const liveDemoHtml = proj.liveDemo
      ? `
      <div class="case-demo-banner">
        <div class="case-demo-copy">
          <span class="mono-label" style="color: #D9FF00;">LIVE INTERACTIVE PROTOTYPE · PLAYABLE</span>
          <div class="case-demo-title">${escapeHtml(proj.liveDemo.label)}</div>
          <div class="case-demo-desc">${escapeHtml(proj.liveDemo.desc)}</div>
        </div>
        <a class="case-demo-btn" href="${escapeHtml(proj.liveDemo.url)}" target="_blank" rel="noopener noreferrer">
          <span>▶ 立即在线试玩</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    `
      : "";

    const hasStructuredCase = Array.isArray(proj.goals) && Array.isArray(proj.decisions);
    const storySectionHtml = hasStructuredCase
      ? `
      <div class="case-section">
        <div class="case-story-grid">
          <div class="story-card">
            <span class="mono-label">01 / 项目背景 · CONTEXT</span>
            <p class="story-prose">${escapeHtml(proj.context)}</p>
          </div>
          <div class="story-card">
            <span class="mono-label">02 / 项目目标 · OBJECTIVES</span>
            <ol class="story-goals">
              ${proj.goals
                .map(
                  (g, i) => `<li><span class="goal-idx">0${i + 1}</span><span>${escapeHtml(g)}</span></li>`
                )
                .join("")}
            </ol>
          </div>
        </div>
      </div>

      <div class="case-section">
        <div class="story-decisions-head">
          <span class="mono-label">03 / 行动决策 · KEY DESIGN DECISIONS</span>
        </div>
        <div class="decision-cards">
          ${proj.decisions
            .map(
              (d, i) => `
            <div class="decision-card">
              <div class="decision-card-top">
                <span class="decision-num">0${i + 1}</span>
                <h4>${escapeHtml(d.title)}</h4>
              </div>
              <p>${escapeHtml(d.detail)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
      : `
      <div class="case-section">
        <div class="case-two-col">
          <div class="mono-label">01 / CONTEXT</div>
          <p class="case-prose">${escapeHtml(proj.context)}</p>
        </div>
      </div>

      <div class="case-section">
        <div class="case-two-col">
          <div class="mono-label">02 / APPROACH</div>
          <p class="case-prose">${escapeHtml(proj.approach)}</p>
        </div>
      </div>
    `;

    const outcomeLabel = hasStructuredCase ? "04 / 项目结果 · OUTCOME" : "03 / OUTCOME";

    const galleryHtml =
      Array.isArray(proj.gallery) && proj.gallery.length
        ? `
      <div class="case-section">
        <div class="case-two-col">
          <div class="mono-label">VISUAL ARCHIVE</div>
          <div class="case-gallery">
            ${proj.gallery
              .map(
                (item) => `
              <figure class="gallery-item ${item.layout === "full" ? "is-full" : ""}">
                <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" data-lightbox-src="${escapeHtml(item.src)}" data-lightbox-caption="${escapeHtml(item.title)} — ${escapeHtml(item.caption)}" />
                <figcaption>
                  <div class="gallery-title">${escapeHtml(item.title)}</div>
                  <div class="gallery-caption">${escapeHtml(item.caption)}</div>
                </figcaption>
              </figure>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    `
        : "";

    els.caseBody.innerHTML = `
      <div>
        <div class="case-header-badges">
          <span class="glass-pill">
            <span class="project-tint-dot" style="background: ${escapeHtml(proj.themeTint || "#818CF8")}; margin-right: 6px;"></span>
            ${escapeHtml(proj.number)} · ${escapeHtml(proj.categoryLabel)}
          </span>
          <span class="glass-pill">${escapeHtml(proj.year)} · ${escapeHtml(proj.platform)}</span>
        </div>

        <h2 class="case-title" id="case-modal-title">${escapeHtml(proj.title)}</h2>
        <p class="case-title-en">${escapeHtml(proj.titleEn)}</p>
        <p class="case-summary">${escapeHtml(proj.summary)}</p>

        ${liveDemoHtml}

        <div class="case-meta-grid">
          <div class="meta-box">
            <div class="mono-label">ROLE</div>
            <div class="meta-val">${escapeHtml(proj.role)}</div>
          </div>
          <div class="meta-box">
            <div class="mono-label">SCOPE</div>
            <div class="meta-val">${escapeHtml(proj.duration)}</div>
          </div>
          <div class="meta-box">
            <div class="mono-label">PLATFORM</div>
            <div class="meta-val">${escapeHtml(proj.platform)}</div>
          </div>
          <div class="meta-box">
            <div class="mono-label">TOOLS / ENGINE</div>
            <div class="meta-val">${escapeHtml(proj.tools.join(" / "))}</div>
          </div>
        </div>
      </div>

      <figure class="case-hero-figure">
        <img src="${escapeHtml(proj.cover)}" alt="${escapeHtml(proj.title)}" data-lightbox-src="${escapeHtml(proj.cover)}" data-lightbox-caption="${escapeHtml(proj.title)} — ${escapeHtml(proj.coverCaption || "")}" />
        <figcaption>${escapeHtml(proj.coverCaption || "")}</figcaption>
      </figure>

      ${metricsHtml}

      ${storySectionHtml}

      ${uiSpecHtml}
      ${ueSpecHtml}
      ${galleryHtml}

      <div class="case-section">
        <div class="case-two-col">
          <div class="mono-label">${outcomeLabel}</div>
          <p class="case-prose">${escapeHtml(proj.outcome)}</p>
        </div>
      </div>
    `;

    els.caseModal.classList.add("is-open");
    els.caseModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    els.caseBody.scrollTop = 0;
    els.caseSheet.focus({ preventScroll: true });
  }

  function closeProjectModal() {
    els.caseBody.querySelectorAll("video").forEach((v) => v.pause());
    state.activeProjectId = null;
    els.caseModal.classList.remove("is-open");
    els.caseModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  function stepProjectModal(delta) {
    if (!state.activeProjectId) return;
    const idx = data.projects.findIndex((p) => p.id === state.activeProjectId);
    if (idx === -1) return;
    const nextIdx = (idx + delta + data.projects.length) % data.projects.length;
    openProjectModal(data.projects[nextIdx].id);
  }

  /* ------------------------------------------------------------------------
     4. Lightbox
     ------------------------------------------------------------------------ */
  function openLightbox(src, caption) {
    els.lightboxImg.src = src;
    els.lightboxImg.alt = caption || "高清大图预览";
    els.lightboxCaption.textContent = caption || "";
    els.lightbox.classList.add("is-open");
    els.lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    els.lightbox.classList.remove("is-open");
    els.lightbox.setAttribute("aria-hidden", "true");
  }

  /* ------------------------------------------------------------------------
     5. Print PDF Dossier
     ------------------------------------------------------------------------ */
  function renderPrintDossier() {
    const p = data.profile;
    const uiCount = String(data.projects.filter((x) => x.category === "ui").length).padStart(2, "0");
    const ueCount = String(data.projects.filter((x) => x.category === "ue").length).padStart(2, "0");
    const coverHtml = `
      <div class="print-cover">
        <div class="print-cover-top">
          <span>${escapeHtml(p.name.toUpperCase())} — ${escapeHtml(p.edition)}</span>
          <span>${uiCount} UI DESIGN · ${ueCount} UNREAL ENGINE</span>
        </div>

        <div class="print-cover-main">
          <div class="mono-label">${escapeHtml(p.role)}</div>
          <h1>${p.heroTitleLines.map((l) => escapeHtml(l)).join("<br/>")}</h1>
          <p>${escapeHtml(p.heroSubtitle)}</p>
        </div>

        <div class="print-toc">
          <div class="mono-label" style="margin-bottom: 6px;">SELECTED WORKS / INDEX</div>
          ${data.projects
            .map(
              (proj) => `
            <div class="print-toc-row">
              <span style="font-family: var(--font-mono);">${escapeHtml(proj.number)}</span>
              <span><strong>${escapeHtml(proj.title)}</strong></span>
              <span style="font-family: var(--font-mono); font-size: 9px; color: #6B7280;">${escapeHtml(proj.categoryLabel)}</span>
              <span style="font-family: var(--font-mono); text-align: right;">${escapeHtml(proj.year)}</span>
            </div>
          `
            )
            .join("")}
          <div style="margin-top: 7mm; font-family: var(--font-mono); font-size: 9px; color: #6B7280; display: flex; justify-content: space-between;">
            <span>EMAIL: ${escapeHtml(p.contact.email)}</span>
            <span>WECHAT: ${escapeHtml(p.contact.wechat)}</span>
            <span>${escapeHtml(p.location)}</span>
          </div>
        </div>
      </div>
    `;

    const projectsHtml = data.projects
      .map((proj) => {
        const isUe = proj.category === "ue";
        const specHtml = isUe
          ? `
          <div class="print-box is-dark">
            <h4>UNREAL ENGINE 5 TECHNICAL SPECS</h4>
            ${(proj.ueSpecs || [])
              .map(
                (s) =>
                  `<div style="margin-bottom: 1.6mm;"><strong>${escapeHtml(s.label)}:</strong> ${escapeHtml(s.value)}</div>`
              )
              .join("")}
          </div>
        `
          : `
          <div class="print-box">
            <h4>UI SYSTEM &amp; OUTCOME</h4>
            <div style="margin-bottom: 2mm;"><strong>Grid:</strong> ${escapeHtml(proj.uiSpec?.grid || "")}</div>
            <div style="margin-bottom: 2mm;"><strong>Palette:</strong> ${escapeHtml((proj.uiSpec?.palette || []).join(" · "))}</div>
            <div>${escapeHtml(proj.outcome)}</div>
          </div>
        `;

        const subGallery = (proj.gallery || []).slice(1, 3);
        return `
        <article class="print-project-page">
          <div class="print-proj-head">
            <div class="print-proj-kicker">
              <span>PROJECT ${escapeHtml(proj.number)} / ${escapeHtml(proj.categoryLabel)}</span>
              <span>${escapeHtml(proj.year)} · ${escapeHtml(proj.platform)}</span>
            </div>
            <h2>${escapeHtml(proj.title)}</h2>
            <div class="print-proj-meta">
              <div><strong>角色</strong><br/>${escapeHtml(proj.role)}</div>
              <div><strong>范围</strong><br/>${escapeHtml(proj.duration)}</div>
              <div><strong>平台</strong><br/>${escapeHtml(proj.platform)}</div>
              <div><strong>工具 / 引擎</strong><br/>${escapeHtml(proj.tools.join(" / "))}</div>
            </div>
          </div>

          <img class="print-hero-img" src="${escapeHtml(proj.cover)}" alt="${escapeHtml(proj.title)}" />

          <div class="print-two-col">
            <div class="print-box">
              <h4>01 背景与目标 · CONTEXT &amp; GOALS</h4>
              <p style="margin: 0 0 2mm;">${escapeHtml(proj.context)}</p>
              ${
                Array.isArray(proj.goals)
                  ? proj.goals.map((g, i) => `<div style="margin-bottom: 1mm;"><strong>0${i + 1}.</strong> ${escapeHtml(g)}</div>`).join("")
                  : `<p style="margin: 0;">${escapeHtml(proj.approach)}</p>`
              }
            </div>
            ${
              Array.isArray(proj.decisions)
                ? `
              <div class="print-box">
                <h4>03 行动决策与结果 · DECISIONS &amp; OUTCOME</h4>
                ${proj.decisions
                  .map(
                    (d) =>
                      `<div style="margin-bottom: 1.6mm;"><strong>${escapeHtml(d.title)}：</strong>${escapeHtml(d.detail)}</div>`
                  )
                  .join("")}
                <div style="margin-top: 2mm; padding-top: 1.8mm; border-top: 1px solid #E5E7EB;"><strong>项目结果：</strong>${escapeHtml(proj.outcome)}</div>
              </div>
            `
                : specHtml
            }
          </div>

          ${
            subGallery.length
              ? `
            <div class="print-gallery">
              ${subGallery
                .map(
                  (g) => `
                <figure style="margin: 0;">
                  <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.title)}" />
                  <figcaption><strong>${escapeHtml(g.title)}</strong> — ${escapeHtml(g.caption)}</figcaption>
                </figure>
              `
                )
                .join("")}
            </div>
          `
              : ""
          }
        </article>
      `;
      })
      .join("");

    const aboutHtml = `
      <article class="print-about-page">
        <div class="print-proj-head">
          <div class="print-proj-kicker">
            <span>PROFILE &amp; CONTACT</span>
            <span>${escapeHtml(p.name.toUpperCase())}</span>
          </div>
          <h2>设计观、能力与联系方式</h2>
        </div>

        <p style="font-size: 14px; font-weight: 500; line-height: 1.65; margin: 0 0 6mm;">
          “${escapeHtml(p.statement)}”
        </p>

        <div class="print-two-col">
          ${p.capabilities
            .map(
              (cap) => `
            <div class="print-box">
              <h4>${escapeHtml(cap.index)} / ${escapeHtml(cap.title)}</h4>
              ${cap.items.map((i) => `<div>— ${escapeHtml(i)}</div>`).join("")}
            </div>
          `
            )
            .join("")}
          <div class="print-box">
            <h4>CONTACT</h4>
            <div><strong>Email:</strong> ${escapeHtml(p.contact.email)}</div>
            <div><strong>WeChat:</strong> ${escapeHtml(p.contact.wechat)}</div>
            <div><strong>Location:</strong> ${escapeHtml(p.location)}</div>
            <div style="margin-top: 3mm; color: #4B5563;">${escapeHtml(p.contact.note)}</div>
          </div>
        </div>
      </article>
    `;

    els.printDossier.innerHTML = coverHtml + projectsHtml + aboutHtml;
  }

  /* ------------------------------------------------------------------------
     6. Events & Mouse Spotlight Tracking
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Bento 卡片鼠标跟随微光
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".bento-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });

    // 深浅主题切换
    els.themeToggleBtn.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark", false);
    });

    // 分类筛选
    document.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.dataset.filter;
        document.querySelectorAll("[data-filter]").forEach((b) => {
          const active = b.dataset.filter === state.filter;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderWorks();
      });
    });

    // 视图切换
    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        document.querySelectorAll("[data-view]").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.view === state.view);
        });
        els.worksBento.classList.toggle("is-hidden", state.view !== "bento");
        els.worksIndex.classList.toggle("is-hidden", state.view !== "index");
      });
    });

    // 全局点击委派
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-stop-card]")) {
        return;
      }

      const openTrigger = e.target.closest("[data-open-project]");
      if (openTrigger) {
        openProjectModal(openTrigger.dataset.openProject);
        return;
      }

      if (e.target.closest("[data-close-modal]")) {
        closeProjectModal();
        return;
      }

      const lightboxTrigger = e.target.closest("[data-lightbox-src]");
      if (lightboxTrigger) {
        openLightbox(lightboxTrigger.dataset.lightboxSrc, lightboxTrigger.dataset.lightboxCaption);
        return;
      }

      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        const text = copyBtn.dataset.copy;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(text)
            .then(() => showToast(`已复制：${text}`))
            .catch(() => showToast(`请手动复制：${text}`));
        } else {
          showToast(`请手动复制：${text}`);
        }
        return;
      }

      if (e.target.closest("[data-resume-download]") || e.target.closest("#nav-resume-btn")) {
        showToast("正在下载 Rowan 个人简历 PDF…");
      }
    });

    // 键盘快捷键
    document.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && document.activeElement?.matches("[data-open-project]")) {
        openProjectModal(document.activeElement.dataset.openProject);
        return;
      }

      if (e.key === "Escape") {
        if (els.lightbox.classList.contains("is-open")) {
          closeLightbox();
        } else if (els.caseModal.classList.contains("is-open")) {
          closeProjectModal();
        }
        return;
      }

      if (els.caseModal.classList.contains("is-open") && !els.lightbox.classList.contains("is-open")) {
        if (e.key === "ArrowLeft") stepProjectModal(-1);
        if (e.key === "ArrowRight") stepProjectModal(1);
      }
    });

    // 列表模式悬停预览
    els.indexTable.addEventListener("mouseover", (e) => {
      const row = e.target.closest("[data-preview-id]");
      if (!row) return;
      const proj = data.projects.find((p) => p.id === row.dataset.previewId);
      if (!proj) return;
      els.indexTable.querySelectorAll(".index-row").forEach((r) => r.classList.remove("is-active"));
      row.classList.add("is-active");
      updateIndexPreview(proj);
    });

    els.casePrevBtn.addEventListener("click", () => stepProjectModal(-1));
    els.caseNextBtn.addEventListener("click", () => stepProjectModal(1));

    els.lightboxClose.addEventListener("click", closeLightbox);
    els.lightbox.addEventListener("click", (e) => {
      if (e.target === els.lightbox) closeLightbox();
    });

    els.jumpUeBtn.addEventListener("click", () => openProjectModal("ue-01"));

    els.exportPdfBtn.addEventListener("click", () => {
      renderPrintDossier();
      showToast("正在打开打印面板，请选择「另存为 PDF」并勾选「背景图形」");
      window.setTimeout(() => window.print(), 220);
    });

    window.addEventListener("beforeprint", renderPrintDossier);
  }

  initTheme();
  renderProfile();
  renderWorks();
  renderPrintDossier();
  bindEvents();
})();
