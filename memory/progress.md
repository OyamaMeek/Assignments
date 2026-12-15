# 进度

## 静态网站《智学有界》

- [x] 第一步：用 getdesign 九节格式写出 `Html/.agent/visual/nanfu/design.md`，含 5 张参考截图（`images/`）和 `computed-styles.json`；引用行号已逐条抽查
- [x] 第二步：用 frontend-design 写出 `Html/site/css/style.css`（1503 行），`check-style.mjs` 35 项检查全部通过
- [x] 首页（提示词 02）：`index.html`、`js/home.js`、`images/usage-growth.svg`，样式表追加第 16 节；`check-home.mjs` 71 项通过
- [ ] 其余 13 个 HTML 页面（等待用户下一步要求）；页头沿用首页结构，大字号切换类在 `<main>` 上
- [ ] 筛选、自查进度、表单校验所需的 JS
- 待用户本地回填：`{{REPORT_S3_NAME}}`、`{{REPORT_S3_DATA_1}}`、`{{REPORT_S3_DATA_2}}`、`{{REPORT_S3_ORG}}`（`index.html` 与 SVG）、`{{POLICY_S1/S2_TITLE/META}}`、页脚三项【待填】

## 背单词小助手（2026-12-15 完成初稿，已提交）

- 留给学生：T03 `ask_word` 比较忽略英文大小写；T10 `main` 退出时汇总多轮成绩；完成后删除对应 `expectedFailure` 并更新 README。
- 报告、考核表、源码 ZIP 由学生本人完成（Plan 第 6、8 节）。
- 提示词 04 发现：输入流结束或 Ctrl+C 时 `input` 抛出 traceback，是否处理待学生决定。
- AI 使用表须填实际发送的原话。
