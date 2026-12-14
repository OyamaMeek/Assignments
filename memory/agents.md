# 代理与工具

- 代理：Claude Code（桌面应用 Code 标签页），模型 Claude Opus 5.5。
- 设计稿：claude.ai Design 画布「智学有界 全站样式设计」https://claude.ai/artifact/WntsMAgaXw87WTzgjYmjDz
- 网站技术：纯 HTML + 外部 CSS（`Html/css/style.css`），后续 JavaScript 仅调用样式表预留的状态类；不使用 CSS 框架和在线资源。
- 本地验证：在项目根目录运行 `python3 -m http.server 8765 --bind 127.0.0.1`，浏览器面板打开 `http://127.0.0.1:8765/...`，用 `getComputedStyle` 检查计算样式。浏览器面板直接打开 `file://` 时只渲染静态快照，相对路径的样式表不会加载。
- `.agent/` 存放本地检查页与设计稿源文件，被 `.gitignore` 忽略。
