var __agySkillDeckBundle = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/renderer/main.js
  var main_exports = {};
  __export(main_exports, {
    install: () => install
  });

  // src/renderer/styles.css
  var styles_default = '/* 默认浅色 + data-theme="dark" 深色变量；所有样式位于注入宿主的 Shadow Root 内。 */\n\n.asd-panel,\n.asd-tooltip {\n  --asd-bg: #FFFFFF;\n  --asd-surface: #F9FAFB;\n  --asd-border: #E5E7EB;\n  --asd-border-strong: #D1D5DB;\n  --asd-focus: #9CA3AF;\n  --asd-text: #1F2937;\n  --asd-text-strong: #111827;\n  --asd-text-icon: #374151;\n  --asd-text-muted: #6B7280;\n  --asd-text-subtle: #9CA3AF;\n  --asd-hover: #F3F4F6;\n  --asd-active: #E9EBEE;\n  --asd-divider: #ECEEF0;\n  --asd-disabled: #C4C9D0;\n  --asd-disabled-border: #F0F1F3;\n  --asd-scrollbar-track: #F0F1F3;\n  --asd-scrollbar-thumb: #D1D5DB;\n  --asd-fade-rgb: 255, 255, 255;\n  --asd-shadow: 0 2px 16px rgba(0, 0, 0, 0.08);\n  --asd-shadow-tip: 0 4px 16px rgba(0, 0, 0, 0.08);\n  --asd-error: #B42318;\n  --asd-warn-border: #D97706;\n  --asd-warn-bg: #FFFBEB;\n  --asd-warn-text: #92400E;\n  box-sizing: border-box;\n  font-family: "Segoe UI", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, sans-serif;\n  text-align: left;\n  -webkit-font-smoothing: antialiased;\n}\n\n.asd-panel[data-theme="dark"],\n.asd-tooltip[data-theme="dark"] {\n  --asd-bg: #1E1F24;\n  --asd-surface: #262830;\n  --asd-border: #333640;\n  --asd-border-strong: #454957;\n  --asd-focus: #6B7280;\n  --asd-text: #E5E7EB;\n  --asd-text-strong: #F9FAFB;\n  --asd-text-icon: #D1D5DB;\n  --asd-text-muted: #9CA3AF;\n  --asd-text-subtle: #6B7280;\n  --asd-hover: #2C2F39;\n  --asd-active: #373B47;\n  --asd-divider: #2D303A;\n  --asd-disabled: #555966;\n  --asd-disabled-border: #2B2E38;\n  --asd-scrollbar-track: #292C35;\n  --asd-scrollbar-thumb: #4B5060;\n  --asd-fade-rgb: 30, 31, 36;\n  --asd-shadow: 0 4px 20px rgba(0, 0, 0, 0.42);\n  --asd-shadow-tip: 0 6px 20px rgba(0, 0, 0, 0.48);\n  --asd-error: #F97066;\n  --asd-warn-border: #B45309;\n  --asd-warn-bg: #2D2315;\n  --asd-warn-text: #FCD34D;\n}\n\n@keyframes asd-enter {\n  from { opacity: 0; transform: translateY(4px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n.asd-panel *,\n.asd-panel *::before,\n.asd-panel *::after,\n.asd-tooltip *,\n.asd-tooltip *::before,\n.asd-tooltip *::after {\n  box-sizing: border-box;\n}\n\n.asd-panel {\n  position: fixed;\n  left: 0;\n  top: 0;\n  width: 760px;\n  max-width: calc(100vw - 16px);\n  padding: 14px 11px 14px 10px;\n  background: var(--asd-bg);\n  border: 1px solid var(--asd-border);\n  border-radius: 12px;\n  box-shadow: var(--asd-shadow);\n  color: var(--asd-text);\n  font-size: 13px;\n  line-height: 1.35;\n  pointer-events: auto;\n  user-select: none;\n  -webkit-user-select: none;\n  animation: asd-enter 0.12s ease-out;\n}\n\n.asd-panel :where(button) {\n  appearance: none;\n  -webkit-appearance: none;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: none;\n  color: inherit;\n  font: inherit;\n  line-height: 1;\n  text-align: inherit;\n  cursor: pointer;\n}\n\n.asd-panel :where(button:disabled) {\n  cursor: default;\n}\n\n.asd-panel :where(button:focus-visible),\n.asd-panel :where(input:focus-visible),\n.asd-panel :where(textarea:focus-visible) {\n  outline: 2px solid var(--asd-focus);\n  outline-offset: 1px;\n}\n\n.asd-panel :where(input, textarea) {\n  appearance: none;\n  -webkit-appearance: none;\n  font-family: inherit;\n  margin: 0;\n}\n\n.asd-panel :where(svg) {\n  display: block;\n  flex: none;\n}\n\n.asd-panel [hidden],\n.asd-tooltip[hidden],\n.asd-tooltip-desc[hidden] {\n  display: none !important;\n}\n\n/* ---------- 顶部栏 ---------- */\n.asd-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  height: 28px;\n}\n\n.asd-edit-btn,\n.asd-header-btn {\n  height: 28px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 0 9px 0 8px;\n  border: 1px solid var(--asd-border);\n  border-radius: 7px;\n  background: var(--asd-bg);\n  color: var(--asd-text-icon);\n  font-size: 13px;\n  line-height: 1;\n  white-space: nowrap;\n  transition: background-color 0.12s ease;\n}\n\n.asd-edit-btn:hover,\n.asd-header-btn:hover:not(:disabled) {\n  background: var(--asd-hover);\n}\n\n.asd-edit-btn:active,\n.asd-header-btn:active:not(:disabled) {\n  background: var(--asd-active);\n}\n\n.asd-header-btn .asd-btn-icon,\n.asd-edit-btn .asd-btn-icon {\n  width: 14px;\n  height: 14px;\n  display: inline-flex;\n  color: var(--asd-text-icon);\n  flex: none;\n}\n\n.asd-header-btn.is-primary {\n  border-color: var(--asd-border-strong);\n  color: var(--asd-text-strong);\n  font-weight: 600;\n}\n\n.asd-header-btn:disabled {\n  opacity: 0.55;\n}\n\n.asd-header-left {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n\n.asd-deck-tabs {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  padding: 2px;\n  border: 1px solid var(--asd-border);\n  border-radius: 7px;\n  background: var(--asd-surface);\n}\n\n.asd-tab-btn {\n  height: 22px;\n  padding: 0 8px;\n  border-radius: 5px;\n  color: var(--asd-text-muted);\n  font-size: 11.5px;\n  line-height: 1;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, color 0.12s ease;\n}\n\n.asd-tab-btn:hover:not(:disabled) {\n  color: var(--asd-text);\n  background: var(--asd-hover);\n}\n\n.asd-tab-btn.is-active {\n  background: var(--asd-bg);\n  color: var(--asd-text-strong);\n  font-weight: 600;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);\n}\n\n.asd-tab-btn:disabled {\n  opacity: 0.42;\n}\n\n.asd-hint {\n  color: var(--asd-text-subtle);\n  font-size: 12px;\n  line-height: 1;\n  letter-spacing: 0.1px;\n  white-space: nowrap;\n  padding-right: 1px;\n}\n\n.asd-header-right {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  min-width: 0;\n}\n\n.asd-edit-status {\n  color: var(--asd-text-subtle);\n  font-size: 12px;\n  line-height: 1;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 280px;\n}\n\n.asd-edit-status[data-kind="error"] { color: var(--asd-error); }\n.asd-edit-status[data-kind="busy"] { color: var(--asd-text-muted); }\n.asd-edit-status[data-kind="ok"] { color: var(--asd-text-muted); }\n\n.asd-divider {\n  height: 1px;\n  margin: 10px 0;\n  background: var(--asd-divider);\n}\n\n/* ---------- 1–9 紧凑槽位 ---------- */\n.asd-slots-region {\n  position: relative;\n  min-width: 0;\n}\n\n.asd-slots {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: flex-start;\n  gap: 7px;\n  min-width: 0;\n  overflow-x: auto;\n  overflow-y: hidden;\n  scrollbar-width: none;\n  -ms-overflow-style: none;\n  overscroll-behavior: contain;\n}\n\n.asd-slots::-webkit-scrollbar,\n.asd-edit-slots::-webkit-scrollbar {\n  display: none;\n  width: 0;\n  height: 0;\n}\n\n.asd-slots-region .asd-fade {\n  width: 42px;\n}\n\n.asd-slots-region .asd-scrollbar {\n  margin-top: 5px;\n}\n\n.asd-slot-wrap {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  flex: 0 0 auto;\n  min-width: 32px;\n}\n\n.asd-chip {\n  height: 33px;\n  min-width: 32px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 0 9px 0 8px;\n  border: 1px solid var(--asd-border);\n  border-radius: 8px;\n  background: var(--asd-bg);\n  color: var(--asd-text);\n  font-size: 12.5px;\n  line-height: 1;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n\n.asd-chip:hover {\n  background: var(--asd-hover);\n}\n\n.asd-chip:active {\n  background: var(--asd-active);\n}\n\n.asd-chip-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 14px;\n  height: 14px;\n  color: var(--asd-text-icon);\n  flex: none;\n  line-height: 0;\n}\n\n.asd-chip-label {\n  display: inline-block;\n  max-width: 128px;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  line-height: 16px;\n}\n\n.asd-chip-empty {\n  width: 32px;\n  min-width: 32px;\n  padding: 0;\n  border: 1px dashed var(--asd-border-strong);\n  color: var(--asd-text-subtle);\n  background: var(--asd-bg);\n}\n\n.asd-chip-empty .asd-chip-plus {\n  display: inline-flex;\n  width: 12px;\n  height: 12px;\n  color: var(--asd-text-subtle);\n  line-height: 0;\n}\n\n.asd-chip-empty:hover {\n  background: var(--asd-hover);\n}\n\n.asd-chip-empty:active {\n  background: var(--asd-active);\n}\n\n.asd-chip-missing {\n  border: 1px dashed var(--asd-warn-border);\n  background: var(--asd-warn-bg);\n  color: var(--asd-warn-text);\n}\n\n.asd-slot-number {\n  display: block;\n  height: 11px;\n  color: var(--asd-text-subtle);\n  font-family: Consolas, ui-monospace, monospace;\n  font-size: 11px;\n  line-height: 11px;\n  text-align: center;\n}\n\n/* ---------- 横滑大图块 ---------- */\n.asd-deck {\n  position: relative;\n  min-width: 0;\n}\n\n.asd-scroll-clip {\n  position: relative;\n  min-width: 0;\n}\n\n.asd-scroller {\n  display: flex;\n  align-items: stretch;\n  gap: 10px;\n  overflow-x: auto;\n  overflow-y: hidden;\n  scrollbar-width: none;\n  -ms-overflow-style: none;\n  overscroll-behavior: contain;\n}\n\n.asd-scroller::-webkit-scrollbar {\n  display: none;\n  width: 0;\n  height: 0;\n}\n\n.asd-card {\n  flex: 0 0 142px;\n  width: 142px;\n  min-width: 142px;\n  height: 68px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  padding: 0 8px;\n  border: 1px solid var(--asd-border);\n  border-radius: 9px;\n  background: var(--asd-bg);\n  color: var(--asd-text);\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n\n.asd-card:hover {\n  background: var(--asd-hover);\n}\n\n.asd-card:active {\n  background: var(--asd-active);\n}\n\n.asd-card.is-kb-active {\n  background: var(--asd-hover);\n  border-color: var(--asd-focus);\n  box-shadow: inset 0 0 0 1px var(--asd-focus);\n}\n\n.asd-card-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 19px;\n  height: 19px;\n  color: var(--asd-text-icon);\n  line-height: 0;\n  flex: none;\n}\n\n.asd-card-name {\n  display: block;\n  max-width: 100%;\n  color: var(--asd-text);\n  font-size: 13px;\n  line-height: 17px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.asd-deck-empty {\n  height: 68px;\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: 1px dashed var(--asd-border);\n  border-radius: 9px;\n  color: var(--asd-text-subtle);\n  font-size: 12px;\n}\n\n/* 仅在对应方向有溢出内容时显示；属于功能性遮罩，不是装饰渐变。 */\n.asd-fade {\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  z-index: 2;\n  width: 54px;\n  display: flex;\n  align-items: center;\n  color: var(--asd-text-icon);\n}\n\n.asd-fade-right {\n  right: 0;\n  justify-content: flex-end;\n  padding-right: 5px;\n  border-radius: 0 9px 9px 0;\n  background: linear-gradient(to right, rgba(var(--asd-fade-rgb), 0) 0%, rgba(var(--asd-fade-rgb), 0.9) 52%, rgb(var(--asd-fade-rgb)) 100%);\n}\n\n.asd-fade-left {\n  left: 0;\n  justify-content: flex-start;\n  padding-left: 5px;\n  border-radius: 9px 0 0 9px;\n  background: linear-gradient(to left, rgba(var(--asd-fade-rgb), 0) 0%, rgba(var(--asd-fade-rgb), 0.9) 52%, rgb(var(--asd-fade-rgb)) 100%);\n}\n\n.asd-fade:hover {\n  color: var(--asd-text-strong);\n}\n\n.asd-fade-icon {\n  display: inline-flex;\n  width: 14px;\n  height: 14px;\n  line-height: 0;\n}\n\n.asd-scrollbar {\n  position: relative;\n  height: 3.5px;\n  margin-top: 7px;\n  border-radius: 2px;\n  background: var(--asd-scrollbar-track);\n  overflow: hidden;\n}\n\n.asd-scroll-thumb {\n  position: absolute;\n  top: 0;\n  left: 0;\n  height: 100%;\n  min-width: 24px;\n  border-radius: 2px;\n  background: var(--asd-scrollbar-thumb);\n  will-change: transform;\n}\n\n/* ---------- 独立 Tooltip ---------- */\n.asd-tooltip {\n  position: fixed;\n  left: 0;\n  top: 0;\n  z-index: 2147483601;\n  width: max-content;\n  max-width: 300px;\n  padding: 8px 12px 9px;\n  background: var(--asd-bg);\n  border: 1px solid var(--asd-border);\n  border-radius: 8px;\n  box-shadow: var(--asd-shadow-tip);\n  color: var(--asd-text-icon);\n  pointer-events: none;\n  user-select: none;\n  -webkit-user-select: none;\n}\n\n.asd-tooltip-head {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.asd-tooltip-title {\n  color: var(--asd-text-strong);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 18px;\n}\n\n.asd-tooltip-meta {\n  flex: none;\n  padding: 0 5px;\n  border: 1px solid var(--asd-border);\n  border-radius: 4px;\n  background: var(--asd-surface);\n  color: var(--asd-text-muted);\n  font-family: Consolas, ui-monospace, monospace;\n  font-size: 10.5px;\n  line-height: 16px;\n  white-space: nowrap;\n}\n\n.asd-tooltip-desc {\n  margin-top: 2px;\n  color: var(--asd-text-muted);\n  font-size: 12px;\n  line-height: 17px;\n  white-space: normal;\n  overflow-wrap: anywhere;\n}\n\n.asd-tooltip-arrow {\n  position: absolute;\n  display: block;\n  width: 8px;\n  height: 8px;\n  background: var(--asd-bg);\n  transform: rotate(45deg);\n  pointer-events: none;\n}\n\n.asd-tooltip[data-side="right"] .asd-tooltip-arrow {\n  left: -5px;\n  border-left: 1px solid var(--asd-border);\n  border-bottom: 1px solid var(--asd-border);\n}\n\n.asd-tooltip[data-side="left"] .asd-tooltip-arrow {\n  right: -5px;\n  border-right: 1px solid var(--asd-border);\n  border-top: 1px solid var(--asd-border);\n}\n\n/* ---------- 编辑视图 ---------- */\n.asd-edit-slots {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: flex-start;\n  gap: 7px;\n  min-width: 0;\n  overflow-x: auto;\n  overflow-y: hidden;\n  scrollbar-width: none;\n  -ms-overflow-style: none;\n  overscroll-behavior: contain;\n}\n\n.asd-edit-slot-btn.is-selected {\n  background: var(--asd-hover);\n  border-color: var(--asd-focus);\n  box-shadow: inset 0 0 0 0.5px var(--asd-focus);\n}\n\n.asd-edit-slot-wrap.is-drag-over .asd-edit-slot-btn {\n  border-color: var(--asd-text-strong);\n  border-style: dashed;\n  background: var(--asd-hover);\n}\n\n.asd-edit-slot-wrap[draggable="true"] .asd-edit-slot-btn {\n  cursor: grab;\n}\n\n.asd-edit-slot-wrap[draggable="true"] .asd-edit-slot-btn:active {\n  cursor: grabbing;\n}\n\n.asd-edit-slot-changed {\n  box-shadow: 0 0 0 1px var(--asd-border-strong);\n}\n\n.asd-edit-slot-wrap.is-selected .asd-slot-number {\n  color: var(--asd-text-icon);\n  font-weight: 600;\n}\n\n.asd-slot-tools {\n  min-height: 24px;\n  margin-top: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.asd-slot-caption {\n  min-width: 0;\n  color: var(--asd-text-muted);\n  font-size: 12px;\n  line-height: 16px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.asd-slot-caption strong {\n  color: var(--asd-text-icon);\n  font-weight: 600;\n}\n\n.asd-slot-tool-buttons {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex: none;\n}\n\n.asd-mini-btn {\n  height: 24px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 3px;\n  padding: 0 8px;\n  border: 1px solid var(--asd-border);\n  border-radius: 6px;\n  background: var(--asd-bg);\n  color: var(--asd-text-icon);\n  font-size: 11.5px;\n  line-height: 1;\n  white-space: nowrap;\n  transition: background-color 0.12s ease;\n}\n\n.asd-mini-btn:hover:not(:disabled) {\n  background: var(--asd-hover);\n}\n\n.asd-mini-btn:active:not(:disabled) {\n  background: var(--asd-active);\n}\n\n.asd-mini-btn .asd-mini-icon {\n  display: inline-flex;\n  width: 11px;\n  height: 11px;\n  line-height: 0;\n}\n\n.asd-mini-btn:disabled {\n  color: var(--asd-disabled);\n  border-color: var(--asd-disabled-border);\n}\n\n.asd-edit-toolbar {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-bottom: 9px;\n}\n\n.asd-search-box {\n  flex: 1 1 auto;\n  min-width: 0;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 0 9px;\n  border: 1px solid var(--asd-border);\n  border-radius: 7px;\n  background: var(--asd-bg);\n}\n\n.asd-search-box:focus-within {\n  border-color: var(--asd-focus);\n}\n\n.asd-search-icon {\n  display: inline-flex;\n  width: 14px;\n  height: 14px;\n  color: var(--asd-text-subtle);\n  flex: none;\n  line-height: 0;\n}\n\n.asd-search-input {\n  flex: 1 1 auto;\n  min-width: 0;\n  height: 28px;\n  padding: 0;\n  border: 0;\n  outline: 0;\n  background: transparent;\n  color: var(--asd-text);\n  font-size: 12.5px;\n  line-height: normal;\n  user-select: text;\n  -webkit-user-select: text;\n}\n\n.asd-search-input::placeholder {\n  color: var(--asd-text-subtle);\n}\n\n.asd-count {\n  flex: none;\n  padding-right: 2px;\n  color: var(--asd-text-subtle);\n  font-size: 12px;\n  line-height: 1;\n  white-space: nowrap;\n}\n\n.asd-edit-body {\n  display: flex;\n  align-items: stretch;\n  gap: 10px;\n  height: 320px;\n}\n\n.asd-skill-list {\n  flex: 1 1 auto;\n  min-width: 0;\n  padding: 4px;\n  border: 1px solid var(--asd-border);\n  border-radius: 9px;\n  background: var(--asd-bg);\n  overflow-y: auto;\n  overflow-x: hidden;\n  scrollbar-width: thin;\n  scrollbar-color: var(--asd-scrollbar-thumb) transparent;\n}\n\n.asd-skill-list::-webkit-scrollbar,\n.asd-detail::-webkit-scrollbar {\n  width: 6px;\n  height: 6px;\n}\n\n.asd-skill-list::-webkit-scrollbar-thumb,\n.asd-detail::-webkit-scrollbar-thumb {\n  background: var(--asd-scrollbar-thumb);\n  border-radius: 3px;\n}\n\n.asd-skill-list::-webkit-scrollbar-track,\n.asd-detail::-webkit-scrollbar-track {\n  background: transparent;\n}\n\n.asd-skill-row {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 7px;\n  border: 1px solid transparent;\n  border-radius: 7px;\n  background: var(--asd-bg);\n  color: var(--asd-text);\n  text-align: left;\n  transition: background-color 0.1s ease;\n}\n\n.asd-skill-row + .asd-skill-row {\n  margin-top: 1px;\n}\n\n.asd-skill-row:hover {\n  background: var(--asd-surface);\n}\n\n.asd-skill-row.is-selected {\n  background: var(--asd-hover);\n  border-color: var(--asd-border);\n}\n\n.asd-skill-row-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 15px;\n  height: 15px;\n  color: var(--asd-text-icon);\n  flex: none;\n  line-height: 0;\n}\n\n.asd-skill-row-main {\n  flex: 1 1 auto;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n\n.asd-skill-row-name {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  min-width: 0;\n  color: var(--asd-text);\n  font-size: 12.5px;\n  line-height: 17px;\n}\n\n.asd-skill-name-text {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.asd-skill-flag {\n  flex: none;\n  display: inline-block;\n  padding: 0 4px;\n  border: 1px solid var(--asd-border);\n  border-radius: 4px;\n  background: var(--asd-surface);\n  color: var(--asd-text-muted);\n  font-size: 10px;\n  font-weight: 400;\n  line-height: 14px;\n  white-space: nowrap;\n}\n\n.asd-skill-row-desc {\n  display: block;\n  min-width: 0;\n  color: var(--asd-text-muted);\n  font-size: 11.5px;\n  line-height: 15px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.asd-slot-badge {\n  flex: none;\n  min-width: 19px;\n  height: 19px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 5px;\n  border: 1px solid var(--asd-border);\n  border-radius: 6px;\n  background: var(--asd-hover);\n  color: var(--asd-text-icon);\n  font-family: Consolas, ui-monospace, monospace;\n  font-size: 11px;\n  line-height: 1;\n}\n\n.asd-list-empty {\n  padding: 28px 8px;\n  color: var(--asd-text-subtle);\n  font-size: 12px;\n  line-height: 18px;\n  text-align: center;\n}\n\n.asd-detail {\n  flex: 0 0 322px;\n  width: 322px;\n  min-width: 0;\n  padding: 9px 10px 10px;\n  border: 1px solid var(--asd-border);\n  border-radius: 9px;\n  background: var(--asd-bg);\n  overflow-y: auto;\n  overflow-x: hidden;\n  scrollbar-width: thin;\n  scrollbar-color: var(--asd-scrollbar-thumb) transparent;\n}\n\n.asd-detail-empty {\n  width: 100%;\n  height: 100%;\n  min-height: 120px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 16px;\n  color: var(--asd-text-subtle);\n  font-size: 12px;\n  line-height: 18px;\n  text-align: center;\n}\n\n.asd-detail-head {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n  min-height: 18px;\n  margin-bottom: 8px;\n}\n\n.asd-detail-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 16px;\n  height: 16px;\n  color: var(--asd-text-icon);\n  flex: none;\n  line-height: 0;\n}\n\n.asd-detail-name {\n  min-width: 0;\n  color: var(--asd-text-strong);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 18px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.asd-detail-bound {\n  flex: none;\n  margin-left: auto;\n  padding: 1px 6px;\n  border: 1px solid var(--asd-border);\n  border-radius: 5px;\n  background: var(--asd-surface);\n  color: var(--asd-text-muted);\n  font-size: 11px;\n  line-height: 15px;\n  white-space: nowrap;\n}\n\n.asd-detail-label-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  min-height: 16px;\n  margin-bottom: 4px;\n}\n\n.asd-detail-label-group {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.asd-detail-label {\n  color: var(--asd-text-muted);\n  font-size: 11.5px;\n  line-height: 16px;\n  white-space: nowrap;\n}\n\n.asd-desc-counter {\n  color: var(--asd-text-subtle);\n  font-family: Consolas, ui-monospace, monospace;\n  font-size: 10.5px;\n  line-height: 16px;\n}\n\n.asd-text-btn {\n  padding: 0;\n  border: 0;\n  background: none;\n  color: var(--asd-text-muted);\n  font-size: 11px;\n  line-height: 16px;\n  white-space: nowrap;\n  text-decoration: underline;\n  text-underline-offset: 2px;\n  cursor: pointer;\n}\n\n.asd-text-btn:hover {\n  color: var(--asd-text-strong);\n}\n\n.asd-icon-grid {\n  display: grid;\n  grid-template-columns: repeat(6, 1fr);\n  gap: 4px;\n  margin-bottom: 8px;\n}\n\n.asd-icon-btn {\n  height: 26px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 1px solid transparent;\n  border-radius: 6px;\n  background: var(--asd-bg);\n  color: var(--asd-text-icon);\n  cursor: pointer;\n  transition: background-color 0.1s ease;\n}\n\n.asd-icon-btn:hover {\n  background: var(--asd-hover);\n}\n\n.asd-icon-btn.is-selected {\n  background: var(--asd-hover);\n  border-color: var(--asd-focus);\n}\n\n.asd-icon-btn svg {\n  display: block;\n}\n\n.asd-desc-input {\n  display: block;\n  width: 100%;\n  height: 48px;\n  padding: 4px 6px;\n  border: 1px solid var(--asd-border);\n  border-radius: 6px;\n  background: var(--asd-bg);\n  color: var(--asd-text-icon);\n  font-size: 12px;\n  line-height: 17px;\n  resize: none;\n  overflow-y: auto;\n  outline: none;\n  user-select: text;\n  -webkit-user-select: text;\n}\n\n.asd-desc-input:focus {\n  border-color: var(--asd-focus);\n}\n\n.asd-desc-input::placeholder {\n  color: var(--asd-text-subtle);\n}\n\n.asd-detail-actions {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-top: 8px;\n}\n\n.asd-bind-btn {\n  flex: 1 1 auto;\n  height: 28px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  padding: 0 8px;\n  border: 1px solid var(--asd-border-strong);\n  border-radius: 7px;\n  background: var(--asd-surface);\n  color: var(--asd-text-strong);\n  font-size: 12px;\n  font-weight: 600;\n  line-height: 1;\n  white-space: nowrap;\n  transition: background-color 0.12s ease;\n}\n\n.asd-bind-btn:hover:not(:disabled) {\n  background: var(--asd-hover);\n}\n\n.asd-bind-btn:active:not(:disabled) {\n  background: var(--asd-active);\n}\n\n.asd-bind-btn:disabled {\n  opacity: 0.55;\n}\n\n.asd-detail-toggles {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 4px 12px;\n  margin-top: 7px;\n  color: var(--asd-text-muted);\n  font-size: 11.5px;\n  line-height: 16px;\n}\n\n.asd-check {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  white-space: nowrap;\n  cursor: pointer;\n}\n\n.asd-check input[type="checkbox"] {\n  width: 12px;\n  height: 12px;\n  margin: 0;\n  accent-color: var(--asd-text-icon);\n  cursor: pointer;\n}\n\n.asd-edit-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-top: 9px;\n  padding-top: 8px;\n  border-top: 1px solid var(--asd-divider);\n  color: var(--asd-text-subtle);\n  font-size: 11px;\n  line-height: 1;\n}\n\n.asd-footer-meta {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.asd-footer-actions {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  flex: none;\n}\n\n.asd-toast {\n  position: fixed;\n  left: 50%;\n  bottom: 20px;\n  z-index: 2147483602;\n  padding: 6px 12px;\n  border: 1px solid var(--asd-border-strong);\n  border-radius: 999px;\n  background: var(--asd-bg);\n  color: var(--asd-text-strong);\n  box-shadow: var(--asd-shadow-tip);\n  font-family: "Segoe UI", "Microsoft YaHei UI", system-ui, sans-serif;\n  font-size: 12px;\n  line-height: 1.2;\n  transform: translateX(-50%);\n  pointer-events: none;\n  animation: asd-enter 0.14s ease-out;\n}\n\n/* 极轻的禁用/空槽反馈，不使用装饰性动画。 */\n@keyframes asd-nudge {\n  0%, 100% { transform: translateY(0); }\n  50% { transform: translateY(-1px); }\n}\n\n.asd-chip.asd-nudge {\n  animation: asd-nudge 0.18s ease;\n}\n\n@media (max-width: 680px) {\n  .asd-edit-body {\n    flex-direction: column;\n    height: auto;\n    max-height: 440px;\n  }\n  .asd-skill-list {\n    max-height: 160px;\n  }\n  .asd-detail {\n    flex: 0 0 auto;\n    width: 100%;\n  }\n  .asd-hint {\n    display: none;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .asd-panel { animation: none; }\n  .asd-toast { animation: none; }\n  .asd-chip.asd-nudge { animation: none; }\n  .asd-panel * { transition: none !important; }\n}\n';

  // assets/preset-skills.json
  var preset_skills_default = {
    version: 1,
    triggerMode: "overlay",
    inputMethod: "unicode",
    escDelayMs: 50,
    hotkeyEnabled: true,
    hotkeyModifiers: "Alt",
    hotkeyKey: "/",
    tooltipDelayMs: 180,
    hideOnNonDigitTyping: true,
    paused: false,
    matchRules: {
      processNames: [
        "Antigravity",
        "agy"
      ],
      titleKeywords: [
        "Antigravity"
      ],
      requireTitleIfProcessMatches: false,
      boundProcessExact: "",
      boundTitleContains: ""
    },
    anchor: {
      anchor: "bottomCenter",
      offsetX: 0,
      offsetY: 112,
      panelWidth: 760
    },
    quickSlots: [
      "compact",
      "btw",
      "plan",
      "goal",
      "browser",
      "learn",
      "",
      "",
      ""
    ],
    skills: [
      {
        id: "compact",
        name: "compact",
        description: "立即压缩当前会话（总结历史内容以释放上下文窗口）。",
        icon: "chevrons-down-up"
      },
      {
        id: "btw",
        name: "btw",
        description: "临时发起支线提问（默认预置项，可在编辑页修改说明）。",
        icon: "git-branch"
      },
      {
        id: "plan",
        name: "plan",
        description: "执行任务前先制定详细计划。",
        icon: "clipboard-list"
      },
      {
        id: "goal",
        name: "goal",
        description: "持续执行，直到指定目标完全达成。",
        icon: "timer"
      },
      {
        id: "browser",
        name: "browser",
        description: "调用浏览器智能体处理网页任务。",
        icon: "globe"
      },
      {
        id: "learn",
        name: "learn",
        description: "复盘近期的成功经验或修正，沉淀为可复用的技能或规则。",
        icon: "lightbulb"
      },
      {
        id: "schedule",
        name: "schedule",
        description: "按周期计划或一次性定时执行指令。",
        icon: "clock"
      },
      {
        id: "grill-me",
        name: "grill-me",
        description: "通过交互式问答对齐方案细节。",
        icon: "message-square-text"
      },
      {
        id: "teamwork",
        name: "teamwork",
        description: "调用多智能体协作团队自主完成大型项目。",
        icon: "network"
      }
    ]
  };

  // src/renderer/model.js
  var SLOT_COUNT = 9;
  var FALLBACK_ICON = "sparkles";
  var VALID_THEMES = Object.freeze(["auto", "light", "dark"]);
  var BUILTIN_ZH_DESCRIPTIONS = Object.freeze({
    "agy-customizations": "Antigravity 自定义系统完整指南，说明规则、技能、插件、钩子与 MCP 服务器的加载优先级与创建方式。",
    "antigravity-guide": "Google Antigravity 使用与实时文档指南，覆盖功能、模型、登录、套餐、配额与计费说明。",
    automation: "交互式设计与排查定时后台自动化任务（如每日摘要、周期提醒或未触发诊断）。",
    "branch-session": "从完整本地对话记录的指定轮次分叉创建新会话。",
    "deep-research": "启动多个并行子智能体，从多角度检索、分析并综合复杂课题的深度研究报告。",
    "gemini-frontend-design": "设计和构建精致的网站与 Web 应用界面，涵盖布局、配色、排版、视觉素材与动效。",
    generative_ui: "在对话中或独立文档里渲染丰富的交互式 HTML 图表、可视化组件与教学演示。",
    grilling: "通过连续追问对方案、决策或想法进行压力测试，帮助梳理盲点与关键取舍。",
    "mcp-app-development": "构建、打包与调试 Antigravity MCP 应用，为 MCP 工具提供内联或侧栏交互界面。",
    "migrate-agent-settings": "将其他编程智能体（Claude Code、Codex、Cursor、Gemini CLI）的 MCP、技能、规则与命令迁移为 Antigravity 插件。",
    "migrate-workflows": "自动扫描并将旧版工作流迁移为新版技能（SKILL.md），同时安全归档旧文件。",
    plugin: "管理与创建插件（打包技能、智能体、规则、MCP 与钩子），支持统一安装与启停。",
    "run-workflow": "编写并运行动态 Python 工作流脚本，编排多个智能体的并行、流水线与汇总任务。",
    swarm: "使用多智能体协作群体（Swarm）共同处理需要分工协同的大型任务。",
    swarm_monitor: "仅供原生 Swarm 协作中的监控成员使用，定时检查整体进度并唤醒停滞成员。",
    swarm_pane: "仅供 /swarm 协调者使用，用于维护 Swarm 面板中的目标、分组与进度视图。",
    theme: "创建、定制与打包 UI 主题插件（配色、语法高亮与首页/聊天壁纸）。",
    "ui-plugin-navigation": "发现与当前任务相关的 UI 插件面板，并在对话中提供一键打开侧栏的快捷入口。"
  });
  function hasCjk(text) {
    return /[\u3400-\u9fff]/.test(String(text || ""));
  }
  function cleanTheme(value) {
    return VALID_THEMES.includes(value) ? value : "auto";
  }
  function cloneUsage(usage) {
    if (!isRecord(usage)) return {};
    const result = {};
    for (const [id, entry] of Object.entries(usage)) {
      if (!id || !isRecord(entry)) continue;
      const count = Math.max(0, Math.floor(Number(entry.count) || 0));
      const lastUsedAt = Math.max(0, Math.floor(Number(entry.lastUsedAt) || 0));
      if (count > 0) result[id] = { count, lastUsedAt };
    }
    return result;
  }
  var DEFAULT_ICON_HINTS = Object.freeze({
    boost: "zap",
    "agy-customizations": "layers",
    "antigravity-guide": "compass",
    automation: "clock",
    "branch-session": "git-branch",
    "deep-research": "search",
    "gemini-frontend-design": "code",
    "gemini-neko-cockpit": "star",
    generative_ui: "layers",
    grilling: "message-square-text",
    "mcp-app-development": "wrench",
    "migrate-agent-settings": "wrench",
    "migrate-workflows": "git-branch",
    plugin: "wrench",
    "run-workflow": "send",
    swarm: "network",
    theme: "sparkles",
    feedback: "send",
    summary: "file-text",
    review: "file-text",
    "agy-skill-deck": "layers"
  });
  function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }
  function clonePreferences(preferences) {
    return {
      version: 1,
      quickSlots: Array.from({ length: SLOT_COUNT }, (_, i) => preferences?.quickSlots?.[i] ?? ""),
      iconOverrides: { ...preferences?.iconOverrides || {} },
      descriptionOverrides: { ...preferences?.descriptionOverrides || {} },
      hidden: [...preferences?.hidden || []],
      pinned: [...preferences?.pinned || []],
      theme: cleanTheme(preferences?.theme),
      usage: cloneUsage(preferences?.usage)
    };
  }
  function defaultIconFor(id, { presetSkills, iconNames }) {
    const candidate = presetSkills?.[id]?.icon || DEFAULT_ICON_HINTS[id] || FALLBACK_ICON;
    return iconNames?.has(candidate) ? candidate : FALLBACK_ICON;
  }
  function hasOwn(object, key) {
    return Object.prototype.hasOwnProperty.call(object || {}, key);
  }
  function deriveViewModel({ catalog, preferences, presetSkills, iconNames, presetDescriptions }) {
    const prefs = preferences || {};
    const overrides = isRecord(prefs.iconOverrides) ? prefs.iconOverrides : {};
    const descriptions = isRecord(prefs.descriptionOverrides) ? prefs.descriptionOverrides : {};
    const hidden = new Set(Array.isArray(prefs.hidden) ? prefs.hidden : []);
    const pinned = Array.isArray(prefs.pinned) ? prefs.pinned : [];
    const byId = /* @__PURE__ */ new Map();
    const effectiveAll = [];
    for (const raw of Array.isArray(catalog) ? catalog : []) {
      const id = String(raw?.id ?? raw?.name ?? "").trim();
      if (!id || byId.has(id)) continue;
      const icon = typeof overrides[id] === "string" && iconNames?.has(overrides[id]) ? overrides[id] : defaultIconFor(id, { presetSkills, iconNames });
      const rawDesc = typeof raw.description === "string" ? raw.description.trim() : "";
      const zhFallback = BUILTIN_ZH_DESCRIPTIONS[id] || "";
      const nativeDescription = rawDesc ? hasCjk(rawDesc) ? rawDesc : zhFallback || rawDesc : zhFallback || presetDescriptions?.[id] || "";
      const description = hasOwn(descriptions, id) && typeof descriptions[id] === "string" ? descriptions[id] : nativeDescription;
      const skill = {
        id,
        name: raw.name ?? id,
        description,
        nativeDescription,
        icon,
        iconOverridden: Boolean(overrides[id] && iconNames?.has(overrides[id])),
        descriptionOverridden: hasOwn(descriptions, id) && typeof descriptions[id] === "string",
        hidden: hidden.has(id),
        pinned: pinned.includes(id)
      };
      byId.set(id, skill);
      effectiveAll.push(skill);
    }
    const slots = [];
    const missingBindings = [];
    const boundIds = /* @__PURE__ */ new Set();
    for (let i = 0; i < SLOT_COUNT; i++) {
      const id = typeof prefs.quickSlots?.[i] === "string" ? prefs.quickSlots[i] : "";
      if (id && byId.has(id) && !boundIds.has(id)) {
        boundIds.add(id);
        slots.push(byId.get(id));
      } else {
        if (id && !byId.has(id) && !boundIds.has(id)) {
          missingBindings.push({ index: i, id });
        }
        slots.push(null);
      }
    }
    const remaining = effectiveAll.filter((s) => !boundIds.has(s.id) && !s.hidden);
    const remainingById = new Map(remaining.map((s) => [s.id, s]));
    const pinnedSkills = [];
    for (const id of pinned) {
      if (remainingById.has(id)) {
        pinnedSkills.push(remainingById.get(id));
        remainingById.delete(id);
      }
    }
    const bottom = [...pinnedSkills, ...remaining.filter((s) => remainingById.has(s.id))];
    return {
      slots,
      missingBindings,
      bottom,
      all: effectiveAll,
      byId,
      boundIds,
      boundCount: slots.filter(Boolean).length,
      hiddenCount: effectiveAll.filter((s) => s.hidden).length
    };
  }
  function filterDeckSkills(skills, mode, usage) {
    const list = Array.isArray(skills) ? skills : [];
    if (mode === "pinned") return list.filter((s) => s.pinned);
    if (mode === "recent") {
      const map = isRecord(usage) ? usage : {};
      return list.filter((s) => (Number(map[s.id]?.count) || 0) > 0).slice().sort((a, b) => {
        const ua = map[a.id] || {};
        const ub = map[b.id] || {};
        return (Number(ub.lastUsedAt) || 0) - (Number(ua.lastUsedAt) || 0) || (Number(ub.count) || 0) - (Number(ua.count) || 0);
      });
    }
    return list.slice();
  }
  function computeOverflowMetrics({ scrollLeft = 0, clientWidth = 0, scrollWidth = 0, trackWidth = 0 } = {}) {
    const max = Math.max(0, scrollWidth - clientWidth);
    const hasOverflow = max > 1;
    const showLeft = hasOverflow && scrollLeft > 1;
    const showRight = hasOverflow && scrollLeft < max - 1;
    let thumbWidth = 0;
    let thumbOffset = 0;
    if (hasOverflow && trackWidth > 0 && scrollWidth > 0) {
      thumbWidth = Math.max(24, Math.round(trackWidth * clientWidth / scrollWidth));
      const travel = Math.max(0, trackWidth - thumbWidth);
      thumbOffset = Math.round(Math.max(0, Math.min(travel, scrollLeft / max * travel)));
    }
    return { max, hasOverflow, showLeft, showRight, thumbWidth, thumbOffset };
  }
  function isUnfilteredSlashToken(text) {
    if (typeof text !== "string") return false;
    const value = text.replace(/[\u200b\ufeff]+$/g, "");
    if (!value.endsWith("/")) return false;
    if (value.length === 1) return true;
    return /\s/.test(value[value.length - 2]);
  }
  function filterSkills(skills, query) {
    const keyword = String(query ?? "").trim().toLowerCase();
    if (!keyword) return skills.slice();
    const words = keyword.split(/\s+/).filter(Boolean);
    return skills.filter((skill) => {
      const haystack = `${skill.id} ${skill.name} ${skill.nativeDescription || ""} ${skill.description || ""}`.toLowerCase();
      return words.every((word) => haystack.includes(word));
    });
  }
  function moveSlot(quickSlots, from, to) {
    const next = Array.from({ length: SLOT_COUNT }, (_, i) => quickSlots?.[i] ?? "");
    if (from < 0 || to < 0 || from >= SLOT_COUNT || to >= SLOT_COUNT || from === to) return next;
    [next[from], next[to]] = [next[to], next[from]];
    return next;
  }
  function bindSlot(quickSlots, index, skillId) {
    const next = Array.from({ length: SLOT_COUNT }, (_, i) => quickSlots?.[i] ?? "");
    if (index < 0 || index >= SLOT_COUNT) return next;
    for (let i = 0; i < SLOT_COUNT; i++) if (next[i] === skillId) next[i] = "";
    next[index] = skillId || "";
    return next;
  }

  // assets/lucide-icons.json
  var lucide_icons_default = {
    viewBox: "0 0 24 24",
    stroke: "#374151",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    skillIcons: {
      "chevrons-down-up": { label: "压缩", path: "M7,20 L12,15 L17,20 M7,4 L12,9 L17,4" },
      "git-branch": { label: "分支", path: "M6,3 L6,15 M15,6 A3,3 0 1,0 21,6 A3,3 0 1,0 15,6 Z M3,18 A3,3 0 1,0 9,18 A3,3 0 1,0 3,18 Z M18,9 A9,9 0 0,1 9,18" },
      "clipboard-list": { label: "计划", path: "M9,2 H15 A1,1 0 0,1 16,3 V5 A1,1 0 0,1 15,6 H9 A1,1 0 0,1 8,5 V3 A1,1 0 0,1 9,2 Z M16,4 H18 A2,2 0 0,1 20,6 V20 A2,2 0 0,1 18,22 H6 A2,2 0 0,1 4,20 V6 A2,2 0 0,1 6,4 H8 M12,11 H16 M12,16 H16 M8,11 H8.01 M8,16 H8.01" },
      timer: { label: "目标", path: "M10,2 H14 M12,14 L15,11 M4,14 A8,8 0 1,0 20,14 A8,8 0 1,0 4,14 Z" },
      globe: { label: "网页", path: "M2,12 A10,10 0 1,0 22,12 A10,10 0 1,0 2,12 Z M12,2 A14.5,14.5 0 0,0 12,22 M12,2 A14.5,14.5 0 0,1 12,22 M2,12 H22" },
      lightbulb: { label: "灵感", path: "M15,14 C15.2,13 15.7,12.3 16.5,11.5 C17.5,10.6 18,9.3 18,8 A6,6 0 0,0 6,8 C6,9 6.2,10.2 7.5,11.5 C8.2,12.2 8.8,13 9,14 M9,18 H15 M10,22 H14" },
      clock: { label: "定时", path: "M2,12 A10,10 0 1,0 22,12 A10,10 0 1,0 2,12 Z M12,6 V12 L16,14" },
      "message-square-text": { label: "问答", path: "M21,15 A2,2 0 0,1 19,17 H7 L3,21 V5 A2,2 0 0,1 5,3 H19 A2,2 0 0,1 21,5 Z M13,8 H7 M17,12 H7" },
      network: { label: "协作", path: "M16,16 H22 V22 H16 Z M2,16 H8 V22 H2 Z M9,2 H15 V8 H9 Z M5,16 V13 A1,1 0 0,1 6,12 H18 A1,1 0 0,1 19,13 V16 M12,12 V8" },
      "file-text": { label: "文档", path: "M15,2 H6 A2,2 0 0,0 4,4 V20 A2,2 0 0,0 6,22 H18 A2,2 0 0,0 20,20 V7 Z M14,2 V6 A2,2 0 0,0 16,8 H20 M10,9 H8 M16,13 H8 M16,17 H8" },
      terminal: { label: "终端", path: "M4,17 L10,11 L4,5 M12,19 H20" },
      code: { label: "代码", path: "M16,18 L22,12 L16,6 M8,6 L2,12 L8,18" },
      search: { label: "检索", path: "M3,11 A8,8 0 1,0 19,11 A8,8 0 1,0 3,11 Z M21,21 L16.65,16.65" },
      sparkles: { label: "星光", path: "M12,3 L13.9,8.8 L19.7,10.7 L13.9,12.6 L12,18.4 L10.1,12.6 L4.3,10.7 L10.1,8.8 Z M19,3 V7 M21,5 H17 M5,17 V20 M6.5,18.5 H3.5" },
      wrench: { label: "工具", path: "M14.7,6.3 A1,1 0 0,0 14.7,7.7 L16.3,9.3 A1,1 0 0,0 17.7,9.3 L21.47,5.53 A6,6 0 0,1 13.53,13.47 L6.91,20.09 A2.12,2.12 0 0,1 3.91,17.09 L10.53,10.47 A6,6 0 0,1 18.47,2.53 Z" },
      bookmark: { label: "书签", path: "M19,21 L12,17 L5,21 V5 A2,2 0 0,1 7,3 H17 A2,2 0 0,1 19,5 Z" },
      zap: { label: "闪电", path: "M13,2 L4,14 H12 L11,22 L20,10 H12 Z" },
      layers: { label: "图层", path: "M12,2 L2,7 L12,12 L22,7 Z M2,12 L12,17 L22,12 M2,17 L12,22 L22,17" },
      "check-circle": { label: "校验", path: "M2,12 A10,10 0 1,0 22,12 A10,10 0 1,0 2,12 Z M8.5,12.5 L11,15 L15.5,9.5" },
      compass: { label: "导航", path: "M2,12 A10,10 0 1,0 22,12 A10,10 0 1,0 2,12 Z M16.2,7.8 L14.1,14.1 L7.8,16.2 L9.9,9.9 Z" },
      database: { label: "数据", path: "M3,5 A9,3 0 1,0 21,5 A9,3 0 1,0 3,5 Z M3,5 V19 A9,3 0 0,0 21,19 V5 M3,12 A9,3 0 0,0 21,12" },
      shield: { label: "安全", path: "M12,22 C12,22 20,18 20,12 V5 L12,2 L4,5 V12 C4,18 12,22 12,22 Z" },
      send: { label: "发送", path: "M22,2 L11,13 M22,2 L15,22 L11,13 L2,9 Z" },
      star: { label: "收藏", path: "M12,2 L15.1,8.3 L22,9.3 L17,14.1 L18.2,21 L12,17.7 L5.8,21 L7,14.1 L2,9.3 L8.9,8.3 Z" }
    },
    uiIcons: {
      pencil: "M17,3 A2.828,2.828 0 0,1 21,7 L7.5,20.5 L2,22 L3.5,16.5 Z M15,5 L19,9",
      plus: "M5,12 H19 M12,5 V19",
      "chevron-right": "M9,18 L15,12 L9,6",
      "chevron-left": "M15,18 L9,12 L15,6",
      close: "M18,6 L6,18 M6,6 L18,18",
      check: "M20,6 L9,17 L4,12",
      trash: "M3,6 H21 M19,6 V20 A2,2 0 0,1 17,22 H7 A2,2 0 0,1 5,20 V6 M8,6 V4 A2,2 0 0,1 10,2 H14 A2,2 0 0,1 16,4 V6 M10,11 V17 M14,11 V17"
    }
  };

  // src/renderer/icons.js
  var ICON_NAMES = Object.freeze(Object.keys(lucide_icons_default.skillIcons));
  var ICON_SET = new Set(ICON_NAMES);
  var ICON_ENTRIES = Object.freeze(
    ICON_NAMES.map((name) => ({ name, label: lucide_icons_default.skillIcons[name].label || name }))
  );
  function pathFor(name) {
    return lucide_icons_default.skillIcons[name]?.path || lucide_icons_default.uiIcons[name] || lucide_icons_default.skillIcons.sparkles.path;
  }
  function iconSvg(name, size = 16, className = "") {
    const path = pathFor(name);
    const cls = className ? ` class="${className}"` : "";
    return `<svg${cls} xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${path}"/></svg>`;
  }
  function uiIconSvg(name, size = 14, className = "") {
    const path = lucide_icons_default.uiIcons[name] || lucide_icons_default.skillIcons.sparkles.path;
    const cls = className ? ` class="${className}"` : "";
    return `<svg${cls} xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${path}"/></svg>`;
  }

  // src/renderer/tooltip.js
  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }
  var TooltipController = class {
    constructor(shadowRoot, { delayMs = 180 } = {}) {
      this.shadowRoot = shadowRoot;
      this.delayMs = Math.max(0, Number(delayMs) || 180);
      this.timer = null;
      this.pendingTile = null;
      this.visibleTile = null;
      this.el = null;
    }
    mount() {
      if (this.el) return;
      const el = document.createElement("div");
      el.className = "asd-tooltip";
      el.setAttribute("role", "tooltip");
      el.dataset.side = "right";
      el.hidden = true;
      el.innerHTML = [
        '<span class="asd-tooltip-arrow" aria-hidden="true"></span>',
        '<div class="asd-tooltip-head">',
        '<div class="asd-tooltip-title"></div>',
        '<div class="asd-tooltip-meta" hidden></div>',
        "</div>",
        '<div class="asd-tooltip-desc"></div>'
      ].join("");
      this.shadowRoot.appendChild(el);
      this.el = el;
    }
    setTheme(theme) {
      if (this.el) this.el.dataset.theme = theme === "dark" ? "dark" : "light";
    }
    /** 鼠标进入图块后延迟显示；相同图块重复进入不重置计时。 */
    request(tile, skill, metaText = "") {
      if (!tile || !skill || !this.el) return;
      if (this.visibleTile === tile) return;
      if (this.pendingTile?.tile === tile && this.timer) return;
      this.hide();
      this.pendingTile = { tile, skill, metaText };
      this.timer = setTimeout(() => {
        this.timer = null;
        const pending = this.pendingTile;
        this.pendingTile = null;
        if (!pending || !pending.tile.isConnected) return;
        this.show(pending.tile, pending.skill, pending.metaText);
      }, this.delayMs);
    }
    /** 移开、滚动、点击或切换视图时立即隐藏。 */
    hide() {
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
      this.pendingTile = null;
      this.visibleTile = null;
      if (this.el) this.el.hidden = true;
    }
    show(tile, skill, metaText = "") {
      if (!this.el || !tile?.isConnected) return;
      const titleEl = this.el.querySelector(".asd-tooltip-title");
      const metaEl = this.el.querySelector(".asd-tooltip-meta");
      const descEl = this.el.querySelector(".asd-tooltip-desc");
      titleEl.textContent = skill.name || skill.id;
      if (metaEl) {
        metaEl.textContent = metaText || "";
        metaEl.hidden = !metaText;
      }
      descEl.textContent = skill.description || "";
      descEl.hidden = !skill.description;
      this.el.hidden = false;
      this.el.style.visibility = "hidden";
      this.el.style.left = "0px";
      this.el.style.top = "0px";
      this.el.style.maxWidth = "";
      const rect = tile.getBoundingClientRect();
      const margin = 8;
      const gap = 10;
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      let width = this.el.offsetWidth;
      let height = this.el.offsetHeight;
      const preferredRight = rect.right + gap;
      const canRight = preferredRight + width <= viewportWidth - margin;
      const side = canRight ? "right" : "left";
      let left = side === "right" ? preferredRight : rect.left - gap - width;
      if (left < margin) {
        const available = Math.max(150, Math.min(300, viewportWidth - margin * 2));
        this.el.style.maxWidth = `${available}px`;
        width = this.el.offsetWidth;
        height = this.el.offsetHeight;
        left = side === "right" ? Math.min(preferredRight, viewportWidth - margin - width) : Math.max(margin, rect.left - gap - width);
        left = clamp(left, margin, Math.max(margin, viewportWidth - margin - width));
      }
      left = clamp(left, margin, Math.max(margin, viewportWidth - margin - width));
      let top = rect.top + rect.height / 2 - height / 2;
      top = clamp(top, margin, Math.max(margin, viewportHeight - margin - height));
      this.el.dataset.side = side;
      this.el.style.left = `${Math.round(left)}px`;
      this.el.style.top = `${Math.round(top)}px`;
      const arrow = this.el.querySelector(".asd-tooltip-arrow");
      const arrowTop = clamp(rect.top + rect.height / 2 - top - 4, 11, Math.max(11, height - 11));
      arrow.style.top = `${Math.round(arrowTop)}px`;
      this.el.style.visibility = "";
      this.visibleTile = tile;
    }
  };

  // src/renderer/main.js
  var ENGINE_VERSION = "0.1.1";
  var HOST_ID = "agy-skill-deck-root";
  var PANEL_GAP = 8;
  var PAGE_STEP = 190;
  var HEARTBEAT_TIMEOUT_MS = 5500;
  var PRESET_SKILLS = Object.fromEntries((preset_skills_default.skills || []).map((skill) => [skill.id, skill]));
  var PRESET_DESCRIPTIONS = Object.fromEntries((preset_skills_default.skills || []).map((skill) => [skill.id, skill.description]));
  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }
  function viewFor(catalog, preferences) {
    return deriveViewModel({
      catalog,
      preferences,
      presetSkills: PRESET_SKILLS,
      iconNames: ICON_SET,
      presetDescriptions: PRESET_DESCRIPTIONS
    });
  }
  function anchorFor(editor) {
    return editor.closest('[data-testid="agent-input-box"]') || editor.closest("#antigravity.agentSidePanelInputBox") || editor.parentElement || null;
  }
  function readOptionLabel(option) {
    const label = option.querySelector('[data-testid="menu-option-label"]')?.textContent?.trim();
    if (label) return label;
    return (option.getAttribute("aria-label") || "").trim();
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
  var SkillDeckRuntime = class {
    constructor(boot) {
      this.boot = boot || {};
      this.prefs = clonePreferences(boot.preferences || {});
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
      this.panel = null;
      this.scroller = null;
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
      style.textContent = styles_default;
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
      if (event.defaultPrevented) return;
      if (event.isComposing || event.keyCode === 229 || this.imeComposing) return;
      if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
      const key = typeof event.key === "string" ? event.key : "";
      if (key === "ArrowRight" || key === "ArrowLeft") {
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
      const skill = this.viewModel?.byId.get(target.dataset.skillId);
      if (skill) this.tooltip?.show(target, skill, this.tooltipMetaFor(skill.id));
    }
    handleSlotKey(index) {
      const skill = this.viewModel?.slots?.[index];
      if (!skill) {
        this.nudgeEmptySlot(index);
        return;
      }
      this.chooseSkill(skill.id);
    }
    nudgeEmptySlot(index) {
      const chip = this.shadow?.querySelector(`.asd-chip-empty[data-slot-index="${index}"]`);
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
        this.renderDeck();
        return;
      }
      this.editor = ctx.editor;
      this.anchor = ctx.anchor;
      this.menu = ctx.menu;
      this.hideNativeMenu(ctx.menu);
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
      const wasActive = this.mode === "deck" || Boolean(this.hiddenMenu) || Boolean(this.mount?.firstChild);
      if (!wasActive) return false;
      this.mode = "idle";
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
      const vm = viewFor(this.catalog, this.prefs);
      this.viewModel = vm;
      const recentList = filterDeckSkills(vm.bottom, "recent", this.prefs.usage);
      const pinnedList = filterDeckSkills(vm.bottom, "pinned", this.prefs.usage);
      if (this.deckFilter === "recent" && !recentList.length) this.deckFilter = "all";
      if (this.deckFilter === "pinned" && !pinnedList.length) this.deckFilter = "all";
      const deckSkills = this.deckFilter === "recent" ? recentList : this.deckFilter === "pinned" ? pinnedList : vm.bottom;
      const slotsHtml = vm.slots.map((skill, index) => {
        if (skill) {
          const iconName = ICON_SET.has(skill.icon) ? skill.icon : "sparkles";
          return `<div class="asd-slot-wrap" data-slot-wrap="${index}"><button type="button" class="asd-chip" data-kind="quick" data-slot-index="${index}" data-skill-id="${esc(skill.id)}" data-asd-tooltip="1" aria-label="${esc(`槽位 ${index + 1}：${skill.name}`)}"><span class="asd-chip-icon">${iconSvg(iconName, 14)}</span><span class="asd-chip-label">${esc(skill.name)}</span></button><span class="asd-slot-number" aria-hidden="true">${index + 1}</span></div>`;
        }
        return `<div class="asd-slot-wrap" data-slot-wrap="${index}"><button type="button" class="asd-chip asd-chip-empty" data-kind="quick-empty" data-slot-index="${index}" aria-label="${esc(`空槽位 ${index + 1}，点击编辑绑定`)}"><span class="asd-chip-plus">${uiIconSvg("plus", 12)}</span></button><span class="asd-slot-number" aria-hidden="true">${index + 1}</span></div>`;
      }).join("");
      const cardsHtml = deckSkills.map((skill) => {
        const iconName = ICON_SET.has(skill.icon) ? skill.icon : "sparkles";
        return `<button type="button" class="asd-card" data-kind="card" data-skill-id="${esc(skill.id)}" data-asd-tooltip="1" aria-label="${esc(`${skill.name}${skill.description ? "：" + skill.description : ""}`)}"><span class="asd-card-icon">${iconSvg(iconName, 19)}</span><span class="asd-card-name">${esc(skill.name)}</span></button>`;
      }).join("");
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
      if (typeof requestAnimationFrame === "function") {
        requestAnimationFrame(() => {
          if (!this.disposed && this.mode === "deck" && this.panel) {
            this.positionPanel();
            this.updateOverflow();
          }
        });
      }
    }
    bindHorizontalScroller(region, signal) {
      const scroller = region?.querySelector("[data-asd-scroller]");
      if (!scroller) return;
      scroller.addEventListener("scroll", () => {
        this.tooltip.hide();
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
            this.pageRegion(actionElement.closest("[data-asd-scroll-region]"), -1);
            return;
          }
          if (action === "page-right") {
            this.pageRegion(actionElement.closest("[data-asd-scroll-region]"), 1);
            return;
          }
        }
        const quick = target.closest('[data-kind="quick"]');
        if (quick) {
          const index = Number(quick.dataset.slotIndex);
          const skill = this.viewModel?.slots?.[index];
          if (skill) this.chooseSkill(skill.id);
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
        selectedSlot: index,
        selectedSkillId: exists ? bound : null,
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
      return viewFor(this.catalog, this.editState.draft);
    }
    renderEditShell() {
      this.mount.innerHTML = `<section class="asd-panel asd-panel-edit" role="dialog" aria-label="Skill 编辑"><header class="asd-header"><button type="button" class="asd-header-btn" data-action="edit-cancel"><span class="asd-btn-icon">${uiIconSvg("close", 14)}</span><span>取消</span></button><div class="asd-header-right"><span class="asd-edit-status" data-edit-status data-kind=""></span><button type="button" class="asd-header-btn is-primary" data-action="edit-done"><span class="asd-btn-icon">${uiIconSvg("check", 14)}</span><span>完成编辑</span></button></div></header><div class="asd-divider" role="separator"></div><div class="asd-edit-slot-region"><div class="asd-slots-region" data-asd-scroll-region="edit-slots"><div class="asd-scroll-clip"><div class="asd-edit-slots" data-asd-scroller role="group" aria-label="快捷槽位，点击选中"></div><button type="button" class="asd-fade asd-fade-left" data-action="page-left" aria-label="向左滚动快捷槽位" hidden><span class="asd-fade-icon">${uiIconSvg("chevron-left", 14)}</span></button><button type="button" class="asd-fade asd-fade-right" data-action="page-right" aria-label="向右滚动快捷槽位" hidden><span class="asd-fade-icon">${uiIconSvg("chevron-right", 14)}</span></button></div><div class="asd-scrollbar" data-asd-scrollbar aria-hidden="true" hidden><div class="asd-scroll-thumb" data-asd-thumb></div></div></div><div class="asd-slot-tools"></div></div><div class="asd-divider" role="separator"></div><div class="asd-edit-toolbar"><div class="asd-search-box"><span class="asd-search-icon">${uiIconSvg("search", 14)}</span><input class="asd-search-input" type="text" role="searchbox" aria-label="搜索 Skill" placeholder="搜索 Skill…" autocomplete="off" autocapitalize="off" spellcheck="false"></div><span class="asd-count" data-edit-count></span></div><div class="asd-edit-body"><div class="asd-skill-list" role="listbox" aria-label="全部 Skill"></div><div class="asd-detail"></div></div><footer class="asd-edit-footer"><span class="asd-footer-meta">v${esc(ENGINE_VERSION)} · 已同步 ${this.catalog.length} 项 · 可拖动槽位排序</span><span class="asd-footer-actions"><button type="button" class="asd-text-btn" data-action="cycle-theme">外观：${this.themeLabel(this.editState.draft.theme)}</button><button type="button" class="asd-text-btn" data-action="reset-slots">恢复默认槽位</button><button type="button" class="asd-text-btn" data-action="export-prefs">导出偏好</button></span></footer></section>`;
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
      this.updateEditStatus();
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
      if (this.mode !== "edit" || this.dragSlotIndex < 0) return;
      const wrap = event.target?.closest?.("[data-edit-slot-wrap]");
      if (!wrap) return;
      event.preventDefault();
      for (const el of this.panel?.querySelectorAll(".is-drag-over") || []) el.classList.remove("is-drag-over");
      wrap.classList.add("is-drag-over");
    }
    onSlotDragLeave(event) {
      const wrap = event.target?.closest?.("[data-edit-slot-wrap]");
      if (wrap && !wrap.contains(event.relatedTarget)) wrap.classList.remove("is-drag-over");
    }
    onSlotDrop(event) {
      if (this.mode !== "edit" || !this.editState || this.dragSlotIndex < 0) return;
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
            draft.quickSlots = Array.from({ length: SLOT_COUNT }, (_, i) => preset_skills_default.quickSlots?.[i] ?? "");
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
  function install(boot) {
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
  return __toCommonJS(main_exports);
})();
