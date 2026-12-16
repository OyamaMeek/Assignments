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
