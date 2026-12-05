# 卡路里记录

[打开卡路里记录（公开网站，免登录）](https://aokizy12138.github.io/calorie-log/)

这是一个纯前端个人饮食记录项目。可以按三餐选择食物、输入分量或手填热量、保存餐食照片，并按本地日期查看热量和已知主要营养。页面根据当天记录和可选的个人目标显示下一餐或明天的建议。照片用于留档，自动换算依据是食物表和填写的克数。

## 食物表与第一版手册

“选择食物”按类别展示单项食材和可直接称重的组合餐。单项食材保留生熟状态，热量、蛋白质、碳水和脂肪来自 USDA SR Legacy 每 100 克可食部分的数据。原始编号见 src/config/ingredients.ts。[USDA 数据下载与说明](https://fdc.nal.usda.gov/download-datasets/)

组合餐可展开“参考配方”核对食材、重量、油和酱汁。src/config/foods.ts 按装盘重量对食材营养加权，再按实际输入的克数换算。页面显示的每百克热量取整，整份热量从未取整的数据计算。博主食谱提供搭配灵感，项目自行选定参考克数；实际做法有差异时可按食材分别记录。

第一版手册按当时上线的版本归档，包含两台开发机的操作、文件地图、验收结果和演进路线。[阅读第一版交付手册](docs/first-release.md)

## 准备两台开发电脑

首次安装可在两台电脑上都从 [Node.js 官方下载页](https://nodejs.org/en/download) 选择 **24.x LTS** 的官方安装包，自带 npm。Windows 选择 x64 的 .msi，MacBook Air M4 选择 ARM64 的 .pkg。安装后新开终端，在任意目录检查版本和架构。

```sh
node -v
npm -v
node -p "process.platform + ' ' + process.arch"
git --version
```

Windows 的预期结果包含 v24 和 win32 x64，Mac 的预期结果包含 v24 和 darwin arm64。.nvmrc 与 package.json 的 engines 共同声明项目需要的 Node.js 大版本。只用 npm 管理依赖。已有 nvm 的 Windows 电脑可以在任意终端运行 `nvm use 24.22.3 64` 切换已安装版本；已加载 nvm 的 Mac 在项目目录运行 `nvm use`，它会读取 .nvmrc。换机后各自安装依赖，源码保持一致。

## Windows 首次运行

用 VS Code 打开准备好的空项目目录，并选择“终端 → 新建终端”。下面各行都在该空目录的 PowerShell 中按顺序执行。命令末尾的点表示克隆到当前目录。

```powershell
git clone https://github.com/aokizy12138/calorie-log.git .
git config --local core.autocrlf false
npm install
npm run dev -- --host 0.0.0.0
```

Git 的换行设置只影响当前仓库，.gitattributes 统一文本为 LF。浏览器打开终端输出的 Local 地址，保持终端运行。看到“卡路里记录”和“记一餐”就表示首页加载成功。

## macOS 首次运行

在个人开发区新建一个空目录，用 VS Code 打开它并新建终端。下面各行都在这个空目录中执行。

```sh
git clone https://github.com/aokizy12138/calorie-log.git .
npm install
npm run dev
```

在 Mac 的 Safari 打开终端显示的 Local 地址，再用 Chrome 检查一次。两台电脑各自安装依赖。npm 可以按机器选择不同的预编译包，同一份源码无需修改。不要跨机器复制 node_modules、dist 或二进制产物。

## 手机访问和构建检查

电脑和手机连接同一可信 Wi-Fi。在项目目录运行下面的命令。如果开发服务已启动，可按 Ctrl+C 停止后重启。

```sh
npm run dev -- --host 0.0.0.0
```

在 iPhone 或 iPad 的 Safari 打开电脑终端显示的 Network 地址，保留端口号。手机上的 localhost 指向手机自己。遇到超时，先排查电脑与手机是否能在该 Wi-Fi 下互访，以及防火墙是否允许专用网络上的 Node.js 连接。

在同一项目目录的第二个终端运行构建检查。构建会先检查类型，再把网站文件生成到 dist。

```sh
npm run build
git status --short
```

要查看构建后的版本，在项目目录执行下面的命令，在输出的本机地址下访问 /calorie-log/。

```sh
npm run preview
```

## 开发与发布

首页在 src/App.vue，样式在 src/style.css。保存修改后，本地开发页面会自动更新。依赖安装目录 node_modules 和构建目录 dist 都是生成物。package-lock.json 由 npm 生成并提交，保留各平台的可选依赖条目。如果换机安装后它发生变化，先在项目目录执行 `git diff -- package-lock.json` 检查原因，再决定是否提交。

目标浏览器为近两年主流版本的 Windows Chrome/Edge、macOS Safari/Chrome、Linux Chrome/Firefox、iOS/iPadOS Safari 和 Android Chrome。各设备需分别实测。桌面浏览器缩小窗口只能辅助检查布局。

### 发布到 GitHub Pages

仓库所有者首次进入 Settings → Pages，在 Build and deployment 的 Source 下选择 GitHub Actions。每次推送到 main 后，GitHub 会执行 .github/workflows/pages.yml，按 package-lock.json 安装依赖，构建网站，再把 dist 发布到 Pages。也可在 Actions → 发布卡路里记录 → Run workflow 选择 main 手动运行。

以后在本地修改并保存文件后，在项目根目录执行下面的命令。先看 git status，把示例中的 src/App.vue 换成这次实际修改的文件，提交说明也换成这次修改的内容。

```sh
npm run build
git status --short
git add -- src/App.vue
git diff --cached
git commit -m "调整餐食录入页面"
git push origin main
```

在仓库的 Actions 页面打开本次运行。build 和 deploy 都成功后，打开 deploy 给出的 HTTPS 地址。此项目的发布路径为 /calorie-log/。用手机关闭 Wi-Fi，在 Safari 通过蜂窝网络访问，录一餐后刷新确认。浏览器按地址分别保存数据，首次访问公网地址会有独立的记录空间。

## 阶段 3 整体验收

### 日期、目标与建议

同一天重开时，浏览器会读取已有的记录。换日时按设备本地日期重新汇总；旧记录随备份导出。每日目标跨天沿用。在保持相同浏览器、协议、主机和端口的情况下，可继续使用原来的本机数据。

- 若有餐食热量未知，建议优先提醒按分量记录；若还没有记录，显示从一餐开始的提示。
- 热量资料完整时，建议参考已记录量与自定目标的关系。记录晚餐后，建议标题切换为“明天的建议”。
- 在“备份与离线”中点“生成备份”再点“保存备份文件”。用浏览器打开下载的 HTML，可离线查阅全部日期、目标快照、已知营养、未知项和内嵌缩图。这是只读备份，保存在你选择的文件位置。
- 浏览器清理数据、切换浏览器或更换访问地址可能使原记录不可见。iOS Safari 长期未访问时也可能清理站点数据。同一 Wi-Fi 下的电脑和手机各自存储。

### 手机布局与照片

手机单栏，宽屏将录入区与记录并排；页首链接可以直接到达对应栏目。页面使用 viewport、svh 和安全区内边距。输入字号至少 16px，操作区域至少 44px，使用键盘也能看到焦点。页面的关键操作始终可点击。

照片选择框允许 image/*，保留系统的相机和相册选项；capture 会提示优先使用相机，入口同时需要相册。检查图片格式和大小，使用浏览器解码的方向缩小再存入 IndexedDB。原始 HEIC/HEIF 遇到无法解码的浏览器时会提示改选 JPEG 或 PNG。iPhone 的拍摄菜单有时会先转换照片，因此原始 HEIC 文件需单独选择验证。

### 安装和离线

PWA 让同一个网页可以从主屏幕打开。联网首次访问构建版后，在“备份与离线”展开“添加到主屏幕与离线使用”，等到“离线已就绪”。离线缓存保存页面、图标和脚本；餐食和照片另存在当前浏览器的 IndexedDB。

- macOS、Windows 项目目录可使用 `npm run build` 后运行 `npm run preview`。在终端给出的 localhost 地址下打开 /calorie-log/，确认离线已就绪后再测试离线刷新。
- 同一 Wi-Fi 局域网的普通 HTTP 适合测试表单、键盘和拍照；手机的离线安装验收使用正式 HTTPS 地址。iOS/iPadOS Safari 通过分享菜单“添加到主屏幕”；Android Chrome 从菜单安装。首次从主屏幕打开时联网准备资源，再断网重开。
- iOS 和 Android 的安装提示、存储隔离及系统清理行为可能不同。从主屏幕首次打开时应检查记录是否可见。后台任务调度、推送能力受系统和安装方式影响；本应用的记录和导出由用户在前台发起。
- 生产资源按构建版本缓存。部署新版后，联网访问，再关掉旧标签页及独立窗口后重开，可切到更新的版本。
- 同一份代码以近两年主流浏览器为基线。安装入口随系统而异；不支持离线功能时仍可在线使用。

### 当前运行与开发验证矩阵

“已实测”表示在对应的实际浏览器执行过；窄屏自动检查只用于布局。测试分版本记录。

| 网站系统和浏览器 | 本地与上线验收结果 | Windows x64 开发机 | MacBook Air M4 开发机 |
|---|---|---|---|
| Windows Chrome / Edge | 两项未验证；阶段 1 两者均打开过首页 | 阶段 1 克隆、安装、启动、构建通过；整合版待复验 | — |
| macOS Safari / Chrome | Safari 已真机实测晚餐建议、导出并打开含照片的备份、停止预览后刷新及新增记录。Chrome 未验证 | — | 阶段 1 克隆、安装、启动、构建通过。本版在新目录构建并启动预览通过 |
| Linux Chrome for Testing / Firefox | 两者已实测：云端自动操作实际浏览器，含离线刷新、保存、导出与缩图。Chrome 另测安装及独立窗口；Firefox 验证网页离线使用 | — | — |
| iPhone Safari | 已真机实测。本地版通过竖向拍照、保存、刷新及输入时的页面缩放检查。正式网址通过公网记餐、添加到主屏幕及断网重开记餐 | — | — |
| iPad Safari | 未验证 | — | — |
| Android Chrome | 未验证，无可用真机 | — | — |

正式网址已在未登录的 Linux Chrome 中验证记餐、查看热量汇总、离线刷新及导出含照片的备份。浏览器窄屏检查通过 320、390、768、1280 像素宽度。安全区、键盘遮挡和原始 HEIC 文件仍待单项验证。
