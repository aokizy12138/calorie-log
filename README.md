# 卡路里记录

这是一个个人饮食记录练习项目。阶段 1 提供可在手机和桌面打开的三餐首页，目前三行均显示“暂无记录”。后续将加入餐食录入、照片留档、按分量估算营养、本地保存和导出备份。

## 准备两台开发电脑

两台电脑都从 [Node.js 官方下载页](https://nodejs.org/en/download) 选择 **24.x LTS** 的官方安装包，自带 npm。Windows 选择 x64 的 .msi，MacBook Air M4 选择 ARM64 的 .pkg。安装后新开终端，在任意目录检查版本和架构。

```sh
node -v
npm -v
node -p "process.platform + ' ' + process.arch"
git --version
```

Windows 的预期结果包含 v24 和 win32 x64，Mac 的预期结果包含 v24 和 darwin arm64。.nvmrc 与 package.json 的 engines 共同声明项目需要的 Node.js 大版本。只用 npm 管理依赖。

## Windows 首次运行

用 VS Code 打开准备好的空项目目录，并选择“终端 → 新建终端”。下面各行都在该空目录的 PowerShell 中按顺序执行。命令末尾的点表示克隆到当前目录。

```powershell
git clone https://github.com/aokizy12138/calorie-log.git .
git config --local core.autocrlf false
npm install
npm run dev -- --host 0.0.0.0
```

Git 的换行设置只影响当前仓库，.gitattributes 统一文本为 LF。浏览器打开终端输出的 Local 地址，保持终端运行。看到“卡路里记录”“今日三餐”和三行“暂无记录”就表示首页加载成功。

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

阶段 4 将通过 GitHub Actions 自动构建并发布到 GitHub Pages。当前仓库的构建资源路径为 /calorie-log/。阶段 1 只提供开发首页，公开部署和可访问性验收安排在阶段 4。
