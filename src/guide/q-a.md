# 常见问题

刚开始开服？先看[快速上手](/guide/quick-start)。以下带 `/` 的管理命令由管理员（OP）在游戏里输入，控制台里去掉 `/`。

## 安装和配置

### 如何安装功能模块？

在[模块总览](/module/)查安装名。以礼包为例，输入 `/upm install ultikits.kits`，等回复后用 `/upm pending` 确认清单里有 `UltiTools-Kits`。完整重启后用 `/ul list` 核对名字和版本。

其他 14 个模块的安装名与项目名相同，不区分大小写。更新时可照抄 `/upm check` 列出的名字。7.10.1 起 `/upm update` 也认安装名，详见[命令里用哪个名字](/guide/essentials/module#names)。

### `/ul reload` 后新安装的模块没有加载？

`/ul reload` 只刷新配置和提示文字。用 `/upm pending` 看安装进度。

- 还在等待重启？在控制台用 `stop` 正常停服，再启动服务器。
- 已经重启？查上次启动的结果，再看 `/ul list`。清单空了也要确认模块确实加载。找不到时看[启动日志和排错步骤](/guide/problem)。

### 配置文件在哪里？

- 主配置在 `plugins/UltiTools/config.yml`。
- 模块配置在 `plugins/UltiTools/pluginConfig/` 下，文件夹名看 `/ul list`。比如 UltiMenu 对应 `UltiTools-Menu`。其余名称见[模块总览](/module/)。

改之前先留副本。哪些改动需要重启，见[配置文件](/guide/essentials/config)。

### 如何切换数据存储方式？

::: danger 改设置不会搬数据，先停服备份
按[数据库迁移步骤](/guide/essentials/database)备份和迁移。新库为空时，不要让玩家进服创建新记录。
:::

主配置里的 `datasource.type` 可选 `sqlite`（默认）、`json` 或 `mysql`。用 MySQL 还要设 `mysql.enable: true` 并配置连接。切换后必须重启。

::: warning Paper 在运行时，登录保护也可能已经失效
从 7.10.0 起，存储不可用时 UltiTools 默认不启动，所有模块都不工作，包括登录保护。先挡住玩家，按[数据库连接失败](/guide/essentials/troubleshoot#数据库连接失败)修复，**重启服务器并核对模块和原数据**，再开放。
:::

7.9.0 及更早版本可能改用本地 JSON 继续运行。7.18.0 手动开启 `datasource.allow-json-fallback` 也可能这样做。写入 JSON 的记录不会自动合并回 MySQL。先停服，保留两边的数据再修复。

### 如何将服务器连接到网页面板？

只用 `/upm` 装模块无需关联。要用面板，先看[账号绑定和数据发送说明](/guide/essentials/account-bind)，在[面板](https://panel.ultikits.com)注册账号。在服务器控制台执行 `ulticloud login`，用显示的网址和设备码或直达链接在 10 分钟内登录并批准。

用 `ulticloud status` 查看状态，`ulticloud logout` 解除关联。不要分享设备码或直达链接，也不要手改或分享服务器根目录下的 `.ultikits/credentials.json`。

## 使用问题

### 模块命令和其他插件冲突怎么办？

试试用插件名指定命令。例如装有 EssentialsX 时，用 `/essentials:heal` 调用它的治疗命令。关闭模块里的功能可能仍会占用命令名。前缀也解决不了时，先备份，再考虑[卸载冲突的模块](/guide/essentials/module)。

### 为什么某些模块需要 Vault？

Vault 把模块接到经济插件上。UltiEconomy 本身就需要 Vault 才能加载。UltiKits 的免费礼包不用装 Vault，收费礼包还需要 Vault 和一个经济插件。详见[经济类插件](/guide/compatibility#经济类插件)。

## 其他问题

### UltiTools 是免费的吗？

框架和本手册介绍的 15 个在维护的模块都免费开源。网页面板的免费套餐最多激活 3 台服务器，付费 Pro 套餐可以激活更多。

### 如何反馈问题或建议？

先看[已知问题和反馈清单](/guide/problem)。框架建议可提交到 [GitHub Issues](https://github.com/UltiKits/UltiTools-Reborn/issues)，也可以先在[社区](/community)讨论。

### 如何支持 UltiKits？

可以[修正文档、贡献代码或赞助](/guide/sponsor)。
