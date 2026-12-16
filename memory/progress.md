# 进度

## 背单词小助手（2026-12-15 完成初稿，已提交）

- 留给学生：T03 `ask_word` 比较忽略英文大小写；T10 `main` 退出时汇总多轮成绩；完成后删除对应 `expectedFailure` 并更新 README。
- 报告、考核表、源码 ZIP 由学生本人完成（Plan 第 6、8 节）。
- 提示词 04 发现：输入流结束或 Ctrl+C 时 `input` 抛出 traceback，是否处理待学生决定。
- AI 使用表须填实际发送的原话。

## 智学有界 Linear 风格样式（2026-12-16 完成）

- [x] 检查夹具 `Html/.work/fixture.html`、`narrow.html`、`fixture-checks.js` 与 `check-style.sh`；样式表缺失时失败
- [x] 按 Linear DESIGN.md 编写 `Html/css/style.css`（1071 行）
- [x] 1440 与 375 宽检查 110 项全部通过
- [x] 画布改为同一组数值，新增“组件状态对照”区块，色值与样式表逐项一致
- 待定：14 个页面不在工作区，页面接入时需按样式表文件头的类名清单使用类名，再运行检查并核对实际页面。
