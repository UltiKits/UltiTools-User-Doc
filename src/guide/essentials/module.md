# 功能模块

UltiTools 的所有功能以独立模块的形式提供。你可以通过 UPM（UltiTools Plugin Manager）包管理器来安装、更新和卸载模块。

安装、更新和卸载都不会立即执行，而是先加入等待清单，**在下次重启服务器时生效**。

## 命令里用哪个名字 {#names}

一个模块有两个名字，不同的命令认不同的名字：

- **安装名**：模块在 UltiCloud 目录里的标识。除 UltiKits 是 `ultikits.kits` 外，都和模块名相同。
- **运行名**：`/ul list` 和 `/upm check` 显示的名字。UltiChat、UltiEconomy、UltiKits、UltiMenu 分别是 `UltiTools-Chat`、`UltiTools-Economy`、`UltiTools-Kits`、`UltiTools-Menu`，其他模块和模块名相同。

| 命令 | 用哪个名字 | 大小写 |
|------|------|------|
| `/upm install`、`/upm versions` | 安装名 | 不区分 |
| `/upm update` | 运行名 | 必须一致 |
| `/upm uninstall` | 运行名或安装名 | 运行名必须一致，安装名不区分 |
| `/upm revoke` | `/upm pending` 显示的名字 | 照抄即可 |
| `/ul reload` | 运行名 | 不区分 |

每个模块的两个名字见[模块总览](/module/)。

## UPM 命令

所有 UPM 命令需要 OP 权限，命令前缀为 `/upm`。

| 命令 | 说明 |
|------|------|
| `/upm list [页码]` | 查看可用模块列表，每页 10 个 |
| `/upm install <安装名>` | 安装模块，使用你的 UltiTools 能用的最新版本 |
| `/upm install <安装名> <版本号>` | 安装指定版本的模块 |
| `/upm versions <安装名>` | 查看你的 UltiTools 能用的版本，不能用的版本不会列出 |
| `/upm uninstall <名字>` | 卸载模块 |
| `/upm check` | 查看本次启动时的更新检查结果，不会重新检查 |
| `/upm update <运行名>` | 更新指定模块 |
| `/upm update all` | 更新所有模块 |
| `/upm pending` | 查看等待重启的变更，以及上次启动时的执行结果 |
| `/upm revoke <名字>` | 撤销一项等待中的变更 |

## 安装模块

### 方法一：使用 UPM（推荐）

```
/upm install UltiEssentials
```

安装完成后，**需要重启服务器**才能加载新模块。

### 方法二：手动安装

1. 从[模块总览](/module/)里的链接下载模块 JAR 文件
2. 放入 `plugins/UltiTools/plugins/` 目录
3. 重启服务器

各模块要求的最低 UltiTools 版本不同，目前最高为 7.15.0。安装前请核对各模块页面的版本要求。模块要求的版本高于你安装的版本时，会被拒绝加载，请先更新 UltiTools。

## 玩家什么时候会收到面板材质包 {#dialog-panel}

默认使用 `auto` 模式。全服第一次有人打开组件页面或非表单对话框时，UltiTools 会记下这次使用。单独打开普通表单不会触发记录。此后，符合条件的玩家进服时才可能收到下载询问。第一次看到普通对话框时，可以重新进服并接受材质包。拒绝下载仍可在普通对话框中使用相同功能。

升级 UltiTools 不会自动补上 `dialog-panel`。如果旧配置里没有这一节，要关闭面板，请在 `plugins/UltiTools/config.yml` 顶层添加以下内容。

```yaml
dialog-panel:
  mode: "off"
```

已有这一节时，把其中的 `mode` 改为 `"off"` 即可。执行 `/ul reload` 后，玩家重新进服时不会再收到面板包的下载询问，各模块使用普通对话框。

如果服务器强制使用自己的材质包，UltiTools 不会单独询问是否下载面板包。下载并解压 [ultitools-dialog-panel-2.zip](https://github.com/UltiKits/UltiTools-Reborn/releases/download/v7.15.2/ultitools-dialog-panel-2.zip)，把里面的整个 `assets/ultitools` 目录复制到服务器材质包中并下发更新。然后在 `plugins/UltiTools/config.yml` 顶层的 `dialog-panel` 下设置 `mode: merged`，执行 `/ul reload`。只改模式而不合并文件，面板可能出现空白。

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
- 用下面的命令更新时，**从备份到重启后检查通过，全程[挡住玩家](/guide/upgrade#keep-players-out)**。
- **多台服务器共用一个数据库时，不要逐台执行 `/upm update all`。** 要停止全部服务器，全部换好 UltiTools 和模块，再一台一台启动。步骤见[共用数据库的服务器](/guide/upgrade#shared-database)。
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

- `/upm update` 回答「没有可用的更新」时，也可能是名字写错了，例如 `/upm update UltiChat`。请对照 `/upm check` 的列表再试。
- `/upm check` 只显示本次启动时查到的结果。想重新检查，需要重启服务器。
- `/upm update` 只装比当前更新的版本，目录里的版本相同或更旧时会跳过。要换回旧版本，先看[退回旧版本](/guide/upgrade#rollback)，再用 `/upm install <安装名> <版本号>` 指定版本。
- 重启后版本没有变化，请执行 `/upm pending`。新版本加载失败时，UltiTools 会把旧的 JAR 放回去，并在这里写明，但**旧版本要再重启一次才会加载**。这次运行里该模块没有工作；如果是 UltiLogin，玩家就不会被要求登录。请立刻停服，按启动日志处理后再启动，在 `/ul list` 里看到该模块之前不要放玩家进来。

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

卸载在下次重启时执行，重启前模块照常运行。模块的配置文件（在 `pluginConfig/` 中）不会被自动删除，如需清理可手动删除。

::: warning 带有自定义附魔或数据包的模块
卸载这类模块时，命令会给出警告，但不会再次确认：

- 自定义附魔：重启后，物品上的这种附魔会**永久丢失**，重新安装模块也找不回来。
- 数据包：它带来的配方和进度会消失。

还需要这些内容的话，请在重启前用 `/upm revoke` 撤销卸载。
:::

::: warning 重要
`/ul reload` 只能重载配置文件，**不会加载或卸载模块**。所有涉及模块 JAR 的操作都需要重启服务器。
:::

## 模块列表

查看所有官方模块：[模块总览](/module/)
