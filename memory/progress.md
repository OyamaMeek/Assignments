# 进度

- [x] 全站共用样式表 `Html/css/style.css`（2026-12-14 完成并通过计算样式检查）
- [x] Design 画布设计稿（首页与组件样式）
- [x] 以 Linear DESIGN.md 为基准重写 `Html/css/style.css`（暗色旗舰质感，2026-12-14 完成）
  - [x] 重写样式表，保留全部类名与考点
  - [x] 375/471/768/1280/1440 视口溢出检查与计算样式检查
  - [x] 同步更新 Design 画布 `project/Main.dc.html`（版本 1797261170-fcec）
- [ ] 根目录 6 个页面 HTML
  - [x] 首页 `Html/index.html` + `Html/js/home.js`（大字阅读切换）+ `Html/images/usage-growth.svg`（两期增长示意图，占位符待用户回填；2026-12-14 完成并通过浏览器检查）
  - [x] 学习场景库 `Html/scenes.html` + `Html/js/scenes.js`（sceneList 8 条，6 个分类按钮含无匹配边界“音频合成”；2026-12-14 完成并通过浏览器检查）
  - [x] `Html/js/scenes.js` 按课程语法边界重构（var、命名函数、标准 for 循环、if/else、createElement 逐层构建，处理函数 `handleSceneFilter`；2026-12-14 完成并通过浏览器连续点击检查）
  - [x] `Html/js/home.js` 按课程语法边界改写（var、if/else 判断 main 的 className；2026-12-14 完成并在首页、场景库页点击验证）
  - [ ] tools.html、verify.html、workshop.html、about.html（沿用首页的页眉、导航、页脚结构）
- [ ] pages/ 8 个子页面 HTML（scenes.js 的 8 条场景已分别链接到这 8 个页面，页面建好前链接无法打开）
- [ ] JavaScript：表格筛选、五步自查进度、表单校验（大字号切换 `home.js` 与场景筛选 `scenes.js` 已完成；新页面同样引用 `js/home.js` 使字号按钮生效）
- [ ] 全站离线双击打开检查
