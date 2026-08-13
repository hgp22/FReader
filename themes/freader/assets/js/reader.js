(function () {
  "use strict";

  const PREFS = {
    fontSize: "reader.font_size",
    fontType: "reader.font_type",
    fontWeight: "reader.font_weight",
    contentWidth: "reader.content_width",
    lineHeight: "reader.line_height",
    characterSpacing: "reader.character_spacing",
    wordSpacing: "reader.word_spacing",
    textAlignment: "reader.text_alignment",
    colorScheme: "reader.color_scheme",
    sidebarHidden: "reader.sidebar_hidden",
  };

  const DEFAULTS = {
    fontSize: 5,
    fontType: "sans-serif",
    fontWeight: "regular",
    contentWidth: 3,
    lineHeight: 4,
    characterSpacing: 1,
    wordSpacing: 1,
    textAlignment: "start",
    colorScheme: "auto",
  };

  const FONT_SIZE_MIN = 1;
  const FONT_SIZE_MAX = 15;
  const FONT_SIZE_LEGACY_MAX = 9;
  const FONT_SIZE_EXTENDED = [32, 40, 56, 72, 96, 128];

  function fontSizeToPx(step) {
    const size = Math.min(FONT_SIZE_MAX, Math.max(FONT_SIZE_MIN, step));
    if (size <= FONT_SIZE_LEGACY_MAX) return (10 + 2 * size) + "px";
    return FONT_SIZE_EXTENDED[size - FONT_SIZE_LEGACY_MAX - 1] + "px";
  }

  const MOBILE_BREAKPOINT = 768;

  const CONTENT_WIDTHS = {
    1: "28rem", 2: "34rem", 3: "40rem", 4: "46rem", 5: "52rem",
  };

  const LINE_HEIGHTS = { 1: 1.3, 2: 1.45, 3: 1.6, 4: 1.75, 5: 2.0 };

  const LETTER_SPACING = {
    1: "-0.01em", 2: "0", 3: "0.02em", 4: "0.05em", 5: "0.1em",
  };

  const WORD_SPACING = {
    1: "0", 2: "0.05em", 3: "0.1em", 4: "0.2em", 5: "0.3em",
  };

  const body = document.body;
  const toolbarContainer = document.getElementById("toolbar-container");
  const readerView = document.querySelector(".reader-view");
  const sidebarReopen = document.getElementById("sidebar-reopen");
  const readerControls = document.querySelector(".reader-controls");
  let colorSchemeMedia;
  let openPanel = null;
  let isNarrating = false;

  function isMobileLayout() {
    return window.matchMedia("(max-width: " + MOBILE_BREAKPOINT + "px)").matches;
  }

  function setPanelOpen(open) {
    body.classList.toggle("panel-open", open && isMobileLayout());
  }

  function getPref(key, fallback) {
    const stored = localStorage.getItem(key);
    if (stored === null) return fallback;
    if (stored === "true") return true;
    if (stored === "false") return false;
    const num = Number(stored);
    return Number.isNaN(num) ? stored : num;
  }

  function setPref(key, value) {
    localStorage.setItem(key, String(value));
  }

  function resolveTheme(scheme) {
    if (scheme === "auto") {
      return colorSchemeMedia.matches ? "dark" : "light";
    }
    return scheme;
  }

  function applyTheme(scheme) {
    body.classList.remove("theme-light", "theme-dark", "theme-sepia", "theme-custom");

    if (scheme === "custom") {
      body.classList.add("theme-custom");
    } else {
      body.classList.add("theme-" + resolveTheme(scheme));
    }

    document.querySelectorAll(".reader-theme-swatch").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.dataset.theme === scheme ? "true" : "false");
    });
  }

  function applyCustomColors(colors) {
    body.style.setProperty("--bg", colors.bg);
    body.style.setProperty("--fg", colors.fg);
    body.style.setProperty("--link", colors.link);
    body.style.setProperty("--link-visited", colors.linkVisited);
    body.style.setProperty("--highlight", colors.highlight);
    body.classList.remove("theme-light", "theme-dark", "theme-sepia");
    body.classList.add("theme-custom");
    document.querySelectorAll(".reader-theme-swatch").forEach(function (btn) {
      btn.setAttribute("aria-pressed", "false");
    });
  }

  function applyFontType(type) {
    body.classList.remove("sans-serif", "serif", "monospace");
    body.classList.add(type);
  }

  function applyFontWeight(weight) {
    body.classList.remove("font-weight-light", "font-weight-regular", "font-weight-bold");
    body.classList.add("font-weight-" + weight);
  }

  function applySettings(settings) {
    const fontSize = Math.min(FONT_SIZE_MAX, Math.max(FONT_SIZE_MIN, settings.fontSize));
    body.style.setProperty("--font-size", fontSizeToPx(fontSize));
    body.style.setProperty("--content-width", CONTENT_WIDTHS[settings.contentWidth] || CONTENT_WIDTHS[3]);
    body.style.setProperty("--line-height", LINE_HEIGHTS[settings.lineHeight] || LINE_HEIGHTS[4]);
    body.style.setProperty("--letter-spacing", LETTER_SPACING[settings.characterSpacing] || LETTER_SPACING[1]);
    body.style.setProperty("--word-spacing", WORD_SPACING[settings.wordSpacing] || WORD_SPACING[1]);
    body.style.setProperty("--text-align", settings.textAlignment === "start" ? "start" : settings.textAlignment);

    applyFontType(settings.fontType);
    applyFontWeight(settings.fontWeight);
    applyTheme(settings.colorScheme);
  }

  function loadSettings() {
    const fontSize = getPref(PREFS.fontSize, DEFAULTS.fontSize);
    return {
      fontSize: Math.min(FONT_SIZE_MAX, Math.max(FONT_SIZE_MIN, fontSize)),
      fontType: getPref(PREFS.fontType, DEFAULTS.fontType),
      fontWeight: getPref(PREFS.fontWeight, DEFAULTS.fontWeight),
      contentWidth: getPref(PREFS.contentWidth, DEFAULTS.contentWidth),
      lineHeight: getPref(PREFS.lineHeight, DEFAULTS.lineHeight),
      characterSpacing: getPref(PREFS.characterSpacing, DEFAULTS.characterSpacing),
      wordSpacing: getPref(PREFS.wordSpacing, DEFAULTS.wordSpacing),
      textAlignment: getPref(PREFS.textAlignment, DEFAULTS.textAlignment),
      colorScheme: getPref(PREFS.colorScheme, DEFAULTS.colorScheme),
    };
  }

  function saveSettings(settings) {
    setPref(PREFS.fontSize, settings.fontSize);
    setPref(PREFS.fontType, settings.fontType);
    setPref(PREFS.fontWeight, settings.fontWeight);
    setPref(PREFS.contentWidth, settings.contentWidth);
    setPref(PREFS.lineHeight, settings.lineHeight);
    setPref(PREFS.characterSpacing, settings.characterSpacing);
    setPref(PREFS.wordSpacing, settings.wordSpacing);
    setPref(PREFS.textAlignment, settings.textAlignment);
    setPref(PREFS.colorScheme, settings.colorScheme);
  }

  function syncFontSizeButtons(fontSize) {
    const minus = document.getElementById("font-size-minus");
    const plus = document.getElementById("font-size-plus");
    if (minus) minus.disabled = fontSize <= FONT_SIZE_MIN;
    if (plus) plus.disabled = fontSize >= FONT_SIZE_MAX;
  }

  function syncControls(settings) {
    const contentWidth = document.getElementById("content-width");
    const lineSpacing = document.getElementById("line-spacing");
    const fontType = document.getElementById("font-type");
    const fontWeight = document.getElementById("font-weight");

    if (contentWidth) contentWidth.value = settings.contentWidth;
    if (lineSpacing) lineSpacing.value = settings.lineHeight;
    if (fontType) fontType.value = settings.fontType;
    if (fontWeight) fontWeight.value = settings.fontWeight;
    syncFontSizeButtons(settings.fontSize);
  }

  function setDropdownOpen(open) {
    if (!toolbarContainer) return;
    toolbarContainer.classList.toggle("dropdown-open", open);
    if (readerControls) readerControls.classList.toggle("dropdown-open", open);
    document.querySelectorAll(".dropdown").forEach(function (el) {
      el.classList.toggle("open", open);
    });
  }

  function positionPanel(panel, toggleBtn) {
    if (!panel || !toggleBtn || isMobileLayout()) {
      if (panel) panel.style.top = "";
      return;
    }
    const toolbar = toggleBtn.closest(".toolbar");
    if (!toolbar) return;
    const toolbarRect = toolbar.getBoundingClientRect();
    const btnRect = toggleBtn.getBoundingClientRect();
    panel.style.top = Math.max(0, btnRect.top - toolbarRect.top) + "px";
  }

  function closeAllPanels() {
    document.querySelectorAll(".dropdown-popup, .reader-panel").forEach(function (panel) {
      panel.hidden = true;
    });
    document.querySelectorAll(".dropdown-toggle").forEach(function (btn) {
      btn.setAttribute("aria-expanded", "false");
    });
    document.querySelectorAll(".dropdown").forEach(function (el) {
      el.classList.remove("open");
    });
    setDropdownOpen(false);
    setPanelOpen(false);
    openPanel = null;
  }

  function openPanelFor(toggleId, panelId) {
    const toggle = document.getElementById(toggleId);
    const panel = document.getElementById(panelId);
    if (!toggle || !panel) return;

    const isOpen = openPanel === panelId;
    closeAllPanels();
    if (!isOpen) {
      panel.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      toggle.closest(".dropdown")?.classList.add("open");
      positionPanel(panel, toggle);
      setDropdownOpen(true);
      setPanelOpen(true);
      openPanel = panelId;
    }
  }

  function setupScrollFade() {
    const anchor = document.querySelector(".top-anchor");
    if (!anchor || !toolbarContainer) return;

    const observer = new IntersectionObserver(
      function (entries) {
        const atTop = entries[0].isIntersecting;
        toolbarContainer.classList.toggle("scrolled", !atTop);
      },
      { threshold: 0 }
    );
    observer.observe(anchor);
  }

  function setupSidebar() {
    if (!toolbarContainer) return;

    const closeBtn = document.getElementById("sidebar-close");
    const hidden = getPref(PREFS.sidebarHidden, false);

    function setSidebarHidden(hiddenState) {
      toolbarContainer.classList.toggle("is-hidden", hiddenState);
      if (readerView) readerView.classList.toggle("sidebar-hidden", hiddenState);
      if (sidebarReopen) sidebarReopen.hidden = !hiddenState;
      setPref(PREFS.sidebarHidden, hiddenState);
      if (hiddenState) closeAllPanels();
    }

    setSidebarHidden(hidden);

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        setSidebarHidden(true);
      });
    }

    if (sidebarReopen) {
      sidebarReopen.addEventListener("click", function () {
        setSidebarHidden(false);
      });
    }
  }

  function setupThemeTabs() {
    const tabPreset = document.getElementById("tab-preset");
    const tabCustom = document.getElementById("tab-custom");
    const panelPreset = document.getElementById("panel-preset");
    const panelCustom = document.getElementById("panel-custom");
    if (!tabPreset || !tabCustom || !panelPreset || !panelCustom) return;

    function selectTab(tab) {
      const isPreset = tab === "preset";
      tabPreset.setAttribute("aria-selected", isPreset ? "true" : "false");
      tabCustom.setAttribute("aria-selected", isPreset ? "false" : "true");
      panelPreset.hidden = !isPreset;
      panelCustom.hidden = isPreset;
    }

    tabPreset.addEventListener("click", function (e) {
      e.stopPropagation();
      selectTab("preset");
    });
    tabCustom.addEventListener("click", function (e) {
      e.stopPropagation();
      selectTab("custom");
    });
  }

  function setupCustomColors(settings, update) {
    const inputs = {
      "custom-fg": "reader.custom_fg",
      "custom-bg": "reader.custom_bg",
      "custom-link": "reader.custom_link",
      "custom-link-visited": "reader.custom_link_visited",
      "custom-highlight": "reader.custom_highlight",
    };

    const defaults = {
      "custom-fg": "#14151a",
      "custom-bg": "#ffffff",
      "custom-link": "#0060df",
      "custom-link-visited": "#321c64",
      "custom-highlight": "#ffffcc",
    };

    function getCustomColors() {
      const colors = {};
      Object.keys(inputs).forEach(function (id) {
        const el = document.getElementById(id);
        colors[id] = el ? el.value : defaults[id];
      });
      return {
        fg: colors["custom-fg"],
        bg: colors["custom-bg"],
        link: colors["custom-link"],
        linkVisited: colors["custom-link-visited"],
        highlight: colors["custom-highlight"],
      };
    }

    Object.keys(inputs).forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      const stored = localStorage.getItem(inputs[id]);
      if (stored) el.value = stored;

      el.addEventListener("input", function () {
        localStorage.setItem(inputs[id], el.value);
        const row = el.closest(".theme-custom-row");
        const swatch = row?.querySelector(".theme-custom-swatch");
        if (swatch) swatch.style.background = el.value;
        applyCustomColors(getCustomColors());
        update({ colorScheme: "custom" });
      });
    });

    if (settings.colorScheme === "custom") {
      applyCustomColors(getCustomColors());
    }
  }

  function setupPanels() {
    const panels = [
      { toggle: "type-toggle", panel: "type-panel" },
      { toggle: "theme-toggle", panel: "theme-panel" },
      { toggle: "narrate-toggle", panel: "narrate-panel" },
    ];

    panels.forEach(function (item) {
      const toggle = document.getElementById(item.toggle);
      if (!toggle) return;
      toggle.addEventListener("click", function (e) {
        e.stopPropagation();
        openPanelFor(item.toggle, item.panel);
      });
    });

    document.querySelectorAll(".dropdown-popup, .reader-panel").forEach(function (panel) {
      panel.addEventListener("click", function (e) {
        e.stopPropagation();
      });
    });

    document.addEventListener("click", closeAllPanels);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAllPanels();
    });
  }

  function setupSelectControls(settings, update) {
    const fontType = document.getElementById("font-type");
    const fontWeight = document.getElementById("font-weight");

    if (fontType) {
      fontType.addEventListener("change", function () {
        update({ fontType: fontType.value });
      });
    }
    if (fontWeight) {
      fontWeight.addEventListener("change", function () {
        update({ fontWeight: fontWeight.value });
      });
    }
  }

  function setNarrating(active) {
    isNarrating = active;
    if (toolbarContainer) toolbarContainer.classList.toggle("narrating", active);
  }

  function setupNarrate() {
    const playBtn = document.getElementById("narrate-play");
    const pauseBtn = document.getElementById("narrate-pause");
    const stopBtn = document.getElementById("narrate-stop");
    if (!window.speechSynthesis || !playBtn) return;

    function getReadableText() {
      const content = document.querySelector(".reader-page-content") || document.querySelector(".reader-main");
      return content ? content.innerText.trim() : "";
    }

    function setNarrateState(state) {
      if (pauseBtn) pauseBtn.disabled = state === "idle";
      if (stopBtn) stopBtn.disabled = state === "idle";
      if (playBtn) playBtn.disabled = state === "playing";
      setNarrating(state === "playing" || state === "paused");
    }

    playBtn.addEventListener("click", function () {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        setNarrateState("playing");
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(getReadableText());
      utterance.onend = function () {
        setNarrateState("idle");
      };
      window.speechSynthesis.speak(utterance);
      setNarrateState("playing");
    });

    if (pauseBtn) {
      pauseBtn.addEventListener("click", function () {
        window.speechSynthesis.pause();
        setNarrateState("paused");
        if (playBtn) playBtn.disabled = false;
      });
    }

    if (stopBtn) {
      stopBtn.addEventListener("click", function () {
        window.speechSynthesis.cancel();
        setNarrateState("idle");
      });
    }
  }

  function bindControls(settings) {
    function update(partial) {
      Object.assign(settings, partial);
      applySettings(settings);
      saveSettings(settings);
      syncControls(settings);
    }

    const fontSizeMinus = document.getElementById("font-size-minus");
    const fontSizePlus = document.getElementById("font-size-plus");
    const contentWidth = document.getElementById("content-width");
    const lineSpacing = document.getElementById("line-spacing");

    if (fontSizeMinus) {
      fontSizeMinus.addEventListener("click", function () {
        update({ fontSize: Math.max(FONT_SIZE_MIN, settings.fontSize - 1) });
      });
    }
    if (fontSizePlus) {
      fontSizePlus.addEventListener("click", function () {
        update({ fontSize: Math.min(FONT_SIZE_MAX, settings.fontSize + 1) });
      });
    }
    if (contentWidth) {
      contentWidth.addEventListener("input", function () {
        update({ contentWidth: Number(contentWidth.value) });
      });
    }
    if (lineSpacing) {
      lineSpacing.addEventListener("input", function () {
        update({ lineHeight: Number(lineSpacing.value) });
      });
    }

    document.querySelectorAll(".reader-theme-swatch").forEach(function (btn) {
      btn.addEventListener("click", function () {
        update({ colorScheme: btn.dataset.theme });
      });
    });

    setupSelectControls(settings, update);
    setupCustomColors(settings, update);
  }

  function init() {
    if (!toolbarContainer && !document.querySelector(".reader-view")) {
      colorSchemeMedia = window.matchMedia("(prefers-color-scheme: dark)");
      const settings = loadSettings();
      applySettings(settings);
      colorSchemeMedia.addEventListener("change", function () {
        if (settings.colorScheme === "auto") applyTheme("auto");
      });
      return;
    }

    colorSchemeMedia = window.matchMedia("(prefers-color-scheme: dark)");
    const settings = loadSettings();
    applySettings(settings);
    syncControls(settings);
    setupSidebar();
    setupScrollFade();
    setupThemeTabs();
    setupPanels();
    setupNarrate();
    bindControls(settings);

    colorSchemeMedia.addEventListener("change", function () {
      if (settings.colorScheme === "auto") applyTheme("auto");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
