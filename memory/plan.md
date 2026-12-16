# 总体设计

## 背单词小助手（`Python/`）

依据 `Python/Plan.md` 第 7 节提示词 01 交付含两项加分的可运行初稿：`Python/src/word_helper.py`（`load_vocab`、`load_review`/`save_review`、`get_level`/`pick_words`、`ask_word`、`practice`、`main`）、`Python/src/README.md`、`Python/tests/test_word_helper.py`。留给学生的两处练习（T03 大小写、T10 多轮汇总）用 `unittest.expectedFailure` 标出。

## 智学有界全站样式（`Html/css/style.css`）

- 视觉基准：getdesign 的 Linear 条目（slug `linear.app`，页面 https://getdesign.md/linear.app/design-md）。深色底 `#010102`、四级表面、1px 细线、唯一强调色 `#5e6ad2`，按钮 8px 圆角、卡片 12px、面板 16px，不用渐变与投影。
- 规范未覆盖表单校验与警示色，沿用其“Known Gaps”所述产品内标签色：成功 `#27a644`、错误 `#eb5757`、提醒 `#f2c94c`，只用于状态。
- 14 个页面当前不在工作区；类名以 `style.css` 文件头的类名清单为准，画布「智学有界 全站样式设计」（slug `f14174a3-7f8b-4e12-b084-b59ea967b129`）按同一组数值绘制。
- 课程考点：四类选择器注释、导航 `ul` 非 flex 且 `li` 为 `inline-block`、`.card` relative 与 `.card__badge` absolute、`img` 自适应、`.text-large`、`.is-hidden`、`.field.is-valid`/`.is-invalid` 与 `.form-msg--success`/`--error`。
