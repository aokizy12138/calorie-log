# 卡路里记录 · 第一版交付手册

[打开公开网站](https://aokizy12138.github.io/calorie-log/) · [查看已验收的源码](https://github.com/aokizy12138/calorie-log/tree/f30e575) · [查看发布结果](https://github.com/aokizy12138/calorie-log/actions/runs/47483846593)

## 一顿饭怎样变成一条记录

选午餐 → 从食物表选“熟白米饭（长粒）” → 填 150 克 → 可选拍照或从相册选图 → 点“添加记录”。米饭每 100 克约 130 kcal，所以这条记录是 195 kcal。当天汇总同时加上相应的蛋白质、碳水化合物和脂肪。也可以手填食物和热量；缺数据时，页面会提示有多少项未知。所有热量和营养都是估算值，仅供参考，不构成医疗或营养建议。

- 食物表包括熟白米饭、带皮苹果、香蕉、水煮鸡蛋。照片压缩后随餐食保存。当前估算依据是所选食物和输入的分量；照片估重有误差。
- 页面按设备本地日期显示三餐。每日目标由使用者设置，跨天沿用。建议参考已记录的热量和完整程度，录入晚餐后可查看明天的建议。
- 记录和照片保存在当前浏览器。同一天重开能继续录入，换设备、换浏览器或从本地地址转到正式网址会使用各自的数据空间。浏览器清理站点数据可能造成丢失。
- 在“备份与离线”点“生成备份”，再点“保存备份文件”。下载的 HTML 可直接双击，离线查看所有日期和缩图。目前支持只读查阅。文件含餐食记录和照片，请保存在自己的设备上。
- 首次联网打开正式网站，等到“离线已就绪”。iPhone 在 Safari 分享菜单选“添加到主屏幕”，从图标联网打开一次后，可以离线重开记餐。

## 两台电脑怎么运行

浏览器负责运行网页，一份源码可以同时服务桌面和移动端。开发时，两台电脑分别装 Node 24 和本机依赖。Windows 用 x64，M4 Mac 用原生 arm64。已验证的开发环境为 Node 24.22.3、npm 11.19.1。首次克隆和两台电脑分别安装 Node 的步骤见[仓库 README](https://github.com/aokizy12138/calorie-log/blob/f30e575/README.md)。

**进入已有项目。** Windows 和 macOS 均可在 VS Code 里打开自己的 calorie-log 文件夹，再选“终端 → 新建终端”。后面的命令都在这个项目目录执行。

**确认当前版本。** 在刚进入的项目目录执行：

```sh
git status --short --branch
git log -1 --oneline
```

如果有改过的文件或出现分支分歧，先查看改动；之前通过补丁练习的 Mac 可能保留已验收的本地修改。工作区干净且没有本地独有提交时，可运行 `git pull --ff-only` 同步。它只在能沿同一条提交历史前进时更新。

**启动。** 在项目目录执行：

```sh
npm install
npm run dev
```

访问终端给出的 Local 地址。看到“记一餐”并能录入即为成功。开发时可以让这个终端保持运行；同 Wi-Fi 的手机要访问时，按 Ctrl+C 停下，改用 `npm run dev -- --host 0.0.0.0`，手机打开终端显示的 Network 地址。

**构建和预览。** 在同一项目目录执行：

```sh
npm run build
npm run preview
```

构建会检查 TypeScript 并生成 dist。浏览器打开终端显示的本机地址，路径为 /calorie-log/。验证离线功能用构建后的预览或正式 HTTPS 网址。

## 以后怎样发布一个修改

举例：改好并保存 src/App.vue 后，在项目目录逐行执行。改其他文件时，把 git add 后的路径和提交说明换成实际内容。

```sh
npm run build
git status --short
git add -- src/App.vue
git diff --cached
git commit -m "调整餐食录入页面"
git push origin main
```

git add 选出本次提交的文件，git diff --cached 查看这些改动，git commit 给它们存一个版本，git push 把版本送到 GitHub。进入仓库的 Actions，看“发布卡路里记录”的 build 与 deploy 都成功后，用另一台设备打开原网址核对改动。GitHub Pages 提供静态托管，也就是替你一直提供构建好的网站文件。Mac 关机后网站仍可用。

## 想改一处功能，该打开哪个文件

| 文件 | 用途 |
|---|---|
| index.html、src/main.ts | 提供网页入口，把 Vue 页面放入浏览器 |
| src/App.vue、src/style.css | 三餐录入与汇总页面、交互和桌面／手机布局 |
| src/config/foods.ts | 食物名和每 100 克热量、营养的统一来源 |
| src/domain/energy.ts、mealAdvice.ts（同目录） | 把克数换算成热量和营养、做加总；根据当天数据生成建议 |
| src/components/DailyGoal.vue、src/services/dailyGoal.ts | 目标输入、剩余或超出量、保存个人目标 |
| src/components/MealPhoto.vue、src/services/mealPhoto.ts | 显示照片；检查格式和大小、处理方向并压缩 |
| src/services/mealStorage.ts | 用 IndexedDB 保存餐食和照片。IndexedDB 是浏览器内置的本地数据库 |
| src/components/JournalTools.vue、src/services/mealBackup.ts | 提供备份下载、安装说明和离线状态；生成含照片的 HTML |
| public/manifest.webmanifest、public/icon-192.png、public/icon-512.png | 定义主屏幕上的名称、打开方式和图标 |
| scripts/build-offline.mjs、scripts/offline-worker.js | 构建时生成缓存清单和离线脚本，浏览器用它们离线加载页面 |
| vite.config.ts、tsconfig.json | 配置生产网址的 /calorie-log/ 路径、类型和大小写检查 |
| package.json、.nvmrc、package-lock.json | 声明可运行的命令、Node 大版本和 npm 锁定的依赖版本 |
| .editorconfig、.gitattributes、.gitignore、.env.example | 统一文本编码换行、排除本机产物、说明可公开的配置 |
| .github/workflows/pages.yml、README.md | 在 GitHub 自动构建和发布；给使用者与开发者的操作说明 |

node_modules/ 由 npm 安装，dist/ 由构建生成，package-lock.json 由 npm 维护。前两者不提交，锁文件随源码提交；安装后锁文件有差异时，先看 git diff -- package-lock.json，保留合法的平台可选依赖。Windows 不能把 node_modules 拷到 M4 Mac，因为其中有按系统和 CPU 编译的工具。Windows 上大小写写错仍可能找到文件，Linux 严格区分大小写，部署后就可能出现 404。

## 运行与开发验证矩阵

| 系统和浏览器 | 网站实际验证 | Windows x64 开发机 | MacBook Air M4 开发机 |
|---|---|---|---|
| Windows Chrome、Edge | 两者均已真机实测阶段一首页。上线整合版两者均未验证 | 阶段一 clone、install、dev、build 均通过。整合版待复验 | — |
| macOS Safari、Chrome | Safari 已真机实测整合版录入、目标、建议、带照片备份、离线刷新并新增；Chrome 实测过阶段一首页，整合版未验证 | — | 阶段一四步均通过，整合版构建和预览通过 |
| Linux Chrome、Firefox | 云端真实浏览器均实测整合版记餐、离线和备份。正式网址在未登录 Chrome 中通过记餐、汇总、离线刷新和导出 | — | — |
| iPhone Safari | 已真机实测拍照方向、保存、刷新、输入时缩放；公网记餐、添加到主屏幕并离线重开通过 | — | — |
| iPad Safari | 未验证 | — | — |
| Android Chrome | 未验证，暂无真机 | — | — |

320、390、768、1280 像素宽度另做过浏览器布局检查。手机键盘、刘海和相机以真机结果为准。

## 原验收清单逐项核对

| 验收项 | 结果及依据 |
|---|---|
| 1. dev 和 build | 通过。交付时按 f30e575 在 Linux 重新启动开发服务，首页返回 200，生产构建成功 |
| 2. 加一餐、当日汇总、刷新保留 | 通过。正式网址在未登录 Chrome 实测，iPhone 公网记餐通过 |
| 3. 桌面系统与浏览器 | 部分通过。各浏览器对应版本和验证范围见上表，Windows 的整合版仍待实测 |
| 4. iOS 和 Android 完整流程 | iPhone 已真机实测，Android 未验证 |
| 5. 安全区、键盘、触控与缩放 | iPhone 输入无意外放大，真实触控记餐通过。键盘遮挡、刘海及底部安全区仍待逐项真机确认 |
| 6. HEIC 图片 | 已有解码或友好降级提示，模拟无法解码的样本已验证。真实 iPhone 原始 HEIC 文件仍待单项验证 |
| 7. 两台开发机四步 | 两台均曾独立完成四步。整合版 Mac 已复验构建与预览，Windows 尚待同版复验 |
| 8. 运行矩阵 | 已分别注明实际设备、云端真实浏览器、布局检查和未验证项 |
| 9. 跨平台工程配置 | npm 命令跨平台，Node 固定 24 大版本。忽略项涵盖两端，已检查已跟踪文本中的机器路径 |
| 10. 大小写与换行 | Linux 构建通过，启用严格大小写检查，已跟踪路径无大小写冲突，已跟踪文本使用 UTF-8 和 LF |
| 11. 公开仓库内容 | 核对当前 30 个已跟踪文件。常见密钥特征、私人路径与敏感资料标识检查无命中，图片资产为两枚应用图标。自动搜索不能识别一切内部资料 |
| 12. Git 记录和远端 | 云端工作区干净，main 和个人 GitHub 仓库指向 f30e575。各功能有独立提交 |
| 13. 免登录、换设备打开 | 通过。正式网址已在未登录的云端 Chrome 和使用公网的 iPhone 验证 |
| 14. README | 已有项目说明、Windows/macOS 首次运行、部署与更新步骤、支持范围和实测表 |

## 后续演进

**想接真 AI 时**，保留现有录入与计算。先加一个“识别照片”按钮，由用户主动选择是否发送图片；新增一个独立的服务端接口，由它保存密钥并调用模型。GitHub Pages 可继续托管前端。模型返回候选食物和估计分量，让用户确认或修改后，再用现有计算与存储模块入账。模型超时、离线或不确定时仍可手填。公开接口需要限制图片大小、请求频率和费用，验收用有已知重量的餐食对照。任何 VITE_ 配置都会进入浏览器，模型密钥只能留在服务端。

**想做手机 App 时**，目前 iPhone 的主屏幕和离线记餐已经可用。先补 Android 真机验收。如果以后确实需要应用商店分发或原生相机能力，可以评估 Capacitor，为现有网页加一层原生外壳。优先复用 Vue 页面、食物表和估算逻辑，单独适配相机与存储，并验证旧记录如何迁移，再安排签名和上架。

**这次学到的完整流程**：一次餐食录入串起了界面、计算和保存；一次源码提交串起了构建、推送和公开部署。最终的实测结果告诉你，谁已经可以使用哪些功能，以及下一台设备该测什么。
