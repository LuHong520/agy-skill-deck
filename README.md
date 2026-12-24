# 反重力技能面板（agy-skill-deck）

[![CI](https://github.com/LuHong520/agy-skill-deck/actions/workflows/test.yml/badge.svg)](https://github.com/LuHong520/agy-skill-deck/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/LuHong520/agy-skill-deck)](https://github.com/LuHong520/agy-skill-deck/releases)

给 Antigravity 的 `/` Skill 菜单套一层更顺手的图块面板：常用命令固定成 `1`–`9` 槽位（长名称适度截断 + 单行横滑），其余 Skill 横滑浏览；支持独立 Tooltip、深浅色主题自适应、拖拽排序、键盘浏览、内置中文说明兜底、就地编辑、偏好持久化与热重载。

> 这是**非官方**的渲染页注入方案，不是 Antigravity 官方插件接口的一部分。宿主界面改版可能使其失效；失效时本插件会自动退回原生竖排菜单，不会修改 Antigravity 安装目录，也不影响原生菜单继续使用。

实测环境：Windows / Antigravity `2.43.0` / Node.js `v24.x`。适配基于「语义探测 + 版本无关的最小选择器」，不做宿主版本白名单。

## 预览

浏览视图（默认绑定、其余 Skill 横滑、右侧溢出遮罩与滚动指示）：

![浏览视图](docs/screenshots/01-deck.png)

悬停 180ms 后的独立 Tooltip（挂载在滚动容器之外，不被裁切）：

![Tooltip](docs/screenshots/02-tooltip.png)

就地编辑视图（槽位、搜索、图标、说明、绑定、隐藏/置顶）：

![编辑视图](docs/screenshots/03-edit.png)

## 特性亮点

- **原生菜单为唯一数据源与执行器**：实时读取 `[data-mention-menu]` 中的条目，点击图块或按数字键触发原生 `click()`，生成真实命令芯片（如 `slashCommand:compact`、`recipe:btw`），绝不往输入框写入纯文本。
- **1–9 快捷槽位**：单行横滑布局，长名称自动适度截断（`max-width: 128px` + 省略号），尽量一屏看全；超出时自动显示左右渐隐遮罩、`<` / `>` 箭头与底部细滚动条，支持鼠标纵向滚轮横滑。
- **键盘导航**：在浏览视图按主键盘 `1`–`9` 直达快捷槽位；按 `←` / `→` 高亮切换下方横滑区图块并联动 Tooltip，按 `Enter` 执行选中。
- **独立 Tooltip**：悬停 180ms 显示，展示完整标题、快捷键角标（`键 1`–`键 9`）、本地使用次数与说明；窄视口自动翻转防越界。
- **深浅色主题自适应**：支持 **自动（检测宿主背景亮度与系统偏好）/ 浅色 / 深色**，同步作用于面板、Tooltip、遮罩渐变与保存提示 Toast。
- **就地编辑与拖拽排序**：
  - 槽位支持直接**拖拽交换位置**，也保留左移/右移/清空操作；
  - 已绑定但当前宿主未提供的槽位会显式标记「（当前未提供）」，不会静默变为空槽；
  - 内置 24 个 Lucide 风格线性图标、说明字数计数（`N/240`）、隐藏/置顶开关；
  - 底部提供状态栏（版本与已同步条数）、外观切换、恢复默认槽位、导出偏好 JSON 到剪贴板。
- **本地使用统计与轻量筛选**：选中 Skill 时仅在本地记录 `{ count, lastUsedAt }`（不记录任何对话内容）；横滑区支持 `全部 / 最近 / 置顶` 切换。
- **内置中文说明兜底**：对常见英文 Skill 提供默认中文说明，优先级为 `用户覆盖 > 宿主原生中文 > 内置中文兜底 > 宿主原生英文 > 预设说明`。
- **热重载与安全降级**：
  - sidecar 自动检测 `dist/renderer.js` 哈希变更并热重载已连接的渲染页；
  - 心跳超时（约 5.5 秒）自动卸载覆盖层并恢复原生菜单；
  - 30 秒内连续 3 次异常自动熔断停用直到重载；
  - 仅监听 `127.0.0.1` 随机端口 + 随机令牌，不读取对话内容，不发起外部网络请求。

## 使用方式

1. 安装插件后正常启动 Antigravity，插件随宿主自动加载。
2. 在输入框行首或空白之后输入一个**单独、未筛选的 `/`**，图块面板会覆盖原生竖排菜单。
3. 点击图块、按 `1`–`9`，或使用 `←` / `→` + `Enter` 选择命令。
4. 继续输入字母/数字自动退回原生筛选列表；删回单独的 `/` 时面板重新出现。
5. 左上角点击「skill编辑」调整槽位、图标、说明、隐藏、置顶、外观等偏好；完成后点「完成编辑」保存并归还焦点。

### 触发边界

- 仅在原生 `[data-mention-menu]` 真实打开、输入末尾为独立 `/`（行首或空白/换行之后）时接管。
- `https://…`、`http://…`、本地路径、`a/b`、`?` 均不触发。
- 严格遵循 IME 组合态闸门（`!event.isComposing && keyCode !== 229` + `compositionstart/end`），不抢输入法数字选词键。
- `Esc`、删除 `/`、原生菜单消失、切会话、点击面板外都会安全收起。

## 依赖说明

本插件**不负责开启或修改宿主的调试端口**，只读取并连接本机已有的 `DevToolsActivePort`：

- Windows：`%APPDATA%\Antigravity\DevToolsActivePort`
- macOS：`~/Library/Application Support/Antigravity/DevToolsActivePort`
- Linux：`${XDG_CONFIG_HOME:-~/.config}/Antigravity/DevToolsActivePort`

如果该文件不存在，sidecar 只会记录等待日志并保持无操作，原生 `/` 菜单完全不受影响。

## 安装与开发

```powershell
git clone https://github.com/LuHong520/agy-skill-deck.git agy-skill-deck
cd agy-skill-deck
npm install            # 仅开发依赖 esbuild
npm run build          # 生成 dist/renderer.js
npm test               # 运行单元测试
node scripts/install.mjs
```

- 安装器只将运行文件复制到用户插件目录（`~/.gemini/config/plugins/agy-skill-deck`），**不修改 `config.json`**，也不修改 Antigravity 安装目录。
- 当 sidecar 正在运行且 Windows 锁定目录句柄时，`scripts/install.mjs` 会自动降级为**原地覆盖模式**，配合热重载立即更新渲染页（若改动了 `sidecars/` 代码，重启一次 Antigravity 即可）。
- 卸载（默认保留用户偏好）：

```powershell
node scripts/uninstall.mjs
# 连同偏好与日志一起删除可追加 --purge-data
```

- 只读诊断（或在对话中输入 `/agy-skill-deck`）：

```powershell
node scripts/diagnose.mjs
```

## 目录结构

```text
agy-skill-deck/
├─ plugin.json                        插件元数据
├─ LICENSE                            MIT 许可证
├─ assets/
│  ├─ preset-skills.json              9 个预置与默认绑定
│  ├─ lucide-icons.json               内置 24 Skill 图标 + 7 UI 图标路径
│  └─ logo.svg
├─ sidecars/skill_deck/
│  ├─ sidecar.json                    宿主 sidecar 清单（node server.mjs）
│  ├─ server.mjs                      生命周期、注入、热重载、心跳、熔断、回环偏好服务
│  └─ lib/
│     ├─ cdp.mjs                      零依赖 CDP 客户端 + 目标筛选
│     ├─ settings.mjs                 默认值 / 校验 / 迁移 / 原子读写
│     ├─ injection.mjs                注入源码拼装与安全转义
│     ├─ runtime-log.mjs              本地轮转日志（不记录令牌/对话）
│     └─ assets.mjs
├─ src/renderer/
│  ├─ main.js                         原生同步、覆盖生命周期、事件闸门、拖拽与编辑逻辑
│  ├─ model.js                        纯视图模型、中文兜底、筛选与溢出计算（可单测）
│  ├─ icons.js                        Lucide 风格线性图标渲染
│  ├─ tooltip.js                      独立 Tooltip 定位/翻转与元信息
│  └─ styles.css                      浅/深色变量化的 closed Shadow DOM 样式
├─ dist/renderer.js                   esbuild IIFE 构建产物
├─ skills/agy-skill-deck/SKILL.md      只读诊断入口 Skill
├─ scripts/{build,install,uninstall,diagnose}.mjs
├─ tests/*.test.mjs                   21 项单元测试
└─ docs/screenshots/                  面板运行截图
```

## 偏好 schema（version 1）

偏好保存在 `~/.gemini/antigravity/plugin_data/agy-skill-deck/preferences.json`，**不保存**同步来的 Skill 列表或任何对话内容：

```json
{
  "version": 1,
  "quickSlots": ["compact", "btw", "plan", "goal", "browser", "learn", "", "", ""],
  "iconOverrides": { "teamwork": "star" },
  "descriptionOverrides": { "teamwork": "自定义悬停说明" },
  "hidden": [],
  "pinned": ["boost"],
  "theme": "auto",
  "usage": {
    "compact": { "count": 5, "lastUsedAt": 1735000000000 }
  }
}
```

- `quickSlots`：固定 9 个位置；空字符串为空槽位；同一个 ID 只保留最靠前的一个。
- `iconOverrides`：key 为宿主条目 ID，value 仅接受内置 24 个图标名。
- `descriptionOverrides`：最长 240 字；空字符串覆盖为空说明，删除 key 恢复默认说明。
- `hidden` / `pinned`：仅作用于横滑区；隐藏优先于置顶。
- `theme`：`"auto" | "light" | "dark"`，默认 `"auto"`。
- `usage`：仅记录各条目本地使用次数与时间戳，用于「最近」筛选与 Tooltip 角标。
- 偏好文件损坏时会自动备份为 `preferences.json.corrupt-<时间戳>` 并回退默认值。

## 隐私与安全声明

- 不读取、不缓存、不上传任何对话消息、文件内容或账号信息。
- 回环偏好服务仅绑定 `127.0.0.1` 随机端口，并校验随机令牌与本地 Origin。
- 诊断脚本 `scripts/diagnose.mjs` 与入口 Skill 均为只读。
- 日志文件 `skill-deck.log` 不记录认证令牌或对话内容，自动轮转。

## 单元测试

```powershell
npm test
```

当前共 `21` 项单元测试，覆盖注入源码转义、CDP 目标筛选、默认视图模型、图标/说明覆盖与内置中文兜底优先级、缺失绑定、横滑筛选与溢出滑块计算、`theme`/`usage` 校验、斜杠边界判定、偏好原子持久化与损坏恢复。

## 故障排查

- **没有出现面板，原生正常**：运行 `node scripts/diagnose.mjs` 或查看 `skill-deck.log`，确认是否检测到 `DevToolsActivePort` 并注入渲染页。
- **日志出现「已退回原生菜单」/ 连续失败**：宿主 DOM 结构可能变化，插件已自动熔断保护；原生菜单不受影响，请提交 Issue 并附上 Antigravity 版本号。
- **完全恢复原生**：运行 `node scripts/uninstall.mjs` 并重启/刷新 Antigravity。

## License

[MIT](LICENSE)
