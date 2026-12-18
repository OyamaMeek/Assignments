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

## [2026-12-16 11:40] 按 Html/Plan.md 重做《深空来信》网站

- **需求/问题描述**：
  > html作业根据里面的Plan重新做

- **实际实现的功能与改动**：
  - [页面与样式]：按 Plan 新建 14 个页面（根目录 6 页、`pages/` 8 页），`css/style.css` 1755 行，采用 Linear DESIGN.md 深色体系，含四类选择器、`ul`+`inline-block` 导航、`.card` 与 `.card__badge` 定位、表单状态类和 1024/860/768/480 断点；身份信息保留【姓名待填】等占位。
  - [资源]：从 NASA Science 下载 PIA00013、PIA00373、PIA02274、PIA01985、PIA02210、PIA23645 六张照片；两份 NASA 模型经 glTF Transform 去掉 Draco 压缩后放入 `src/models/`，gltf-validator 0 错误 0 警告；自绘 `routes.svg`、`signal-path.svg` 并标注未按比例。
  - [六个交互]：回望年份切换并在跳转后移交焦点；飞掠两条件筛选与空结果说明；影像网格与资料表同步；光行时计算；回信校验（全局 `checkLetter`）与 textContent 生成的本地明信片；说明面板展开收起。
  - [三维飞掠]：`src/choreography.js` 纯函数镜头编排与 `src/flight.js` 渲染，esbuild 打包为 `js/flight.bundle.js`（11.3 MB，含模型）。开场近景后拉、滚动驱动、漂移、拖动与按钮绕看（±25°）、暂停、离开视口与隐藏标签时停止绘制、减少动态、WebGL 2 回退。
  - [探测器过暗的原因与修正]：测得受光像素平均亮度 0.41–0.50，光照正常；画面发暗是因为旧取景用包围盒角点判断出框，细长仪器杆让相机退到 32.6 个单位外，机身实体只占画面 0.66%。改为读取模型真实顶点和三角形判断出框和覆盖率，0% 镜头移到天线侧上方，让长杆朝远处缩短，相机距离 17.4，机身覆盖 3.93%（浏览器实测），各关键镜头同步收紧；封面重新导出为 18,852 字节。
  - [画布]：「智学有界 全站样式设计」改名为「深空来信 全站样式设计」，按站点 Linear 色值重绘首屏、颜色与字体、飞掠筛选、资料表、信号计算、表单状态和说明面板（版本 `1797392390-8bc9`）。
  - [测试/验证]：`node --test tests/` 23 项全部通过：11 项镜头编排测试（新增的覆盖率测试在旧取景下先失败，0.66%）；12 项 Chrome（SwiftShader）端到端测试，覆盖 14 页 `file://` 无错误与无远程请求、链接锚点资源、375 宽无横向滚动、筛选三轮稳定、四种光行时、12 种收信组合与 14/15/300/301 长度边界、表单提示与重置、Enter/空格展开、三维开场/暂停/滚动/拖动、减少动态与 WebGL 2 回退。未截图、未做视觉检查（用户未要求）；“切换标签后不加速”没有自动测试；真实 GPU 上的观感未验证。

- **涉及文件**：
  - `Html/` 下全部页面、样式、脚本、模型、图片、工具与测试（本地保留，不提交）
  - 画布 `project/Main.dc.html`、`project/canvas.json`
  - `memory/agents.md`、`memory/plan.md`、`memory/progress.md`、`memory/verify.md`
  - `docs/CHANGELOG.md`
  - `context/2026/12/16/11-40-34/对话.md`

- **Git 提交**：`b358deb docs: 记录按 Plan 重做深空来信网站的任务`

---

## [2026-12-16 12:15] 重新设计《深空来信》页头品牌标识

- **需求/问题描述**：
  > 删除页头蓝紫色圆点，参考航天任务徽标语言，从旅行者号的碟形天线、机身和细长桁架提取轮廓，设计 26–32px 单色白色原创 SVG Logo，重新设计「深空来信」字标，统一应用到 14 个页面，不改动首页三维与其他功能。

- **实际实现的功能与改动**：
  - [图形标识]：新建 `images/brand-mark.svg`（viewBox 32×32，单色 `#f7f8f8`）：碟形天线用椭圆内凹作负空间，上方副反射器与两根支架；机身为倒角梯形，两条竖向接缝；磁强计桁架 45° 伸向左下，用虚线分段表示桁架节，末端横向传感器；右侧短杆连接三段 RTG。
  - [字标与组合]：`.brand` 改为 inline-flex 组合，标识 28px；`.brand__name` 15px、字重 500、字距 0.32em（右侧用负外边距抵消末字字距），左侧 1px 细线分隔，悬停时细线提亮。删除 `.brand__mark` 圆点样式。
  - [页面]：14 个页面的页头改为 `<img class="brand__mark" alt="">` + `<span class="brand__name">`，`pages/` 下使用 `../images/` 路径；首页三维、动画和其他脚本未改动。
  - [测试/验证]：新增站点测试“14 个页面使用同一个旅行者号 SVG 标识与字标”，修改前因结构不符失败，修改后通过；`npm run build`、`npm run build:debug` 成功，`node --test tests/` 24 项全部通过；`xmllint` 校验 SVG 格式正确。未截图、未做视觉检查（用户未要求）。

- **涉及文件**：
  - `Html/images/brand-mark.svg`（新增 15 行）、`Html/css/style.css`、14 个页面、`Html/tests/site.test.mjs`（+33 行）（本地保留，不提交）
  - `memory/plan.md`、`memory/progress.md`、`memory/verify.md`
  - `docs/CHANGELOG.md`
  - `context/2026/12/16/12-15-29/对话.md`

- **Git 提交**：`4d43ff3 docs: 记录重新设计深空来信页头品牌标识的任务`

---

## [2026-12-16 12:21] 改为提交并推送任务文件

- **需求/问题描述**：
  > 交给助手处理的任务输入、源码、配置、测试和生成的文件都需要推送，修改原有的“只在本地处理”规则。

- **实际实现的功能与改动**：
  - [规则]：`Claude.md` 第 11、12 节改为任务文件与协作文档一起提交并推送；删除“取消跟踪范围外文件”的授权条目。工作区中用户删除“工作空间清理与日志保留”一节的改动未纳入本次提交。
  - [忽略规则]：`.gitignore` 改为只排除 `node_modules/`、`.work/`、`.agent/`、`.DS_Store`，并首次纳入版本控制。
  - [任务文件]：提交 `Html/`（46 个文件，含 `js/flight.bundle.js` 构建产物和两个 GLB 模型）与 `Python/`（5 个文件）。提交前检查无 `.env`、`.log` 文件，未匹配到 key、secret、token、password 字样。
  - [记录]：更新 `memory/agents.md`，在 `memory/gotchas.md` 记录本次纠正。
  - [测试/验证]：`git check-ignore` 确认依赖、中间结果和代理记录目录被排除；本次未修改任务文件内容，未运行网站与 Python 测试。

- **涉及文件**：
  - `Claude.md` (+4 / -5)、`.gitignore` (+4)、`memory/agents.md` (+1 / -1)、`memory/gotchas.md` (+1 / -1)
  - `Html/` 46 个文件 (+41159)、`Python/` 5 个文件 (+786)
  - `docs/CHANGELOG.md`

- **Git 提交**：`54a26c4 docs: 改为提交并推送任务文件`、`e0b2f7c feat: 添加深空来信网站源码、测试和构建产物`、`d7916e0 feat: 添加背单词小助手源码和测试`

---

## [2026-12-16 12:22] 截图检查并调整《深空来信》品牌标识

- **需求/问题描述**：
  > 截图检查并调整

- **实际实现的功能与改动**：
  - [截图检查]：新建 `Html/.work/brand-capture.mjs`（playwright-core 驱动系统 Chrome），截取首页 1/2 倍屏、土星页 2 倍屏、关于页 375 宽 3 倍屏页头，以及标识 256px 放大图，并按像素透明度扫描图形外框。初版问题：天线竖直、A 形支架加两根向下斜伸的杆，像立在三脚架上的地面天线；杆上的虚线分段和三段 RTG 在小尺寸下像普通虚线；图形只占方框上半部分。
  - [标识调整]：`images/brand-mark.svg` 整机逆时针倾斜 15° 呈飞行姿态；A 形支架改为中央馈源杆加凸面副反射器；两根杆改为左右水平伸出，左侧两段 RTG，右侧一根连续磁强计细杆加末端横杆；天线加大、内凹负空间加深；按像素外框把图形居中到 (1.3, 6)–(30.7, 26)。
  - [组合]：标识显示尺寸 28px → 32px，与字标间距 12px → 10px；14 个页面的 `<img>` 宽高属性同步为 32。
  - [测试/验证]：`node --test tests/` 24 项全部通过（品牌测试的尺寸范围 26–32px 包含 32）；`xmllint` 校验 SVG 通过；截图与观察记录在 `.agent/visual/brand-mark.md`（`before-*`、`v2-*`、`v3-*`、`after-*` 共 20 张）。2/3 倍屏下天线内凹、馈源、机身和两侧杆都能分辨；1 倍屏下内凹和副反射器会合并为整体剪影。

- **涉及文件**：
  - `Html/images/brand-mark.svg`、`Html/css/style.css`、14 个页面（最终内容已随 `e0b2f7c` 提交）；`Html/.work/brand-capture.mjs`、`.agent/visual/`（被 `.gitignore` 排除，本地保留）
  - `memory/plan.md`、`memory/progress.md`、`memory/verify.md`
  - `docs/CHANGELOG.md`
  - `context/2026/12/16/12-22-19/对话.md`

- **Git 提交**：`47cacf5 docs: 记录截图检查并调整品牌标识的任务`

---

## [2026-12-16 12:23] 提交 Claude.md 末尾的删除

- **需求/问题描述**：
  > 把工作区中 `Claude.md` 末尾的改动也提交。

- **实际实现的功能与改动**：
  - [规则]：提交用户此前在工作区删除的“工作空间清理与日志保留”一节（8 行），其中包括每次任务生成 `context/` 对话归档的规定。
  - [测试/验证]：提交前用 `git diff` 确认改动只有这 8 行删除。

- **涉及文件**：
  - `Claude.md` (-8)
  - `docs/CHANGELOG.md`

- **Git 提交**：`e85ff2c docs: 删除工作空间清理与日志保留一节`

---

## [2026-12-16 12:24] 画布品牌区同步为旅行者号标识

- **需求/问题描述**：
  > 更新画布

- **实际实现的功能与改动**：
  - [画布]：「深空来信 全站样式设计」的 `project/Main.dc.html` 页头，把原来的纯文字「深空来信」（字重 600、字距 -0.01em）换成与网站相同的组合：内联 SVG 旅行者号剪影（路径、倾斜和居中参数与 `Html/images/brand-mark.svg` 一致，32px，`aria-hidden`）+ 1px 细线 + 字标（15px、字重 500、字距 0.32em），在 `<helmet>` 中加入悬停时细线提亮的规则。其他区块未改动。发布为版本 `1797395047-b8d9`。
  - [测试/验证]：发布后重新读取画布文件，确认页头标记、SVG 路径和悬停规则已写入；本次未截图检查画布（未要求），图形与网站已截图检查过的 SVG 完全相同。

- **涉及文件**：
  - 画布 `project/Main.dc.html`（+16 / -1）
  - `memory/progress.md`
  - `docs/CHANGELOG.md`

- **Git 提交**：`de21b84 docs: 记录画布品牌区同步为旅行者号标识的任务`

---

## [2026-12-16 23:20] 深空来信作品集级深度完善

- **需求/问题描述**：
  > 在 Linear DESIGN.md 基础上做作品集级重构：减少重复卡片，加入沉浸式场景与数据可视化；实现可探索三维探测器、交互航线图、寻找地球、宇宙尺度、沉浸式查看器、星际明信片导出、可选声音七项功能；把 14 页串成六章故事路线并跨页传递状态；全站细节、图标、降级与移动端检查。要求中提到的“上一轮全站动画升级”在仓库中没有记录，本次以提交 `41f43e1` 为起点。

- **实际实现的功能与改动**：
  - [首页，提交 `c9722a6`]：三维部件拆解（8 个真实部件，点按后镜头飞向部件并显示说明，复位、缩放、沉浸模式），与飞掠场景共用一次模型解析；章节目录与“继续上次”；隐藏字幕设置 `inert`；三维失败后飞掠区改为静态高度。
  - [飞掠年表，提交 `c9722a6`]：按 JPL 平均轨道根数计算行星位置的 SVG 航线图，支持拖动、缩放、选择探测器与行星、飞掠事件、两船距离对比图，与列表筛选联动并记住选择；原有侧视示意图移到“为什么在土星分开”一节。
  - [全站，提交 `c9722a6`]：`site.js` 故事路线（章节条、上一步/下一步、页尾继续阅读、阅读位置提示、跨页状态），`sound.js` Web Audio 合成声音（默认关闭），SVG/PNG 图标与 favicon。
  - [影像]：展墙式影像档案（按照片比例错落排列）；沉浸式查看器（全屏、滚轮与双指缩放、拖动、键盘切换、资料面板、加载与错误状态）；《暗淡蓝点》改为“寻找地球”（猜测反馈、三级提示、揭晓答案与局部放大、可撤下全部标记看原图），地球位置核实为原图 (3110, 2689)；五个详情页加大号年份与全屏入口。
  - [深空信号]：宇宙尺度一节，“光之尺”按真实比例与真实光速，对数刻度标注为示意比例，地球缩成 1 毫米的模型数值。
  - [写封回信]：12 种探测器与航程组合各有程序绘制的明信片画面，用户点击后在本机导出 2400 × 1500 PNG；隐私说明改为内容不上传。
  - [辅助]：`404.html` 降级页；关于本站增加隐私、声音与离线说明及新素材署名；样式表目录重新编号；首页打开时不再覆盖“上次读到”的章节。
  - [测试/验证]：`npm run build`、`npm run build:debug` 成功；`node --test tests/` 39 项全部通过（三维运镜 11 项、功能 16 项、全站 12 项）。15 个页面在 1440、768、375 三个视口截图检查，`scrollWidth` 均等于视口宽度，记录在 `.agent/visual/portfolio-overhaul.md`（不提交）。功能测试是在实现之后补写的。真实 GPU、真机触屏和声音听感没有验证。

- **涉及文件**：
  - 提交 `c9722a6`：29 个文件 (+5823 / -886)
  - 本次：`Html/css/style.css` (+958 / -5)、`Html/tests/features.test.mjs` (+310 / -0)、`Html/js/viewer.js` (+309)、`Html/js/postcard.js` (+316)、`Html/js/find-earth.js` (+199)、`Html/js/scale.js` (+170)、`Html/404.html` (+52)、`Html/signals.html` (+63)、`Html/js/gallery.js` (+43 / -37)、`Html/about.html` (+30 / -3)、`Html/pages/*.html`、`Html/gallery.html`、`Html/letter.html`、`Html/js/data.js`、`Html/js/letter.js`、`Html/js/signals.js`、`Html/js/site.js`、`Html/tests/site.test.mjs`、`memory/agents.md`、`memory/progress.md`

- **Git 提交**：`c9722a6 feat: 首页三维拆解、交互航线图与全站故事路线基础`；`68e6bb9 feat: 影像展墙、沉浸式查看器、寻找地球、宇宙尺度、明信片导出与降级页`

---

## [2026-12-18 23:24] 写封回信：原生表单校验、邮箱字段与定位布局

- **需求/问题描述**：
  > letter.html 承担表单、原生校验、盒模型和定位考点：语义化布局；ul/li/a 导航 inline-block；表单保留 text、email、date、radio、select、color、textarea、checkbox 与 submit/reset；label[for] 关联；去掉 novalidate，用 required、minlength、maxlength、pattern 实现真正生效的原生校验；署名 1 至 20 个字符且不能全为空白，正文 15 至 300 个字符；保留 JS 业务校验与明信片预览；明信片 relative + 邮戳 absolute；Flex/Grid 适配不同宽度。

- **实际实现的功能与改动**：
  - [表单]：去掉 `novalidate`；署名加 `minlength="1"`、`pattern=".*\S.*"`；新增邮箱字段（`type="email"`、`required`、`maxlength="254"`、要求域名带点号的 `pattern`），只用于本页校验，不写进明信片；勾选框文字改为“仅在本地预览”；隐私说明改为说明邮箱的用途。
  - [脚本]：原生校验通过后才触发 `submit`，`letter.js` 继续判断探测器与航程是否匹配、去掉首尾空白后的长度；新增邮箱检查；原生校验拦截时（`invalid` 事件）撤下上一次的业务提示。
  - [样式]：邮箱输入沿用文本框样式；`:user-invalid` 单独成组标红；768px 以下邮戳不再改为 `static`，保持 `position: absolute` 并缩小为 64px，仍盖在明信片画面右上角。导航 `li` 的 `inline-block` 与 `.split` 两栏 Grid（窄屏单栏）原已满足要求。
  - [测试/验证]：`npm run build`、`npm run build:debug` 成功；`node --test tests/` 39 项全部通过。回信测试改为先检查原生拦截（空表单不触发 submit、焦点落在署名、全空白署名与无后缀邮箱为 `patternMismatch`、14 字正文 `tooShort`、未勾选确认被拦截），再检查原生通过后的业务校验（1 号与天王星冲突、原始长度 17 但去空白后 13 字的正文），并在 1440 与 375 宽度下检查明信片 `relative`、邮戳 `absolute` 且位于画面内、Grid 两栏与单栏。测试在实现之后编写；第一次全量运行时“残留示例文字”检查拦下了提示中的 example.com，已改为“用户名@域名”。未做截图检查（未要求）。

- **涉及文件**：
  - `Html/letter.html` (+11 / -5)
  - `Html/js/letter.js` (+8 / -1)
  - `Html/css/style.css` (+13 / -2)
  - `Html/tests/site.test.mjs` (+80 / -8)
  - `Html/tests/features.test.mjs` (+1 / -0)
  - `memory/plan.md`、`memory/progress.md`、`memory/verify.md`
  - `docs/CHANGELOG.md`

- **Git 提交**：`99cacaa feat: 回信表单启用原生校验并新增邮箱字段`

---

## [2026-12-18 23:31] 关于本站：两张回望照片、站内外链接与表格考点

- **需求/问题描述**：
  > about.html 承担图片、链接、表格、列表和普通流布局考点：header/nav/main/footer 语义布局与统一导航；h1/h2/h3 层级；保留选题立意、站点地图、分工、资料与素材署名；选题立意加入 1977 年地月合影与 1990 年暗淡蓝点两张照片（相对路径 img、具体 alt、figure + figcaption）；站内链接到影像详情页和其他栏目；站外链接到 NASA、JPL；ul/li 嵌套站点地图；分工表与素材表使用 caption/thead/tbody/th/td 并正确设置 scope；正文普通文档流，图片对比区可用 Grid，宽表格窄屏下容器内横向滚动。

- **实际实现的功能与改动**：
  - [选题立意]：新增 h3「两次回望」和 `.about-photos` 区域，两个 `figure` 分别用 `images/earth-moon.jpg`、`images/pale-blue-dot.jpg`，alt 描述画面内容，figcaption 写明拍摄日期与距离，附详情页链接（`pages/earth-moon.html`、`pages/pale-blue-dot.html`）和 NASA 原始图链接（PIA00013、PIA23645）。立意正文给飞掠年表、影像档案、深空信号、写封回信加站内链接，并加入 NASA Science 旅行者号任务页与 JPL 旅行者号网站（`https://voyager.jpl.nasa.gov/`，已用 curl 确认返回 200）两个站外链接。
  - [资料与素材署名]：照片表中两张照片的“使用页面”补上关于本站；文字资料列表加入 JPL 旅行者号网站。
  - [样式]：`.about-photos` 为两列 Grid，640px 以下单栏；其余正文保持普通文档流。原有的语义结构、统一导航、三层嵌套站点地图、表格的 caption/thead/tbody 与 `scope`、`.table-wrap` 的 `overflow-x: auto` 已满足要求，未改动。
  - [测试/验证]：先写 about 测试并运行，确认失败于“选题立意需要 h3 小标题”；实现后该测试通过。测试检查 header/nav/main/footer、单个 h1、两张图片按相对路径加载成功且 alt 与 figcaption 完整、站内与 NASA/JPL 链接、站点地图三层嵌套、三张表的结构与 scope、1440 宽两列与 375 宽单列、375 宽时素材表在容器内横向滚动且页面无横向溢出。`node --test tests/` 40 项全部通过。未做截图检查（未要求）；没有运行 HTML 校验器。

- **涉及文件**：
  - `Html/about.html` (+28 / -3)
  - `Html/css/style.css` (+23 / -0)
  - `Html/tests/site.test.mjs` (+79 / -0)
  - `memory/plan.md`、`memory/progress.md`、`memory/verify.md`
  - `docs/CHANGELOG.md`

- **Git 提交**：`1d77040 feat: 关于本站加入两张回望照片与 NASA/JPL 链接`

---
