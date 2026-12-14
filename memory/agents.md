# 代理与工具

- 代理：Claude Code（桌面应用 Code 标签页），模型 Claude Opus 5.5。
- 设计稿：claude.ai Design 画布「智学有界 全站样式设计」https://claude.ai/artifact/WntsMAgaXw87WTzgjYmjDz（slug `f14174a3-7f8b-4e12-b084-b59ea967b129`）。通过 claude-artifacts MCP 更新：`list_files` → `read_file` 读 `project/` 下文件 → 本地 `.agent/design-canvas/project/` 修改 → `publish_files`（mode patch，base_version 为当前版本）。浏览器面板未登录 claude.ai，无法在面板中打开画布。
- 设计规范来源：getdesign MCP（`https://getdesign.md/api/mcp`，用户级配置）。全站视觉基准为 `get_design` slug `linear.app`，要点已写入 `memory/plan.md`。
- 本地服务器：`preview_start` 启动 python 会因 macOS 文件夹权限失败，改用 Bash 后台运行 `python3 -m http.server 8765 --bind 127.0.0.1`，再用 `preview_start` 打开 `.claude/launch.json` 中的 `static-site-attach`（只连接已运行的服务器，不启动进程）。
- 网站技术：纯 HTML + 外部 CSS（`Html/css/style.css`），后续 JavaScript 仅调用样式表预留的状态类；不使用 CSS 框架和在线资源。
- 本地验证：在项目根目录运行 `python3 -m http.server 8765 --bind 127.0.0.1`，浏览器面板打开 `http://127.0.0.1:8765/...`，用 `getComputedStyle` 检查计算样式。浏览器面板直接打开 `file://` 时只渲染静态快照，相对路径的样式表不会加载。
- `.agent/` 存放本地检查页与设计稿源文件，被 `.gitignore` 忽略。
