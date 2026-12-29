// 反重力技能面板 · 渲染层入口
// 以 Shadow DOM 覆盖层的形式寄生在 Antigravity 渲染页内：
// 原生 [data-mention-menu] 仍是唯一数据源与选中执行器，本模块只负责展示、快捷选择与偏好编辑。
// 任何异常都必须回到原生竖排菜单，不吞键、不抢焦点、不持久修改宿主 DOM。
import cssText from './styles.css';
import preset from '../../assets/preset-skills.json';
import {
  clonePreferences, deriveViewModel, isUnfilteredSlashToken, filterSkills,
  filterDeckSkills, computeOverflowMetrics,
  defaultIconFor, moveSlot, bindSlot, SLOT_COUNT, VALID_THEMES,
} from './model.js';
import { iconSvg, uiIconSvg, ICON_SET, ICON_ENTRIES } from './icons.js';
import { TooltipController } from './tooltip.js';

const ENGINE_VERSION = "0.1.1";
const HOST_ID = "agy-skill-deck-root";
const PANEL_GAP = 8;
const PAGE_STEP = 190;
const HEARTBEAT_TIMEOUT_MS = 5500;
const PRESET_SKILLS = Object.fromEntries((preset.skills || []).map((skill) => [skill.id, skill]));
const PRESET_DESCRIPTIONS = Object.fromEntries((preset.skills || []).map((skill) => [skill.id, skill.description]));
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function viewFor(catalog, preferences, pluginSources = null) {
  return deriveViewModel({
    catalog,
    preferences,
    presetSkills: PRESET_SKILLS,
    iconNames: ICON_SET,
    presetDescriptions: PRESET_DESCRIPTIONS,
    pluginSources
  });
}
function anchorFor(editor) {
  return editor.closest('[data-testid="agent-input-box"]') || editor.closest("#antigravity.agentSidePanelInputBox") || editor.parentElement || null;
}
function readOptionLabel(option) {
  const raw = option.querySelector('[data-testid="menu-option-label"]')?.textContent?.trim() || (option.getAttribute("aria-label") || "").trim();
  return raw.replace(/[\u200b\ufeff]/g, "").replace(/^\/+/, "").trim();
}
function readOptionDescription(option) {
  return option.querySelector('[data-testid="menu-option-description"]')?.textContent?.trim() || "";
}
function readNativeCatalog(menu) {
  const options = [...menu.querySelectorAll('[role="option"]')].filter((option) => option.closest("[data-mention-menu]") === menu);
  const items = [];
  const seen = /* @__PURE__ */ new Set();
  for (const option of options) {
    const label = readOptionLabel(option);
    if (!label || seen.has(label)) continue;
    seen.add(label);
    items.push({ id: label, name: label, description: readOptionDescription(option) });
  }
  return items;
}
class SkillDeckRuntime {
  constructor(boot) {
    this.boot = boot || {};
    this.prefs = clonePreferences(boot.preferences || {});
    this.pluginSources = boot.pluginSources || { version: "", builtinIds: [], plugins: {}, skillToPlugin: {} };
    this.delayMs = Number(boot.tooltipDelayMs) || 180;
    this.disposed = false;
    this.mode = "idle";
    this.catalog = [];
    this.catalogSignature = "";
    this.viewModel = null;
    this.editor = null;
    this.anchor = null;
    this.menu = null;
    this.hiddenMenu = null;
    this.menuObserver = null;
    this.observedMenu = null;
    this.panel = null;
    this.scroller = null;
    this.openGroupId = null;
    this.popoverEl = null;
    this.editState = null;
    this.editHref = "";
    this.suspendUntil = 0;
    this.lastPing = Date.now();
    this.renderAbort = null;
    this.editAbort = null;
    this.api = null;
    this.syncSoonTimer = null;
    this.imeComposing = false;
    this.failureTimes = [];
    this.breakerOpen = false;
    this.dismissed = false;
    this.abort = new AbortController();
    this.signal = this.abort.signal;
    this.syncInterval = null;
    this.watchdogInterval = null;
    this.tooltip = null;
    this.host = null;
    this.shadow = null;
    this.mount = null;
    this.deckFilter = "all";
    this.kbCardIndex = -1;
    this.dragSlotIndex = -1;
    this.dragOrderKey = null;
    this.toastTimer = null;
    this.toastEl = null;
  }
  start() {
    this.createHost();
    this.bindGlobalEvents();
    this.syncInterval = setInterval(() => this.tick(), 80);
    this.watchdogInterval = setInterval(() => {
      if (!this.disposed && Date.now() - this.lastPing > HEARTBEAT_TIMEOUT_MS) {
        this.dispose("heartbeat-timeout");
      }
    }, 1e3);
    this.api = {
      version: ENGINE_VERSION,
      ping: (seq) => {
        this.lastPing = Date.now();
        return this.status();
      },
      dispose: (reason) => this.dispose(reason || "sidecar-request"),
      applyPreferences: (next) => this.applyPreferences(next),
      applyPluginSources: (next) => this.applyPluginSources(next),
      debug: () => this.debugSnapshot()
    };
    this.tick();
    return this.api;
  }
  createHost() {
    if (this.host?.isConnected) this.host.remove();
    const host = document.createElement("div");
    host.id = HOST_ID;
    host.setAttribute("data-agy-skill-deck-root", "");
    host.setAttribute("data-agy-ext-root", "");
    host.setAttribute("translate", "no");
    host.style.cssText = "display:block;position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483600;background:transparent;color-scheme:light;";
    const shadow = host.attachShadow({ mode: "closed" });
    const style = document.createElement("style");
    style.setAttribute("data-agy-skill-deck-style", "");
    style.textContent = cssText;
    shadow.appendChild(style);
    this.mount = document.createElement("div");
    this.mount.className = "asd-mount";
    shadow.appendChild(this.mount);
    this.host = host;
    this.shadow = shadow;
    this.tooltip = new TooltipController(shadow, { delayMs: this.delayMs });
    this.tooltip.mount();
    (document.body || document.documentElement).appendChild(host);
  }
  bindGlobalEvents() {
    const signal = this.signal;
    window.addEventListener("keydown", this.guard((event) => this.onGlobalKeyDown(event)), { capture: true, signal });
    window.addEventListener("resize", this.guard(() => this.onViewportChange()), { signal, passive: true });
    window.addEventListener("scroll", () => this.tooltip?.hide(), { signal, passive: true, capture: true });
    document.addEventListener("input", this.guard((event) => this.onDocumentInput(event)), { capture: true, signal });
    document.addEventListener("compositionstart", () => {
      this.imeComposing = true;
    }, { capture: true, signal });
    document.addEventListener("compositionend", () => {
      this.imeComposing = false;
    }, { capture: true, signal });
    document.addEventListener("pointerdown", this.guard((event) => this.onDocumentPointerDown(event)), { capture: true, signal });
    document.addEventListener("focusin", this.guard((event) => this.onDocumentFocusIn(event)), { capture: true, signal });
    window.addEventListener("pagehide", () => this.dispose("pagehide"), { signal });
    window.addEventListener("beforeunload", () => this.dispose("beforeunload"), { signal });
    this.shadow.addEventListener("click", this.guard((event) => this.onShadowClick(event)), { signal });
    this.shadow.addEventListener("change", this.guard((event) => this.onShadowChange(event)), { signal });
    this.shadow.addEventListener("pointerover", this.guard((event) => this.onShadowPointerOver(event)), { signal });
    this.shadow.addEventListener("pointerout", this.guard((event) => this.onShadowPointerOut(event)), { signal });
    this.shadow.addEventListener("pointerdown", (event) => this.onPanelPointerDown(event), { signal });
    this.shadow.addEventListener("mousedown", (event) => this.onPanelMouseDown(event), { signal });
    this.shadow.addEventListener("dragstart", this.guard((event) => this.onSlotDragStart(event)), { signal });
    this.shadow.addEventListener("dragover", this.guard((event) => this.onSlotDragOver(event)), { signal });
    this.shadow.addEventListener("dragleave", this.guard((event) => this.onSlotDragLeave(event)), { signal });
    this.shadow.addEventListener("drop", this.guard((event) => this.onSlotDrop(event)), { signal });
    this.shadow.addEventListener("dragend", () => this.clearSlotDrag(), { signal });
  }
  resolveTheme(mode = this.prefs?.theme) {
    if (mode === "dark" || mode === "light") return mode;
    try {
      const parseRgb = (str) => {
        const m = String(str || "").match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/i);
        if (!m) return null;
        const a = m[4] === void 0 ? 1 : Number(m[4]);
        if (a <= 0.05) return null;
        return [Number(m[1]), Number(m[2]), Number(m[3])];
      };
      for (const el of [document.body, document.documentElement]) {
        const rgb = el ? parseRgb(getComputedStyle(el).backgroundColor) : null;
        if (rgb) {
          const lum = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
          return lum < 0.5 ? "dark" : "light";
        }
      }
      if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) return "dark";
    } catch {
    }
    return "light";
  }
  applyTheme(mode = this.prefs?.theme) {
    const resolved = this.resolveTheme(mode);
    if (this.host) this.host.style.colorScheme = resolved;
    if (this.panel) this.panel.dataset.theme = resolved;
    if (this.toastEl) this.toastEl.dataset.theme = resolved;
    if (this.popoverEl) this.popoverEl.dataset.theme = resolved;
    this.tooltip?.setTheme(resolved);
    return resolved;
  }
  showToast(text) {
    if (!this.shadow || !text) return;
    if (!this.toastEl) {
      const el = document.createElement("div");
      el.className = "asd-toast";
      el.setAttribute("role", "status");
      this.shadow.appendChild(el);
      this.toastEl = el;
    }
    this.toastEl.textContent = text;
    this.toastEl.dataset.theme = this.resolveTheme(this.prefs?.theme);
    this.toastEl.hidden = false;
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toastTimer = null;
      if (this.toastEl) this.toastEl.hidden = true;
    }, 1800);
  }
  /** 任何事件处理器抛错都统一回到原生菜单，避免半挂载状态吞键。 */
  guard(handler) {
    return (event) => {
      if (this.disposed) return void 0;
      try {
        return handler(event);
      } catch (error) {
        this.failOpen(error);
        return void 0;
      }
    };
  }
  // -------------------------------------------------------------------------
  // 指针/键盘闸门：只放行编辑输入框，其余区域阻止焦点离开宿主输入框。
  // -------------------------------------------------------------------------
  isEditableTarget(event) {
    const path = typeof event.composedPath === "function" ? event.composedPath() : [];
    const target = path[0] || event.target;
    return Boolean(target && typeof target.closest === "function" && target.closest('input, textarea, select, [contenteditable="true"]'));
  }
  onPanelPointerDown(event) {
    if (this.disposed || this.mode === "idle") return;
    if (this.isEditableTarget(event)) return;
    event.stopPropagation();
  }
  onPanelMouseDown(event) {
    if (this.disposed || this.mode === "idle") return;
    if (this.isEditableTarget(event)) return;
    event.preventDefault();
    event.stopPropagation();
  }
  onDocumentPointerDown(event) {
    if (this.disposed) return;
    const path = typeof event.composedPath === "function" ? event.composedPath() : [];
    if (path.includes(this.host)) return;
    if (this.mode === "idle") {
      if (this.dismissed) {
        const editor = document.querySelector('[contenteditable="true"][role="combobox"]');
        const target = event.target;
        if (editor && target && (target === editor || editor.contains(target))) {
          this.dismissed = false;
          this.scheduleSyncSoon();
        }
      }
      return;
    }
    if (this.mode === "edit") {
      this.dismissed = true;
      this.dismissNativeTypeahead();
      this.exitEdit({ focus: false, reason: "outside-pointer" });
      this.scheduleSyncSoon();
      return;
    }
    this.dismissed = true;
    this.dismissNativeTypeahead();
    this.leaveToIdle();
    this.scheduleSyncSoon();
  }
  /**
   * 通过原生输入框的 Escape 处理器收起原生 typeahead。
   * 仅在“点击面板外”时使用；正常键盘 Esc 由宿主自行处理，不经过这里。
   */
  dismissNativeTypeahead() {
    const editor = this.editor;
    if (!editor || !editor.isConnected) return false;
    try {
      if (document.activeElement !== editor) editor.focus({ preventScroll: true });
      const escape = new KeyboardEvent("keydown", {
        key: "Escape",
        code: "Escape",
        keyCode: 27,
        which: 27,
        bubbles: true,
        cancelable: true
      });
      editor.dispatchEvent(escape);
      return escape.defaultPrevented;
    } catch {
      return false;
    }
  }
  onDocumentInput(event) {
    if (this.disposed || this.mode === "edit") return;
    const path = typeof event.composedPath === "function" ? event.composedPath() : [];
    if (path.includes(this.host)) return;
    if (this.dismissed) this.dismissed = false;
    this.scheduleSyncSoon();
  }
  onDocumentFocusIn() {
    if (!this.disposed && this.dismissed) this.scheduleSyncSoon();
  }
  scheduleSyncSoon() {
    if (this.disposed || this.syncSoonTimer) return;
    this.syncSoonTimer = setTimeout(() => {
      this.syncSoonTimer = null;
      this.tick();
    }, 0);
  }
  onViewportChange() {
    if (this.disposed) return;
    if (this.mode === "deck" || this.mode === "edit") {
      this.positionPanel();
      this.updateOverflow();
      if (this.openGroupId && this.popoverEl) this.positionGroupPopover();
    }
  }
  onGlobalKeyDown(event) {
    if (this.disposed) return;
    if (this.mode === "idle" && this.dismissed && !["Shift", "Control", "Alt", "Meta"].includes(event.key)) {
      this.dismissed = false;
      this.scheduleSyncSoon();
    }
    if (this.mode === "edit") {
      if (event.key === "Escape" && !event.isComposing && event.keyCode !== 229) {
        event.preventDefault();
        event.stopImmediatePropagation();
        event.stopPropagation();
        this.exitEdit({ focus: true, reason: "escape" });
      }
      return;
    }
    if (this.mode !== "deck" || !this.panel) return;
    if (event.key === "Escape" && this.openGroupId && !event.isComposing && event.keyCode !== 229) {
      event.preventDefault();
      event.stopImmediatePropagation();
      event.stopPropagation();
      this.closeGroupPopover();
      return;
    }
    if (event.defaultPrevented) return;
    if (event.isComposing || event.keyCode === 229 || this.imeComposing) return;
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    const key = typeof event.key === "string" ? event.key : "";
    if (key === "ArrowRight" || key === "ArrowLeft") {
      if (this.openGroupId) this.closeGroupPopover();
      const cards = [...this.panel.querySelectorAll(".asd-deck .asd-card") || []];
      if (!cards.length) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      event.stopPropagation();
      const delta = key === "ArrowRight" ? 1 : -1;
      const next = this.kbCardIndex < 0 ? delta > 0 ? 0 : cards.length - 1 : (this.kbCardIndex + delta + cards.length) % cards.length;
      this.setKbCardIndex(next);
      return;
    }
    if (key === "Enter" && this.kbCardIndex >= 0) {
      const cards = [...this.panel.querySelectorAll(".asd-deck .asd-card") || []];
      const active = cards[this.kbCardIndex];
      if (active?.dataset?.kind === "group" && active.dataset.groupId) {
        event.preventDefault();
        event.stopImmediatePropagation();
        event.stopPropagation();
        this.openGroupPopover(active.dataset.groupId, active);
        return;
      }
      if (active?.dataset?.skillId) {
        event.preventDefault();
        event.stopImmediatePropagation();
        event.stopPropagation();
        this.chooseSkill(active.dataset.skillId);
        return;
      }
    }
    if (!/^[1-9]$/.test(key)) return;
    const code = event.code || "";
    if (code && !/^(Digit|Numpad)[1-9]$/.test(code)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    event.stopPropagation();
    this.handleSlotKey(Number(key) - 1);
  }
  setKbCardIndex(index) {
    if (!this.panel) return;
    const cards = [...this.panel.querySelectorAll(".asd-deck .asd-card")];
    for (const card of cards) card.classList.remove("is-kb-active");
    if (index < 0 || index >= cards.length) {
      this.kbCardIndex = -1;
      return;
    }
    this.kbCardIndex = index;
    const target = cards[index];
    target.classList.add("is-kb-active");
    try {
      target.scrollIntoView({ block: "nearest", inline: "nearest" });
    } catch {
    }
    if (target.dataset.kind === "group" && target.dataset.groupId) {
      const group = this.viewModel?.groupsById?.get(target.dataset.groupId);
      if (group) this.tooltip?.show(target, this.groupTooltipData(group), this.groupTooltipMeta(group));
      return;
    }
    const skill = this.viewModel?.byId.get(target.dataset.skillId);
    if (skill) this.tooltip?.show(target, skill, this.tooltipMetaFor(skill.id));
  }
  handleSlotKey(index) {
    const skill = this.viewModel?.slots?.[index];
    if (!skill) {
      const boundId = this.prefs?.quickSlots?.[index] || "";
      if (boundId) {
        this.nudgeSlotChip(`.asd-chip-unavailable[data-slot-index="${index}"]`);
        this.showToast(`/${boundId} 当前对话状态暂不可用`);
        return;
      }
      this.nudgeEmptySlot(index);
      return;
    }
    this.chooseSkill(skill.id);
  }
  nudgeEmptySlot(index) {
    this.nudgeSlotChip(`.asd-chip-empty[data-slot-index="${index}"]`);
  }
  nudgeSlotChip(selector) {
    const chip = this.shadow?.querySelector(selector);
    if (!chip || typeof chip.animate !== "function") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    chip.animate(
      [{ transform: "translateY(0)" }, { transform: "translateY(-1px)" }, { transform: "translateY(0)" }],
      { duration: 180, easing: "ease" }
    );
  }
  // -------------------------------------------------------------------------
  // 原生菜单探测与覆盖生命周期
  // -------------------------------------------------------------------------
  readTextBeforeCaret(editor) {
    try {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        const range = sel.getRangeAt(0);
        if (editor.contains(range.endContainer)) {
          let node = range.endContainer.nodeType === 1 ? range.endContainer : range.endContainer.parentElement;
          let block = editor;
          while (node && node !== editor) {
            const display = getComputedStyle(node).display;
            if (display === "block" || display === "flex" || display === "list-item") {
              block = node;
              break;
            }
            node = node.parentElement;
          }
          const prefix = range.cloneRange();
          prefix.selectNodeContents(block);
          prefix.setEnd(range.endContainer, range.endOffset);
          return String(prefix.toString() ?? "").replace(/\r\n?/g, "\n");
        }
      }
    } catch {
    }
    return String(editor.innerText ?? editor.textContent ?? "").replace(/\r\n?/g, "\n");
  }
  readNativeContext() {
    const editors = [...document.querySelectorAll('[contenteditable="true"][role="combobox"]')].filter((el) => !this.host?.contains(el) && this.isElementLaidOut(el));
    if (!editors.length) return null;
    let chosen = null;
    let box = null;
    let menu = null;
    for (const editor of editors) {
      const candidateBox = anchorFor(editor);
      const candidateMenus = [...document.querySelectorAll('[data-mention-menu][role="listbox"]')].filter((el) => {
        if (!el.isConnected || !this.isElementLaidOut(el)) return false;
        if (getComputedStyle(el).display === "none") return false;
        if (!candidateBox) return true;
        return el === candidateBox || candidateBox.contains(el) || el.contains(candidateBox);
      });
      if (candidateMenus.length) {
        chosen = editor;
        box = candidateBox;
        menu = candidateMenus[0];
        break;
      }
    }
    if (!menu || !box || !chosen) return null;
    const text = this.readTextBeforeCaret(chosen);
    return { editor: chosen, anchor: box, menu, text };
  }
  isElementLaidOut(element) {
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }
  observeNativeMenu(menu) {
    if (this.observedMenu === menu) return;
    this.disconnectMenuObserver();
    if (!menu || typeof MutationObserver !== "function") return;
    this.observedMenu = menu;
    this.menuObserver = new MutationObserver(() => {
      if (!this.disposed && this.mode === "deck") this.scheduleSyncSoon();
    });
    try {
      this.menuObserver.observe(menu, { childList: true, subtree: true });
    } catch {
      this.disconnectMenuObserver();
    }
  }
  disconnectMenuObserver() {
    if (this.menuObserver) {
      try {
        this.menuObserver.disconnect();
      } catch {
      }
      this.menuObserver = null;
    }
    this.observedMenu = null;
  }
  hideNativeMenu(menu) {
    if (this.hiddenMenu?.element === menu) return;
    this.restoreNativeMenu();
    this.hiddenMenu = {
      element: menu,
      visibility: menu.style.getPropertyValue("visibility"),
      priority: menu.style.getPropertyPriority("visibility")
    };
    menu.style.setProperty("visibility", "hidden", "important");
  }
  restoreNativeMenu() {
    const hidden = this.hiddenMenu;
    this.hiddenMenu = null;
    if (!hidden?.element) return;
    try {
      if (hidden.visibility) hidden.element.style.setProperty("visibility", hidden.visibility, hidden.priority);
      else hidden.element.style.removeProperty("visibility");
    } catch {
    }
  }
  tick() {
    if (this.disposed) return;
    try {
      if (this.host && !this.host.isConnected && document.body) document.body.appendChild(this.host);
      if (this.mode === "edit") {
        if (!this.editor?.isConnected || location.href !== this.editHref) {
          this.exitEdit({ focus: false, reason: "context-changed" });
          return;
        }
        this.positionPanel();
        return;
      }
      this.sync();
    } catch (error) {
      this.failOpen(error);
    }
  }
  sync() {
    if (this.disposed || this.mode === "edit") return;
    if (this.dismissed) {
      const ctx2 = this.readNativeContext();
      if (ctx2 && isUnfilteredSlashToken(ctx2.text)) {
        this.hideNativeMenu(ctx2.menu);
        this.dismissNativeTypeahead();
      } else {
        this.restoreNativeMenu();
      }
      return;
    }
    if (this.breakerOpen) return;
    if (Date.now() < this.suspendUntil) return;
    const ctx = this.readNativeContext();
    if (!ctx || !isUnfilteredSlashToken(ctx.text)) {
      this.leaveToIdle();
      return;
    }
    const items = readNativeCatalog(ctx.menu);
    if (!items.length) {
      this.leaveToIdle();
      return;
    }
    const signature = JSON.stringify(items);
    if (this.mode !== "deck" || !this.panel) {
      this.editor = ctx.editor;
      this.anchor = ctx.anchor;
      this.menu = ctx.menu;
      this.catalog = items;
      this.catalogSignature = signature;
      this.mode = "deck";
      this.tooltip.hide();
      this.hideNativeMenu(ctx.menu);
      this.observeNativeMenu(ctx.menu);
      this.renderDeck();
      return;
    }
    this.editor = ctx.editor;
    this.anchor = ctx.anchor;
    this.menu = ctx.menu;
    this.hideNativeMenu(ctx.menu);
    this.observeNativeMenu(ctx.menu);
    if (signature !== this.catalogSignature) {
      this.catalog = items;
      this.catalogSignature = signature;
      this.renderDeck();
      return;
    }
    this.positionPanel();
  }
  /** 收掉自定义层并恢复原生菜单可见性。返回是否真的从可见状态收起。 */
  leaveToIdle() {
    if (this.mode === "edit") return false;
    const wasActive = this.mode === "deck" || Boolean(this.hiddenMenu) || Boolean(this.mount?.firstChild) || Boolean(this.popoverEl);
    if (!wasActive) return false;
    this.mode = "idle";
    this.closeGroupPopover();
    this.disconnectMenuObserver();
    this.tooltip.hide();
    this.renderAbort?.abort();
    this.renderAbort = null;
    this.restoreNativeMenu();
    this.panel = null;
    this.scroller = null;
    this.viewModel = null;
    this.editor = null;
    this.anchor = null;
    this.menu = null;
    if (this.mount) this.mount.innerHTML = "";
    return true;
  }
  failOpen(error) {
    if (this.disposed) return;
    try {
      console.warn("[agy-skill-deck] 已退回原生菜单:", error?.message || error);
    } catch {
    }
    const now = Date.now();
    this.failureTimes = this.failureTimes.filter((at) => now - at < 3e4);
    this.failureTimes.push(now);
    if (this.failureTimes.length >= 3) {
      this.breakerOpen = true;
      try {
        console.warn("[agy-skill-deck] 适配层连续失败，已停用自定义面板直到重新加载；原生菜单不受影响");
      } catch {
      }
    }
    this.suspendUntil = Date.now() + 2e3;
    this.tooltip?.hide();
    const wasEdit = this.mode === "edit";
    this.editAbort?.abort();
    this.editAbort = null;
    this.editState = null;
    if (this.mode === "edit") this.mode = "idle";
    this.leaveToIdle();
    if (wasEdit) this.focusEditor();
  }
  // -------------------------------------------------------------------------
  // 浏览视图渲染
  // -------------------------------------------------------------------------
  positionPanel() {
    if (!this.panel || !this.panel.isConnected) return;
    const anchor = this.anchor || (this.editor ? anchorFor(this.editor) : null);
    if (!anchor) return;
    const rect = anchor.getBoundingClientRect();
    const width = this.panel.offsetWidth;
    const height = this.panel.offsetHeight;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    let left = Math.round(rect.left + (rect.width - width) / 2);
    left = Math.max(8, Math.min(left, viewportWidth - width - 8));
    let top = Math.round(rect.top - PANEL_GAP - height);
    if (top < 8) top = 8;
    if (top + height > viewportHeight - 8) top = Math.max(8, viewportHeight - height - 8);
    this.panel.style.left = `${left}px`;
    this.panel.style.top = `${top}px`;
  }
  renderDeck() {
    this.renderAbort?.abort();
    this.renderAbort = new AbortController();
    this.kbCardIndex = -1;
    const prevOpenGroup = this.openGroupId;
    this.closeGroupPopover();
    const vm = viewFor(this.catalog, this.prefs, this.pluginSources);
    this.viewModel = vm;
    const recentList = filterDeckSkills(vm.bottom, "recent", this.prefs.usage);
    const pinnedList = filterDeckSkills(vm.bottom, "pinned", this.prefs.usage);
    if (this.deckFilter === "recent" && !recentList.length) this.deckFilter = "all";
    if (this.deckFilter === "pinned" && !pinnedList.length) this.deckFilter = "all";
    const slotsHtml = vm.slots.map((skill, index) => {
      if (skill) {
        const iconName = ICON_SET.has(skill.icon) ? skill.icon : "sparkles";
        return `<div class="asd-slot-wrap" data-slot-wrap="${index}"><button type="button" class="asd-chip" data-kind="quick" data-slot-index="${index}" data-skill-id="${esc(skill.id)}" data-asd-tooltip="1" aria-label="${esc(`槽位 ${index + 1}：${skill.name}`)}"><span class="asd-chip-icon">${iconSvg(iconName, 14)}</span><span class="asd-chip-label">${esc(skill.name)}</span></button><span class="asd-slot-number" aria-hidden="true">${index + 1}</span></div>`;
      }
      const boundId = this.prefs?.quickSlots?.[index] || "";
      if (boundId) {
        const ovIcon = this.prefs?.iconOverrides?.[boundId];
        const iconName = ovIcon && ICON_SET.has(ovIcon) ? ovIcon : defaultIconFor(boundId, { presetSkills: PRESET_SKILLS, iconNames: ICON_SET });
        return `<div class="asd-slot-wrap" data-slot-wrap="${index}"><button type="button" class="asd-chip asd-chip-unavailable" data-kind="quick-unavailable" data-slot-index="${index}" data-skill-id="${esc(boundId)}" data-asd-tooltip="1" aria-label="${esc(`槽位 ${index + 1}：${boundId}（当前暂不可用）`)}"><span class="asd-chip-icon">${iconSvg(iconName, 14)}</span><span class="asd-chip-label">${esc(boundId)}</span></button><span class="asd-slot-number" aria-hidden="true">${index + 1}</span></div>`;
      }
      return `<div class="asd-slot-wrap" data-slot-wrap="${index}"><button type="button" class="asd-chip asd-chip-empty" data-kind="quick-empty" data-slot-index="${index}" aria-label="${esc(`空槽位 ${index + 1}，点击编辑绑定`)}"><span class="asd-chip-plus">${uiIconSvg("plus", 12)}</span></button><span class="asd-slot-number" aria-hidden="true">${index + 1}</span></div>`;
    }).join("");
    let cardsHtml = "";
    if (this.deckFilter === "all") {
      cardsHtml = vm.deckItems.map((item) => {
        if (item.type === "group") {
          const group = item.group;
          const iconName = ICON_SET.has(group.icon) ? group.icon : "layers";
          return `<button type="button" class="asd-card asd-card-group" data-kind="group" data-group-id="${esc(group.id)}" data-asd-tooltip="1" aria-haspopup="dialog" aria-expanded="false" aria-label="${esc(`${group.name}（${group.skills.length} 项）`)}"><span class="asd-card-badge">${group.skills.length}</span><span class="asd-card-icon">${iconSvg(iconName, 19)}</span><span class="asd-card-name">${esc(group.name)}</span></button>`;
        }
        const skill = item.skill;
        const iconName = ICON_SET.has(skill.icon) ? skill.icon : "sparkles";
        return `<button type="button" class="asd-card" data-kind="card" data-skill-id="${esc(skill.id)}" data-asd-tooltip="1" aria-label="${esc(`${skill.name}${skill.description ? "：" + skill.description : ""}`)}"><span class="asd-card-icon">${iconSvg(iconName, 19)}</span><span class="asd-card-name">${esc(skill.name)}</span></button>`;
      }).join("");
    } else {
      const deckSkills = this.deckFilter === "recent" ? recentList : pinnedList;
      cardsHtml = deckSkills.map((skill) => {
        const iconName = ICON_SET.has(skill.icon) ? skill.icon : "sparkles";
        return `<button type="button" class="asd-card" data-kind="card" data-skill-id="${esc(skill.id)}" data-asd-tooltip="1" aria-label="${esc(`${skill.name}${skill.description ? "：" + skill.description : ""}`)}"><span class="asd-card-icon">${iconSvg(iconName, 19)}</span><span class="asd-card-name">${esc(skill.name)}</span></button>`;
      }).join("");
    }
    const showTabs = recentList.length > 0 || pinnedList.length > 0;
    const tabsHtml = showTabs ? `<div class="asd-deck-tabs" role="tablist" aria-label="筛选横滑区"><button type="button" role="tab" class="asd-tab-btn${this.deckFilter === "all" ? " is-active" : ""}" data-action="deck-filter" data-filter="all" aria-selected="${this.deckFilter === "all"}">全部</button><button type="button" role="tab" class="asd-tab-btn${this.deckFilter === "recent" ? " is-active" : ""}" data-action="deck-filter" data-filter="recent" aria-selected="${this.deckFilter === "recent"}"${recentList.length ? "" : " disabled"}>最近</button><button type="button" role="tab" class="asd-tab-btn${this.deckFilter === "pinned" ? " is-active" : ""}" data-action="deck-filter" data-filter="pinned" aria-selected="${this.deckFilter === "pinned"}"${pinnedList.length ? "" : " disabled"}>置顶</button></div>` : "";
    this.mount.innerHTML = `<section class="asd-panel asd-panel-deck" role="dialog" aria-label="Skill 图块选择面板"><header class="asd-header"><div class="asd-header-left"><button type="button" class="asd-edit-btn" data-action="edit"><span class="asd-btn-icon">${uiIconSvg("pencil", 14)}</span><span>skill编辑</span></button>` + tabsHtml + `</div><span class="asd-hint">1–9 快捷输入 · ←/→ 浏览</span></header><div class="asd-divider" role="separator"></div><div class="asd-slots-region" data-asd-scroll-region="slots"><div class="asd-scroll-clip"><div class="asd-slots" data-asd-scroller role="group" aria-label="快捷槽位">${slotsHtml}</div><button type="button" class="asd-fade asd-fade-left" data-action="page-left" aria-label="向左滚动快捷槽位" hidden><span class="asd-fade-icon">${uiIconSvg("chevron-left", 14)}</span></button><button type="button" class="asd-fade asd-fade-right" data-action="page-right" aria-label="向右滚动快捷槽位" hidden><span class="asd-fade-icon">${uiIconSvg("chevron-right", 14)}</span></button></div><div class="asd-scrollbar" data-asd-scrollbar aria-hidden="true" hidden><div class="asd-scroll-thumb" data-asd-thumb></div></div></div><div class="asd-divider" role="separator"></div><div class="asd-deck" data-asd-scroll-region="deck"><div class="asd-scroll-clip"><div class="asd-scroller" data-asd-scroller role="group" aria-label="其他 Skill">${cardsHtml || '<div class="asd-deck-empty">其余 Skill 将在这里出现</div>'}</div><button type="button" class="asd-fade asd-fade-left" data-action="page-left" aria-label="向左翻页" hidden><span class="asd-fade-icon">${uiIconSvg("chevron-left", 14)}</span></button><button type="button" class="asd-fade asd-fade-right" data-action="page-right" aria-label="向右翻页" hidden><span class="asd-fade-icon">${uiIconSvg("chevron-right", 14)}</span></button></div><div class="asd-scrollbar" data-asd-scrollbar aria-hidden="true" hidden><div class="asd-scroll-thumb" data-asd-thumb></div></div></div></section>`;
    this.panel = this.shadow.querySelector(".asd-panel");
    this.applyTheme();
    this.scroller = this.panel.querySelector(".asd-deck [data-asd-scroller]");
    for (const region of this.panel.querySelectorAll("[data-asd-scroll-region]")) {
      this.bindHorizontalScroller(region, this.renderAbort.signal);
    }
    this.tooltip.hide();
    this.positionPanel();
    this.updateOverflow();
    if (this.deckFilter === "all" && prevOpenGroup && vm.groupsById.has(prevOpenGroup)) {
      const card = this.panel.querySelector(`.asd-card-group[data-group-id="${prevOpenGroup.replace(/"/g, '\\"')}"]`);
      if (card) this.openGroupPopover(prevOpenGroup, card);
    }
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => {
        if (!this.disposed && this.mode === "deck" && this.panel) {
          this.positionPanel();
          this.updateOverflow();
          if (this.openGroupId && this.popoverEl) this.positionGroupPopover();
        }
      });
    }
  }
  groupTooltipData(group) {
    const names = (group.skills || []).slice(0, 5).map((s) => s.name);
    const more = (group.skills || []).length > 5 ? ` 等 ${group.skills.length} 项` : "";
    return {
      name: group.name,
      description: names.length ? `包含：${names.join("、")}${more}` : "暂无可见 Skill"
    };
  }
  groupTooltipMeta(group) {
    return `${group.kind === "plugin" ? "插件组" : "自定义组"} · ${(group.skills || []).length} 项`;
  }
  openGroupPopover(groupId, anchorCard) {
    const group = this.viewModel?.groupsById?.get(groupId);
    if (!group || !this.shadow || !anchorCard) return;
    if (this.openGroupId === groupId && this.popoverEl) {
      this.closeGroupPopover();
      return;
    }
    this.closeGroupPopover();
    this.tooltip?.hide();
    const iconName = ICON_SET.has(group.icon) ? group.icon : "layers";
    const itemsHtml = group.skills.map((skill) => {
      const sIcon = ICON_SET.has(skill.icon) ? skill.icon : "sparkles";
      return `<button type="button" class="asd-group-item" data-kind="group-skill" data-skill-id="${esc(skill.id)}" data-asd-tooltip="1" aria-label="${esc(`${skill.name}${skill.description ? "：" + skill.description : ""}`)}"><span class="asd-group-item-icon">${iconSvg(sIcon, 15)}</span><span class="asd-group-item-name">${esc(skill.name)}</span></button>`;
    }).join("");
    const pop = document.createElement("div");
    pop.className = "asd-group-popover";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", group.name);
    pop.dataset.groupId = groupId;
    pop.dataset.theme = this.resolveTheme(this.prefs?.theme);
    pop.innerHTML = `<div class="asd-group-popover-head"><span class="asd-group-popover-icon">${iconSvg(iconName, 15)}</span><span class="asd-group-popover-title">${esc(group.name)}</span><span class="asd-group-popover-count">${group.skills.length}</span><button type="button" class="asd-group-popover-close" data-action="close-group-popover" aria-label="关闭分组">${uiIconSvg("close", 13)}</button></div><div class="asd-group-grid" role="group" aria-label="${esc(group.name)} 内的 Skill">${itemsHtml}</div>`;
    this.shadow.appendChild(pop);
    this.popoverEl = pop;
    this.openGroupId = groupId;
    this.popoverAnchor = anchorCard;
    anchorCard.classList.add("is-popover-open");
    anchorCard.setAttribute("aria-expanded", "true");
    this.positionGroupPopover();
  }
  positionGroupPopover() {
    const pop = this.popoverEl;
    const anchor = this.popoverAnchor;
    if (!pop || !anchor || !anchor.isConnected) return;
    const rect = anchor.getBoundingClientRect();
    const margin = 8;
    const gap = 8;
    const width = pop.offsetWidth || 344;
    const height = pop.offsetHeight || 160;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let left = Math.round(rect.left + (rect.width - width) / 2);
    left = Math.max(margin, Math.min(left, vw - width - margin));
    let top = Math.round(rect.top - gap - height);
    if (top < margin) {
      const below = Math.round(rect.bottom + gap);
      top = below + height <= vh - margin ? below : Math.max(margin, vh - height - margin);
    }
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
  }
  closeGroupPopover() {
    if (this.popoverAnchor) {
      try {
        this.popoverAnchor.classList.remove("is-popover-open");
        this.popoverAnchor.setAttribute("aria-expanded", "false");
      } catch {
      }
      this.popoverAnchor = null;
    }
    if (this.popoverEl) {
      try {
        this.popoverEl.remove();
      } catch {
      }
      this.popoverEl = null;
    }
    this.openGroupId = null;
    this.tooltip?.hide();
  }
  bindHorizontalScroller(region, signal) {
    const scroller = region?.querySelector("[data-asd-scroller]");
    if (!scroller) return;
    scroller.addEventListener("scroll", () => {
      this.tooltip.hide();
      if (this.openGroupId && region.dataset.asdScrollRegion === "deck") this.closeGroupPopover();
      this.updateRegionOverflow(region);
    }, { signal, passive: true });
    scroller.addEventListener("wheel", (event) => this.onRegionWheel(event, scroller), { signal, passive: false });
  }
  updateOverflow() {
    if (!this.panel || !this.panel.isConnected) return;
    for (const region of this.panel.querySelectorAll("[data-asd-scroll-region]")) {
      this.updateRegionOverflow(region);
    }
  }
  updateRegionOverflow(region) {
    if (!region || !region.isConnected) return;
    const scroller = region.querySelector("[data-asd-scroller]");
    if (!scroller || !scroller.isConnected) return;
    const leftFade = region.querySelector(".asd-fade-left");
    const rightFade = region.querySelector(".asd-fade-right");
    const track = region.querySelector("[data-asd-scrollbar]");
    const thumb = region.querySelector("[data-asd-thumb]");
    const metrics = computeOverflowMetrics({
      scrollLeft: scroller.scrollLeft,
      clientWidth: scroller.clientWidth,
      scrollWidth: scroller.scrollWidth,
      trackWidth: track ? track.clientWidth : 0
    });
    if (leftFade) leftFade.hidden = !metrics.showLeft;
    if (rightFade) rightFade.hidden = !metrics.showRight;
    if (track) track.hidden = !metrics.hasOverflow;
    if (track && thumb && metrics.hasOverflow) {
      thumb.style.width = `${metrics.thumbWidth}px`;
      thumb.style.transform = `translateX(${metrics.thumbOffset}px)`;
    }
  }
  onRegionWheel(event, scroller) {
    if (!scroller || scroller.scrollWidth <= scroller.clientWidth + 1) return;
    if (!event.deltaY) return;
    event.preventDefault();
    this.tooltip.hide();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? scroller.clientWidth : 1;
    scroller.scrollLeft += event.deltaY * unit;
  }
  pageRegion(region, direction) {
    const scroller = region?.querySelector("[data-asd-scroller]") || this.scroller;
    if (!scroller) return;
    this.tooltip.hide();
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollBy({ left: direction * PAGE_STEP, behavior: reduce ? "auto" : "smooth" });
  }
  findOption(menu, skillId) {
    if (!menu) return null;
    return [...menu.querySelectorAll('[role="option"]')].find((option) => readOptionLabel(option) === skillId) || null;
  }
  /**
   * 真实选中：对原生菜单中对应条目的内层行派发一个 click。
   * 原生 React 处理器自己会把 "/" 替换为真正的命令芯片（data-lexical-decorator / data-uri），
   * 本插件从不向输入框写入纯文本，也不模拟键盘输入。
   */
  chooseSkill(skillId) {
    if (this.mode !== "deck") return;
    const option = this.findOption(this.menu, skillId);
    if (!option) {
      this.failOpen(new Error(`原生菜单中找不到条目 ${skillId}`));
      return;
    }
    this.tooltip.hide();
    try {
      (option.firstElementChild || option).click();
    } catch (error) {
      this.failOpen(error);
      return;
    }
    this.recordUsage(skillId);
    this.leaveToIdle();
    this.scheduleSyncSoon();
  }
  recordUsage(skillId) {
    if (!skillId || !this.boot?.port || !this.boot?.token) return;
    const next = clonePreferences(this.prefs);
    const prev = next.usage[skillId] || { count: 0, lastUsedAt: 0 };
    next.usage[skillId] = { count: prev.count + 1, lastUsedAt: Date.now() };
    this.prefs = next;
    fetch(`http://127.0.0.1:${this.boot.port}/preferences`, {
      method: "POST",
      mode: "cors",
      cache: "no-store",
      headers: {
        "content-type": "application/json",
        "x-agy-skill-deck-token": String(this.boot.token || "")
      },
      body: JSON.stringify({ preferences: next })
    }).catch(() => {
    });
  }
  tooltipMetaFor(skillId) {
    const parts = [];
    const slotIndex = this.prefs?.quickSlots?.indexOf(skillId) ?? -1;
    if (slotIndex >= 0) parts.push(`键 ${slotIndex + 1}`);
    const uses = Number(this.prefs?.usage?.[skillId]?.count) || 0;
    if (uses > 0) parts.push(`${uses} 次`);
    return parts.join(" · ");
  }
  findTooltipTile(node) {
    return node && typeof node.closest === "function" ? node.closest("[data-asd-tooltip]") : null;
  }
  onShadowPointerOver(event) {
    if (this.disposed || this.mode !== "deck") return;
    const tile = this.findTooltipTile(event.target);
    if (!tile) return;
    const kind = tile.dataset.kind;
    if (kind === "group") {
      const group = this.viewModel?.groupsById?.get(tile.dataset.groupId);
      if (group) this.tooltip.request(tile, this.groupTooltipData(group), this.groupTooltipMeta(group));
      return;
    }
    if (kind === "quick-unavailable") {
      const skillId = tile.dataset.skillId || "";
      const idx = Number(tile.dataset.slotIndex);
      this.tooltip.request(
        tile,
        { name: skillId, description: "当前对话状态暂不可用（宿主原生菜单未提供）" },
        `键 ${idx + 1} · 暂不可用`
      );
      return;
    }
    const skill = this.viewModel?.byId.get(tile.dataset.skillId);
    if (skill) this.tooltip.request(tile, skill, this.tooltipMetaFor(skill.id));
  }
  onShadowPointerOut(event) {
    if (this.mode !== "deck") return;
    const tile = this.findTooltipTile(event.target);
    if (!tile) return;
    const related = event.relatedTarget;
    if (related && typeof tile.contains === "function" && tile.contains(related)) return;
    this.tooltip.hide();
  }
  onShadowClick(event) {
    if (this.disposed) return;
    const target = event.target;
    if (!target || typeof target.closest !== "function") return;
    const actionElement = target.closest("[data-action]");
    if (this.mode === "deck") {
      if (actionElement) {
        const action = actionElement.dataset.action;
        if (action === "close-group-popover") {
          this.closeGroupPopover();
          return;
        }
        if (action === "edit") {
          this.enterEdit();
          return;
        }
        if (action === "deck-filter") {
          const mode = actionElement.dataset.filter || "all";
          if (mode !== this.deckFilter) {
            this.deckFilter = mode;
            this.renderDeck();
          }
          return;
        }
        if (action === "page-left") {
          this.closeGroupPopover();
          this.pageRegion(actionElement.closest("[data-asd-scroll-region]"), -1);
          return;
        }
        if (action === "page-right") {
          this.closeGroupPopover();
          this.pageRegion(actionElement.closest("[data-asd-scroll-region]"), 1);
          return;
        }
      }
      const groupSkill = target.closest('[data-kind="group-skill"]');
      if (groupSkill && groupSkill.dataset.skillId) {
        this.chooseSkill(groupSkill.dataset.skillId);
        return;
      }
      const groupCard = target.closest('[data-kind="group"]');
      if (groupCard && groupCard.dataset.groupId) {
        this.openGroupPopover(groupCard.dataset.groupId, groupCard);
        return;
      }
      if (this.openGroupId && !target.closest(".asd-group-popover")) {
        this.closeGroupPopover();
      }
      const quick = target.closest('[data-kind="quick"]');
      if (quick) {
        const index = Number(quick.dataset.slotIndex);
        const skill = this.viewModel?.slots?.[index];
        if (skill) this.chooseSkill(skill.id);
        return;
      }
      const unavailable = target.closest('[data-kind="quick-unavailable"]');
      if (unavailable) {
        const idx = Number(unavailable.dataset.slotIndex);
        const bid = unavailable.dataset.skillId || this.prefs?.quickSlots?.[idx] || "";
        this.nudgeSlotChip(`.asd-chip-unavailable[data-slot-index="${idx}"]`);
        if (bid) this.showToast(`/${bid} 当前对话状态暂不可用`);
        return;
      }
      const empty = target.closest('[data-kind="quick-empty"]');
      if (empty) {
        this.enterEdit(Number(empty.dataset.slotIndex));
        return;
      }
      const card = target.closest('[data-kind="card"]');
      if (card && card.dataset.skillId) this.chooseSkill(card.dataset.skillId);
      return;
    }
    if (this.mode === "edit") this.onEditClick(target, actionElement);
  }
  // -------------------------------------------------------------------------
  // 编辑视图
  // -------------------------------------------------------------------------
  enterEdit(preferredSlot) {
    if (this.mode !== "deck" || !this.panel) return;
    this.closeGroupPopover();
    this.disconnectMenuObserver();
    this.tooltip.hide();
    this.renderAbort?.abort();
    this.editAbort?.abort();
    this.editAbort = new AbortController();
    this.editHref = location.href;
    const draft = clonePreferences(this.prefs);
    let index = Number.isInteger(preferredSlot) && preferredSlot >= 0 && preferredSlot < SLOT_COUNT ? preferredSlot : 0;
    if (!Number.isInteger(preferredSlot)) {
      const firstBound = draft.quickSlots.findIndex(Boolean);
      if (firstBound >= 0) index = firstBound;
    }
    const bound = draft.quickSlots[index];
    const exists = bound && this.catalog.some((skill) => skill.id === bound);
    this.mode = "edit";
    this.editState = {
      draft,
      activeTab: "slots",
      selectedSlot: index,
      selectedSkillId: exists ? bound : null,
      selectedOrderKey: null,
      groupSkillQuery: "",
      searchQuery: "",
      saving: false,
      status: { kind: "", text: "" }
    };
    this.renderEditShell();
    this.positionPanel();
    const search = this.panel?.querySelector(".asd-search-input");
    try {
      search?.focus({ preventScroll: true });
    } catch {
      try {
        search?.focus();
      } catch {
      }
    }
  }
  editViewModel() {
    return viewFor(this.catalog, this.editState.draft, this.pluginSources);
  }
  buildEditOrderItems(vm) {
    const items = (vm.deckItems || []).slice();
    const present = new Set(items.map((item) => item.key));
    for (const cg of this.editState?.draft?.customGroups || []) {
      const key = `group:${cg.id}`;
      if (present.has(key)) continue;
      const group = {
        id: cg.id,
        kind: "custom",
        name: cg.name,
        defaultName: cg.name,
        icon: ICON_SET.has(cg.icon) ? cg.icon : "layers",
        iconOverridden: false,
        nameOverridden: false,
        skills: []
      };
      items.push({ key, type: "group", group });
      present.add(key);
    }
    return items;
  }
  renderEditShell() {
    this.mount.innerHTML = `<section class="asd-panel asd-panel-edit" role="dialog" aria-label="Skill 编辑"><header class="asd-header"><div class="asd-header-left"><button type="button" class="asd-header-btn" data-action="edit-cancel"><span class="asd-btn-icon">${uiIconSvg("close", 14)}</span><span>取消</span></button><div class="asd-edit-tabs" role="tablist" aria-label="编辑页签"><button type="button" role="tab" class="asd-tab-btn is-active" data-action="edit-tab" data-tab="slots" aria-selected="true">槽位与技能</button><button type="button" role="tab" class="asd-tab-btn" data-action="edit-tab" data-tab="groups" aria-selected="false">分组与排序</button></div></div><div class="asd-header-right"><span class="asd-edit-status" data-edit-status data-kind=""></span><button type="button" class="asd-header-btn is-primary" data-action="edit-done"><span class="asd-btn-icon">${uiIconSvg("check", 14)}</span><span>完成编辑</span></button></div></header><div class="asd-divider" role="separator"></div><div class="asd-edit-slots-view"><div class="asd-edit-slot-region"><div class="asd-slots-region" data-asd-scroll-region="edit-slots"><div class="asd-scroll-clip"><div class="asd-edit-slots" data-asd-scroller role="group" aria-label="快捷槽位，点击选中"></div><button type="button" class="asd-fade asd-fade-left" data-action="page-left" aria-label="向左滚动快捷槽位" hidden><span class="asd-fade-icon">${uiIconSvg("chevron-left", 14)}</span></button><button type="button" class="asd-fade asd-fade-right" data-action="page-right" aria-label="向右滚动快捷槽位" hidden><span class="asd-fade-icon">${uiIconSvg("chevron-right", 14)}</span></button></div><div class="asd-scrollbar" data-asd-scrollbar aria-hidden="true" hidden><div class="asd-scroll-thumb" data-asd-thumb></div></div></div><div class="asd-slot-tools"></div></div><div class="asd-divider" role="separator"></div><div class="asd-edit-toolbar"><div class="asd-search-box"><span class="asd-search-icon">${uiIconSvg("search", 14)}</span><input class="asd-search-input" type="text" role="searchbox" aria-label="搜索 Skill" placeholder="搜索 Skill…" autocomplete="off" autocapitalize="off" spellcheck="false"></div><span class="asd-count" data-edit-count></span></div><div class="asd-edit-body"><div class="asd-skill-list" role="listbox" aria-label="全部 Skill"></div><div class="asd-detail"></div></div></div><div class="asd-edit-groups-view" hidden></div><footer class="asd-edit-footer"><span class="asd-footer-meta">v${esc(ENGINE_VERSION)} · 已同步 ${this.catalog.length} 项 · 可拖动槽位或分组排序</span><span class="asd-footer-actions"><button type="button" class="asd-text-btn" data-action="cycle-theme">外观：${this.themeLabel(this.editState.draft.theme)}</button><button type="button" class="asd-text-btn" data-action="reset-slots">恢复默认槽位</button><button type="button" class="asd-text-btn" data-action="export-prefs">导出偏好</button></span></footer></section>`;
    this.panel = this.shadow.querySelector(".asd-panel");
    this.applyTheme(this.editState.draft.theme);
    this.scroller = null;
    for (const region of this.panel.querySelectorAll("[data-asd-scroll-region]")) {
      this.bindHorizontalScroller(region, this.editAbort.signal);
    }
    const search = this.panel.querySelector(".asd-search-input");
    search.addEventListener("input", (event) => {
      if (!this.editState) return;
      this.editState.searchQuery = event.target.value;
      this.renderEditList();
    }, { signal: this.editAbort.signal });
    this.renderEditSlots();
    this.renderEditList();
    this.renderEditDetail();
    this.syncEditTabVisibility();
    this.updateEditStatus();
  }
  syncEditTabVisibility() {
    const state = this.editState;
    if (!state || !this.panel) return;
    const slotsView = this.panel.querySelector(".asd-edit-slots-view");
    const groupsView = this.panel.querySelector(".asd-edit-groups-view");
    const isGroups = state.activeTab === "groups";
    if (slotsView) slotsView.hidden = isGroups;
    if (groupsView) groupsView.hidden = !isGroups;
    for (const btn of this.panel.querySelectorAll('[data-action="edit-tab"]')) {
      const active = btn.dataset.tab === state.activeTab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    }
    if (isGroups) this.renderEditGroupsView();
    this.positionPanel();
  }
  renderEditGroupsView() {
    const state = this.editState;
    const host = this.panel?.querySelector(".asd-edit-groups-view");
    if (!state || !host) return;
    const vm = this.editViewModel();
    const items = this.buildEditOrderItems(vm);
    if (!state.selectedOrderKey || !items.some((i) => i.key === state.selectedOrderKey)) {
      state.selectedOrderKey = items[0]?.key || null;
    }
    const hasOrder = (state.draft.deckOrder || []).length > 0;
    const rowsHtml = items.map((item, idx) => {
      const selected = item.key === state.selectedOrderKey;
      const isGroup = item.type === "group";
      const label = isGroup ? item.group.name : item.skill.name;
      const iconName = isGroup ? ICON_SET.has(item.group.icon) ? item.group.icon : "layers" : ICON_SET.has(item.skill.icon) ? item.skill.icon : "sparkles";
      const flag = isGroup ? item.group.kind === "custom" ? `自定义组 · ${item.group.skills.length}` : `插件组 · ${item.group.skills.length}` : "Skill";
      return `<div class="asd-order-row${selected ? " is-selected" : ""}" draggable="true" data-order-key="${esc(item.key)}"><button type="button" class="asd-order-row-main" data-action="select-order-item" data-order-key="${esc(item.key)}"><span class="asd-order-row-icon">${iconSvg(iconName, 14)}</span><span class="asd-order-row-name">${esc(label)}</span><span class="asd-skill-flag">${esc(flag)}</span></button><span class="asd-order-row-actions"><button type="button" class="asd-order-move-btn" data-action="order-up" data-order-key="${esc(item.key)}" aria-label="上移"${idx === 0 ? " disabled" : ""}>↑</button><button type="button" class="asd-order-move-btn" data-action="order-down" data-order-key="${esc(item.key)}" aria-label="下移"${idx === items.length - 1 ? " disabled" : ""}>↓</button></span></div>`;
    }).join("");
    host.innerHTML = `<div class="asd-groups-toolbar"><div class="asd-groups-toolbar-left"><button type="button" class="asd-mini-btn" data-action="create-group"><span class="asd-mini-icon">${uiIconSvg("plus", 11)}</span>新建分组</button><button type="button" class="asd-mini-btn" data-action="reset-deck-order"${hasOrder ? "" : " disabled"}>重置排序</button></div><span class="asd-count">底部共 ${items.length} 项 · 拖拽或点箭头调整顺序</span></div><div class="asd-groups-body"><div class="asd-order-list" role="listbox" aria-label="底部 Skill 与分组顺序">${rowsHtml || '<div class="asd-list-empty">暂无底部 Skill 或分组</div>'}</div><div class="asd-group-editor"></div></div>`;
    this.renderGroupEditorPanel(vm, items);
  }
  renderGroupEditorPanel(vm, items) {
    const state = this.editState;
    const editor = this.panel?.querySelector(".asd-group-editor");
    if (!state || !editor) return;
    const item = items.find((i) => i.key === state.selectedOrderKey);
    if (!item) {
      editor.innerHTML = '<div class="asd-detail-empty">点击「新建分组」，或从左侧选择一项进行编辑</div>';
      return;
    }
    if (item.type === "group" && item.group.kind === "custom") {
      const cg = state.draft.customGroups.find((g) => g.id === item.group.id);
      if (!cg) {
        editor.innerHTML = '<div class="asd-detail-empty">未找到该自定义分组</div>';
        return;
      }
      const iconButtons = ICON_ENTRIES.map(({ name, label }) => {
        const active = cg.icon === name ? " is-selected" : "";
        return `<button type="button" class="asd-icon-btn${active}" data-action="pick-group-icon" data-icon="${name}" title="${esc(label)}" aria-pressed="${cg.icon === name}">${iconSvg(name, 16)}</button>`;
      }).join("");
      const q = (state.groupSkillQuery || "").trim().toLowerCase();
      const available = vm.all.filter((s) => !s.hidden && (!q || `${s.id} ${s.name}`.toLowerCase().includes(q)));
      const inThis = new Set(cg.skills || []);
      const otherGroupMap = /* @__PURE__ */ new Map();
      for (const og of state.draft.customGroups) {
        if (og.id === cg.id) continue;
        for (const sid of og.skills || []) otherGroupMap.set(sid, og.name);
      }
      const memberRows = available.map((s) => {
        const checked = inThis.has(s.id);
        const otherName = otherGroupMap.get(s.id);
        const isBound = vm.boundIds.has(s.id);
        const tag = isBound ? '<span class="asd-skill-flag">快捷槽位</span>' : otherName ? `<span class="asd-skill-flag">${esc(otherName)}</span>` : "";
        return `<label class="asd-member-row"><input type="checkbox" data-action="toggle-group-skill" data-skill-id="${esc(s.id)}"${checked ? " checked" : ""}><span class="asd-member-name">${esc(s.name)}</span>${tag}</label>`;
      }).join("");
      editor.innerHTML = `<div class="asd-detail-head"><span class="asd-detail-icon">${iconSvg(ICON_SET.has(cg.icon) ? cg.icon : "layers", 16)}</span><span class="asd-detail-name">自定义分组</span><span class="asd-detail-bound">${inThis.size} 项</span></div><div class="asd-detail-label-row"><label class="asd-detail-label" for="asd-group-name-input">分组名称</label></div><input id="asd-group-name-input" class="asd-text-input" type="text" maxlength="40" placeholder="输入分组名称" value="${esc(cg.name)}" autocomplete="off" spellcheck="false"><div class="asd-detail-label-row"><span class="asd-detail-label">分组图标</span></div><div class="asd-icon-grid" role="group" aria-label="选择分组图标">${iconButtons}</div><div class="asd-detail-label-row"><span class="asd-detail-label">包含的 Skill</span></div><input class="asd-text-input asd-member-search" type="text" placeholder="搜索要加入的 Skill…" value="${esc(state.groupSkillQuery || "")}" autocomplete="off" spellcheck="false"><div class="asd-member-list">${memberRows || '<div class="asd-list-empty">无匹配 Skill</div>'}</div><button type="button" class="asd-danger-btn" data-action="delete-group">${uiIconSvg("trash", 13)}删除此分组</button>`;
      const nameInput = editor.querySelector("#asd-group-name-input");
      nameInput?.addEventListener("input", (event) => {
        const val = event.target.value.replace(/\r?\n/g, " ");
        cg.name = val;
        const rowName = this.panel?.querySelector(`.asd-order-row[data-order-key="${item.key.replace(/"/g, '\\"')}"] .asd-order-row-name`);
        if (rowName) rowName.textContent = val.trim() || "未命名分组";
      }, { signal: this.editAbort.signal });
      const searchInput = editor.querySelector(".asd-member-search");
      searchInput?.addEventListener("input", (event) => {
        state.groupSkillQuery = event.target.value;
        const list = editor.querySelector(".asd-member-list");
        if (!list) return;
        const kw = state.groupSkillQuery.trim().toLowerCase();
        const filtered = vm.all.filter((s) => !s.hidden && (!kw || `${s.id} ${s.name}`.toLowerCase().includes(kw)));
        list.innerHTML = filtered.map((s) => {
          const checked = inThis.has(s.id);
          const otherName = otherGroupMap.get(s.id);
          const isBound = vm.boundIds.has(s.id);
          const tag = isBound ? '<span class="asd-skill-flag">快捷槽位</span>' : otherName ? `<span class="asd-skill-flag">${esc(otherName)}</span>` : "";
          return `<label class="asd-member-row"><input type="checkbox" data-action="toggle-group-skill" data-skill-id="${esc(s.id)}"${checked ? " checked" : ""}><span class="asd-member-name">${esc(s.name)}</span>${tag}</label>`;
        }).join("") || '<div class="asd-list-empty">无匹配 Skill</div>';
      }, { signal: this.editAbort.signal });
      return;
    }
    if (item.type === "group" && item.group.kind === "plugin") {
      const g = item.group;
      const ov = state.draft.pluginGroupOverrides[g.id] || {};
      const iconButtons = ICON_ENTRIES.map(({ name, label }) => {
        const active = g.icon === name ? " is-selected" : "";
        return `<button type="button" class="asd-icon-btn${active}" data-action="pick-plugin-group-icon" data-icon="${name}" title="${esc(label)}" aria-pressed="${g.icon === name}">${iconSvg(name, 16)}</button>`;
      }).join("");
      const chips = g.skills.map((s) => `<span class="asd-readonly-chip">${esc(s.name)}</span>`).join("");
      editor.innerHTML = `<div class="asd-detail-head"><span class="asd-detail-icon">${iconSvg(g.icon, 16)}</span><span class="asd-detail-name">自动插件组</span><span class="asd-detail-bound">${g.skills.length} 项</span></div><div class="asd-detail-label-row"><label class="asd-detail-label" for="asd-plugin-group-name-input">显示名称</label>${ov.name ? '<button type="button" class="asd-text-btn" data-action="reset-plugin-group-name">恢复默认名称</button>' : ""}</div><input id="asd-plugin-group-name-input" class="asd-text-input" type="text" maxlength="40" placeholder="${esc(g.defaultName)}" value="${esc(ov.name || "")}" autocomplete="off" spellcheck="false"><div class="asd-detail-label-row"><span class="asd-detail-label">分组图标</span>${ov.icon ? '<button type="button" class="asd-text-btn" data-action="reset-plugin-group-icon">恢复默认图标</button>' : ""}</div><div class="asd-icon-grid" role="group" aria-label="选择插件组图标">${iconButtons}</div><div class="asd-detail-label-row"><span class="asd-detail-label">自动收录的 Skill（来源：${esc(g.defaultName)}）</span></div><div class="asd-readonly-chips">${chips}</div>`;
      const nameInput = editor.querySelector("#asd-plugin-group-name-input");
      nameInput?.addEventListener("input", (event) => {
        const val = event.target.value.replace(/\r?\n/g, " ").trim();
        if (!state.draft.pluginGroupOverrides[g.id]) state.draft.pluginGroupOverrides[g.id] = {};
        if (val) state.draft.pluginGroupOverrides[g.id].name = val;
        else delete state.draft.pluginGroupOverrides[g.id].name;
        if (!Object.keys(state.draft.pluginGroupOverrides[g.id]).length) delete state.draft.pluginGroupOverrides[g.id];
        const rowName = this.panel?.querySelector(`.asd-order-row[data-order-key="${item.key.replace(/"/g, '\\"')}"] .asd-order-row-name`);
        if (rowName) rowName.textContent = val || g.defaultName;
      }, { signal: this.editAbort.signal });
      return;
    }
    const skill = item.skill;
    const groupBtns = (state.draft.customGroups || []).map((cg) => `<button type="button" class="asd-mini-btn" data-action="add-skill-to-group" data-group-id="${esc(cg.id)}" data-skill-id="${esc(skill.id)}">加入「${esc(cg.name || "未命名")}」</button>`).join("");
    editor.innerHTML = `<div class="asd-detail-head"><span class="asd-detail-icon">${iconSvg(skill.icon, 16)}</span><span class="asd-detail-name">${esc(skill.name)}</span><span class="asd-detail-bound">Skill</span></div><div class="asd-skill-row-desc" style="white-space:normal;overflow:visible;">${esc(skill.description || "暂无说明")}</div><div class="asd-detail-label-row" style="margin-top:6px;"><span class="asd-detail-label">移动到自定义分组</span></div><div class="asd-readonly-chips">${groupBtns || '<span class="asd-detail-label">还没有自定义分组</span>'}</div><button type="button" class="asd-bind-btn" data-action="create-group-with-skill" data-skill-id="${esc(skill.id)}">新建分组并加入此 Skill</button>`;
  }
  moveDeckOrderItem(fromKey, toIndex) {
    const state = this.editState;
    if (!state) return;
    const vm = this.editViewModel();
    const order = this.buildEditOrderItems(vm).map((i) => i.key);
    const fromIndex = order.indexOf(fromKey);
    if (fromIndex < 0 || toIndex < 0 || toIndex >= order.length || fromIndex === toIndex) return;
    const [moved] = order.splice(fromIndex, 1);
    order.splice(toIndex, 0, moved);
    state.draft.deckOrder = order;
    this.renderEditGroupsView();
  }
  renderEditSlots() {
    const state = this.editState;
    if (!state || !this.panel) return;
    const vm = this.editViewModel();
    const slotsHost = this.panel.querySelector(".asd-edit-slots");
    const toolsHost = this.panel.querySelector(".asd-slot-tools");
    if (!slotsHost || !toolsHost) return;
    slotsHost.innerHTML = vm.slots.map((skill, index) => {
      const selected = state.selectedSlot === index;
      const boundId = state.draft.quickSlots[index] || "";
      if (skill) {
        const iconName = ICON_SET.has(skill.icon) ? skill.icon : "sparkles";
        return `<div class="asd-slot-wrap asd-edit-slot-wrap${selected ? " is-selected" : ""}" draggable="true" data-edit-slot-wrap="${index}" data-slot-index="${index}"><button type="button" class="asd-chip asd-edit-slot-btn${selected ? " is-selected" : ""}" data-action="select-slot" data-slot-index="${index}" aria-pressed="${selected}" aria-label="${esc(`槽位 ${index + 1}：${skill.name}`)}"><span class="asd-chip-icon">${iconSvg(iconName, 14)}</span><span class="asd-chip-label">${esc(skill.name)}</span></button><span class="asd-slot-number" aria-hidden="true">${index + 1}</span></div>`;
      }
      if (boundId) {
        return `<div class="asd-slot-wrap asd-edit-slot-wrap${selected ? " is-selected" : ""}" draggable="true" data-edit-slot-wrap="${index}" data-slot-index="${index}"><button type="button" class="asd-chip asd-chip-missing asd-edit-slot-btn${selected ? " is-selected" : ""}" data-action="select-slot" data-slot-index="${index}" aria-pressed="${selected}" aria-label="${esc(`槽位 ${index + 1}：${boundId}（当前宿主未提供）`)}"><span class="asd-chip-label">${esc(boundId)}</span></button><span class="asd-slot-number" aria-hidden="true">${index + 1}</span></div>`;
      }
      return `<div class="asd-slot-wrap asd-edit-slot-wrap${selected ? " is-selected" : ""}" data-edit-slot-wrap="${index}" data-slot-index="${index}"><button type="button" class="asd-chip asd-chip-empty asd-edit-slot-btn${selected ? " is-selected" : ""}" data-action="select-slot" data-slot-index="${index}" aria-pressed="${selected}" aria-label="${esc(`空槽位 ${index + 1}`)}"><span class="asd-chip-plus">${uiIconSvg("plus", 12)}</span></button><span class="asd-slot-number" aria-hidden="true">${index + 1}</span></div>`;
    }).join("");
    const current = vm.slots[state.selectedSlot];
    const rawBoundId = state.draft.quickSlots[state.selectedSlot] || "";
    const isMissing = !current && Boolean(rawBoundId);
    const hasSkill = Boolean(current) || isMissing;
    const canLeft = hasSkill && state.selectedSlot > 0;
    const canRight = hasSkill && state.selectedSlot < SLOT_COUNT - 1;
    const captionText = current ? ` · ${esc(current.name)}` : isMissing ? ` · ${esc(rawBoundId)}（当前未提供）` : " · 空槽位";
    toolsHost.innerHTML = `<span class="asd-slot-caption">已选槽位 <strong>${state.selectedSlot + 1}</strong>${captionText}</span><span class="asd-slot-tool-buttons"><button type="button" class="asd-mini-btn" data-action="move-left"${canLeft ? "" : " disabled"}><span class="asd-mini-icon">${uiIconSvg("chevron-left", 11)}</span>左移</button><button type="button" class="asd-mini-btn" data-action="move-right"${canRight ? "" : " disabled"}>右移<span class="asd-mini-icon">${uiIconSvg("chevron-right", 11)}</span></button><button type="button" class="asd-mini-btn" data-action="clear-slot"${hasSkill ? "" : " disabled"}>清空槽位</button></span>`;
    this.updateRegionOverflow(this.panel.querySelector('[data-asd-scroll-region="edit-slots"]'));
  }
  themeLabel(mode) {
    return mode === "dark" ? "深色" : mode === "light" ? "浅色" : "自动";
  }
  onSlotDragStart(event) {
    if (this.mode !== "edit" || !this.editState || this.editState.saving) return;
    const orderRow = event.target?.closest?.("[data-order-key]");
    if (orderRow && this.editState.activeTab === "groups") {
      this.dragOrderKey = orderRow.dataset.orderKey;
      try {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", this.dragOrderKey);
      } catch {
      }
      return;
    }
    const wrap = event.target?.closest?.("[data-edit-slot-wrap]");
    if (!wrap) return;
    const index = Number(wrap.dataset.slotIndex);
    if (!Number.isInteger(index) || !this.editState.draft.quickSlots[index]) return;
    this.dragSlotIndex = index;
    try {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", String(index));
    } catch {
    }
  }
  onSlotDragOver(event) {
    if (this.mode !== "edit") return;
    if (this.dragOrderKey) {
      const orderRow = event.target?.closest?.("[data-order-key]");
      if (!orderRow) return;
      event.preventDefault();
      for (const el of this.panel?.querySelectorAll(".is-drag-over") || []) el.classList.remove("is-drag-over");
      orderRow.classList.add("is-drag-over");
      return;
    }
    if (this.dragSlotIndex < 0) return;
    const wrap = event.target?.closest?.("[data-edit-slot-wrap]");
    if (!wrap) return;
    event.preventDefault();
    for (const el of this.panel?.querySelectorAll(".is-drag-over") || []) el.classList.remove("is-drag-over");
    wrap.classList.add("is-drag-over");
  }
  onSlotDragLeave(event) {
    const target = event.target?.closest?.("[data-edit-slot-wrap], [data-order-key]");
    if (target && !target.contains(event.relatedTarget)) target.classList.remove("is-drag-over");
  }
  onSlotDrop(event) {
    if (this.mode !== "edit" || !this.editState) return;
    if (this.dragOrderKey) {
      const orderRow = event.target?.closest?.("[data-order-key]");
      const fromKey = this.dragOrderKey;
      this.clearSlotDrag();
      if (!orderRow) return;
      event.preventDefault();
      const toKey = orderRow.dataset.orderKey;
      if (!toKey || fromKey === toKey) return;
      const vm = this.editViewModel();
      const order = this.buildEditOrderItems(vm).map((i) => i.key);
      const toIdx = order.indexOf(toKey);
      if (toIdx >= 0) this.moveDeckOrderItem(fromKey, toIdx);
      return;
    }
    if (this.dragSlotIndex < 0) return;
    const wrap = event.target?.closest?.("[data-edit-slot-wrap]");
    const from = this.dragSlotIndex;
    this.clearSlotDrag();
    if (!wrap) return;
    event.preventDefault();
    const to = Number(wrap.dataset.slotIndex);
    if (!Number.isInteger(to) || to < 0 || to >= SLOT_COUNT || from === to) return;
    this.editState.draft.quickSlots = moveSlot(this.editState.draft.quickSlots, from, to);
    this.editState.selectedSlot = to;
    this.refreshEditView();
  }
  clearSlotDrag() {
    this.dragSlotIndex = -1;
    this.dragOrderKey = null;
    for (const el of this.panel?.querySelectorAll(".is-drag-over") || []) el.classList.remove("is-drag-over");
  }
  renderEditList() {
    const state = this.editState;
    if (!state || !this.panel) return;
    const vm = this.editViewModel();
    const filtered = filterSkills(vm.all, state.searchQuery);
    const list = this.panel.querySelector(".asd-skill-list");
    const count = this.panel.querySelector("[data-edit-count]");
    if (!list) return;
    if (count) {
      const keyword = state.searchQuery.trim();
      count.textContent = keyword ? `${filtered.length} / ${vm.all.length}` : `${vm.all.length} 个 Skill`;
    }
    if (!filtered.length) {
      list.innerHTML = '<div class="asd-list-empty">未找到匹配的 Skill</div>';
      return;
    }
    list.innerHTML = filtered.map((skill) => {
      const boundIndex = state.draft.quickSlots.indexOf(skill.id);
      const selected = state.selectedSkillId === skill.id;
      const iconName = ICON_SET.has(skill.icon) ? skill.icon : "sparkles";
      const flags = (skill.hidden ? '<span class="asd-skill-flag">已隐藏</span>' : "") + (skill.pinned ? '<span class="asd-skill-flag">置顶</span>' : "");
      return `<button type="button" role="option" aria-selected="${selected}" class="asd-skill-row${selected ? " is-selected" : ""}" data-action="select-skill" data-skill-id="${esc(skill.id)}"><span class="asd-skill-row-icon">${iconSvg(iconName, 15)}</span><span class="asd-skill-row-main"><span class="asd-skill-row-name"><span class="asd-skill-name-text">${esc(skill.name)}</span>${flags}</span><span class="asd-skill-row-desc">${esc(skill.description || "暂无说明")}</span></span>` + (boundIndex >= 0 ? `<span class="asd-slot-badge" title="${esc(`已绑定到槽位 ${boundIndex + 1}`)}">${boundIndex + 1}</span>` : "") + "</button>";
    }).join("");
  }
  renderEditDetail() {
    const state = this.editState;
    if (!state || !this.panel) return;
    const detail = this.panel.querySelector(".asd-detail");
    if (!detail) return;
    const vm = this.editViewModel();
    const skill = state.selectedSkillId ? vm.byId.get(state.selectedSkillId) : null;
    if (!skill) {
      detail.innerHTML = '<div class="asd-detail-empty">从左侧技能库选择一条 Skill，<br>即可自定义图标与悬停说明</div>';
      return;
    }
    const boundIndex = state.draft.quickSlots.indexOf(skill.id);
    const alreadyHere = boundIndex === state.selectedSlot;
    const iconButtons = ICON_ENTRIES.map(({ name, label }) => {
      const active = skill.icon === name ? " is-selected" : "";
      return `<button type="button" class="asd-icon-btn${active}" data-action="pick-icon" data-icon="${name}" title="${esc(label)}" aria-label="${esc(`图标：${label}`)}" aria-pressed="${Boolean(skill.icon === name)}">${iconSvg(name, 17)}</button>`;
    }).join("");
    const bindLabel = alreadyHere ? `已在槽位 ${state.selectedSlot + 1}` : boundIndex >= 0 ? `移动到槽位 ${state.selectedSlot + 1}` : `绑定到槽位 ${state.selectedSlot + 1}`;
    detail.innerHTML = `<div class="asd-detail-head"><span class="asd-detail-icon">${iconSvg(skill.icon, 16)}</span><span class="asd-detail-name">${esc(skill.name)}</span>` + (boundIndex >= 0 ? `<span class="asd-detail-bound">槽位 ${boundIndex + 1}</span>` : "") + '</div><div class="asd-detail-label-row"><span class="asd-detail-label">显示图标</span>' + (skill.iconOverridden ? '<button type="button" class="asd-text-btn" data-action="reset-icon">恢复默认图标</button>' : "") + `</div><div class="asd-icon-grid" role="group" aria-label="选择内置线性图标">${iconButtons}</div><div class="asd-detail-label-row"><span class="asd-detail-label-group"><label class="asd-detail-label" for="asd-desc-input">悬停说明</label><span class="asd-desc-counter" data-desc-counter>${skill.description.length}/240</span></span>` + (skill.descriptionOverridden ? '<button type="button" class="asd-text-btn" data-action="reset-desc">恢复默认说明</button>' : "") + `</div><textarea id="asd-desc-input" class="asd-desc-input" rows="2" maxlength="240" aria-label="悬停说明" placeholder="显示在悬停气泡中的说明">${esc(skill.description)}</textarea><div class="asd-detail-actions"><button type="button" class="asd-bind-btn" data-action="bind-skill"${alreadyHere || state.saving ? " disabled" : ""}>${esc(bindLabel)}</button></div><div class="asd-detail-toggles"><label class="asd-check"><input type="checkbox" data-action="toggle-hidden"${skill.hidden ? " checked" : ""}>在横滑区隐藏</label><label class="asd-check"><input type="checkbox" data-action="toggle-pinned"${skill.pinned ? " checked" : ""}>置顶到横滑区</label></div>`;
    const textarea = detail.querySelector(".asd-desc-input");
    textarea.value = skill.description;
    textarea.addEventListener("input", (event) => this.onDescriptionInput(event), { signal: this.editAbort.signal });
  }
  refreshEditView() {
    this.renderEditSlots();
    this.renderEditList();
    this.renderEditDetail();
    this.updateEditStatus();
  }
  updateEditStatus() {
    const state = this.editState;
    const el = this.panel?.querySelector("[data-edit-status]");
    if (!state || !el) return;
    el.textContent = state.status?.text || "";
    el.dataset.kind = state.status?.kind || "";
    const done = this.panel?.querySelector('[data-action="edit-done"]');
    const cancel = this.panel?.querySelector('[data-action="edit-cancel"]');
    if (done) done.disabled = Boolean(state.saving);
    if (cancel) cancel.disabled = Boolean(state.saving);
  }
  onDescriptionInput(event) {
    const state = this.editState;
    if (!state || !state.selectedSkillId) return;
    const text = event.target.value.replace(/\r\n?/g, "\n");
    state.draft.descriptionOverrides[state.selectedSkillId] = text;
    const counter = this.panel?.querySelector("[data-desc-counter]");
    if (counter) counter.textContent = `${text.length}/240`;
    this.renderEditList();
  }
  onEditClick(target, actionElement) {
    const state = this.editState;
    if (!state) return;
    if (state.saving) return;
    if (actionElement) {
      const action = actionElement.dataset.action;
      const draft = state.draft;
      const selectedId = state.selectedSkillId;
      switch (action) {
        case "edit-cancel":
          this.exitEdit({ focus: true, reason: "cancel" });
          return;
        case "edit-done":
          void this.saveEdit();
          return;
        case "edit-tab": {
          const tab = actionElement.dataset.tab === "groups" ? "groups" : "slots";
          if (state.activeTab !== tab) {
            state.activeTab = tab;
            this.syncEditTabVisibility();
          }
          return;
        }
        case "select-order-item": {
          const key = actionElement.dataset.orderKey;
          if (!key) return;
          state.selectedOrderKey = key;
          state.groupSkillQuery = "";
          this.renderEditGroupsView();
          return;
        }
        case "order-up":
        case "order-down": {
          const key = actionElement.dataset.orderKey;
          if (!key) return;
          const vm = this.editViewModel();
          const order = this.buildEditOrderItems(vm).map((i) => i.key);
          const idx = order.indexOf(key);
          if (idx < 0) return;
          const toIdx = action === "order-up" ? idx - 1 : idx + 1;
          this.moveDeckOrderItem(key, toIdx);
          return;
        }
        case "reset-deck-order": {
          draft.deckOrder = [];
          state.status = { kind: "ok", text: "已重置排序（点「完成编辑」保存）" };
          this.updateEditStatus();
          this.renderEditGroupsView();
          return;
        }
        case "create-group": {
          const id = `custom:${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
          const cg = { id, name: "新分组", icon: "layers", skills: [] };
          draft.customGroups.push(cg);
          state.selectedOrderKey = `group:${id}`;
          state.groupSkillQuery = "";
          this.renderEditGroupsView();
          const input = this.panel?.querySelector("#asd-group-name-input");
          input?.focus();
          input?.select?.();
          return;
        }
        case "create-group-with-skill": {
          const sid = actionElement.dataset.skillId;
          if (!sid) return;
          for (const og of draft.customGroups) og.skills = og.skills.filter((x) => x !== sid);
          const id = `custom:${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
          const cg = { id, name: "新分组", icon: "layers", skills: [sid] };
          draft.customGroups.push(cg);
          state.selectedOrderKey = `group:${id}`;
          state.groupSkillQuery = "";
          this.renderEditGroupsView();
          const input = this.panel?.querySelector("#asd-group-name-input");
          input?.focus();
          input?.select?.();
          return;
        }
        case "add-skill-to-group": {
          const gid = actionElement.dataset.groupId;
          const sid = actionElement.dataset.skillId;
          if (!gid || !sid) return;
          for (const og of draft.customGroups) {
            if (og.id === gid) {
              if (!og.skills.includes(sid)) og.skills.push(sid);
            } else {
              og.skills = og.skills.filter((x) => x !== sid);
            }
          }
          state.selectedOrderKey = `group:${gid}`;
          this.renderEditGroupsView();
          return;
        }
        case "delete-group": {
          const key = state.selectedOrderKey || "";
          if (!key.startsWith("group:custom:")) return;
          const gid = key.slice("group:".length);
          draft.customGroups = draft.customGroups.filter((g) => g.id !== gid);
          draft.deckOrder = draft.deckOrder.filter((k) => k !== key);
          state.selectedOrderKey = null;
          this.renderEditGroupsView();
          return;
        }
        case "pick-group-icon": {
          const key = state.selectedOrderKey || "";
          const icon = actionElement.dataset.icon;
          if (!key.startsWith("group:custom:") || !ICON_SET.has(icon)) return;
          const gid = key.slice("group:".length);
          const cg = draft.customGroups.find((g) => g.id === gid);
          if (!cg) return;
          cg.icon = icon;
          this.renderEditGroupsView();
          return;
        }
        case "pick-plugin-group-icon": {
          const key = state.selectedOrderKey || "";
          const icon = actionElement.dataset.icon;
          if (!key.startsWith("group:plugin:") || !ICON_SET.has(icon)) return;
          const gid = key.slice("group:".length);
          if (!draft.pluginGroupOverrides[gid]) draft.pluginGroupOverrides[gid] = {};
          if (icon === "layers") delete draft.pluginGroupOverrides[gid].icon;
          else draft.pluginGroupOverrides[gid].icon = icon;
          if (!Object.keys(draft.pluginGroupOverrides[gid]).length) delete draft.pluginGroupOverrides[gid];
          this.renderEditGroupsView();
          return;
        }
        case "reset-plugin-group-name": {
          const key = state.selectedOrderKey || "";
          if (!key.startsWith("group:plugin:")) return;
          const gid = key.slice("group:".length);
          if (draft.pluginGroupOverrides[gid]) {
            delete draft.pluginGroupOverrides[gid].name;
            if (!Object.keys(draft.pluginGroupOverrides[gid]).length) delete draft.pluginGroupOverrides[gid];
          }
          this.renderEditGroupsView();
          return;
        }
        case "reset-plugin-group-icon": {
          const key = state.selectedOrderKey || "";
          if (!key.startsWith("group:plugin:")) return;
          const gid = key.slice("group:".length);
          if (draft.pluginGroupOverrides[gid]) {
            delete draft.pluginGroupOverrides[gid].icon;
            if (!Object.keys(draft.pluginGroupOverrides[gid]).length) delete draft.pluginGroupOverrides[gid];
          }
          this.renderEditGroupsView();
          return;
        }
        case "page-left":
          this.pageRegion(actionElement.closest("[data-asd-scroll-region]"), -1);
          return;
        case "page-right":
          this.pageRegion(actionElement.closest("[data-asd-scroll-region]"), 1);
          return;
        case "select-slot": {
          const index = Number(actionElement.dataset.slotIndex);
          if (!Number.isInteger(index) || index < 0 || index >= SLOT_COUNT) return;
          state.selectedSlot = index;
          const id = draft.quickSlots[index];
          if (id && this.catalog.some((skill) => skill.id === id)) state.selectedSkillId = id;
          this.refreshEditView();
          return;
        }
        case "move-left":
        case "move-right": {
          const from = state.selectedSlot;
          if (!draft.quickSlots[from]) return;
          const to = action === "move-left" ? from - 1 : from + 1;
          if (to < 0 || to >= SLOT_COUNT) return;
          draft.quickSlots = moveSlot(draft.quickSlots, from, to);
          state.selectedSlot = to;
          this.refreshEditView();
          return;
        }
        case "clear-slot": {
          if (!draft.quickSlots[state.selectedSlot]) return;
          draft.quickSlots[state.selectedSlot] = "";
          this.refreshEditView();
          return;
        }
        case "select-skill": {
          const id = actionElement.dataset.skillId;
          if (!id) return;
          state.selectedSkillId = id;
          this.renderEditList();
          this.renderEditDetail();
          return;
        }
        case "pick-icon": {
          if (!selectedId) return;
          const icon = actionElement.dataset.icon;
          if (!ICON_SET.has(icon)) return;
          const defaultIcon = defaultIconFor(selectedId, { presetSkills: PRESET_SKILLS, iconNames: ICON_SET });
          if (icon === defaultIcon) delete draft.iconOverrides[selectedId];
          else draft.iconOverrides[selectedId] = icon;
          this.refreshEditView();
          return;
        }
        case "reset-icon": {
          if (!selectedId) return;
          delete draft.iconOverrides[selectedId];
          this.refreshEditView();
          return;
        }
        case "reset-desc": {
          if (!selectedId) return;
          delete draft.descriptionOverrides[selectedId];
          this.refreshEditView();
          return;
        }
        case "bind-skill": {
          if (!selectedId) return;
          draft.quickSlots = bindSlot(draft.quickSlots, state.selectedSlot, selectedId);
          this.refreshEditView();
          return;
        }
        case "cycle-theme": {
          const idx = VALID_THEMES.indexOf(draft.theme);
          draft.theme = VALID_THEMES[(idx + 1) % VALID_THEMES.length];
          actionElement.textContent = `外观：${this.themeLabel(draft.theme)}`;
          this.applyTheme(draft.theme);
          return;
        }
        case "reset-slots": {
          draft.quickSlots = Array.from({ length: SLOT_COUNT }, (_, i) => preset.quickSlots?.[i] ?? "");
          state.status = { kind: "ok", text: "已恢复默认槽位（点「完成编辑」保存）" };
          this.refreshEditView();
          return;
        }
        case "export-prefs": {
          const text = JSON.stringify(draft, null, 2);
          try {
            navigator.clipboard?.writeText(text).then(
              () => {
                state.status = { kind: "ok", text: "已复制偏好 JSON 到剪贴板" };
                this.updateEditStatus();
              },
              () => {
                state.status = { kind: "error", text: "复制失败，请检查剪贴板权限" };
                this.updateEditStatus();
              }
            );
          } catch {
            state.status = { kind: "error", text: "当前环境不支持复制剪贴板" };
            this.updateEditStatus();
          }
          return;
        }
        default:
          return;
      }
    }
  }
  onShadowChange(event) {
    const state = this.editState;
    if (this.mode !== "edit" || !state || state.saving) return;
    const input = event.target;
    if (!input || typeof input.dataset !== "object") return;
    const action = input.dataset.action;
    if (action === "toggle-group-skill") {
      const key = state.selectedOrderKey || "";
      const sid = input.dataset.skillId;
      if (!key.startsWith("group:custom:") || !sid) return;
      const gid = key.slice("group:".length);
      const cg = state.draft.customGroups.find((g) => g.id === gid);
      if (!cg) return;
      if (input.checked) {
        for (const og of state.draft.customGroups) {
          if (og.id !== gid) og.skills = og.skills.filter((x) => x !== sid);
        }
        if (!cg.skills.includes(sid)) cg.skills.push(sid);
      } else {
        cg.skills = cg.skills.filter((x) => x !== sid);
      }
      this.renderEditGroupsView();
      return;
    }
    const selectedId = state.selectedSkillId;
    if (!selectedId || action !== "toggle-hidden" && action !== "toggle-pinned") return;
    const draft = state.draft;
    if (action === "toggle-hidden") {
      if (input.checked) {
        if (!draft.hidden.includes(selectedId)) draft.hidden.push(selectedId);
        draft.pinned = draft.pinned.filter((id) => id !== selectedId);
      } else draft.hidden = draft.hidden.filter((id) => id !== selectedId);
    } else if (action === "toggle-pinned") {
      if (input.checked) {
        draft.hidden = draft.hidden.filter((id) => id !== selectedId);
        if (!draft.pinned.includes(selectedId)) draft.pinned.push(selectedId);
      } else draft.pinned = draft.pinned.filter((id) => id !== selectedId);
    }
    this.renderEditList();
    this.renderEditDetail();
  }
  async saveEdit() {
    const state = this.editState;
    if (!state || state.saving || this.disposed) return;
    state.saving = true;
    state.status = { kind: "busy", text: "保存中…" };
    this.updateEditStatus();
    const draft = clonePreferences(state.draft);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5e3);
    try {
      const response = await fetch(`http://127.0.0.1:${this.boot.port}/preferences`, {
        method: "POST",
        mode: "cors",
        cache: "no-store",
        signal: controller.signal,
        headers: {
          "content-type": "application/json",
          "x-agy-skill-deck-token": String(this.boot.token || "")
        },
        body: JSON.stringify({ preferences: draft })
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.ok) throw new Error(data?.error || `HTTP ${response.status}`);
      clearTimeout(timer);
      if (this.disposed || this.mode !== "edit" || this.editState !== state) return;
      this.prefs = clonePreferences(data.preferences);
      state.saving = false;
      this.exitEdit({ focus: true, reason: "saved" });
      this.showToast("已保存技能面板偏好");
    } catch (error) {
      clearTimeout(timer);
      if (this.disposed || this.mode !== "edit" || this.editState !== state) return;
      state.saving = false;
      state.status = { kind: "error", text: "保存失败，请重试" };
      try {
        console.warn("[agy-skill-deck] 偏好保存失败:", error?.message || error);
      } catch {
      }
      this.updateEditStatus();
      const bind = this.panel?.querySelector('[data-action="bind-skill"]');
      if (bind) bind.disabled = false;
    }
  }
  exitEdit({ focus = true, reason = "exit" } = {}) {
    if (this.mode !== "edit") return;
    const editor = this.editor;
    this.tooltip.hide();
    this.editAbort?.abort();
    this.editAbort = null;
    this.editState = null;
    this.mode = "idle";
    this.panel = null;
    this.scroller = null;
    this.viewModel = null;
    this.mount.innerHTML = "";
    this.restoreNativeMenu();
    if (focus) this.focusEditor();
    this.scheduleSyncSoon();
  }
  focusEditor() {
    const editor = this.editor;
    if (!editor || !editor.isConnected) return;
    try {
      editor.focus({ preventScroll: true });
    } catch {
      try {
        editor.focus();
      } catch {
      }
    }
  }
  applyPreferences(next) {
    if (this.disposed || !next || typeof next !== "object") return;
    this.prefs = clonePreferences(next);
    if (this.mode === "deck") {
      try {
        this.renderDeck();
      } catch (error) {
        this.failOpen(error);
      }
    } else if (this.mode === "edit") {
      this.applyTheme(this.editState?.draft?.theme);
    }
  }
  status() {
    return {
      ok: true,
      mode: this.mode,
      visible: Boolean(this.panel?.isConnected),
      catalogSize: this.catalog.length,
      version: ENGINE_VERSION
    };
  }
  /** 供本地诊断/验收脚本使用：返回 Shadow DOM 内可交互元素的视口坐标，不暴露额外能力。 */
  collectLayout() {
    if (!this.shadow) return null;
    const rectOf = (el) => {
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height), cx: Math.round(r.x + r.width / 2), cy: Math.round(r.y + r.height / 2) };
    };
    const targets = [];
    for (const el of this.shadow.querySelectorAll("[data-action],[data-kind],.asd-card")) {
      if (el.closest("[hidden]")) continue;
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;
      targets.push({
        tag: el.tagName,
        action: el.dataset.action || el.dataset.kind || "card",
        skillId: el.dataset.skillId || "",
        slotIndex: el.dataset.slotIndex || "",
        icon: el.dataset.icon || "",
        disabled: Boolean(el.disabled),
        ...rectOf(el)
      });
    }
    const fields = [];
    for (const el of this.shadow.querySelectorAll('input.asd-search-input, textarea.asd-desc-input, input[type="checkbox"]')) {
      fields.push({
        tag: el.tagName,
        type: el.getAttribute("type") || "",
        action: el.dataset.action || "",
        value: el.type === "checkbox" ? el.checked : el.value.slice(0, 120),
        focused: this.shadow.activeElement === el,
        ...rectOf(el)
      });
    }
    return {
      targets,
      fields,
      activeTag: this.shadow.activeElement?.tagName || null,
      activeClass: this.shadow.activeElement ? String(this.shadow.activeElement.className || "") : ""
    };
  }
  debugSnapshot() {
    const rect = this.panel?.getBoundingClientRect();
    const vm = this.viewModel;
    const tooltipEl = this.shadow?.querySelector(".asd-tooltip");
    const tr = tooltipEl && !tooltipEl.hidden ? tooltipEl.getBoundingClientRect() : null;
    const deckRegion = this.panel?.querySelector(".asd-deck") || this.panel;
    const left = deckRegion?.querySelector(".asd-fade-left");
    const right = deckRegion?.querySelector(".asd-fade-right");
    const track = deckRegion?.querySelector("[data-asd-scrollbar]");
    const state = this.editState;
    let edit = null;
    if (state) {
      const evm = this.editViewModel();
      const selected = state.selectedSkillId ? evm.byId.get(state.selectedSkillId) : null;
      const detailEl = this.panel?.querySelector(".asd-detail");
      const listEl = this.panel?.querySelector(".asd-skill-list");
      edit = {
        selectedSlot: state.selectedSlot,
        selectedSkillId: state.selectedSkillId,
        selectedSkill: selected ? { id: selected.id, icon: selected.icon, description: selected.description, iconOverridden: selected.iconOverridden, descriptionOverridden: selected.descriptionOverridden } : null,
        searchQuery: state.searchQuery,
        saving: Boolean(state.saving),
        status: state.status,
        draft: clonePreferences(state.draft),
        activeElement: this.shadow?.activeElement ? { tag: this.shadow.activeElement.tagName, cls: String(this.shadow.activeElement.className || "") } : null,
        detailScroll: detailEl ? { clientHeight: detailEl.clientHeight, scrollHeight: detailEl.scrollHeight, scrollTop: detailEl.scrollTop } : null,
        listScroll: listEl ? { clientHeight: listEl.clientHeight, scrollHeight: listEl.scrollHeight, scrollTop: listEl.scrollTop } : null
      };
    }
    return {
      version: ENGINE_VERSION,
      mode: this.mode,
      disposed: this.disposed,
      breakerOpen: this.breakerOpen,
      recentFailures: this.failureTimes.length,
      dismissed: this.dismissed,
      hiddenNativeMenu: Boolean(this.hiddenMenu?.element?.isConnected),
      catalog: this.catalog.map((item) => item.id),
      prefs: clonePreferences(this.prefs),
      view: vm ? {
        slots: vm.slots.map((skill) => skill ? { id: skill.id, icon: skill.icon, description: skill.description } : null),
        bottom: vm.bottom.map((skill) => ({ id: skill.id, name: skill.name, icon: skill.icon, description: skill.description }))
      } : null,
      panelRect: rect ? { x: rect.x, y: rect.y, width: rect.width, height: rect.height } : null,
      overflow: this.scroller ? {
        scrollLeft: this.scroller.scrollLeft,
        clientWidth: this.scroller.clientWidth,
        scrollWidth: this.scroller.scrollWidth,
        leftFadeVisible: Boolean(left && !left.hidden),
        rightFadeVisible: Boolean(right && !right.hidden),
        scrollbarVisible: Boolean(track && !track.hidden)
      } : null,
      tooltip: tooltipEl && !tooltipEl.hidden ? {
        title: tooltipEl.querySelector(".asd-tooltip-title")?.textContent || "",
        description: tooltipEl.querySelector(".asd-tooltip-desc")?.textContent || "",
        side: tooltipEl.dataset.side,
        rect: tr ? { x: tr.x, y: tr.y, width: tr.width, height: tr.height } : null
      } : null,
      edit,
      layout: this.collectLayout()
    };
  }
  applyPluginSources(next) {
    if (this.disposed || !next || typeof next !== "object") return;
    this.pluginSources = next;
    if (this.mode === "deck") {
      try {
        this.renderDeck();
      } catch (error) {
        this.failOpen(error);
      }
    } else if (this.mode === "edit" && this.editState?.activeTab === "groups") {
      this.renderEditGroupsView();
    }
  }
  dispose(reason = "dispose") {
    if (this.disposed) return;
    this.disposed = true;
    try {
      clearInterval(this.syncInterval);
    } catch {
    }
    try {
      clearInterval(this.watchdogInterval);
    } catch {
    }
    try {
      clearTimeout(this.syncSoonTimer);
    } catch {
    }
    try {
      clearTimeout(this.toastTimer);
    } catch {
    }
    this.syncSoonTimer = null;
    this.toastTimer = null;
    this.toastEl = null;
    try {
      this.closeGroupPopover();
    } catch {
    }
    try {
      this.disconnectMenuObserver();
    } catch {
    }
    try {
      this.tooltip?.hide();
    } catch {
    }
    try {
      this.restoreNativeMenu();
    } catch {
    }
    try {
      this.abort.abort();
    } catch {
    }
    try {
      this.renderAbort?.abort();
    } catch {
    }
    try {
      this.editAbort?.abort();
    } catch {
    }
    try {
      this.mount && (this.mount.innerHTML = "");
    } catch {
    }
    try {
      this.host?.remove();
    } catch {
    }
    try {
      if (globalThis.__agySkillDeck === this.api) delete globalThis.__agySkillDeck;
    } catch {
      try {
        globalThis.__agySkillDeck = void 0;
      } catch {
      }
    }
    this.panel = null;
    this.scroller = null;
    this.host = null;
    this.shadow = null;
    this.mount = null;
  }
};
export function install(boot) {
  const runtime = new SkillDeckRuntime(boot);
  try {
    return runtime.start();
  } catch (error) {
    try {
      runtime.dispose("install-error");
      console.error("[agy-skill-deck] 初始化失败，已恢复原生菜单", error);
    } catch {
    }
    return null;
  }
}
