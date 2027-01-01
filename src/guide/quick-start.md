---
footer: false
---

# 快速上手

本页将引导你在 5 分钟内完成 UltiTools 的安装和基本配置。

## 前置条件

- [Paper 26.3 build 258](https://fill-data.papermc.io/v1/objects/c5df5fb9f6155e48380c67c6e2b2dc2581b7db1a4b665d2c3818057b7efb6692/paper-26.3-258.jar) 和 Java 25。这是最新版 UltiTools 的指定组合，下载时请和发布说明核对。Paper 下载首页默认提供更新的构建，请不要用它代替。
- 首次启动时服务器需要能联网：Paper 要下载 UltiTools 使用的 5 个库。
- 纯 Spigot 不受支持。较旧的 Paper 和 Java 版本请参阅[兼容性](/guide/compatibility)。

还没有服务器？请参阅 [Paper 搭建指南](/guide/paper-server)。

::: tip 可选前置插件
- [Vault](https://www.spigotmc.org/resources/vault.34315/) — 经济接口。UltiEconomy 必须有它才会加载；UltiKits 只有收费礼包需要它
- [PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/) — 变量占位符。请使用 2.12.3 或更高版本，更旧的版本在 Paper 26.3 上无法加载。没有它时 UltiSideBar 仍可运行，只是不解析它的变量
- [LuckPerms](https://luckperms.net/) — 权限管理（推荐）
:::

## 安装步骤

### 1. 下载 UltiTools

打开[最新版发布页](https://github.com/UltiKits/UltiTools-Reborn/releases/latest)，在 Assets 里下载 `UltiTools-API-<版本>.jar`。

同一页还有文件名带 `-sources`、`-javadoc` 或以 `ultitools-testkit-` 开头的 JAR，那些是给开发者的，不是插件，不要下载。

已经装有旧版本的，请改看[升级指南](/guide/upgrade)。

### 2. 安装插件

1. 关闭服务端
2. 将 `UltiTools-API-<版本>.jar` 放入服务器的 `plugins/` 文件夹
3. 启动服务端

控制台只显示 `Error resolving libraries` 时，说明库没有下载成功，请检查网络后重新启动。

首次启动且未安装模块时，可找到 `plugins/UltiTools/config.yml` 和空的 `plugins/UltiTools/plugins/` 目录。选用 SQLite 时，使用 SQLite 的模块在打开数据库后会将数据存储在 `plugins/UltiTools/sqliteDB/<模块名>.db` 中，这里的模块名是 `/ul list` 显示的名字，例如 UltiChat 是 `UltiTools-Chat`。其他路径的创建时机见[目录结构](/guide/essentials/directory-structure)。

### 3. 安装功能模块

**方法一：使用 UPM 包管理器（推荐）**

从 UltiTools 7.18.0 起，以管理员（OP）身份在游戏里输入 `/upm` 打开模块市场。搜索 UltiEssentials，点开详情，等一秒再点带版本号的「安装」按钮。面板材质包可选。

在控制台或使用旧版 UltiTools 时，可以用这条命令安装 UltiEssentials。

```
/upm install UltiEssentials
```

这两种方式默认都选用兼容的最新版。用 `/upm pending` 在聊天栏或控制台确认安装已加入清单，再重启服务器。

UltiKits 的安装名是 `ultikits.kits`，其他模块的安装名就是模块名，见[模块总览](/module/)。

**方法二：手动安装**

从[模块总览](/module/)里各模块的发布页下载最新 JAR，放入 `plugins/UltiTools/plugins/` 目录，然后重启服务器。各模块要求的最低 UltiTools 版本不同，目前最高为 7.15.0。安装前请核对各模块页面的版本要求。模块要求的版本高于你安装的版本时会被拒绝加载。

重启后执行 `/ul list`，确认模块已加载。加载成功时会显示模块名和版本号。例如只装了 UltiEssentials 时（你看到的版本号可能更新）：

```
UltiEssentials 4.0.2
```

### 4. 基本配置

编辑 `plugins/UltiTools/config.yml`：

```yaml
# 数据存储方式：json, sqlite, mysql
datasource:
  type: "sqlite"

# 语言：auto 跟随每个玩家的客户端；写 zh 或 en 则所有玩家都用这一种
language: "auto"

# 控制台语言，以及玩家的语言没有翻译时使用的语言
fallback-language: "zh"
```

修改语言设置后，执行 `/ul reload` 使其生效。修改 `datasource.type` 后，需要重启服务器才能切换存储方式。切换存储方式不会自动迁移已有数据。

如果选择 MySQL，还需设置 `mysql.enable: true`，并按照[数据库指南](/guide/essentials/database)配置可用的数据库连接。

::: warning 改用 MySQL 后，先确认再开放服务器
重启后，查看控制台里的「数据存储方式」（英文为 “Data Storage Method”），确认显示 `mysql`。

连不上 MySQL，或没有设置 `mysql.enable: true` 时，UltiTools 会拒绝启动，控制台会有「UltiTools 没有启动」的报错并写明原因。这时服务器还在运行，但所有模块都不工作，包括登录保护。请不要让玩家进服，按[故障排除](/guide/essentials/troubleshoot#数据库连接失败)的步骤修好、重启并核对模块，之后再开放。7.9.0 及更早版本会改用本地 JSON 存储继续运行，看到显示的不是 `mysql`，请先停服再修复。
:::

## 常用命令

| 命令 | 说明 |
|------|------|
| `/ul list` | 查看已加载的模块和版本 |
| `/ul reload` | 重载所有配置文件 |
| `/ul reload <名字>` | 重载指定模块的配置，名字用 `/ul list` 显示的那个 |
| `/upm`、`/upm list` | 7.18.0 起在游戏里打开模块市场。控制台或旧版用 `/upm list` 看文字列表 |
| `/upm list 1` | 用文字列出第一页，每页 10 个。第二页用 `/upm list 2` |
| `/upm install <安装名>` | 安装模块，重启后生效 |
| `/upm pending` | 查看等待重启的变更和上次启动的结果 |
| `/upm update all` | 更新所有模块，重启后生效。执行前先看[升级指南](/guide/upgrade) |

::: warning 注意
UltiChat、UltiEconomy、UltiKits、UltiMenu 在 `/ul list` 里显示为 `UltiTools-Chat`、`UltiTools-Economy`、`UltiTools-Kits`、`UltiTools-Menu`，所以要写 `/ul reload UltiTools-Chat`，`/ul reload UltiChat` 会提示找不到模块。

以上命令均需要 OP 权限。`/ul reload` 只能重载配置文件，安装新模块或更新 JAR 后需要重启服务器。
:::

## 下一步

- [目录结构](/guide/essentials/directory-structure) — 了解 UltiTools 的文件结构
- [模块管理](/guide/essentials/module) — 详细了解 UPM 包管理器
- [配置文件](/guide/essentials/config) — 深入了解配置选项
- [浏览模块](/module/) — 查看所有可用模块
