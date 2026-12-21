/* ==========================================================================
   Angely-Sugar 形象官網共用原生腳本 (script.js)
   規格依據：PRD.md — 零外部依賴之 Vanilla JavaScript
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initHeroFloatingEffects();
  initScrollReveal();
  initWardrobeFilter();
  initArcadeCoordSystem();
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
    { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   4. services.html：7 大系列圖鑑分類篩選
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
   5. services.html：街機掉卡 × CSS 3D 閃卡 × 4 格菱形底座變身系統
   -------------------------------------------------------------------------- */
function initArcadeCoordSystem() {
  const deckGrid = document.getElementById("card-deck-grid");
  const pedestalBoard = document.getElementById("pedestal-board");
  const arcadeStageBox = document.getElementById("arcade-stage-box");
  const droppedCardEl = document.getElementById("arcade-dropped-card");
  const btnDrawOne = document.getElementById("btn-draw-one");
  const btnDrawFour = document.getElementById("btn-draw-four");
  const btnGrantPreset = document.getElementById("btn-grant-preset");
  const presetSelect = document.getElementById("preset-select");
  const btnClearSlots = document.getElementById("btn-clear-slots");
  const btnTriggerAppeal = document.getElementById("btn-trigger-appeal");
  const statusText = document.getElementById("coord-status-text");
  const deckCountText = document.getElementById("deck-count-text");
  const studentIdSlot = document.getElementById("student-id-slot");
  const deckFilterBtns = document.querySelectorAll("[data-deck-filter]");
  const presetJumpBtns = document.querySelectorAll("[data-preset-jump]");

  const appealModal = document.getElementById("appeal-modal");
  const appealTitle = document.getElementById("appeal-title");
  const appealSubtitle = document.getElementById("appeal-subtitle");
  const appealCraftNote = document.getElementById("appeal-craft-note");
  const appealDressImg = document.getElementById("appeal-dress-img");
  const appealBadge = document.getElementById("appeal-badge");
  const appealUnlockList = document.getElementById("appeal-unlock-list");
  const appealCloseBtn = document.getElementById("appeal-close-btn");
  const btnToggleCabinet = document.getElementById("btn-toggle-cabinet");

  if (!deckGrid || !pedestalBoard || !statusText) return;

  const SETS = {
    "angely-gemini": {
      id: "angely-gemini",
      name: "Angely Gemini（天使雙子座）",
      appealName: "Angely Gemini Special Appeal！",
      dressImg: "./images/dress-gemini.jpg",
      cabinetImg: "./images/cabinet-gemini.jpg",
      craft: "採用雙色光澤軟緞與對稱斜角荷葉邊縫線，歷經 3 次立體打樣與 120 小時手工縫製雙子羽翼。",
      prefix: "gemini",
      tagClass: "tag-lavender"
    },
    "aurora-kiss": {
      id: "aurora-kiss",
      name: "極光之吻（Aurora Kiss）",
      appealName: "Aurora Kiss Angelic Appeal！",
      dressImg: "./images/dress-aurora.jpg",
      cabinetImg: "./images/cabinet-aurora.jpg",
      craft: "純白天使羽翼搭配三層極細輕紗與奶油碎花蕾絲，走動時呈現極光水波般的輕盈荷葉邊弧度。",
      prefix: "aurora",
      tagClass: "tag-mint"
    },
    "star-festival": {
      id: "star-festival",
      name: "星光祭典（Star Festival）",
      appealName: "Star Festival Miracle Appeal！",
      dressImg: "./images/dress-festival.jpg",
      cabinetImg: "./images/cabinet-festival.jpg",
      craft: "將彩虹星光雪紡與垂直抓褶縫線層疊縫製，打造星光祭典舞台上最璀璨的羽翼輪廓。",
      prefix: "festival",
      tagClass: "tag-lavender"
    },
    "lilac-fairy": {
      id: "lilac-fairy",
      name: "紫丁香精靈（Lilac Fairy）",
      appealName: "Lilac Fairy Dream Appeal！",
      dressImg: "./images/dress-lilac.jpg",
      cabinetImg: null,
      craft: "低飽和淡紫雪紡與花瓣形荷葉邊沿裙緣錯落疊縫，散發溫柔治癒的精靈公主氣息。",
      prefix: "lilac",
      tagClass: "tag-lavender"
    },
    "iceblue-frill": {
      id: "iceblue-frill",
      name: "冰藍荷葉邊（Ice Blue Frill）",
      appealName: "Ice Blue Ribbon Appeal！",
      dressImg: "./images/dress-iceblue.jpg",
      cabinetImg: null,
      craft: "馬卡龍天藍軟緞搭配雙層白色蕾絲滾邊與粉紅蝴蝶結，展現清爽甜美的午茶穿搭比例。",
      prefix: "iceblue",
      tagClass: "tag-sky"
    },
    "sweet-restaurant": {
      id: "sweet-restaurant",
      name: "甜心餐廳（Sweet Restaurant）",
      appealName: "Sweet Ribbon Parfait Appeal！",
      dressImg: "./images/dress-sweetrest.jpg",
      cabinetImg: null,
      craft: "莓果粉軟緞與粉白條紋立體蝴蝶結結合立體打樣束腰，猶如糖霜甜點般細膩可愛。",
      prefix: "sweetrest",
      tagClass: "tag-pink"
    },
    "angely-bear": {
      id: "angely-bear",
      name: "天使小熊（Angely Bear）",
      appealName: "Angely Bear Healing Appeal！",
      dressImg: "./images/team-bear-ichigo.jpg",
      cabinetImg: null,
      craft: "毛絨針織與軟緞荷葉邊點綴吉祥物天使小熊，主打宛如居家睡衣般的極致蓬鬆柔軟觸感。",
      prefix: "bear",
      tagClass: "tag-mint"
    }
  };

  const SLOTS_META = [
    { key: "top", label: "上衣", eng: "Tops" },
    { key: "bottom", label: "裙子", eng: "Bottoms" },
    { key: "shoes", label: "鞋子", eng: "Shoes" },
    { key: "acc", label: "飾品", eng: "Accessory" }
  ];

  const ALL_CARDS = [];
  Object.values(SETS).forEach((setInfo) => {
    SLOTS_META.forEach((slotMeta) => {
      ALL_CARDS.push({
        id: `${setInfo.prefix}-${slotMeta.key}`,
        setId: setInfo.id,
        setName: setInfo.name,
        slot: slotMeta.key,
        slotLabel: slotMeta.label,
        tagClass: setInfo.tagClass,
        img: `./images/card-${setInfo.prefix}-${slotMeta.key}.jpg`
      });
    });
  });

  // 預先放入 4 張《極光之吻》起手卡，讓訪客進頁即可立刻體驗擺卡變身
  const ownedIds = new Set(["aurora-top", "aurora-bottom", "aurora-shoes", "aurora-acc"]);
  const slottedCards = { top: null, bottom: null, shoes: null, acc: null };
  const unlockedSets = new Set();
  let currentDeckFilter = "all";
  let isDispensing = false;
  let currentAppealSet = null;
  let showingCabinet = false;

  const slotButtons = {
    top: pedestalBoard.querySelector('[data-slot="top"]'),
    bottom: pedestalBoard.querySelector('[data-slot="bottom"]'),
    shoes: pedestalBoard.querySelector('[data-slot="shoes"]'),
    acc: pedestalBoard.querySelector('[data-slot="acc"]')
  };

  // 學生證正背面 3D 翻面
  if (studentIdSlot) {
    studentIdSlot.addEventListener("click", () => {
      studentIdSlot.classList.toggle("is-flipped");
    });
  }

  function findCardById(cardId) {
    return ALL_CARDS.find((c) => c.id === cardId) || null;
  }

  function playDropAnimation(card) {
    if (!arcadeStageBox || !droppedCardEl) return;
    arcadeStageBox.classList.remove("is-dispensing");
    droppedCardEl.classList.remove("is-dropping");
    void arcadeStageBox.offsetWidth;

    droppedCardEl.innerHTML = `<img src="${card.img}" alt="${card.setName} ${card.slotLabel} 卡片">`;
    arcadeStageBox.classList.add("is-dispensing");
    droppedCardEl.classList.add("is-dropping");
  }

  function drawRandomCard() {
    const unowned = ALL_CARDS.filter((c) => !ownedIds.has(c.id));
    const pool = unowned.length > 0 ? unowned : ALL_CARDS;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    ownedIds.add(picked.id);
    playDropAnimation(picked);
    renderDeck();
    return picked;
  }

  function grantPresetSet(setId) {
    const setInfo = SETS[setId];
    if (!setInfo || isDispensing) return;
    const setCards = ALL_CARDS.filter((c) => c.setId === setId);
    isDispensing = true;

    setCards.forEach((card, idx) => {
      setTimeout(() => {
        ownedIds.add(card.id);
        playDropAnimation(card);
        renderDeck();
        if (idx === setCards.length - 1) {
          isDispensing = false;
        }
      }, idx * 360);
    });
  }

  function placeCardInSlot(cardId) {
    const card = findCardById(cardId);
    if (!card) return;
    slottedCards[card.slot] = card;
    renderSlots();
    renderDeck();
    evaluateCoord(true);
  }

  function removeSlot(slotKey) {
    if (!slottedCards[slotKey]) return;
    slottedCards[slotKey] = null;
    renderSlots();
    renderDeck();
    evaluateCoord(false);
  }

  function renderSlots() {
    SLOTS_META.forEach(({ key, label, eng }) => {
      const btn = slotButtons[key];
      if (!btn) return;
      const card = slottedCards[key];

      if (card) {
        btn.classList.add("is-filled");
        btn.innerHTML = `<img class="slot-card-img" src="${card.img}" alt="${card.setName} ${label}"><span class="holo-sheen"></span>`;
        btn.title = `點擊卸下：${card.setName}（${label}）`;
      } else {
        btn.classList.remove("is-filled");
        btn.innerHTML = `<span class="pedestal-slot-hint">${label}<br>${eng}</span>`;
        btn.title = `點擊或拖曳放入 ${label} 卡`;
      }
    });
  }

  function evaluateCoord(autoLaunchAppeal) {
    const placed = Object.values(slottedCards).filter(Boolean);
    const count = placed.length;

    pedestalBoard.classList.remove("is-complete");
    if (btnTriggerAppeal) btnTriggerAppeal.hidden = true;

    if (count < 4) {
      statusText.innerHTML = `目前已嵌入 <strong>${count} / 4</strong> 張卡片，點擊或拖曳下方閃卡放進菱形卡槽吧！`;
      return;
    }

    const firstSetId = placed[0].setId;
    const isFullMatch = placed.every((c) => c.setId === firstSetId);

    if (isFullMatch) {
      const matchedSet = SETS[firstSetId];
      pedestalBoard.classList.add("is-complete");
      unlockedSets.add(firstSetId);
      statusText.innerHTML = `✨ 湊齊完整套裝：<strong>${matchedSet.name}</strong>！已觸發 Special Appeal！`;
      if (btnTriggerAppeal) {
        btnTriggerAppeal.hidden = false;
        btnTriggerAppeal.onclick = () => openAppealModal(matchedSet);
      }
      updateDeckHeaderCount();
      if (autoLaunchAppeal) {
        setTimeout(() => openAppealModal(matchedSet), 320);
      }
    } else {
      statusText.innerHTML = `🎀 完成 <strong>4 / 4 自由混搭造型</strong>！若將 4 格換成「同一系列」即可發動 Special Appeal 舞台變身。`;
    }
  }

  function openAppealModal(setInfo) {
    if (!appealModal || !appealTitle || !appealSubtitle || !appealCraftNote || !appealDressImg) return;
    currentAppealSet = setInfo;
    showingCabinet = false;

    // 重置幕簾動畫
    const curtains = appealModal.querySelectorAll(".appeal-curtain");
    curtains.forEach((curtain) => {
      curtain.style.animation = "none";
      void curtain.offsetWidth;
      curtain.style.animation = "";
    });

    appealBadge.textContent = "Special Appeal Unlocked!";
    appealTitle.textContent = setInfo.appealName;
    appealSubtitle.textContent = `變身完裝：${setInfo.name}`;
    appealCraftNote.textContent = setInfo.craft;
    appealDressImg.src = setInfo.dressImg;
    appealDressImg.alt = `${setInfo.name} 變身完裝立繪`;

    if (btnToggleCabinet) {
      btnToggleCabinet.hidden = !setInfo.cabinetImg;
      btnToggleCabinet.textContent = "切換動畫禮服展示櫥窗";
    }

    if (appealUnlockList) {
      appealUnlockList.innerHTML = Object.values(SETS)
        .map((s) => {
          const isUnlocked = unlockedSets.has(s.id);
          return `<span class="tag-badge ${isUnlocked ? s.tagClass : ""}" style="${isUnlocked ? "" : "opacity: 0.45; background: #EFEAEF;"}">${isUnlocked ? "★ " : "🔒 "}${s.name.split("（")[0]}</span>`;
        })
        .join("");
    }

    appealModal.classList.add("is-open");
    appealModal.setAttribute("aria-hidden", "false");
    if (appealCloseBtn) appealCloseBtn.focus();
  }

  function closeAppealModal() {
    if (!appealModal) return;
    appealModal.classList.remove("is-open");
    appealModal.setAttribute("aria-hidden", "true");
  }

  if (btnToggleCabinet) {
    btnToggleCabinet.addEventListener("click", () => {
      if (!currentAppealSet || !currentAppealSet.cabinetImg || !appealDressImg) return;
      showingCabinet = !showingCabinet;
      appealDressImg.src = showingCabinet ? currentAppealSet.cabinetImg : currentAppealSet.dressImg;
      btnToggleCabinet.textContent = showingCabinet ? "切回星宮莓變身立繪" : "切換動畫禮服展示櫥窗";
    });
  }

  if (appealCloseBtn && appealModal) {
    appealCloseBtn.addEventListener("click", closeAppealModal);
    appealModal.addEventListener("click", (e) => {
      if (e.target === appealModal) closeAppealModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && appealModal.classList.contains("is-open")) {
        closeAppealModal();
      }
    });
  }

  function updateDeckHeaderCount() {
    if (!deckCountText) return;
    deckCountText.textContent = `已收藏 ${ownedIds.size} / ${ALL_CARDS.length} 張｜已解鎖 Special Appeal：${unlockedSets.size} / ${Object.keys(SETS).length} 套`;
  }

  function renderDeck() {
    updateDeckHeaderCount();
    const cardsToRender = ALL_CARDS.filter((card) => {
      if (!ownedIds.has(card.id)) return false;
      return currentDeckFilter === "all" || card.slot === currentDeckFilter;
    });

    deckGrid.innerHTML = "";
    cardsToRender.forEach((card) => {
      const isSlotted = slottedCards[card.slot] && slottedCards[card.slot].id === card.id;
      const el = document.createElement("article");
      el.className = `holo-card${isSlotted ? " is-slotted" : ""}`;
      el.setAttribute("draggable", "true");
      el.setAttribute("data-card-id", card.id);
      el.innerHTML = `
        <div class="holo-card-media${card.slot === "acc" ? " holo-card-media--acc" : ""}">
          <img src="${card.img}" alt="${card.setName} ${card.slotLabel} 偶活卡" loading="lazy">
          <span class="holo-sheen" aria-hidden="true"></span>
        </div>
        <div class="holo-card-meta">
          <span class="tag-badge ${card.tagClass}">${card.slotLabel}</span>
          <span>${isSlotted ? "✓ 已在卡槽" : "3D 閃卡"}</span>
        </div>
        <h4 class="holo-card-title">${card.setName.split("（")[0]}</h4>
        <button class="btn ${isSlotted ? "btn-secondary" : "btn-primary"} btn-slot-action" type="button">
          ${isSlotted ? "從菱形台卸下" : "放上菱形卡槽"}
        </button>
      `;

      // CSS 3D 鼠標傾斜追蹤 + 全像反光
      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 16;
        const ry = (px - 0.5) * 18;
        el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      });

      el.addEventListener("pointerleave", () => {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });

      // HTML5 原生拖曳放入菱形卡槽
      el.addEventListener("dragstart", (e) => {
        if (e.dataTransfer) {
          e.dataTransfer.setData("text/plain", card.id);
          e.dataTransfer.effectAllowed = "copy";
        }
      });

      // 一鍵點擊放入／卸下
      const actionBtn = el.querySelector(".btn-slot-action");
      if (actionBtn) {
        actionBtn.addEventListener("click", () => {
          if (isSlotted) {
            removeSlot(card.slot);
          } else {
            placeCardInSlot(card.id);
          }
        });
      }

      deckGrid.appendChild(el);
    });
  }

  // 菱形卡槽點擊卸下 & 拖曳放置事件
  Object.entries(slotButtons).forEach(([slotKey, btn]) => {
    if (!btn) return;
    btn.addEventListener("click", () => removeSlot(slotKey));

    btn.addEventListener("dragover", (e) => {
      e.preventDefault();
      btn.classList.add("is-drag-over");
    });

    btn.addEventListener("dragleave", () => {
      btn.classList.remove("is-drag-over");
    });

    btn.addEventListener("drop", (e) => {
      e.preventDefault();
      btn.classList.remove("is-drag-over");
      const cardId = e.dataTransfer ? e.dataTransfer.getData("text/plain") : "";
      const card = findCardById(cardId);
      if (card && card.slot === slotKey) {
        placeCardInSlot(card.id);
      } else if (card) {
        statusText.innerHTML = `💡 <strong>${card.slotLabel}</strong> 卡片請放進對應的「${card.slotLabel}」菱形卡槽，或直接點卡片上的「放上菱形卡槽」自動對位喔！`;
      }
    });
  });

  if (btnDrawOne) {
    btnDrawOne.addEventListener("click", () => {
      if (!isDispensing) drawRandomCard();
    });
  }

  if (btnDrawFour) {
    btnDrawFour.addEventListener("click", () => {
      if (isDispensing) return;
      isDispensing = true;
      for (let i = 0; i < 4; i += 1) {
        setTimeout(() => {
          drawRandomCard();
          if (i === 3) isDispensing = false;
        }, i * 360);
      }
    });
  }

  if (btnGrantPreset && presetSelect) {
    btnGrantPreset.addEventListener("click", () => {
      grantPresetSet(presetSelect.value);
    });
  }

  if (btnClearSlots) {
    btnClearSlots.addEventListener("click", () => {
      slottedCards.top = null;
      slottedCards.bottom = null;
      slottedCards.shoes = null;
      slottedCards.acc = null;
      renderSlots();
      renderDeck();
      evaluateCoord(false);
    });
  }

  deckFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentDeckFilter = btn.getAttribute("data-deck-filter") || "all";
      deckFilterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderDeck();
    });
  });

  presetJumpBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const setId = btn.getAttribute("data-preset-jump");
      if (!setId || !SETS[setId]) return;
      if (presetSelect) presetSelect.value = setId;
      const arcadeSection = document.getElementById("arcade-stage");
      if (arcadeSection) arcadeSection.scrollIntoView({ behavior: "smooth", block: "start" });
      grantPresetSet(setId);
    });
  });

  // 支援從首頁帶 ?preset=xxx 直接發放體驗套裝
  const urlParams = new URLSearchParams(window.location.search);
  const presetParam = urlParams.get("preset");
  if (presetParam && SETS[presetParam]) {
    if (presetSelect) presetSelect.value = presetParam;
    ALL_CARDS.filter((c) => c.setId === presetParam).forEach((c) => ownedIds.add(c.id));
  }

  renderSlots();
  renderDeck();
  evaluateCoord(false);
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
