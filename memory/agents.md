# 代理与工具

- 代理：Claude Code（Claude 桌面应用 Code 标签页），模型 Claude Opus 5.5。
- 运行环境：macOS，Node 26（`node`），Google Chrome；Python 3.9.6（`python3`）。
- 任务文件（`Python/`、`Html/`）与 `memory/`、`docs/`、`context/`、`Claude.md` 一起提交并推送；`node_modules/`、`.work/`、`.agent/`、`.DS_Store` 不提交。

## 深空来信（`Html/`）

- 依据 `Html/Plan.md`。静态 HTML/CSS/JS，`file://` 离线打开；首页三维场景用 three.js 0.187（GLTFLoader.parseAsync），esbuild 0.28 把 `src/flight.js` 与两个 GLB 打包成 `js/flight.bundle.js`。
- 模型处理：glTF Transform 4.5（去掉 Draco 压缩）+ draco3dgltf + gltf-validator；测试：`node --test`，playwright-core 1.66 驱动系统 Chrome（SwiftShader）。
- 打包入口现为 `src/main.js`（引入 `flight.js` 与 `explorer.js`），两者经 `src/assets.js` 共用一次 GLB 解析；输出文件名仍是 `js/flight.bundle.js`。three.js 另用 OrbitControls。
- 普通脚本（非打包）：`js/data.js` 全站数据、`js/site.js` 路线与跨页状态（localStorage 键 `dsl-state-v1`）、`js/sound.js` Web Audio 合成声音、`js/orbits.js` + `js/routemap.js` 航线图、`js/viewer.js`、`js/find-earth.js`、`js/scale.js`、`js/postcard.js`。经典脚本共享顶层 `const`，新增名称不能重名。
- 图标：sharp 0.35.6 由 `tools/export-icons.mjs`（`npm run icons`）从 `images/favicon.svg` 导出 PNG。
- 截图辅助（不提交）：`Html/.work/shot.mjs`、`Html/.work/sweep.mjs`（15 页 × 3 视口，输出到 `.agent/visual/shots/`）。
- 画布「深空来信 全站样式设计」：slug `f14174a3-7f8b-4e12-b084-b59ea967b129`，Design（canvas）类型，文件在 `project/`。

## 背单词小助手（`Python/`）

- 依据 `Python/Plan.md`；程序只用标准库 `pathlib`、`random`、`json`，测试用 `unittest`。
