# 代理与工具

- 代理：Claude Code（Claude 桌面应用 Code 标签页），模型 Claude Opus 5.5。
- 运行环境：macOS，Node 26（`node`），Google Chrome；Python 3.9.6（`python3`）。
- 任务文件（`Python/`、`Html/` 下全部内容）只在本地处理，不提交；只提交 `memory/`、`docs/`、`context/`、`Claude.md`。

## 静态网站《智学有界》（`Html/`）

- 站点根目录 `Html/site/`，共用样式 `Html/site/css/style.css`，纯 HTML + CSS + 原生 JS，离线可用，不用框架和在线资源。
- 参考规范 `Html/.agent/visual/nanfu/design.md`：getdesign MCP 只提供九节 DESIGN.md 格式（目录中无 NANFU 条目），数值来自 nanfu.global 源码和实测计算样式。
- 本地工具（`Html/.work/`，被 `.gitignore` 忽略）：`tools/` 内装 `playwright-core@1.49.1`，用本机 Chrome 运行；`capture-nanfu.mjs` 采集参考截图，`check-style.mjs` 加 `fixture/index.html` 检查样式表，`check-home.mjs` 检查首页结构、批注线位置、字号切换与减弱动效。

## 背单词小助手（`Python/`）

- 依据 `Python/Plan.md`；程序只用标准库 `pathlib`、`random`、`json`，测试用 `unittest`。
