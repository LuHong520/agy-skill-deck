# Changelog

All notable changes to `agy-skill-deck` will be documented in this file.

## [0.1.1] - 2026-12-24

### Fixed
- 修复在已有文本**前面**或**中间**输入 `/`（例如 `/|已有内容`、`hello /| world`）时无法触发图块面板的问题：改为读取当前块级元素内光标之前的文本进行判断。

### Added
- 新增 GitHub Actions 自动构建与测试工作流（`.github/workflows/test.yml`）。
- 新增 Bug 反馈 Issue 模板（`.github/ISSUE_TEMPLATE/bug_report.md`）。

## [0.1.0] - 2026-12-24

### Added
- 初始开源版本：以 closed Shadow DOM 图块面板覆盖 Antigravity 原生 `/` Skill 菜单。
- `1–9` 快捷槽位（长名称适度截断 + 单行横滑 + 渐隐遮罩/箭头/细滚动条）。
- 键盘导航（`1–9`、`←` / `→` + `Enter`）与编辑态槽位拖拽排序。
- 独立 Tooltip（含快捷键角标与本地使用次数），支持窄视口自动翻转。
- 深浅色主题自适应（`auto` / `light` / `dark`）。
- 内置常见英文 Skill 中文说明兜底，以及缺失绑定显式警示。
- 本地使用统计与 `全部 / 最近 / 置顶` 筛选标签。
- sidecar 支持 `dist/renderer.js` 哈希变更自动热重载，安装脚本支持运行中原地覆盖。
- 21 项单元测试覆盖核心模型、持久化、CDP 筛选与注入转义。
