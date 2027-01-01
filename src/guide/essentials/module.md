# 功能模块

用 UPM（UltiTools Plugin Manager）可以安装、更新和卸载模块。

安装、更新和卸载都不会立即执行，而是先加入等待清单，**在下次重启服务器时生效**。

## 命令里用哪个名字 {#names}

安装和管理模块时常用两个名字：

- **安装名**：模块在 UltiCloud 目录里的标识。除 UltiKits 是 `ultikits.kits` 外，都和模块名相同。
- **运行名**：`/ul list` 和 `/upm check` 显示的名字。UltiChat、UltiEconomy、UltiKits、UltiMenu 分别是 `UltiTools-Chat`、`UltiTools-Economy`、`UltiTools-Kits`、`UltiTools-Menu`，其他模块和模块名相同。

| 命令 | 用哪个名字 | 大小写 |
|------|------|------|
| `/upm install`、`/upm versions` | 安装名 | 不区分 |
| `/upm update`、`/upm uninstall` | 运行名、安装名或 JAR 声明的名字 | 7.10.1 起优先精确匹配，再忽略大小写 |
| `/upm revoke` | 安装名或 `/upm pending` 显示的名字 | 7.12.1 起优先精确匹配，再忽略大小写 |
| `/ul reload` | 运行名 | 不区分 |

每个模块的两个名字见[模块总览](/module/)。如果提示匹配到多个模块，请按提示选一个能唯一指明目标的名字。

## UPM 命令

所有 UPM 命令需要 OP 权限，命令前缀为 `/upm`。

| 命令 | 说明 |
|------|------|
| `/upm`、`/upm list` | 7.18.0 起在游戏里打开模块市场。控制台或旧版本用 `/upm list` 看文字列表 |
| `/upm list <页码>` | 查看文字列表，每页 10 个。游戏里输入 `/upm list 1` 在聊天栏看第一页 |
| `/upm install <安装名>` | 安装模块，使用你的 UltiTools 能用的最新版本 |
| `/upm install <安装名> <版本号>` | 安装指定版本的模块 |
| `/upm versions <安装名>` | 查看你的 UltiTools 能用的版本，不能用的版本不会列出 |
| `/upm uninstall <名字>` | 直接安排卸载，不再确认 |
| `/upm check` | 查看本次启动时的更新检查结果，不会重新检查 |
| `/upm update <名字>` | 更新指定模块 |
| `/upm update all` | 更新所有模块 |
| `/upm pending` | 用文字列出等待重启的变更和上次启动的结果，游戏里显示在聊天栏 |
| `/upm revoke <名字>` | 撤销一项等待中的变更 |

## 安装模块

### 从游戏里的模块市场安装（7.18.0 起）

1. 以管理员（OP）身份输入 `/upm`，搜索并打开 UltiMail。没有面板材质包也能操作。
2. 点带版本号的「安装」按钮，例如「安装 5.1.1」。想指定版本，先点「其他版本」选好，再点「安装」。
3. 看到变更已加入清单后，重启服务器。再打开市场，点「待生效的变更」，在「上次启动的结果」下查看安装结果。用 `/ul list` 确认已加载的版本。

页面刚打开的第一秒，安装、更新、撤销和确认卸载等按钮不会生效。等一秒再点。

- 更新前先[备份并挡住玩家](/guide/upgrade#backup)。点「更新」或「模块更新」，查看启动时查到的更新。点模块旁的「更新」即可。多项可更新时，点「全部更新」还要确认一次。
- 重启前想改主意，点「待生效」或「待生效的变更」，再点对应的「撤销」。
- 要卸载，打开正在运行的模块，点「卸载」并确认。模块没加载或市场里找不到它时，用下方的卸载命令。

### 方法一：用 UPM 命令安装（控制台或旧版） {#方法一-使用-upm-推荐}

在控制台或使用旧版 UltiTools 时，可以用下面的命令安装 UltiEssentials。

```
/upm install UltiEssentials
```

看到安装请求已加入清单后，**重启服务器**加载新模块。

### 方法二：手动安装

1. 从[模块总览](/module/)里的链接下载模块 JAR 文件
2. 放入 `plugins/UltiTools/plugins/` 目录
3. 重启服务器

各模块要求的最低 UltiTools 版本不同，目前最高为 7.15.0。安装前请核对各模块页面的版本要求。模块要求的版本高于你安装的版本时，会被拒绝加载，请先更新 UltiTools。

## 玩家什么时候会收到面板材质包 {#dialog-panel}

默认使用 `auto` 模式。全服第一次有人打开组件页面或非表单对话框时，UltiTools 会记下这次使用。单独打开普通表单不会触发记录。此后，符合条件的玩家进服时才可能收到下载询问。第一次看到普通对话框时，可以重新进服并接受材质包。拒绝下载仍可在普通对话框中使用相同功能。

从 7.17.0 起，启动时会在已有的 `plugins/UltiTools/config.yml` 中补齐缺少的 `dialog-panel` 设置，保留原有值。若日志提示无法补齐，请像下面这样，把现有设置缩进写在 `dialog-panel` 下。只有想关闭面板时才把 `mode` 设为 `"off"`。已有这一节时不要重复添加。

```yaml
dialog-panel:
  mode: "off"
```

执行 `/ul reload` 后，玩家重新进服时不会再收到面板包的下载询问，各模块使用普通对话框。

如果服务器强制使用自己的材质包，UltiTools 不会单独询问是否下载面板包。要显示面板，请按以下步骤合包。

1. 从 7.16.0 起，使用 [ultitools-dialog-panel-3.zip](https://github.com/UltiKits/UltiTools-Reborn/releases/download/v7.18.0/ultitools-dialog-panel-3.zip)。更早的版本请从对应的 UltiTools 发布页下载配套的包。
2. 解压后，用其中完整的 `assets/ultitools` 目录替换服务器材质包里的同名目录。更新合并包的校验值，重新下发。
3. 在 `config.yml` 的 `dialog-panel` 下设置 `mode: merged`，执行 `/ul reload`。只改模式或沿用旧版资源，面板可能出现空白。

## 查看已安装模块

```
/ul list
```

此命令会列出当前已加载的所有模块和版本。装了却没有出现在这里的模块没有加载成功，原因见启动日志。

## 重载配置

| 命令 | 说明 |
|------|------|
| `/ul reload` | 重载 UltiTools 和所有模块的配置 |
| `/ul reload <运行名>` | 只重载一个模块的配置，例如 `/ul reload UltiTools-Chat` |
| `/ul owed list` | 查看结果不明的欠物品发放（7.10.0 起），见[故障排除](/guide/essentials/troubleshoot#owed-items) |
| `/ul help` | 查看 `/ul` 的命令列表 |

## 更新模块

::: danger 更新前先备份
- 先看[升级指南](/guide/upgrade)，阅读中间每一版的升级说明，推荐按那里的步骤停服、备份，再手动换好全部 JAR。
- 从市场或用命令更新时，**从备份到重启后检查通过，全程[挡住玩家](/guide/upgrade#keep-players-out)**。
- **多台服务器共用一个数据库时，不要逐台执行 `/upm update all` 或点「全部更新」。** 要停止全部服务器，全部换好 UltiTools 和模块，再一台一台启动。步骤见[共用数据库的服务器](/guide/upgrade#shared-database)。
- 先更新 UltiTools，再更新模块。
:::

查看有哪些更新：
```
/upm check
```

更新单个模块，名字照抄 `/upm check` 显示的：
```
/upm update UltiTools-Chat
```

更新所有模块：
```
/upm update all
```

更新后需要重启服务器。重启后先做[启动检查](/guide/upgrade#check)，再放玩家进来。

- 从 7.10.1 起，`/upm update` 提示「没有可用的更新」表示检查没找到更新的版本。名字找不到时会单独提示。更早的版本请照抄 `/upm check` 显示的运行名。
- `/upm check` 只显示本次启动时查到的结果。想重新检查，需要重启服务器。
- `/upm update` 不用于降级。从 7.7.2 起，即使检查后目录有变，也会跳过相同或更旧的版本。要换回旧版，先看[退回旧版本](/guide/upgrade#rollback)，再用「其他版本」或 `/upm install <安装名> <版本号>` 指定版本。
- 重启后版本不对，先看 `/upm pending` 和启动日志。新版本加载失败时，**旧版本要再重启一次才会加载**。这期间模块不工作，包括 UltiLogin 的登录保护。请立即停服，按日志处理。
- 从 7.17.0 起，如果 UPM 更新失败前已开始转换 SQLite 或 JSON 数据，UltiTools 会在下次启动时先恢复对应的更新前数据，再换回旧 JAR。MySQL 只会换回旧 JAR，已转换的数据需要自行[恢复](/guide/upgrade#rollback)。确认 `/ul list` 中的版本正确后再放玩家进来。

## 查看和撤销等待中的变更

```
/upm pending
/upm revoke UltiEssentials
```

重启之前，用 `/upm pending` 核对清单，用 `/upm revoke` 撤销不想要的那一项。上次启动时没有成功的变更也会列在 `/upm pending` 里，但不能撤销，请按提示查看启动日志。

## 卸载模块

```
/upm uninstall UltiEssentials
```

卸载在下次重启时执行，重启前模块照常运行。模块的配置和数据会保留。7.18.0 起，在市场或 `/upm list 1` 等聊天列表里点「卸载」会先询问。直接输入上面的命令不会再次确认。

::: warning 带有自定义附魔或数据包的模块
卸载前先备份世界。直接输入命令时会看到警告，但不会再次确认。

- 自定义附魔：卸载后，一旦物品所在的区块被加载并保存，物品上的这种附魔就会**永久丢失**，重新安装模块也找不回来。
- 数据包：它带来的配方和进度会消失。

还需要这些内容的话，请在重启前用 `/upm revoke` 撤销卸载。
:::

::: warning 重要
`/ul reload` 只能重载配置文件，**不会加载或卸载模块**。所有涉及模块 JAR 的操作都需要重启服务器。
:::

## 模块列表

查看所有官方模块：[模块总览](/module/)
