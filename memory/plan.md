# 总体设计

## 背单词小助手（`Python/`）

依据 `Python/Plan.md` 第 7 节提示词 01 交付含两项加分的可运行初稿：`Python/src/word_helper.py`（`load_vocab`、`load_review`/`save_review`、`get_level`/`pick_words`、`ask_word`、`practice`、`main`）、`Python/src/README.md`、`Python/tests/test_word_helper.py`。留给学生的两处练习（T03 大小写、T10 多轮汇总）用 `unittest.expectedFailure` 标出。

## 深空来信（`Html/`，2026-12-16 按 `Html/Plan.md` 重做）

- 14 个页面：根目录 `index`、`flybys`、`gallery`、`signals`、`letter`、`about`；`pages/` 下 jupiter、saturn、uranus、neptune、earth-moon、pale-blue-dot、dsn、heliopause。身份信息保留【姓名待填】等占位。
- 视觉：Linear DESIGN.md（画布 `#010102`、卡片 `#0f1011`、分隔线 `#23252a`、强调 `#5e6ad2`），`css/style.css` 一份样式表。
- 品牌标识：`images/brand-mark.svg`（32×32 单色 `#f7f8f8` 旅行者号剪影，整机逆时针倾斜 15°：带内凹负空间的碟形天线、中央馈源杆与凸面副反射器、带接缝的机身、左侧两段 RTG、右侧连续磁强计细杆与末端横杆；外框按像素居中在 (1.3, 6)–(30.7, 26)），页头以 32px `<img alt="">` 引用，与字标间距 10px；字标 `.brand__name` 15px、字重 500、字距 0.32em，左侧 1px 细线分隔。截图脚本 `Html/.work/brand-capture.mjs`，记录在 `.agent/visual/brand-mark.md`。
- 六个课程交互：`js/home.js`（回望年份切换）、`flybys.js`（两条件筛选）、`gallery.js`（网格与资料表同步）、`signals.js`（光行时）、`letter.js`（回信校验与本地明信片，全局 `checkLetter`）、`notes.js`（说明面板展开收起）。
- 首页三维：`src/choreography.js` 是纯函数镜头编排（土星在原点，探测器沿五个关键点飞行，0/35/55/75/100% 关键镜头，按画面比例调整视角与后拉）；`src/flight.js` 负责渲染、开场、漂移、拖动、暂停、可见性与减少动态。0% 镜头在天线侧上方，让仪器长杆朝远处缩短，机身实体占满画面。
- 资源：NASA 六张照片在 `images/`，两份 NASA 模型经 `tools/prepare-models.mjs` 处理到 `src/models/`；封面 `images/flyby-cover.webp` 由 `tools/export-cover.mjs` 从同一场景导出。

## 深空来信 · 2026-12-16 深度完善（作品集级）

前提核对：仓库中没有“全站动画升级”的提交或记录，本轮以 `41f43e1` 时的站点为基础。

- 保留 14 页、六组课程交互的函数名与行为、`file://` 离线运行。另加辅助降级页 `404.html`（不计入 14 页）。
- 共享脚本（普通 `<script defer>`，顶层 `const` 在页面内共享）：
  - `js/data.js`：探测器、行星、飞掠、影像、任务事件的唯一数据源；`flybys.js`、`gallery.js`、航线图、查看器、明信片都读它。
  - `js/site.js`：跨页状态（localStorage `dsl-state-v1`：year、planet、probe、scene、galleryTopic、已读章节、阅读位置）、叙事路线（6 章 13 步，about 为附录）、章节进度条与上一步/下一步、继续探索、阅读位置恢复提示。
  - `js/sound.js`：Web Audio 实时合成的环境声、无线电与操作反馈；默认静音，页头开关，偏好存本地。
  - `js/viewer.js`：沉浸式影像查看器（dialog、全屏、缩放、拖动、上一张/下一张、键盘、资料面板），影像档案与详情页共用。
- 新功能落位：
  - 首页：旅行者号三维拆解（`src/explorer.js`），与飞掠共用 `src/assets.js` 解析一次的模型，同一个打包文件 `js/scene.bundle.js`；热点位置用模型坐标（天线、扫描平台、粒子探测器、RTG、磁强计杆、等离子体波天线、金唱片、机身）。
  - 飞掠年表：交互式航线图（`js/routemap.js` + `js/orbits.js`，JPL 平均轨道根数近似行星位置，径向按平方根压缩，航线为飞掠点之间的示意连线）。
  - 暗淡蓝点：寻找地球（`js/find-earth.js`）。地球在 5230×5175 原图中的像素中心实测为 (3110, 2689)，亮点约 14×12 像素；默认显示无标记原图，提示只画在图框外的刻度上，揭晓时才叠加可关闭的圆圈。
  - 深空信号：宇宙尺度（`js/scale.js`），真实比例线 + 对数缩放 + 实时光速 + “地球缩成 1 毫米”示意比例。
  - 写封回信：Canvas 程序化明信片（`js/postcard.js`），按探测器与任务片段改变构图，用户主动导出 PNG（blob URL，本机生成）。
- 视觉：保留 Linear 的色板、控件状态与间距；新增宋体类衬线用于展示标题与信件（系统字体，不联网），两艘探测器用颜色加线型区分（1 号薰衣草蓝实线、2 号金箔色虚线）。每个栏目一个记忆点：首页暗房回望与三维拆解，年表星图，影像展厅，信号尺度光线，回信明信片工作台，详情页整幅照片题图。

## 写封回信 · 2026-12-18 原生校验改造

- 去掉 `novalidate`，浏览器原生约束先拦截：署名 `required minlength=1 maxlength=20 pattern=".*\S.*"`；邮箱 `type=email required maxlength=254` 加要求域名带点的 `pattern`；日期、探测器、任务片段、勾选框 `required`；正文 `required minlength=15 maxlength=300`。
- 原生约束通过后才触发 `submit`，`letter.js` 继续做原生约束表达不了的业务判断：探测器与航程是否对得上、去掉首尾空白后的长度。两层按顺序执行，互不冲突。
- 字段顺序：署名、邮箱、日期、探测器、任务片段、邮戳颜色、正文、确认勾选。邮箱只参与本页校验，不写进明信片，不保存不发送。
- 明信片 `.postcard` 为 `position: relative`，邮戳 `.postcard__stamp` 在所有宽度下都用 `position: absolute` 盖在画面右上角（窄屏缩小尺寸）；表单与预览用 `.split` Grid 两栏，窄屏单栏。

## 关于本站 · 2026-12-18 图片、链接、表格与普通流考点

- 结构保持 `header.site-header`（含统一 `nav.site-nav`）、`main`、`footer.site-footer`；标题层级 h1 → h2（各节）→ h3（小节）。
- 选题立意节加入 h3「两次回望」与 `.about-photos` Grid：两个 `figure.figure.figure--photo`，分别用 `images/earth-moon.jpg`（1977-09-18）与 `images/pale-blue-dot.jpg`（1990-02-14，2020 重制版）相对路径 `<img>`，具体 alt，`figcaption` 带拍摄信息、站内详情页链接与 NASA 原始链接；640px 以下单栏。
- 立意正文用站内链接指向四个栏目，站外链接指向 NASA Science Voyager 任务页与 JPL Voyager 官网；资料列表加入 JPL 官网。
- 站点地图保持 ul/li 嵌套；分工表与素材表保持 caption/thead/tbody 与 `scope`，素材表的“使用页面”补上关于本站。
- 正文其余部分为普通文档流；宽表格沿用 `.table-wrap` 的 `overflow-x: auto` 与 `.table-wrap--wide table { min-width: 760px }`。
