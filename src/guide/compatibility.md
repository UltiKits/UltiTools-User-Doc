# 兼容性

## Minecraft 版本

| UltiTools | Paper | Java |
|---|---|---|
| [最新版（7.x）](https://github.com/UltiKits/UltiTools-Reborn/releases/latest) | 26.3 build 258（指定构建） | 25 |
| [6.5.0（6.x 的最后一版）](https://github.com/UltiKits/UltiTools-Reborn/releases/tag/v6.5.0) | 1.19.2 build 163 或更新版本 | Paper 1.19.2–1.20.4 使用 17，从 1.20.5 起使用 21 |

下载时请核对发布说明里写的 Paper 构建和 Java 版本，以发布说明为准。

如果你使用 Paper 1.21 和 Java 21，请用 6.5.0，并核对各模块的要求：各模块要求的最低 UltiTools 版本不同，目前最高为 7.15.0。安装前请核对各模块页面的版本要求。6.x 只能装为它发布的旧版模块（多数是 2.x，UltiEconomy 是 3.x）。6.x 不再更新。不要停在 6.3.0：它的 `/upm` 命令使用的下载地址已经失效，6.3.1 起的版本才能用。换到 7.x 之前，请阅读[升级指南](/guide/upgrade)。

## 服务端

### Paper（推荐）

请使用与你的 UltiTools 版本对应的 Paper 构建。

### Paper 分支（Purpur、Folia 等）

UltiTools 只面向表中列出的 Paper 构建。

- **Folia**：不支持。
- **Purpur**：没有测试过，不保证可用。

### Spigot

纯 Spigot 不受支持。

### 不支持的服务端

以下服务端不受支持：
- CraftBukkit
- Sponge/SpongeForge
- BDS（基岩版服务器）

### Mod 端（Mohist/Arclight 等）

Mod 端不在官方支持范围内。可能可以运行，但出现问题时不予排查。

## 前置插件

| 插件 | 必需？ | 用途 |
|------|--------|------|
| Vault | 使用 UltiEconomy 时必需，其他情况可选 | 经济接口。没有 Vault 时 UltiEconomy 不会加载；UltiKits 只有收费礼包需要它 |
| PlaceholderAPI | 可选 | 变量占位符。要安装就用 2.12.3 或更高版本，更旧的版本在 Paper 26.3 上无法加载。没有它时 UltiSideBar 仍可运行，只是不解析它的变量 |
| LuckPerms | 可选 | 权限管理，推荐安装 |

装有 PlaceholderAPI 时，玩家进服后 UltiTools 会自动下载缺少的 Player、Server、Math、Vault、LocalTime 扩展，每个扩展下载好后立即生效，不会重载 PlaceholderAPI（自 UltiTools 7.13.1 起）。你自己放进 `expansions` 文件夹的扩展文件不会自动加载，请执行 `/papi reload` 或重启服务器。

## 与其他插件的兼容性

### 经济类插件

UltiTools 通过 Vault API 接入经济系统，所有支持 Vault 的经济插件均可正常使用。如果你安装了 UltiEconomy 模块，它会自动注册为 Vault 经济提供者。

### 登录插件（AuthMe 等）

如果你使用了其他登录插件，请不要同时启用 UltiLogin 模块，以避免命令冲突。

### LuckPerms

各模块使用标准的 Bukkit 权限，LuckPerms 和其他权限插件都可以管理。用法见[权限与 LuckPerms](/guide/essentials/permission)。

### BungeeCord/Velocity 群组服

UltiTools 没有 BungeeCord/Velocity 插件。在群组服环境下，请在每个子服安装 UltiTools，并连接同一个 MySQL 数据库。支持共享的模块（例如 [UltiEconomy](/module/ultieconomy)、[UltiMail](/module/ultimail)、[UltiRemoteBag](/module/ultiremotebag)）就能共用数据，具体共享什么请看各模块的页面。

以下内容不会共享：

- 每台服务器的配置文件、菜单和礼包文件，仍各自保存在本机；
- [UltiBackup](/module/ultibackup) 的备份，每台服务器只列出和恢复自己的。

升级共用数据库的服务器有顺序要求，见[升级指南](/guide/upgrade#shared-database)。

详见 [数据库与多端同步](/guide/essentials/database)。

## 与 Geyser 的兼容性

官方没有对 Geyser 进行测试。用户反馈称 GUI 界面（基于 Inventory）在基岩版客户端可能出现错位问题。
