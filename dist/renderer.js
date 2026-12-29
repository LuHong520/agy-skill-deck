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
  var styles_default = '/* 默认浅色 + data-theme="dark" 深色变量；所有样式位于注入宿主的 Shadow Root 内。 */\r\n\r\n.asd-panel,\r\n.asd-tooltip {\r\n  --asd-bg: #FFFFFF;\r\n  --asd-surface: #F9FAFB;\r\n  --asd-border: #E5E7EB;\r\n  --asd-border-strong: #D1D5DB;\r\n  --asd-focus: #9CA3AF;\r\n  --asd-text: #1F2937;\r\n  --asd-text-strong: #111827;\r\n  --asd-text-icon: #374151;\r\n  --asd-text-muted: #6B7280;\r\n  --asd-text-subtle: #9CA3AF;\r\n  --asd-hover: #F3F4F6;\r\n  --asd-active: #E9EBEE;\r\n  --asd-divider: #ECEEF0;\r\n  --asd-disabled: #C4C9D0;\r\n  --asd-disabled-border: #F0F1F3;\r\n  --asd-scrollbar-track: #F0F1F3;\r\n  --asd-scrollbar-thumb: #D1D5DB;\r\n  --asd-fade-rgb: 255, 255, 255;\r\n  --asd-shadow: 0 2px 16px rgba(0, 0, 0, 0.08);\r\n  --asd-shadow-tip: 0 4px 16px rgba(0, 0, 0, 0.08);\r\n  --asd-error: #B42318;\r\n  --asd-warn-border: #D97706;\r\n  --asd-warn-bg: #FFFBEB;\r\n  --asd-warn-text: #92400E;\r\n  box-sizing: border-box;\r\n  font-family: "Segoe UI", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, sans-serif;\r\n  text-align: left;\r\n  -webkit-font-smoothing: antialiased;\r\n}\r\n\r\n.asd-panel[data-theme="dark"],\r\n.asd-tooltip[data-theme="dark"] {\r\n  --asd-bg: #1E1F24;\r\n  --asd-surface: #262830;\r\n  --asd-border: #333640;\r\n  --asd-border-strong: #454957;\r\n  --asd-focus: #6B7280;\r\n  --asd-text: #E5E7EB;\r\n  --asd-text-strong: #F9FAFB;\r\n  --asd-text-icon: #D1D5DB;\r\n  --asd-text-muted: #9CA3AF;\r\n  --asd-text-subtle: #6B7280;\r\n  --asd-hover: #2C2F39;\r\n  --asd-active: #373B47;\r\n  --asd-divider: #2D303A;\r\n  --asd-disabled: #555966;\r\n  --asd-disabled-border: #2B2E38;\r\n  --asd-scrollbar-track: #292C35;\r\n  --asd-scrollbar-thumb: #4B5060;\r\n  --asd-fade-rgb: 30, 31, 36;\r\n  --asd-shadow: 0 4px 20px rgba(0, 0, 0, 0.42);\r\n  --asd-shadow-tip: 0 6px 20px rgba(0, 0, 0, 0.48);\r\n  --asd-error: #F97066;\r\n  --asd-warn-border: #B45309;\r\n  --asd-warn-bg: #2D2315;\r\n  --asd-warn-text: #FCD34D;\r\n}\r\n\r\n@keyframes asd-enter {\r\n  from { opacity: 0; transform: translateY(4px); }\r\n  to { opacity: 1; transform: translateY(0); }\r\n}\r\n\r\n.asd-panel *,\r\n.asd-panel *::before,\r\n.asd-panel *::after,\r\n.asd-tooltip *,\r\n.asd-tooltip *::before,\r\n.asd-tooltip *::after {\r\n  box-sizing: border-box;\r\n}\r\n\r\n.asd-panel {\r\n  position: fixed;\r\n  left: 0;\r\n  top: 0;\r\n  width: 760px;\r\n  max-width: calc(100vw - 16px);\r\n  padding: 14px 11px 14px 10px;\r\n  background: var(--asd-bg);\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 12px;\r\n  box-shadow: var(--asd-shadow);\r\n  color: var(--asd-text);\r\n  font-size: 13px;\r\n  line-height: 1.35;\r\n  pointer-events: auto;\r\n  user-select: none;\r\n  -webkit-user-select: none;\r\n  animation: asd-enter 0.12s ease-out;\r\n}\r\n\r\n.asd-panel :where(button) {\r\n  appearance: none;\r\n  -webkit-appearance: none;\r\n  margin: 0;\r\n  padding: 0;\r\n  border: 0;\r\n  background: none;\r\n  color: inherit;\r\n  font: inherit;\r\n  line-height: 1;\r\n  text-align: inherit;\r\n  cursor: pointer;\r\n}\r\n\r\n.asd-panel :where(button:disabled) {\r\n  cursor: default;\r\n}\r\n\r\n.asd-panel :where(button:focus-visible),\r\n.asd-panel :where(input:focus-visible),\r\n.asd-panel :where(textarea:focus-visible) {\r\n  outline: 2px solid var(--asd-focus);\r\n  outline-offset: 1px;\r\n}\r\n\r\n.asd-panel :where(input, textarea) {\r\n  appearance: none;\r\n  -webkit-appearance: none;\r\n  font-family: inherit;\r\n  margin: 0;\r\n}\r\n\r\n.asd-panel :where(svg) {\r\n  display: block;\r\n  flex: none;\r\n}\r\n\r\n.asd-panel [hidden],\r\n.asd-tooltip[hidden],\r\n.asd-tooltip-desc[hidden] {\r\n  display: none !important;\r\n}\r\n\r\n/* ---------- 顶部栏 ---------- */\r\n.asd-header {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  height: 28px;\r\n}\r\n\r\n.asd-edit-btn,\r\n.asd-header-btn {\r\n  height: 28px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 6px;\r\n  padding: 0 9px 0 8px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 7px;\r\n  background: var(--asd-bg);\r\n  color: var(--asd-text-icon);\r\n  font-size: 13px;\r\n  line-height: 1;\r\n  white-space: nowrap;\r\n  transition: background-color 0.12s ease;\r\n}\r\n\r\n.asd-edit-btn:hover,\r\n.asd-header-btn:hover:not(:disabled) {\r\n  background: var(--asd-hover);\r\n}\r\n\r\n.asd-edit-btn:active,\r\n.asd-header-btn:active:not(:disabled) {\r\n  background: var(--asd-active);\r\n}\r\n\r\n.asd-header-btn .asd-btn-icon,\r\n.asd-edit-btn .asd-btn-icon {\r\n  width: 14px;\r\n  height: 14px;\r\n  display: inline-flex;\r\n  color: var(--asd-text-icon);\r\n  flex: none;\r\n}\r\n\r\n.asd-header-btn.is-primary {\r\n  border-color: var(--asd-border-strong);\r\n  color: var(--asd-text-strong);\r\n  font-weight: 600;\r\n}\r\n\r\n.asd-header-btn:disabled {\r\n  opacity: 0.55;\r\n}\r\n\r\n.asd-header-left {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  min-width: 0;\r\n}\r\n\r\n.asd-deck-tabs {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 2px;\r\n  padding: 2px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 7px;\r\n  background: var(--asd-surface);\r\n}\r\n\r\n.asd-tab-btn {\r\n  height: 22px;\r\n  padding: 0 8px;\r\n  border-radius: 5px;\r\n  color: var(--asd-text-muted);\r\n  font-size: 11.5px;\r\n  line-height: 1;\r\n  white-space: nowrap;\r\n  transition: background-color 0.12s ease, color 0.12s ease;\r\n}\r\n\r\n.asd-tab-btn:hover:not(:disabled) {\r\n  color: var(--asd-text);\r\n  background: var(--asd-hover);\r\n}\r\n\r\n.asd-tab-btn.is-active {\r\n  background: var(--asd-bg);\r\n  color: var(--asd-text-strong);\r\n  font-weight: 600;\r\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);\r\n}\r\n\r\n.asd-tab-btn:disabled {\r\n  opacity: 0.42;\r\n}\r\n\r\n.asd-hint {\r\n  color: var(--asd-text-subtle);\r\n  font-size: 12px;\r\n  line-height: 1;\r\n  letter-spacing: 0.1px;\r\n  white-space: nowrap;\r\n  padding-right: 1px;\r\n}\r\n\r\n.asd-header-right {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 9px;\r\n  min-width: 0;\r\n}\r\n\r\n.asd-edit-status {\r\n  color: var(--asd-text-subtle);\r\n  font-size: 12px;\r\n  line-height: 1;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  max-width: 280px;\r\n}\r\n\r\n.asd-edit-status[data-kind="error"] { color: var(--asd-error); }\r\n.asd-edit-status[data-kind="busy"] { color: var(--asd-text-muted); }\r\n.asd-edit-status[data-kind="ok"] { color: var(--asd-text-muted); }\r\n\r\n.asd-divider {\r\n  height: 1px;\r\n  margin: 10px 0;\r\n  background: var(--asd-divider);\r\n}\r\n\r\n/* ---------- 1–9 紧凑槽位 ---------- */\r\n.asd-slots-region {\r\n  position: relative;\r\n  min-width: 0;\r\n}\r\n\r\n.asd-slots {\r\n  display: flex;\r\n  flex-wrap: nowrap;\r\n  align-items: flex-start;\r\n  gap: 7px;\r\n  min-width: 0;\r\n  overflow-x: auto;\r\n  overflow-y: hidden;\r\n  scrollbar-width: none;\r\n  -ms-overflow-style: none;\r\n  overscroll-behavior: contain;\r\n}\r\n\r\n.asd-slots::-webkit-scrollbar,\r\n.asd-edit-slots::-webkit-scrollbar {\r\n  display: none;\r\n  width: 0;\r\n  height: 0;\r\n}\r\n\r\n.asd-slots-region .asd-fade {\r\n  width: 42px;\r\n}\r\n\r\n.asd-slots-region .asd-scrollbar {\r\n  margin-top: 5px;\r\n}\r\n\r\n.asd-slot-wrap {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  gap: 4px;\r\n  flex: 0 0 auto;\r\n  min-width: 32px;\r\n}\r\n\r\n.asd-chip {\r\n  height: 33px;\r\n  min-width: 32px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 6px;\r\n  padding: 0 9px 0 8px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 8px;\r\n  background: var(--asd-bg);\r\n  color: var(--asd-text);\r\n  font-size: 12.5px;\r\n  line-height: 1;\r\n  white-space: nowrap;\r\n  transition: background-color 0.12s ease, border-color 0.12s ease;\r\n}\r\n\r\n.asd-chip:hover {\r\n  background: var(--asd-hover);\r\n}\r\n\r\n.asd-chip:active {\r\n  background: var(--asd-active);\r\n}\r\n\r\n.asd-chip-icon {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 14px;\r\n  height: 14px;\r\n  color: var(--asd-text-icon);\r\n  flex: none;\r\n  line-height: 0;\r\n}\r\n\r\n.asd-chip-label {\r\n  display: inline-block;\r\n  max-width: 128px;\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  line-height: 16px;\r\n}\r\n\r\n.asd-chip-empty {\r\n  width: 32px;\r\n  min-width: 32px;\r\n  padding: 0;\r\n  border: 1px dashed var(--asd-border-strong);\r\n  color: var(--asd-text-subtle);\r\n  background: var(--asd-bg);\r\n}\r\n\r\n.asd-chip-empty .asd-chip-plus {\r\n  display: inline-flex;\r\n  width: 12px;\r\n  height: 12px;\r\n  color: var(--asd-text-subtle);\r\n  line-height: 0;\r\n}\r\n\r\n.asd-chip-empty:hover {\r\n  background: var(--asd-hover);\r\n}\r\n\r\n.asd-chip-empty:active {\r\n  background: var(--asd-active);\r\n}\r\n\r\n.asd-chip-missing {\r\n  border: 1px dashed var(--asd-warn-border);\r\n  background: var(--asd-warn-bg);\r\n  color: var(--asd-warn-text);\r\n}\r\n\r\n.asd-slot-number {\r\n  display: block;\r\n  height: 11px;\r\n  color: var(--asd-text-subtle);\r\n  font-family: Consolas, ui-monospace, monospace;\r\n  font-size: 11px;\r\n  line-height: 11px;\r\n  text-align: center;\r\n}\r\n\r\n/* ---------- 横滑大图块 ---------- */\r\n.asd-deck {\r\n  position: relative;\r\n  min-width: 0;\r\n}\r\n\r\n.asd-scroll-clip {\r\n  position: relative;\r\n  min-width: 0;\r\n}\r\n\r\n.asd-scroller {\r\n  display: flex;\r\n  align-items: stretch;\r\n  gap: 10px;\r\n  overflow-x: auto;\r\n  overflow-y: hidden;\r\n  scrollbar-width: none;\r\n  -ms-overflow-style: none;\r\n  overscroll-behavior: contain;\r\n}\r\n\r\n.asd-scroller::-webkit-scrollbar {\r\n  display: none;\r\n  width: 0;\r\n  height: 0;\r\n}\r\n\r\n.asd-card {\r\n  flex: 0 0 142px;\r\n  width: 142px;\r\n  min-width: 142px;\r\n  height: 68px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 5px;\r\n  padding: 0 8px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 9px;\r\n  background: var(--asd-bg);\r\n  color: var(--asd-text);\r\n  transition: background-color 0.12s ease, border-color 0.12s ease;\r\n}\r\n\r\n.asd-card:hover {\r\n  background: var(--asd-hover);\r\n}\r\n\r\n.asd-card:active {\r\n  background: var(--asd-active);\r\n}\r\n\r\n.asd-card.is-kb-active {\r\n  background: var(--asd-hover);\r\n  border-color: var(--asd-focus);\r\n  box-shadow: inset 0 0 0 1px var(--asd-focus);\r\n}\r\n\r\n.asd-card-icon {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 19px;\r\n  height: 19px;\r\n  color: var(--asd-text-icon);\r\n  line-height: 0;\r\n  flex: none;\r\n}\r\n\r\n.asd-card-name {\r\n  display: block;\r\n  max-width: 100%;\r\n  color: var(--asd-text);\r\n  font-size: 13px;\r\n  line-height: 17px;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n\r\n.asd-deck-empty {\r\n  height: 68px;\r\n  width: 100%;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  border: 1px dashed var(--asd-border);\r\n  border-radius: 9px;\r\n  color: var(--asd-text-subtle);\r\n  font-size: 12px;\r\n}\r\n\r\n/* 仅在对应方向有溢出内容时显示；属于功能性遮罩，不是装饰渐变。 */\r\n.asd-fade {\r\n  position: absolute;\r\n  top: 0;\r\n  bottom: 0;\r\n  z-index: 2;\r\n  width: 54px;\r\n  display: flex;\r\n  align-items: center;\r\n  color: var(--asd-text-icon);\r\n}\r\n\r\n.asd-fade-right {\r\n  right: 0;\r\n  justify-content: flex-end;\r\n  padding-right: 5px;\r\n  border-radius: 0 9px 9px 0;\r\n  background: linear-gradient(to right, rgba(var(--asd-fade-rgb), 0) 0%, rgba(var(--asd-fade-rgb), 0.9) 52%, rgb(var(--asd-fade-rgb)) 100%);\r\n}\r\n\r\n.asd-fade-left {\r\n  left: 0;\r\n  justify-content: flex-start;\r\n  padding-left: 5px;\r\n  border-radius: 9px 0 0 9px;\r\n  background: linear-gradient(to left, rgba(var(--asd-fade-rgb), 0) 0%, rgba(var(--asd-fade-rgb), 0.9) 52%, rgb(var(--asd-fade-rgb)) 100%);\r\n}\r\n\r\n.asd-fade:hover {\r\n  color: var(--asd-text-strong);\r\n}\r\n\r\n.asd-fade-icon {\r\n  display: inline-flex;\r\n  width: 14px;\r\n  height: 14px;\r\n  line-height: 0;\r\n}\r\n\r\n.asd-scrollbar {\r\n  position: relative;\r\n  height: 3.5px;\r\n  margin-top: 7px;\r\n  border-radius: 2px;\r\n  background: var(--asd-scrollbar-track);\r\n  overflow: hidden;\r\n}\r\n\r\n.asd-scroll-thumb {\r\n  position: absolute;\r\n  top: 0;\r\n  left: 0;\r\n  height: 100%;\r\n  min-width: 24px;\r\n  border-radius: 2px;\r\n  background: var(--asd-scrollbar-thumb);\r\n  will-change: transform;\r\n}\r\n\r\n/* ---------- 独立 Tooltip ---------- */\r\n.asd-tooltip {\r\n  position: fixed;\r\n  left: 0;\r\n  top: 0;\r\n  z-index: 2147483601;\r\n  width: max-content;\r\n  max-width: 300px;\r\n  padding: 8px 12px 9px;\r\n  background: var(--asd-bg);\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 8px;\r\n  box-shadow: var(--asd-shadow-tip);\r\n  color: var(--asd-text-icon);\r\n  pointer-events: none;\r\n  user-select: none;\r\n  -webkit-user-select: none;\r\n}\r\n\r\n.asd-tooltip-head {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\r\n\r\n.asd-tooltip-title {\r\n  color: var(--asd-text-strong);\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  line-height: 18px;\r\n}\r\n\r\n.asd-tooltip-meta {\r\n  flex: none;\r\n  padding: 0 5px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 4px;\r\n  background: var(--asd-surface);\r\n  color: var(--asd-text-muted);\r\n  font-family: Consolas, ui-monospace, monospace;\r\n  font-size: 10.5px;\r\n  line-height: 16px;\r\n  white-space: nowrap;\r\n}\r\n\r\n.asd-tooltip-desc {\r\n  margin-top: 2px;\r\n  color: var(--asd-text-muted);\r\n  font-size: 12px;\r\n  line-height: 17px;\r\n  white-space: normal;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.asd-tooltip-arrow {\r\n  position: absolute;\r\n  display: block;\r\n  width: 8px;\r\n  height: 8px;\r\n  background: var(--asd-bg);\r\n  transform: rotate(45deg);\r\n  pointer-events: none;\r\n}\r\n\r\n.asd-tooltip[data-side="right"] .asd-tooltip-arrow {\r\n  left: -5px;\r\n  border-left: 1px solid var(--asd-border);\r\n  border-bottom: 1px solid var(--asd-border);\r\n}\r\n\r\n.asd-tooltip[data-side="left"] .asd-tooltip-arrow {\r\n  right: -5px;\r\n  border-right: 1px solid var(--asd-border);\r\n  border-top: 1px solid var(--asd-border);\r\n}\r\n\r\n/* ---------- 编辑视图 ---------- */\r\n.asd-edit-slots {\r\n  display: flex;\r\n  flex-wrap: nowrap;\r\n  align-items: flex-start;\r\n  gap: 7px;\r\n  min-width: 0;\r\n  overflow-x: auto;\r\n  overflow-y: hidden;\r\n  scrollbar-width: none;\r\n  -ms-overflow-style: none;\r\n  overscroll-behavior: contain;\r\n}\r\n\r\n.asd-edit-slot-btn.is-selected {\r\n  background: var(--asd-hover);\r\n  border-color: var(--asd-focus);\r\n  box-shadow: inset 0 0 0 0.5px var(--asd-focus);\r\n}\r\n\r\n.asd-edit-slot-wrap.is-drag-over .asd-edit-slot-btn {\r\n  border-color: var(--asd-text-strong);\r\n  border-style: dashed;\r\n  background: var(--asd-hover);\r\n}\r\n\r\n.asd-edit-slot-wrap[draggable="true"] .asd-edit-slot-btn {\r\n  cursor: grab;\r\n}\r\n\r\n.asd-edit-slot-wrap[draggable="true"] .asd-edit-slot-btn:active {\r\n  cursor: grabbing;\r\n}\r\n\r\n.asd-edit-slot-changed {\r\n  box-shadow: 0 0 0 1px var(--asd-border-strong);\r\n}\r\n\r\n.asd-edit-slot-wrap.is-selected .asd-slot-number {\r\n  color: var(--asd-text-icon);\r\n  font-weight: 600;\r\n}\r\n\r\n.asd-slot-tools {\r\n  min-height: 24px;\r\n  margin-top: 8px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n}\r\n\r\n.asd-slot-caption {\r\n  min-width: 0;\r\n  color: var(--asd-text-muted);\r\n  font-size: 12px;\r\n  line-height: 16px;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n\r\n.asd-slot-caption strong {\r\n  color: var(--asd-text-icon);\r\n  font-weight: 600;\r\n}\r\n\r\n.asd-slot-tool-buttons {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex: none;\r\n}\r\n\r\n.asd-mini-btn {\r\n  height: 24px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 3px;\r\n  padding: 0 8px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 6px;\r\n  background: var(--asd-bg);\r\n  color: var(--asd-text-icon);\r\n  font-size: 11.5px;\r\n  line-height: 1;\r\n  white-space: nowrap;\r\n  transition: background-color 0.12s ease;\r\n}\r\n\r\n.asd-mini-btn:hover:not(:disabled) {\r\n  background: var(--asd-hover);\r\n}\r\n\r\n.asd-mini-btn:active:not(:disabled) {\r\n  background: var(--asd-active);\r\n}\r\n\r\n.asd-mini-btn .asd-mini-icon {\r\n  display: inline-flex;\r\n  width: 11px;\r\n  height: 11px;\r\n  line-height: 0;\r\n}\r\n\r\n.asd-mini-btn:disabled {\r\n  color: var(--asd-disabled);\r\n  border-color: var(--asd-disabled-border);\r\n}\r\n\r\n.asd-edit-toolbar {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  margin-bottom: 9px;\r\n}\r\n\r\n.asd-search-box {\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  height: 32px;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  padding: 0 9px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 7px;\r\n  background: var(--asd-bg);\r\n}\r\n\r\n.asd-search-box:focus-within {\r\n  border-color: var(--asd-focus);\r\n}\r\n\r\n.asd-search-icon {\r\n  display: inline-flex;\r\n  width: 14px;\r\n  height: 14px;\r\n  color: var(--asd-text-subtle);\r\n  flex: none;\r\n  line-height: 0;\r\n}\r\n\r\n.asd-search-input {\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  height: 28px;\r\n  padding: 0;\r\n  border: 0;\r\n  outline: 0;\r\n  background: transparent;\r\n  color: var(--asd-text);\r\n  font-size: 12.5px;\r\n  line-height: normal;\r\n  user-select: text;\r\n  -webkit-user-select: text;\r\n}\r\n\r\n.asd-search-input::placeholder {\r\n  color: var(--asd-text-subtle);\r\n}\r\n\r\n.asd-count {\r\n  flex: none;\r\n  padding-right: 2px;\r\n  color: var(--asd-text-subtle);\r\n  font-size: 12px;\r\n  line-height: 1;\r\n  white-space: nowrap;\r\n}\r\n\r\n.asd-edit-body {\r\n  display: flex;\r\n  align-items: stretch;\r\n  gap: 10px;\r\n  height: 320px;\r\n}\r\n\r\n.asd-skill-list {\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  padding: 4px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 9px;\r\n  background: var(--asd-bg);\r\n  overflow-y: auto;\r\n  overflow-x: hidden;\r\n  scrollbar-width: thin;\r\n  scrollbar-color: var(--asd-scrollbar-thumb) transparent;\r\n}\r\n\r\n.asd-skill-list::-webkit-scrollbar,\r\n.asd-detail::-webkit-scrollbar {\r\n  width: 6px;\r\n  height: 6px;\r\n}\r\n\r\n.asd-skill-list::-webkit-scrollbar-thumb,\r\n.asd-detail::-webkit-scrollbar-thumb {\r\n  background: var(--asd-scrollbar-thumb);\r\n  border-radius: 3px;\r\n}\r\n\r\n.asd-skill-list::-webkit-scrollbar-track,\r\n.asd-detail::-webkit-scrollbar-track {\r\n  background: transparent;\r\n}\r\n\r\n.asd-skill-row {\r\n  width: 100%;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding: 6px 7px;\r\n  border: 1px solid transparent;\r\n  border-radius: 7px;\r\n  background: var(--asd-bg);\r\n  color: var(--asd-text);\r\n  text-align: left;\r\n  transition: background-color 0.1s ease;\r\n}\r\n\r\n.asd-skill-row + .asd-skill-row {\r\n  margin-top: 1px;\r\n}\r\n\r\n.asd-skill-row:hover {\r\n  background: var(--asd-surface);\r\n}\r\n\r\n.asd-skill-row.is-selected {\r\n  background: var(--asd-hover);\r\n  border-color: var(--asd-border);\r\n}\r\n\r\n.asd-skill-row-icon {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 15px;\r\n  height: 15px;\r\n  color: var(--asd-text-icon);\r\n  flex: none;\r\n  line-height: 0;\r\n}\r\n\r\n.asd-skill-row-main {\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 1px;\r\n}\r\n\r\n.asd-skill-row-name {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  min-width: 0;\r\n  color: var(--asd-text);\r\n  font-size: 12.5px;\r\n  line-height: 17px;\r\n}\r\n\r\n.asd-skill-name-text {\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\r\n\r\n.asd-skill-flag {\r\n  flex: none;\r\n  display: inline-block;\r\n  padding: 0 4px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 4px;\r\n  background: var(--asd-surface);\r\n  color: var(--asd-text-muted);\r\n  font-size: 10px;\r\n  font-weight: 400;\r\n  line-height: 14px;\r\n  white-space: nowrap;\r\n}\r\n\r\n.asd-skill-row-desc {\r\n  display: block;\r\n  min-width: 0;\r\n  color: var(--asd-text-muted);\r\n  font-size: 11.5px;\r\n  line-height: 15px;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n\r\n.asd-slot-badge {\r\n  flex: none;\r\n  min-width: 19px;\r\n  height: 19px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 0 5px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 6px;\r\n  background: var(--asd-hover);\r\n  color: var(--asd-text-icon);\r\n  font-family: Consolas, ui-monospace, monospace;\r\n  font-size: 11px;\r\n  line-height: 1;\r\n}\r\n\r\n.asd-list-empty {\r\n  padding: 28px 8px;\r\n  color: var(--asd-text-subtle);\r\n  font-size: 12px;\r\n  line-height: 18px;\r\n  text-align: center;\r\n}\r\n\r\n.asd-detail {\r\n  flex: 0 0 322px;\r\n  width: 322px;\r\n  min-width: 0;\r\n  padding: 9px 10px 10px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 9px;\r\n  background: var(--asd-bg);\r\n  overflow-y: auto;\r\n  overflow-x: hidden;\r\n  scrollbar-width: thin;\r\n  scrollbar-color: var(--asd-scrollbar-thumb) transparent;\r\n}\r\n\r\n.asd-detail-empty {\r\n  width: 100%;\r\n  height: 100%;\r\n  min-height: 120px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 16px;\r\n  color: var(--asd-text-subtle);\r\n  font-size: 12px;\r\n  line-height: 18px;\r\n  text-align: center;\r\n}\r\n\r\n.asd-detail-head {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  min-width: 0;\r\n  min-height: 18px;\r\n  margin-bottom: 8px;\r\n}\r\n\r\n.asd-detail-icon {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 16px;\r\n  height: 16px;\r\n  color: var(--asd-text-icon);\r\n  flex: none;\r\n  line-height: 0;\r\n}\r\n\r\n.asd-detail-name {\r\n  min-width: 0;\r\n  color: var(--asd-text-strong);\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  line-height: 18px;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n\r\n.asd-detail-bound {\r\n  flex: none;\r\n  margin-left: auto;\r\n  padding: 1px 6px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 5px;\r\n  background: var(--asd-surface);\r\n  color: var(--asd-text-muted);\r\n  font-size: 11px;\r\n  line-height: 15px;\r\n  white-space: nowrap;\r\n}\r\n\r\n.asd-detail-label-row {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  min-height: 16px;\r\n  margin-bottom: 4px;\r\n}\r\n\r\n.asd-detail-label-group {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\r\n\r\n.asd-detail-label {\r\n  color: var(--asd-text-muted);\r\n  font-size: 11.5px;\r\n  line-height: 16px;\r\n  white-space: nowrap;\r\n}\r\n\r\n.asd-desc-counter {\r\n  color: var(--asd-text-subtle);\r\n  font-family: Consolas, ui-monospace, monospace;\r\n  font-size: 10.5px;\r\n  line-height: 16px;\r\n}\r\n\r\n.asd-text-btn {\r\n  padding: 0;\r\n  border: 0;\r\n  background: none;\r\n  color: var(--asd-text-muted);\r\n  font-size: 11px;\r\n  line-height: 16px;\r\n  white-space: nowrap;\r\n  text-decoration: underline;\r\n  text-underline-offset: 2px;\r\n  cursor: pointer;\r\n}\r\n\r\n.asd-text-btn:hover {\r\n  color: var(--asd-text-strong);\r\n}\r\n\r\n.asd-icon-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(6, 1fr);\r\n  gap: 4px;\r\n  margin-bottom: 8px;\r\n}\r\n\r\n.asd-icon-btn {\r\n  height: 26px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  border: 1px solid transparent;\r\n  border-radius: 6px;\r\n  background: var(--asd-bg);\r\n  color: var(--asd-text-icon);\r\n  cursor: pointer;\r\n  transition: background-color 0.1s ease;\r\n}\r\n\r\n.asd-icon-btn:hover {\r\n  background: var(--asd-hover);\r\n}\r\n\r\n.asd-icon-btn.is-selected {\r\n  background: var(--asd-hover);\r\n  border-color: var(--asd-focus);\r\n}\r\n\r\n.asd-icon-btn svg {\r\n  display: block;\r\n}\r\n\r\n.asd-desc-input {\r\n  display: block;\r\n  width: 100%;\r\n  height: 48px;\r\n  padding: 4px 6px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 6px;\r\n  background: var(--asd-bg);\r\n  color: var(--asd-text-icon);\r\n  font-size: 12px;\r\n  line-height: 17px;\r\n  resize: none;\r\n  overflow-y: auto;\r\n  outline: none;\r\n  user-select: text;\r\n  -webkit-user-select: text;\r\n}\r\n\r\n.asd-desc-input:focus {\r\n  border-color: var(--asd-focus);\r\n}\r\n\r\n.asd-desc-input::placeholder {\r\n  color: var(--asd-text-subtle);\r\n}\r\n\r\n.asd-detail-actions {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  margin-top: 8px;\r\n}\r\n\r\n.asd-bind-btn {\r\n  flex: 1 1 auto;\r\n  height: 28px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 5px;\r\n  padding: 0 8px;\r\n  border: 1px solid var(--asd-border-strong);\r\n  border-radius: 7px;\r\n  background: var(--asd-surface);\r\n  color: var(--asd-text-strong);\r\n  font-size: 12px;\r\n  font-weight: 600;\r\n  line-height: 1;\r\n  white-space: nowrap;\r\n  transition: background-color 0.12s ease;\r\n}\r\n\r\n.asd-bind-btn:hover:not(:disabled) {\r\n  background: var(--asd-hover);\r\n}\r\n\r\n.asd-bind-btn:active:not(:disabled) {\r\n  background: var(--asd-active);\r\n}\r\n\r\n.asd-bind-btn:disabled {\r\n  opacity: 0.55;\r\n}\r\n\r\n.asd-detail-toggles {\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 4px 12px;\r\n  margin-top: 7px;\r\n  color: var(--asd-text-muted);\r\n  font-size: 11.5px;\r\n  line-height: 16px;\r\n}\r\n\r\n.asd-check {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  white-space: nowrap;\r\n  cursor: pointer;\r\n}\r\n\r\n.asd-check input[type="checkbox"] {\r\n  width: 12px;\r\n  height: 12px;\r\n  margin: 0;\r\n  accent-color: var(--asd-text-icon);\r\n  cursor: pointer;\r\n}\r\n\r\n.asd-edit-footer {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 10px;\r\n  margin-top: 9px;\r\n  padding-top: 8px;\r\n  border-top: 1px solid var(--asd-divider);\r\n  color: var(--asd-text-subtle);\r\n  font-size: 11px;\r\n  line-height: 1;\r\n}\r\n\r\n.asd-footer-meta {\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n\r\n.asd-footer-actions {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  flex: none;\r\n}\r\n\r\n.asd-toast {\r\n  position: fixed;\r\n  left: 50%;\r\n  bottom: 20px;\r\n  z-index: 2147483602;\r\n  padding: 6px 12px;\r\n  border: 1px solid var(--asd-border-strong);\r\n  border-radius: 999px;\r\n  background: var(--asd-bg);\r\n  color: var(--asd-text-strong);\r\n  box-shadow: var(--asd-shadow-tip);\r\n  font-family: "Segoe UI", "Microsoft YaHei UI", system-ui, sans-serif;\r\n  font-size: 12px;\r\n  line-height: 1.2;\r\n  transform: translateX(-50%);\r\n  pointer-events: none;\r\n  animation: asd-enter 0.14s ease-out;\r\n}\r\n\r\n/* 极轻的禁用/空槽反馈，不使用装饰性动画。 */\r\n@keyframes asd-nudge {\r\n  0%, 100% { transform: translateY(0); }\r\n  50% { transform: translateY(-1px); }\r\n}\r\n\r\n.asd-chip.asd-nudge {\r\n  animation: asd-nudge 0.18s ease;\r\n}\r\n\r\n@media (max-width: 680px) {\r\n  .asd-edit-body {\r\n    flex-direction: column;\r\n    height: auto;\r\n    max-height: 440px;\r\n  }\r\n  .asd-skill-list {\r\n    max-height: 160px;\r\n  }\r\n  .asd-detail {\r\n    flex: 0 0 auto;\r\n    width: 100%;\r\n  }\r\n  .asd-hint {\r\n    display: none;\r\n  }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  .asd-panel { animation: none; }\r\n  .asd-toast { animation: none; }\r\n  .asd-chip.asd-nudge { animation: none; }\r\n  .asd-panel * { transition: none !important; }\r\n}\r\n\r\n/* ---------- 分组弹窗 / 不可用槽位 / 分组与排序编辑 ---------- */\r\n.asd-group-popover {\r\n  --asd-bg: #FFFFFF;\r\n  --asd-surface: #F9FAFB;\r\n  --asd-border: #E5E7EB;\r\n  --asd-border-strong: #D1D5DB;\r\n  --asd-focus: #9CA3AF;\r\n  --asd-text: #1F2937;\r\n  --asd-text-strong: #111827;\r\n  --asd-text-icon: #374151;\r\n  --asd-text-muted: #6B7280;\r\n  --asd-text-subtle: #9CA3AF;\r\n  --asd-hover: #F3F4F6;\r\n  --asd-active: #E9EBEE;\r\n  --asd-divider: #ECEEF0;\r\n  --asd-scrollbar-thumb: #D1D5DB;\r\n  --asd-shadow-tip: 0 4px 16px rgba(0, 0, 0, 0.08);\r\n  box-sizing: border-box;\r\n  font-family: "Segoe UI", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, sans-serif;\r\n  text-align: left;\r\n  -webkit-font-smoothing: antialiased;\r\n  position: fixed;\r\n  left: 0;\r\n  top: 0;\r\n  z-index: 2147483600;\r\n  width: 344px;\r\n  max-width: calc(100vw - 16px);\r\n  padding: 10px;\r\n  background: var(--asd-bg);\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 10px;\r\n  box-shadow: var(--asd-shadow-tip);\r\n  color: var(--asd-text);\r\n  pointer-events: auto;\r\n  user-select: none;\r\n  -webkit-user-select: none;\r\n  animation: asd-enter 0.1s ease-out;\r\n}\r\n.asd-group-popover[data-theme="dark"] {\r\n  --asd-bg: #1E1F24;\r\n  --asd-surface: #262830;\r\n  --asd-border: #333640;\r\n  --asd-border-strong: #454957;\r\n  --asd-focus: #6B7280;\r\n  --asd-text: #E5E7EB;\r\n  --asd-text-strong: #F9FAFB;\r\n  --asd-text-icon: #D1D5DB;\r\n  --asd-text-muted: #9CA3AF;\r\n  --asd-text-subtle: #6B7280;\r\n  --asd-hover: #2C2F39;\r\n  --asd-active: #373B47;\r\n  --asd-divider: #2D303A;\r\n  --asd-scrollbar-thumb: #4B5060;\r\n  --asd-shadow-tip: 0 6px 20px rgba(0, 0, 0, 0.48);\r\n}\r\n.asd-group-popover *, .asd-group-popover *::before, .asd-group-popover *::after { box-sizing: border-box; }\r\n.asd-group-popover[hidden] { display: none !important; }\r\n.asd-group-popover :where(button) {\r\n  appearance: none;\r\n  -webkit-appearance: none;\r\n  margin: 0;\r\n  padding: 0;\r\n  border: 0;\r\n  background: none;\r\n  color: inherit;\r\n  font: inherit;\r\n  line-height: 1;\r\n  text-align: inherit;\r\n  cursor: pointer;\r\n}\r\n.asd-group-popover :where(svg) { display: block; flex: none; }\r\n.asd-group-popover-head {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  min-width: 0;\r\n  padding: 0 2px 8px;\r\n  margin-bottom: 8px;\r\n  border-bottom: 1px solid var(--asd-divider);\r\n}\r\n.asd-group-popover-icon {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 15px;\r\n  height: 15px;\r\n  color: var(--asd-text-icon);\r\n  flex: none;\r\n}\r\n.asd-group-popover-title {\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  color: var(--asd-text-strong);\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  line-height: 18px;\r\n}\r\n.asd-group-popover-count {\r\n  flex: none;\r\n  padding: 0 5px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 4px;\r\n  background: var(--asd-surface);\r\n  color: var(--asd-text-muted);\r\n  font-family: Consolas, ui-monospace, monospace;\r\n  font-size: 10.5px;\r\n  line-height: 16px;\r\n}\r\n.asd-group-popover-close {\r\n  margin-left: auto;\r\n  width: 22px;\r\n  height: 22px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  border-radius: 6px;\r\n  color: var(--asd-text-muted);\r\n  flex: none;\r\n}\r\n.asd-group-popover-close:hover { background: var(--asd-hover); color: var(--asd-text-strong); }\r\n.asd-group-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 6px;\r\n  max-height: 248px;\r\n  overflow-y: auto;\r\n  overflow-x: hidden;\r\n  padding-right: 1px;\r\n  scrollbar-width: thin;\r\n  scrollbar-color: var(--asd-scrollbar-thumb) transparent;\r\n}\r\n.asd-group-grid::-webkit-scrollbar { width: 6px; }\r\n.asd-group-grid::-webkit-scrollbar-thumb { background: var(--asd-scrollbar-thumb); border-radius: 3px; }\r\n.asd-group-grid::-webkit-scrollbar-track { background: transparent; }\r\n.asd-group-item {\r\n  height: 36px;\r\n  min-width: 0;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 7px;\r\n  padding: 0 9px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 7px;\r\n  background: var(--asd-bg);\r\n  color: var(--asd-text);\r\n  transition: background-color 0.12s ease, border-color 0.12s ease;\r\n}\r\n.asd-group-item:hover { background: var(--asd-hover); }\r\n.asd-group-item:active { background: var(--asd-active); }\r\n.asd-group-item-icon {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 15px;\r\n  height: 15px;\r\n  color: var(--asd-text-icon);\r\n  flex: none;\r\n}\r\n.asd-group-item-name {\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  font-size: 12.5px;\r\n  line-height: 17px;\r\n}\r\n.asd-chip-unavailable {\r\n  border: 1px dashed var(--asd-border-strong);\r\n  background: var(--asd-surface);\r\n  color: var(--asd-text-muted);\r\n  opacity: 0.72;\r\n}\r\n.asd-chip-unavailable .asd-chip-icon { color: var(--asd-text-muted); }\r\n.asd-chip-unavailable:hover { background: var(--asd-hover); opacity: 0.9; }\r\n.asd-card { position: relative; }\r\n.asd-card-badge {\r\n  position: absolute;\r\n  top: 5px;\r\n  right: 6px;\r\n  padding: 0 4px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 4px;\r\n  background: var(--asd-surface);\r\n  color: var(--asd-text-muted);\r\n  font-family: Consolas, ui-monospace, monospace;\r\n  font-size: 10px;\r\n  line-height: 14px;\r\n  pointer-events: none;\r\n}\r\n.asd-card-group.is-popover-open {\r\n  background: var(--asd-hover);\r\n  border-color: var(--asd-focus);\r\n  box-shadow: inset 0 0 0 1px var(--asd-focus);\r\n}\r\n.asd-edit-tabs {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 2px;\r\n  padding: 2px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 7px;\r\n  background: var(--asd-surface);\r\n}\r\n.asd-edit-groups-view {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 9px;\r\n}\r\n.asd-groups-toolbar {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n}\r\n.asd-groups-toolbar-left {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\r\n.asd-groups-body {\r\n  display: flex;\r\n  align-items: stretch;\r\n  gap: 10px;\r\n  height: 368px;\r\n}\r\n.asd-order-list {\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  padding: 4px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 9px;\r\n  background: var(--asd-bg);\r\n  overflow-y: auto;\r\n  overflow-x: hidden;\r\n  scrollbar-width: thin;\r\n  scrollbar-color: var(--asd-scrollbar-thumb) transparent;\r\n}\r\n.asd-order-list::-webkit-scrollbar,\r\n.asd-group-editor::-webkit-scrollbar,\r\n.asd-member-list::-webkit-scrollbar { width: 6px; }\r\n.asd-order-list::-webkit-scrollbar-thumb,\r\n.asd-group-editor::-webkit-scrollbar-thumb,\r\n.asd-member-list::-webkit-scrollbar-thumb { background: var(--asd-scrollbar-thumb); border-radius: 3px; }\r\n.asd-order-row {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  padding: 5px 6px;\r\n  border: 1px solid transparent;\r\n  border-radius: 7px;\r\n  background: var(--asd-bg);\r\n  color: var(--asd-text);\r\n  transition: background-color 0.1s ease, border-color 0.1s ease;\r\n}\r\n.asd-order-row + .asd-order-row { margin-top: 2px; }\r\n.asd-order-row:hover { background: var(--asd-surface); }\r\n.asd-order-row.is-selected { background: var(--asd-hover); border-color: var(--asd-border); }\r\n.asd-order-row.is-drag-over { border-color: var(--asd-text-strong); border-style: dashed; background: var(--asd-hover); }\r\n.asd-order-row[draggable="true"] { cursor: grab; }\r\n.asd-order-row-main {\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  padding: 2px 0;\r\n}\r\n.asd-order-row-icon {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 15px;\r\n  height: 15px;\r\n  color: var(--asd-text-icon);\r\n  flex: none;\r\n}\r\n.asd-order-row-name {\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  font-size: 12.5px;\r\n  line-height: 17px;\r\n}\r\n.asd-order-row-actions {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 2px;\r\n  flex: none;\r\n}\r\n.asd-order-move-btn {\r\n  width: 22px;\r\n  height: 22px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 5px;\r\n  background: var(--asd-bg);\r\n  color: var(--asd-text-muted);\r\n  font-size: 11px;\r\n}\r\n.asd-order-move-btn:hover:not(:disabled) { background: var(--asd-hover); color: var(--asd-text-strong); }\r\n.asd-order-move-btn:disabled { opacity: 0.35; cursor: default; }\r\n.asd-group-editor {\r\n  flex: 0 0 322px;\r\n  width: 322px;\r\n  min-width: 0;\r\n  padding: 9px 10px 10px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 9px;\r\n  background: var(--asd-bg);\r\n  overflow-y: auto;\r\n  overflow-x: hidden;\r\n  scrollbar-width: thin;\r\n  scrollbar-color: var(--asd-scrollbar-thumb) transparent;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 7px;\r\n}\r\n.asd-text-input {\r\n  display: block;\r\n  width: 100%;\r\n  height: 30px;\r\n  padding: 0 8px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 6px;\r\n  background: var(--asd-bg);\r\n  color: var(--asd-text-strong);\r\n  font-size: 12.5px;\r\n  outline: none;\r\n  user-select: text;\r\n  -webkit-user-select: text;\r\n}\r\n.asd-text-input:focus { border-color: var(--asd-focus); }\r\n.asd-member-search {\r\n  height: 26px;\r\n  padding: 0 7px;\r\n  font-size: 11.5px;\r\n}\r\n.asd-member-list {\r\n  flex: 1 1 auto;\r\n  min-height: 110px;\r\n  max-height: 170px;\r\n  overflow-y: auto;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 6px;\r\n  padding: 3px;\r\n  background: var(--asd-surface);\r\n  scrollbar-width: thin;\r\n  scrollbar-color: var(--asd-scrollbar-thumb) transparent;\r\n}\r\n.asd-member-row {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  padding: 4px 6px;\r\n  border-radius: 5px;\r\n  font-size: 12px;\r\n  color: var(--asd-text);\r\n  cursor: pointer;\r\n}\r\n.asd-member-row:hover { background: var(--asd-hover); }\r\n.asd-member-row input[type="checkbox"] {\r\n  width: 12px;\r\n  height: 12px;\r\n  margin: 0;\r\n  accent-color: var(--asd-text-icon);\r\n  flex: none;\r\n}\r\n.asd-member-name {\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  flex: 1 1 auto;\r\n}\r\n.asd-readonly-chips {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 5px;\r\n  padding: 4px 0;\r\n}\r\n.asd-readonly-chip {\r\n  padding: 2px 7px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 5px;\r\n  background: var(--asd-surface);\r\n  color: var(--asd-text-muted);\r\n  font-size: 11.5px;\r\n  line-height: 16px;\r\n}\r\n.asd-danger-btn {\r\n  height: 28px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 5px;\r\n  padding: 0 10px;\r\n  border: 1px solid var(--asd-border);\r\n  border-radius: 6px;\r\n  background: var(--asd-bg);\r\n  color: var(--asd-error);\r\n  font-size: 12px;\r\n  width: 100%;\r\n}\r\n.asd-danger-btn:hover { background: var(--asd-hover); border-color: var(--asd-error); }\r\n@media (max-width: 680px) {\r\n  .asd-groups-body { flex-direction: column; height: auto; max-height: 440px; }\r\n  .asd-order-list { max-height: 160px; }\r\n  .asd-group-editor { flex: 0 0 auto; width: 100%; }\r\n}\r\n';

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
  function cloneCustomGroups(groups) {
    if (!Array.isArray(groups)) return [];
    return groups.filter((g) => isRecord(g) && typeof g.id === "string" && g.id.startsWith("custom:") && typeof g.name === "string").map((g) => ({
      id: g.id,
      name: g.name,
      icon: typeof g.icon === "string" ? g.icon : "layers",
      skills: Array.isArray(g.skills) ? [...new Set(g.skills.filter((id) => typeof id === "string" && id))] : []
    }));
  }
  function clonePluginGroupOverrides(overrides) {
    if (!isRecord(overrides)) return {};
    const out = {};
    for (const [key, value] of Object.entries(overrides)) {
      if (!key.startsWith("plugin:") || !isRecord(value)) continue;
      const entry = {};
      if (typeof value.name === "string" && value.name.trim()) entry.name = value.name.trim();
      if (typeof value.icon === "string" && value.icon.trim()) entry.icon = value.icon.trim();
      if (Object.keys(entry).length > 0) out[key] = entry;
    }
    return out;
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
      usage: cloneUsage(preferences?.usage),
      customGroups: cloneCustomGroups(preferences?.customGroups),
      pluginGroupOverrides: clonePluginGroupOverrides(preferences?.pluginGroupOverrides),
      deckOrder: Array.isArray(preferences?.deckOrder) ? [...new Set(preferences.deckOrder.filter((k) => typeof k === "string" && /^(skill|group):.+/.test(k)))] : []
    };
  }
  function defaultIconFor(id, { presetSkills, iconNames }) {
    const candidate = presetSkills?.[id]?.icon || DEFAULT_ICON_HINTS[id] || FALLBACK_ICON;
    return iconNames?.has(candidate) ? candidate : FALLBACK_ICON;
  }
  function hasOwn(object, key) {
    return Object.prototype.hasOwnProperty.call(object || {}, key);
  }
  function deriveViewModel({ catalog, preferences, presetSkills, iconNames, presetDescriptions, pluginSources }) {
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
    const unpinnedMap = new Map(remainingById);
    for (const id of pinned) {
      if (unpinnedMap.has(id)) {
        pinnedSkills.push(unpinnedMap.get(id));
        unpinnedMap.delete(id);
      }
    }
    const bottom = [...pinnedSkills, ...remaining.filter((s) => unpinnedMap.has(s.id))];
    const groupsById = /* @__PURE__ */ new Map();
    const assigned = /* @__PURE__ */ new Set();
    const rawItems = [];
    const customGroups = Array.isArray(prefs.customGroups) ? prefs.customGroups : [];
    for (const cg of customGroups) {
      if (!cg || !cg.id || !cg.name) continue;
      const skills = [];
      for (const sid of Array.isArray(cg.skills) ? cg.skills : []) {
        if (!remainingById.has(sid) || assigned.has(sid)) continue;
        assigned.add(sid);
        skills.push(remainingById.get(sid));
      }
      if (skills.length > 0) {
        const group = {
          id: cg.id,
          kind: "custom",
          name: cg.name,
          defaultName: cg.name,
          icon: iconNames?.has(cg.icon) ? cg.icon : "layers",
          iconOverridden: false,
          nameOverridden: false,
          skills
        };
        groupsById.set(group.id, group);
        rawItems.push({ key: `group:${group.id}`, type: "group", group });
      }
    }
    const builtinSet = new Set(Array.isArray(pluginSources?.builtinIds) ? pluginSources.builtinIds : []);
    const skillToPlugin = isRecord(pluginSources?.skillToPlugin) ? pluginSources.skillToPlugin : {};
    const pluginsMap = isRecord(pluginSources?.plugins) ? pluginSources.plugins : {};
    const pluginOverrides = isRecord(prefs.pluginGroupOverrides) ? prefs.pluginGroupOverrides : {};
    const pluginBuckets = /* @__PURE__ */ new Map();
    for (const s of remaining) {
      if (assigned.has(s.id) || builtinSet.has(s.id)) continue;
      const pid = skillToPlugin[s.id];
      if (!pid) continue;
      if (!pluginBuckets.has(pid)) pluginBuckets.set(pid, []);
      pluginBuckets.get(pid).push(s);
    }
    const emittedPlugins = /* @__PURE__ */ new Set();
    for (const s of remaining) {
      if (assigned.has(s.id)) continue;
      const pid = !builtinSet.has(s.id) ? skillToPlugin[s.id] : null;
      const bucket = pid ? pluginBuckets.get(pid) : null;
      if (bucket && bucket.length >= 2) {
        if (emittedPlugins.has(pid)) continue;
        emittedPlugins.add(pid);
        const groupId = `plugin:${pid}`;
        const defaultName = pluginsMap[pid]?.name || pid;
        const ov = isRecord(pluginOverrides[groupId]) ? pluginOverrides[groupId] : {};
        const name = typeof ov.name === "string" && ov.name.trim() ? ov.name.trim() : defaultName;
        const icon = typeof ov.icon === "string" && iconNames?.has(ov.icon) ? ov.icon : "layers";
        const group = {
          id: groupId,
          pluginId: pid,
          kind: "plugin",
          name,
          defaultName,
          icon,
          iconOverridden: Boolean(ov.icon && iconNames?.has(ov.icon)),
          nameOverridden: Boolean(ov.name && ov.name.trim()),
          skills: bucket
        };
        groupsById.set(groupId, group);
        rawItems.push({ key: `group:${groupId}`, type: "group", group });
      } else {
        rawItems.push({ key: `skill:${s.id}`, type: "skill", skill: s });
      }
    }
    const rawByKey = new Map(rawItems.map((item) => [item.key, item]));
    const deckItems = [];
    for (const key of Array.isArray(prefs.deckOrder) ? prefs.deckOrder : []) {
      if (rawByKey.has(key)) {
        deckItems.push(rawByKey.get(key));
        rawByKey.delete(key);
      }
    }
    for (const id of pinned) {
      const k = `skill:${id}`;
      if (rawByKey.has(k)) {
        deckItems.push(rawByKey.get(k));
        rawByKey.delete(k);
      }
    }
    for (const item of rawItems) {
      if (rawByKey.has(item.key)) {
        deckItems.push(item);
        rawByKey.delete(item.key);
      }
    }
    return {
      slots,
      missingBindings,
      bottom,
      deckItems,
      groupsById,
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
  var SkillDeckRuntime = class {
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
            const iconName2 = ICON_SET.has(group.icon) ? group.icon : "layers";
            return `<button type="button" class="asd-card asd-card-group" data-kind="group" data-group-id="${esc(group.id)}" data-asd-tooltip="1" aria-haspopup="dialog" aria-expanded="false" aria-label="${esc(`${group.name}（${group.skills.length} 项）`)}"><span class="asd-card-badge">${group.skills.length}</span><span class="asd-card-icon">${iconSvg(iconName2, 19)}</span><span class="asd-card-name">${esc(group.name)}</span></button>`;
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
