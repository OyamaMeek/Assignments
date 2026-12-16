# 总体设计

## 背单词小助手（`Python/`）

依据 `Python/Plan.md` 第 7 节提示词 01 交付含两项加分的可运行初稿：`Python/src/word_helper.py`（`load_vocab`、`load_review`/`save_review`、`get_level`/`pick_words`、`ask_word`、`practice`、`main`）、`Python/src/README.md`、`Python/tests/test_word_helper.py`。留给学生的两处练习（T03 大小写、T10 多轮汇总）用 `unittest.expectedFailure` 标出。

## 智学有界全站样式（`Html/css/style.css`）

- 视觉基准（2026-12-16 起）：getdesign 的 Apple 条目（slug `apple`，页面 https://getdesign.md/apple/design-md），参考 Apple 软件功能页的亮色 Bento 版式。用户指定值优先于规范：画布 `#f5f5f7`、白卡片无边框加柔光阴影、主文字 `#1d1d1f`、辅助 `#6e6e73`、按钮 `#0071e3` 全圆角胶囊、毛玻璃吸顶导航 `rgba(255,255,255,0.8)` + `blur(12px)`、首页中段纯黑“幻觉与核验红线”区块配柔和渐变标题、展示框 24px 圆角、表格 `#d2d2d7` 细横线、字体栈 `-apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", "Microsoft YaHei", sans-serif`。
- 浅灰底上的小字链接与次按钮用 `#0066cc`（`#0071e3` 在 `#f5f5f7` 上仅 4.3:1）；按钮悬停加深到 `#0066cc`。状态色：成功 `#137333`/`#e8f5ec`、提醒 `#8a5300`/`#fff3dc`、错误 `#d70015`/`#fdecec`。
- 14 个页面当前不在工作区；类名以 `style.css` 文件头的类名清单为准，画布「智学有界 全站样式设计」（slug `f14174a3-7f8b-4e12-b084-b59ea967b129`）按同一组数值绘制。
- 课程考点：四类选择器注释、导航 `ul` 非 flex 且 `li` 为 `inline-block`、`.card` relative 与 `.card__badge` absolute、`img` 自适应、`.text-large`、`.is-hidden`、`.field.is-valid`/`.is-invalid` 与 `.form-msg--success`/`--error`。
