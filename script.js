/* ==========================================================================
   Angely-Sugar 形象官網共用原生腳本 (script.js)
   規格依據：PRD.md — 零外部依賴之 Vanilla JavaScript
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initHeroFloatingEffects();
  initScrollReveal();
  initWardrobeFilter();
  initFittingMirror();
  initContactInteractions();
});

/* --------------------------------------------------------------------------
   1. 手機版漢堡選單開合與鍵盤無障礙
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-navigation");
  if (!toggleBtn || !nav) return;

  const closeMenu = () => {
    nav.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
  };

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    toggleBtn.setAttribute("aria-expanded", String(!isExpanded));
    nav.classList.toggle("is-open", !isExpanded);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
      toggleBtn.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   2. 首頁 Hero 夢幻羽毛與光點飄浮效果
   -------------------------------------------------------------------------- */
function initHeroFloatingEffects() {
  const layer = document.getElementById("hero-floating-layer");
  if (!layer) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const featherCount = 8;
  for (let i = 0; i < featherCount; i += 1) {
    const feather = document.createElement("span");
    feather.className = "floating-feather";
    const left = 6 + i * 12;
    const duration = 11 + (i % 4) * 2.5;
    const delay = -(i * 1.7);
    const size = 22 + (i % 3) * 6;

    feather.style.left = `${left}%`;
    feather.style.width = `${size}px`;
    feather.style.height = `${size}px`;
    feather.style.animationDuration = `${duration}s`;
    feather.style.animationDelay = `${delay}s`;
    feather.innerHTML = `
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M26 5C18 6 10 13 6 26C14 23 22 16 26 5Z" fill="#FFFFFF" stroke="#B5E2FA" stroke-width="1.5"/>
        <path d="M7 25L23 8" stroke="#F7B2C4" stroke-width="1.2" stroke-linecap="round"/>
      </svg>
    `;
    layer.appendChild(feather);
  }

  const sparkleCount = 14;
  for (let j = 0; j < sparkleCount; j += 1) {
    const sparkle = document.createElement("span");
    sparkle.className = "floating-sparkle";
    const size = 8 + (j % 4) * 5;
    sparkle.style.width = `${size}px`;
    sparkle.style.height = `${size}px`;
    sparkle.style.left = `${(j * 7 + 5) % 95}%`;
    sparkle.style.top = `${(j * 13 + 8) % 88}%`;
    sparkle.style.animationDuration = `${2.6 + (j % 4) * 0.8}s`;
    sparkle.style.animationDelay = `${(j % 5) * 0.5}s`;
    layer.appendChild(sparkle);
  }
}

/* --------------------------------------------------------------------------
   3. 區塊捲動進場淡出動畫
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   4. services.html：線上衣櫃分類篩選
   -------------------------------------------------------------------------- */
function initWardrobeFilter() {
  const filterBtns = document.querySelectorAll(".filter-pill[data-filter]");
  const cards = document.querySelectorAll(".wardrobe-card[data-category]");
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      cards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = target === "all" || category === target;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   5. services.html：純原生 JS 互動試衣鏡
   -------------------------------------------------------------------------- */
function initFittingMirror() {
  const stage = document.getElementById("mirror-svg-stage");
  const captionEl = document.getElementById("mirror-caption");
  const fabricEl = document.getElementById("advice-fabric");
  const stitchEl = document.getElementById("advice-stitch");
  const fitEl = document.getElementById("advice-fit");
  const optionBtns = document.querySelectorAll(".mirror-option-btn[data-control]");
  const loadDressBtns = document.querySelectorAll("[data-load-dress]");
  const mirrorSection = document.getElementById("fitting-mirror");

  if (!stage || !captionEl || !fabricEl || !stitchEl || !fitEl) return;

  const DRESS_DATA = {
    "angely-gemini": {
      name: "Angely Gemini（天使雙子座套裝）",
      bg: "#FFF7FA",
      halo: "#FFE6F0",
      bodice: "#F7B2C4",
      skirt: "#F7B2C4",
      trim: "#B5E2FA",
      ribbon: "#C95B7B",
      fabric: "雙色光澤軟緞搭配霧面雪紡外層，親膚透氣且具有高雅微光澤。",
      stitch: "正面採對稱雙子斜角荷葉邊縫線，由腰線向外呈放射狀展開並鑲嵌奶油碎花蕾絲。"
    },
    "aurora-kiss": {
      name: "極光之吻（Aurora Kiss）",
      bg: "#F6FAFF",
      halo: "#E4F5FE",
      bodice: "#FFF9FB",
      skirt: "#FFE3EC",
      trim: "#B5E2FA",
      ribbon: "#B5E2FA",
      fabric: "多層極細輕紗與純白雪紡交疊，觸感柔滑蓬鬆，內襯柔軟不刺膚。",
      stitch: "裙擺採 3 層波浪式荷葉邊順向車縫，走動時呈現極光般的輕盈水波弧度。"
    },
    "star-festival": {
      name: "星光祭典（Star Festival）",
      bg: "#FFF9F4",
      halo: "#FDE9F1",
      bodice: "#B5E2FA",
      skirt: "#FFF2F6",
      trim: "#F7B2C4",
      ribbon: "#C95B7B",
      fabric: "輕量雪紡搭配星光金粉波點網紗與緞面滾邊，適合長時間舞台活動。",
      stitch: "垂直抓褶縫線結合環狀緞帶壓線，從高腰線俐落延伸並拉長下半身比例。"
    },
    "lilac-fairy": {
      name: "紫丁香精靈（Lilac Fairy）",
      bg: "#FAF6FF",
      halo: "#EFE4FB",
      bodice: "#DFCCF2",
      skirt: "#E9D8FA",
      trim: "#FFFFFF",
      ribbon: "#C95B7B",
      fabric: "低飽和淡紫雪紡與珍珠軟緞交織，宛如居家睡衣般柔軟垂順無束縛。",
      stitch: "花瓣圓弧形荷葉邊縫線沿裙緣層層錯落疊縫，柔化肩線並修飾腰臀輪廓。"
    },
    "sugar-ribbon": {
      name: "Sugar Ribbon（糖果緞帶套裝）",
      bg: "#FFF8FB",
      halo: "#E6F8F1",
      bodice: "#FFF9FB",
      skirt: "#F7B2C4",
      trim: "#C7EFE0",
      ribbon: "#C7EFE0",
      fabric: "蓬鬆毛絨針織拼接柔滑軟緞與薄荷綠蝴蝶結，主打極致治癒的居家感舒適度。",
      stitch: "細密雙針包邊縫線固定輕巧荷葉邊，兼顧日常耐穿與可愛甜美蓬度。"
    }
  };

  const HEIGHT_DATA = {
    "155": {
      label: "155cm 纖細",
      waistY: 178,
      hemY: 306,
      advice: "155cm 纖細身形：高腰版型可將裙擺落在膝上約 3～5 公分，建議搭配「經典甜美蓬」或「自然垂墜」最顯修長輕巧。"
    },
    "162": {
      label: "162cm 標準",
      waistY: 174,
      hemY: 314,
      advice: "162cm 標準身形：恰好落在膝蓋上緣的黃金 Sweet Lolita 比例，三種裙撐皆能完美撐起立體荷葉邊走向。"
    },
    "168": {
      label: "168cm 高挑",
      waistY: 170,
      hemY: 324,
      advice: "168cm 高挑身形：可放心選擇「舞台華麗蓬（多層硬紗）」撐開橫向蓬度，讓高腰比例與背後羽翼更顯大氣華麗。"
    }
  };

  const PUFF_DATA = {
    natural: {
      label: "自然垂墜（無裙撐）",
      flareOffset: 24,
      petticoatNote: "無硬紗裙撐，呈現如睡衣軟緞般的柔和垂墜感，適合咖啡廳約會與日常散步。"
    },
    classic: {
      label: "經典甜美蓬（1 層紗）",
      flareOffset: 54,
      petticoatNote: "1 層輕柔軟紗撐出可愛鐘形輪廓，不會過於誇張，兼顧行動便利與顯瘦腰線。"
    },
    stage: {
      label: "舞台華麗蓬（多層硬紗）",
      flareOffset: 84,
      petticoatNote: "多層澎湃硬紗呈現 180° 飽滿扇形，完美撐開多層蕾絲與縫線波浪，適合舞台演出與外拍。"
    }
  };

  const VIEW_LABELS = {
    front: "正面全身 3:4",
    lace: "荷葉邊縫線與蕾絲微距",
    wings: "背面天使羽翼設計"
  };

  const state = {
    dress: "angely-gemini",
    height: "162",
    puff: "classic",
    view: "front"
  };

  function buildMirrorSvg() {
    const d = DRESS_DATA[state.dress];
    const h = HEIGHT_DATA[state.height];
    const p = PUFF_DATA[state.puff];

    if (state.view === "lace") {
      return `
        <svg viewBox="0 0 300 400" role="img" aria-label="${d.name} 荷葉邊縫線與蕾絲微距細節圖">
          <rect width="300" height="400" fill="${d.bg}"/>
          <rect x="18" y="18" width="264" height="364" rx="20" fill="#FFFFFF" stroke="${d.bodice}" stroke-width="2" stroke-dasharray="6 4"/>
          <text x="150" y="54" text-anchor="middle" fill="#C95B7B" font-size="14" font-weight="700">LACE &amp; STITCH MACRO (120H)</text>
          <!-- 第一層軟緞布料與縫線走向箭頭 -->
          <path d="M36 96H264V168Q226 190 188 168Q150 190 112 168Q74 190 36 168Z" fill="${d.skirt}" opacity="0.88" stroke="#C95B7B" stroke-width="2"/>
          <path d="M44 146Q82 164 112 146Q150 164 188 146Q226 164 256 146" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="5 4"/>
          <!-- 第二層奶油碎花透膚蕾絲 -->
          <path d="M36 195H264V268Q234 294 204 268Q177 294 150 268Q123 294 96 268Q66 294 36 268Z" fill="${d.trim}" opacity="0.65" stroke="#C95B7B" stroke-width="1.8"/>
          <circle cx="82" cy="236" r="10" fill="#FFF9FB" stroke="#C95B7B" stroke-width="1.4"/>
          <circle cx="150" cy="236" r="10" fill="#FFF9FB" stroke="#C95B7B" stroke-width="1.4"/>
          <circle cx="218" cy="236" r="10" fill="#FFF9FB" stroke="#C95B7B" stroke-width="1.4"/>
          <!-- 第三層荷葉邊與珍珠點綴 -->
          <path d="M44 306Q79 334 114 306Q150 334 186 306Q221 334 256 306" fill="none" stroke="${d.bodice}" stroke-width="10" stroke-linecap="round"/>
          <path d="M44 306Q79 334 114 306Q150 334 186 306Q221 334 256 306" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="3 6"/>
          <text x="150" y="362" text-anchor="middle" fill="#6B535E" font-size="12" font-weight="700">3 次立體打樣・荷葉邊雙針波浪車縫</text>
        </svg>
      `;
    }

    if (state.view === "wings") {
      const leftHemX = 122 - p.flareOffset;
      const rightHemX = 178 + p.flareOffset;
      return `
        <svg viewBox="0 0 300 400" role="img" aria-label="${d.name} 背面天使羽翼設計與 ${p.label} 示意圖">
          <rect width="300" height="400" fill="${d.bg}"/>
          <circle cx="150" cy="185" r="118" fill="${d.halo}" opacity="0.75"/>
          <text x="150" y="48" text-anchor="middle" fill="#C95B7B" font-size="13" font-weight="700">BACK VIEW・ANGEL WINGS</text>
          <!-- 背面裙擺（依裙撐蓬度變化） -->
          <path d="M130 ${h.waistY}C${leftHemX + 18} ${h.waistY + 46} ${leftHemX} ${h.hemY - 20} ${leftHemX} ${h.hemY}Q150 ${h.hemY + 22} ${rightHemX} ${h.hemY}C${rightHemX} ${h.hemY - 20} ${rightHemX - 18} ${h.waistY + 46} 170 ${h.waistY}Z" fill="${d.skirt}" stroke="#C95B7B" stroke-width="2"/>
          <path d="M126 112H174L168 ${h.waistY}H132Z" fill="${d.bodice}" stroke="#C95B7B" stroke-width="2"/>
          <!-- 背面雙層天使羽翼 -->
          <path d="M148 134C96 82 32 98 38 156C44 198 92 214 148 196Z" fill="#FFFFFF" stroke="${d.trim}" stroke-width="2.8"/>
          <path d="M152 134C204 82 268 98 262 156C256 198 208 214 152 196Z" fill="#FFFFFF" stroke="${d.trim}" stroke-width="2.8"/>
          <path d="M148 156C112 126 68 138 74 176C80 202 114 206 148 192Z" fill="#FFF9FB" stroke="#F7B2C4" stroke-width="1.8"/>
          <path d="M152 156C188 126 232 138 226 176C220 202 186 206 152 192Z" fill="#FFF9FB" stroke="#F7B2C4" stroke-width="1.8"/>
          <!-- 背面超大緞面蝴蝶結與飄帶 -->
          <path d="M150 ${h.waistY}C124 ${h.waistY - 26} 86 ${h.waistY - 14} 98 ${h.waistY + 14}C106 ${h.waistY + 30} 134 ${h.waistY + 18} 150 ${h.waistY + 6}C166 ${h.waistY + 18} 194 ${h.waistY + 30} 202 ${h.waistY + 14}C214 ${h.waistY - 14} 176 ${h.waistY - 26} 150 ${h.waistY}Z" fill="${d.ribbon}" stroke="#C95B7B" stroke-width="1.8"/>
          <path d="M142 ${h.waistY + 8}L124 ${h.waistY + 68}M158 ${h.waistY + 8}L176 ${h.waistY + 68}" stroke="${d.ribbon}" stroke-width="5" stroke-linecap="round"/>
          <circle cx="150" cy="${h.waistY + 2}" r="7" fill="#FFF9FB" stroke="#C95B7B" stroke-width="1.5"/>
          <text x="150" y="372" text-anchor="middle" fill="#6B535E" font-size="12" font-weight="700">${h.label} × ${p.label}</text>
        </svg>
      `;
    }

    // 預設 front：正面全身 3:4
    const leftHemX = 122 - p.flareOffset;
    const rightHemX = 178 + p.flareOffset;
    const petticoatDash = state.puff === "natural" ? "" : `<path d="M${leftHemX + 8} ${h.hemY + 4}Q150 ${h.hemY + 24} ${rightHemX - 8} ${h.hemY + 4}" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-dasharray="4 5"/>`;

    return `
      <svg viewBox="0 0 300 400" role="img" aria-label="${d.name} 正面全身 3:4 與 ${p.label} 試穿預覽">
        <rect width="300" height="400" fill="${d.bg}"/>
        <circle cx="150" cy="182" r="115" fill="${d.halo}" opacity="0.78"/>
        <rect x="16" y="16" width="268" height="368" rx="22" fill="none" stroke="${d.bodice}" stroke-width="1.8" stroke-dasharray="6 5"/>
        <!-- 背後羽翼 -->
        <path d="M148 134C106 90 54 106 58 156C62 190 106 198 148 188Z" fill="#FFFFFF" stroke="${d.trim}" stroke-width="2.4"/>
        <path d="M152 134C194 90 246 106 242 156C238 190 194 198 152 188Z" fill="#FFFFFF" stroke="${d.trim}" stroke-width="2.4"/>
        <!-- 上身緊身胸衣 -->
        <path d="M126 112C126 100 174 100 174 112L168 ${h.waistY}H132Z" fill="${d.bodice}" stroke="#C95B7B" stroke-width="2"/>
        <!-- 蓬度變化裙擺 -->
        <path d="M130 ${h.waistY}C${leftHemX + 16} ${h.waistY + 44} ${leftHemX} ${h.hemY - 18} ${leftHemX} ${h.hemY}Q150 ${h.hemY + 22} ${rightHemX} ${h.hemY}C${rightHemX} ${h.hemY - 18} ${rightHemX - 16} ${h.waistY + 44} 170 ${h.waistY}Z" fill="${d.skirt}" stroke="#C95B7B" stroke-width="2"/>
        ${petticoatDash}
        <!-- 荷葉邊波浪線 -->
        <path d="M${leftHemX + 8} ${h.hemY - 16}Q112 ${h.hemY} 150 ${h.hemY - 16}Q188 ${h.hemY} ${rightHemX - 8} ${h.hemY - 16}" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
        <!-- 腰間蝴蝶結 -->
        <path d="M150 ${h.waistY}C134 ${h.waistY - 18} 108 ${h.waistY - 12} 114 ${h.waistY + 8}C118 ${h.waistY + 20} 138 ${h.waistY + 12} 150 ${h.waistY + 4}C162 ${h.waistY + 12} 182 ${h.waistY + 20} 186 ${h.waistY + 8}C192 ${h.waistY - 12} 166 ${h.waistY - 18} 150 ${h.waistY}Z" fill="${d.ribbon}" stroke="#C95B7B" stroke-width="1.5"/>
        <circle cx="150" cy="${h.waistY + 2}" r="5.5" fill="#FFF9FB" stroke="#C95B7B" stroke-width="1.4"/>
        <text x="150" y="370" text-anchor="middle" fill="#6B535E" font-size="12" font-weight="700">${h.label} × ${p.label}</text>
      </svg>
    `;
  }

  function renderMirror() {
    const d = DRESS_DATA[state.dress];
    const h = HEIGHT_DATA[state.height];
    const p = PUFF_DATA[state.puff];

    stage.innerHTML = buildMirrorSvg();
    captionEl.innerHTML = `正在預覽：<strong>${d.name}</strong>｜${VIEW_LABELS[state.view]}`;
    fabricEl.innerHTML = `<strong>布料與材質：</strong>${d.fabric}`;
    stitchEl.innerHTML = `<strong>縫線與裙撐：</strong>${d.stitch}（目前搭配：${p.petticoatNote}）`;
    fitEl.innerHTML = `<strong>身形比例建議：</strong>${h.advice}`;
  }

  function syncControlButtons(controlName, value) {
    optionBtns.forEach((btn) => {
      if (btn.getAttribute("data-control") === controlName) {
        btn.classList.toggle("is-selected", btn.getAttribute("data-value") === value);
      }
    });
  }

  optionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const control = btn.getAttribute("data-control");
      const value = btn.getAttribute("data-value");
      if (!control || !value) return;

      state[control] = value;
      syncControlButtons(control, value);
      renderMirror();
    });
  });

  loadDressBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const dressId = btn.getAttribute("data-load-dress");
      if (!dressId || !DRESS_DATA[dressId]) return;

      state.dress = dressId;
      syncControlButtons("dress", dressId);
      renderMirror();
      if (mirrorSection) {
        mirrorSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  renderMirror();
}

/* --------------------------------------------------------------------------
   6. contact.html：合作通路提示視窗與表單驗證送出
   -------------------------------------------------------------------------- */
function initContactInteractions() {
  const modal = document.getElementById("notice-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalMessage = document.getElementById("modal-message");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const partnerBtns = document.querySelectorAll("[data-partner-trigger]");
  const form = document.getElementById("consult-form");
  const feedbackEl = document.getElementById("form-feedback");

  let lastTrigger = null;

  function openModal(titleText, bodyText) {
    if (!modal || !modalTitle || !modalMessage) return;
    lastTrigger = document.activeElement;
    modalTitle.textContent = titleText;
    modalMessage.textContent = bodyText;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  if (modalCloseBtn && modal) {
    modalCloseBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  partnerBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const partnerName = btn.getAttribute("data-partner-name") || "合作通路";
      openModal(partnerName, "即將前往合作通路（品牌展示模式）");
    });
  });

  if (form && feedbackEl) {
    const nameInput = document.getElementById("consult-name");
    const emailInput = document.getElementById("consult-email");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      feedbackEl.className = "form-feedback";
      feedbackEl.textContent = "";

      const nameVal = nameInput ? nameInput.value.trim() : "";
      const emailVal = emailInput ? emailInput.value.trim() : "";

      if (!nameVal) {
        feedbackEl.textContent = "請填寫您的「姓名」後再送出喔！";
        feedbackEl.classList.add("is-visible", "is-error");
        if (nameInput) nameInput.focus();
        return;
      }

      if (!emailVal || !emailPattern.test(emailVal)) {
        feedbackEl.textContent = "請輸入正確的「Email 格式」（例如 name@example.com）。";
        feedbackEl.classList.add("is-visible", "is-error");
        if (emailInput) emailInput.focus();
        return;
      }

      const successMsg = "已收到您的試穿／尺寸諮詢，專屬顧問將於 24 小時內回覆";
      feedbackEl.textContent = successMsg;
      feedbackEl.classList.add("is-visible", "is-success");
      form.reset();
      openModal("諮詢表單已送出", successMsg);
    });
  }
}
