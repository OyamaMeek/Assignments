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

## [2026-12-16 00:48] 生成《智学有界》首页、字号切换脚本与用户规模示意图

- **需求/问题描述**：
  > 沿用提示词 01 的样式，在 `html/site/` 生成 `index.html`、`js/home.js`、`images/usage-growth.svg`。首屏用两层纸页和 mark 加红色批注线关联“统计时间”与“报告中的截止日期”，批注线用 CSS 划过一次，减弱动效时直接显示终态；首屏后深色通栏用 figure/figcaption 展示两期数据（原样保留 `{{REPORT_S3_*}}` 占位和外链）；之后是主题立意、核验案例、四个栏目入口（定位角标）、倒序规范动态（`{{POLICY_S2/S1_*}}`）；按钮切换 `<main>` 大字号类且批注不遮挡正文。

- **实际实现的功能与改动**：
  - [首页]：`index.html` 含 header/nav/main/footer，导航 6 项、首页加 `aria-current`；首屏两层纸页为可选中文字，宽屏用 subgrid 让两处 mark 同高，红线分两段动画各播放一次，720px 以下上下排列、红线改竖线；数据通栏中两期各自成块；核验案例为不指名真实文献的示例；四张栏目卡片用 `.card` relative 与 `.card__badge` absolute。
  - [脚本与图]：`home.js` 用命名函数 `toggleLargeText` 加 `addEventListener("click", …)` 切换 `main.text-large` 并更新按钮文字；SVG 两柱标签使用两期占位，注明柱高只示意方向。
  - [共用样式]：大字号类由 `html.text-large` 改为 `main.text-large`；页头换行断点由 600px 改为 860px（600～860px 原会横向溢出），导航与按钮靠右；修复 600px 以下 `.container` 简写内边距清零首屏上下留白；新增 `--pen` 与第 16 节首页样式。
  - [排查]：Chrome 在模拟减弱动效时，容器查询内元素偶发整块样式不生效（1440 宽 12 次中 7 次），改用媒体查询后 24 次一致。
  - [测试/验证]：先写 `check-home.mjs`，实现前因文件不存在失败；实现后 71 项全部通过，连续 3 次一致，覆盖 1440/1024/768/375 宽、标准与大字号下批注线不压字且接到两处 mark、无横向滚动、默认动画一次、减弱动效为终态、无控制台错误。`check-style.mjs`（大字号项改查 `<main>`，夹具加 `<main>`）35 项全部通过。未截图（用户未要求视觉验证），未做 HTML 标记校验（本机无验证器）。

- **涉及文件**：
  - `Html/site/index.html` (+186 / -0，本地保留，不提交)
  - `Html/site/js/home.js` (+9 / -0，本地保留，不提交)
  - `Html/site/images/usage-growth.svg` (+35 / -0，本地保留，不提交)
  - `Html/site/css/style.css`（1503 行 → 1950 行，本地保留，不提交）
  - `Html/.work/tools/check-home.mjs` (+199 / -0)、`check-style.mjs`、`fixture/index.html`（本地工具，不提交）
  - `memory/agents.md`、`memory/plan.md`、`memory/progress.md`、`memory/verify.md`
  - `docs/CHANGELOG.md`
  - `context/2026/12/16/00-48-31/对话.md`

- **Git 提交**：`7464e26 docs: 记录生成《智学有界》首页的任务`

---

## [2026-12-16 09:56] 删除《智学有界》网站的全部本地文件与相关记忆

- **需求/问题描述**：
  > 用户对首页效果不满意，要求删除 HTML 相关的全部内容（选择删除整个 `Html/` 目录）以及有关记忆。

- **实际实现的功能与改动**：
  - [删除文件]：用 `trash` 把整个 `Html/` 目录移到废纸篓，包括 NANFU 参考规范与截图、`site/` 下样式表和首页文件、`.work/` 下的检查脚本、测试页、参考站源码和 `node_modules`。这些文件不在 Git 中。
  - [删除记忆]：删除 `memory/agents.md`、`plan.md`、`progress.md`、`verify.md` 中静态网站的整节内容；保留“`Html/` 只在本地处理”的提交规则。`~/.claude` 自动记忆目录为空，无需处理。
  - [测试/验证]：`ls` 确认仓库根目录已无 `Html/`；`git status` 只显示 `memory/`、`docs/`、`context/` 的改动。

- **涉及文件**：
  - `Html/`（整个目录移到废纸篓，本地文件，不在 Git 中）
  - `memory/agents.md`、`memory/plan.md`、`memory/progress.md`、`memory/verify.md`
  - `docs/CHANGELOG.md`
  - `context/2026/12/16/09-56-37/对话.md`

- **Git 提交**：`9e13323 docs: 记录删除《智学有界》网站文件与相关记忆的任务`

---

## [2026-12-16 10:09] 按 Linear DESIGN.md 重写全站样式表并同步画布

- **需求/问题描述**：
  > 从 getdesign 拉取 Linear 的 DESIGN.md 作为全站视觉基准，重写 `Html/css/style.css`，保留页面结构与交互类名；满足离线、四类选择器注释、导航 `inline-block`、relative/absolute 角标、图片自适应、大字号/隐藏/校验状态类等要求；同步更新画布「智学有界 全站样式设计」。

- **实际实现的功能与改动**：
  - [规范来源]：getdesign MCP `get_design` 返回 Linear 条目完整 DESIGN.md（slug `linear.app`，免费条目）。
  - [前置情况]：`Html/` 目录为空，14 个页面与旧样式表均不在工作区，无法核对首页引用路径和页面中已有类名；按用户给出的路径新建 `Html/css/style.css`，未生成页面。
  - [样式表]：1071 行，16 节。色值、字号、字距、圆角、间距、断点均取自 DESIGN.md；标题用 em 以便 `.text-large` 同步放大；文件头列出全部类名。与规范不同的三处：主按钮悬停文字改深色（白字在 `#828fff` 上仅 2.9:1）；焦点框去掉 50% 透明度；规范未覆盖的校验与状态色取其 Known Gaps 提到的产品标签色（`#27a644`、`#eb5757`、`#f2c94c`），角标文字保持中性灰、只给圆点着色。中文长段落行高放宽到 1.75。
  - [画布]：重绘 `project/Main.dc.html`，去掉全部渐变、首屏网格纹和刻度盘装饰，导航、标题、按钮、卡片、筛选、表格、自查、表单改用与样式表相同的数值；新增“组件状态对照”区块展示按钮、导航、筛选、输入框的各状态；画板高度 2480 → 3400。
  - [测试/验证]：先写 `Html/.work/check-style.sh`，样式表缺失时失败；首次运行发现校验边框被 `:not()` 选择器覆盖，修正后 Chrome 无头模式 1440 宽与 375 宽（iframe）共 110 项全部通过。脚本比对画布所有色值均出现在样式表中，画布无渐变。未截图、未打开画布做视觉检查（用户未要求视觉验证）；未在真实的 14 个页面上验证（页面不在工作区）。

- **涉及文件**：
  - `Html/css/style.css` (+1071 / -0，本地保留，不提交)
  - `Html/.work/check-style.sh`、`fixture.html`、`narrow.html`、`fixture-checks.js`（本地检查工具，不提交）
  - 画布 `project/Main.dc.html`、`project/canvas.json`（版本 `1797386957-e214`）
  - `memory/plan.md`、`memory/progress.md`、`memory/verify.md`
  - `docs/CHANGELOG.md`
  - `context/2026/12/16/10-09-31/对话.md`

- **Git 提交**：`62610c5 docs: 记录按 Linear DESIGN.md 重写全站样式与同步画布的任务`

---

## [2026-12-16 10:20] 按 Apple DESIGN.md 改为亮色 Bento 风格并同步画布

- **需求/问题描述**：
  > 拉取 getdesign 的 Apple DESIGN.md，参考 Apple 软件功能页的亮色体系重写 `Html/css/style.css` 并同步画布：删除发光绿点胶囊、首屏表盘、品牌占位方块和带框字号按钮；浅灰画布、白卡片柔光阴影、Apple 蓝胶囊按钮与带“>”的文字链接、毛玻璃吸顶导航、首页中段纯黑红线区块配柔和渐变标题；首屏居中大标题下接 24px 圆角“AI 回答核验对照”展示框；Bento 场景卡片与淡底深字状态标签；表格只用 `#d2d2d7` 细横线；纯离线系统字体栈。

- **实际实现的功能与改动**：
  - [规范来源]：getdesign MCP `get_design` 返回 Apple 条目完整 DESIGN.md（slug `apple`，免费条目）。用户指定的色值、阴影、渐变标题优先于规范（规范本身禁止卡片阴影和渐变）。
  - [样式表]：`Html/css/style.css` 重写为 1210 行、17 节；新增 `.nav-toggle`、`.link-more`、`.showcase` 与 `.compare` 系列、`.card--wide`、`.band-dark` 与 `.redline` 系列、`.field__check`；删除 `.brand__mark`、`.brand__tagline`、`.eyebrow`、`.btn--ghost`。浅灰底上的小字链接与次按钮改用规范 text-link 色 `#0066cc`（`#0071e3` 在 `#f5f5f7` 上 4.31:1，未达 4.5:1），主按钮保持 `#0071e3`，悬停加深到 `#0066cc`；中文正文行高 1.6、字距 0。734px 以下导航取消吸顶，避免换行后遮挡正文。
  - [画布]：重绘 `project/Main.dc.html`：纯文字品牌、无框字号切换、居中首屏与核验对照展示框（虚构文献用“示例教育研究”等明显的占位名称）、Bento 场景卡片、纯黑红线区块、细横线表格、五步自查与表单、组件状态对照；画板高度 3400 → 4800。
  - [测试/验证]：先改写 `fixture.html` 与 `fixture-checks.js`，在旧 Linear 样式表上 86 项失败；重写后 Chrome 无头模式 1440 宽与 375 宽共 190 项全部通过，含 24 组对比度（最低 4.66:1）。脚本比对画布所有色值、阴影、渐变均与样式表一致，已删除元素无残留。未截图、未做视觉检查（用户未要求）；未在真实页面上验证（14 个页面不在工作区）。
  - [需求截断]：用户消息在“二、必须死守的课程红线 1. 纯离线可用”之后中断，其余课程要求沿用上一任务的条目。

- **涉及文件**：
  - `Html/css/style.css`（1071 行 → 1210 行，本地保留，不提交）
  - `Html/.work/fixture.html`、`fixture-checks.js`（本地检查工具，不提交）
  - 画布 `project/Main.dc.html`、`project/canvas.json`（版本 `1797387623-e8b8`）
  - `memory/plan.md`、`memory/progress.md`、`memory/verify.md`
  - `docs/CHANGELOG.md`
  - `context/2026/12/16/10-20-45/对话.md`

- **Git 提交**：`6671972 docs: 记录按 Apple DESIGN.md 改为亮色 Bento 样式与同步画布的任务`

---
