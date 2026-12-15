# 开发记录

## [2026-12-15 22:18] 按 Plan 完成背单词小助手初稿

- **需求/问题描述**：
  > 根据 `Python/Plan.md` 完成背单词小助手。

- **实际实现的功能与改动**：
  - [程序]：按 Plan 第 7 节提示词 01 编写 `word_helper.py`，190 行，只用 `pathlib`、`random`、`json`。包含学号后四位校验、首次运行生成 24 词词库、词库与错题本校验、临时文件替换式保存、中译英与英译中、逐题得分、错题重练直到全对、按 60%/80% 三档优先抽查。
  - [留给学生的练习]：英文判分忽略大小写（`ask_word`）和退出时多轮成绩汇总（`main`）按 Plan 保持未完成。
  - [运行说明]：新增给老师的 `src/README.md`。
  - [测试/验证]：新增 `tests/test_word_helper.py`，覆盖 T01～T12 和保存失败回滚。实现前 21 项全部报错；实现后 19 项通过，2 项练习测试为 expected failure。另从其他工作目录用管道输入实际运行脚本，数据文件生成在脚本旁，错题记录正确。

- **涉及文件**：
  - `Python/src/word_helper.py` (+190 / -0，本地保留，不提交)
  - `Python/src/README.md` (+40 / -0，本地保留，不提交)
  - `Python/tests/test_word_helper.py` (+255 / -0，本地保留，不提交)
  - `memory/*.md` (+47 / -0)
  - `docs/CHANGELOG.md` (+23 / -0)
  - `context/2026/12/15/22-18-14/对话.md` (+29 / -0)

- **Git 提交**：`e27c7b2 docs: 记录按 Plan 完成背单词小助手初稿的任务`

---

## [2026-12-15 22:23] 回答 Plan 第 7 节提示词 02～05

- **需求/问题描述**：
  > 把 Plan 中需要发给 AI 的提示词全部完成。

- **实际实现的功能与改动**：
  - [提示词 02、03]：讲解英文大小写比较和多轮成绩汇总，按提示词要求不写这两处代码。
  - [提示词 04]：在 `Python/.work/p04` 副本中实测，一个词答错两次、重练答对一次后为 1/3、已移出错题本、仍属不熟；`get_level` 对 3/5、4/5 分别返回一般、熟练。额外实测 JSON 顶层为列表、`wrong` 非布尔、词库非 UTF-8 均正确提示且不覆盖文件。发现输入流结束或 Ctrl+C 时抛出 traceback，未修改代码。
  - [提示词 05]：报告模板、报告草稿、聊天记录和学生的源码包不在项目中，相关项无法检查。用 `src/` 两个文件试打包到 `Python/.work/p05`，ZIP 4250 字节、只含两个文件，解压后从其他目录运行正常。
  - [测试/验证]：未改动源码，未重新运行单元测试；上述检查均为实际命令运行结果。

- **涉及文件**：
  - `docs/CHANGELOG.md`
  - `memory/progress.md`
  - `context/2026/12/15/22-23-22/对话.md`

- **Git 提交**：`af887a6 docs: 记录回答 Plan 提示词 02～05 的任务`

---

## [2026-12-16 00:09] 提取 NANFU 参考规范并编写《智学有界》共用样式表

- **需求/问题描述**：
  > 第一步用 getdesign 分析 https://www.nanfu.global/，按九节格式写出 `html/.agent/visual/nanfu/design.md`，数值可追溯，获授权后截图；第二步读取 design.md，用 frontend-design 为 14 页中文学习网站编写 `html/site/css/style.css`，满足离线、四类选择器注释、导航 inline-block、relative/absolute 角标、图片自适应和 JS 状态类等要求。

- **实际实现的功能与改动**：
  - [前置条件]：getdesign MCP 首次连接失败（ECONNRESET、握手超时），暂停并说明；恢复后发现其目录没有 NANFU 条目，也不能分析任意网址。用户选择“用九节格式、从源码提取”，并授权截图。
  - [参考规范]：下载首页 HTML 与 `index.55.css`、`respone.css`，用本机 Chrome（playwright-core）在 1440×900、375×812 实测计算样式，截取首屏、数据区、导航悬停共 5 张图。design.md 共九节，每个数值注明 CSS 行号或计算样式键名；引用行号逐条抽查，修正 9 处偏差。首屏视频与 canvas 在无头模式下未渲染，已在文首注明。
  - [共用样式]：墨蓝方格稿纸纹整屏首屏、宋体标题、系统黑体正文（17px／行高 1.8／行宽 38em）、DIN 数字字体加荧光黄底纹的醒目数字、分章吸顶排版、核验案例角标、筛选芯片、对比表格、五步自查进度、表单校验、子页正文与提示框；沿用参考站缓动曲线、按钮遮罩滑入、竖线引导链接、992px 堆叠规则。
  - [测试/验证]：`check-style.mjs` 在 1440 与 375 宽实测 35 项全部通过（无在线资源、四类选择器注释、ul 非 flex 且 li 为 inline-block 同行、角标定位、图片等比、隐藏类、校验类、大字号类 18px、无横向滚动、无控制台错误、10 组配色对比度 ≥ 4.5:1）。首次运行发现“存疑”标签对比度 4.03:1，将 `--warn` 改为 `#8a5600` 后为 5.58:1。未对本站页面截图（页面尚未编写，用户也未要求视觉验证）。

- **涉及文件**：
  - `Html/.agent/visual/nanfu/design.md` (+176 / -0，本地保留，不提交)
  - `Html/.agent/visual/nanfu/computed-styles.json` (+485 / -0，本地保留，不提交)
  - `Html/.agent/visual/nanfu/images/*.png`（5 张，本地保留，不提交）
  - `Html/site/css/style.css` (+1503 / -0，本地保留，不提交)
  - `memory/agents.md`、`memory/plan.md`、`memory/progress.md`、`memory/verify.md`
  - `docs/CHANGELOG.md`
  - `context/2026/12/16/00-09-53/对话.md`

- **Git 提交**：`7120bc9 docs: 记录 NANFU 参考规范提取与共用样式表任务`

---
