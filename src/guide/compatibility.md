# 兼容性

新服安装 UltiTools 7.18.0，请用 **Paper 26.3 build 258、Java 25** 和 Minecraft Java 版 26.3 客户端。[下载并启动指定构建](/guide/paper-server)。

## Minecraft 版本

### Paper 26.4.1 能用吗？

UltiTools 7.18.0 [只支持 Paper 26.3 build 258](https://github.com/UltiKits/UltiTools-Reborn/blob/v7.18.0/README.md?plain=1#L198)。更高的 26.3 构建和 26.4.1 都不在支持范围内。

在空服上用 Java 25、Paper 26.4.1 build 103 和 UltiTools 7.18.0 试启动时，控制台显示了 `Done` 和 `UltiTools-API enabled`。输入 `version UltiTools` 返回 `UltiTools version 7.18.0`。仅凭版本号无法确认插件已启用，请在启动日志里找 `UltiTools-API enabled`。这次没有安装模块，也没有测试玩家进服。不能据此判断现有服务器可以升级。

::: warning 别用旧版 Paper 直接打开新版世界
已经用新版开过服？保留原目录，在独立目录用升级前的完整备份恢复。没有备份就先用新目录和新世界试装。
:::

### 旧服该选哪一版？

| UltiTools | Paper | Java |
|---|---|---|
| [7.18.0](https://github.com/UltiKits/UltiTools-Reborn/releases/tag/v7.18.0) | 26.3 build 258 | 25 |
| [6.5.0（6.x 最后一版）](https://github.com/UltiKits/UltiTools-Reborn/releases/tag/v6.5.0) | 1.19.2 build 163 至 1.21.x | 1.20.4 及以前用 17，1.20.5 起用 21 |

- 还在用 Paper 1.21.x 和 Java 21？可留在 6.5.0。6.x 已停止更新，只能搭配为它发布的旧模块。不要停在 6.3.0，它的 `/upm` 下载地址已失效，6.3.1 起改用新地址。
- 换到 7.x 前先看[升级指南](/guide/upgrade)。按[模块总览](/module/)逐个核对最低版本。下载其他版本时，以[对应版本的发布说明](https://github.com/UltiKits/UltiTools-Reborn/releases/latest)为准。

## 服务端

### Paper（推荐）

在控制台输入 `version` 查 Paper 构建号，输入 `version UltiTools` 查插件版本。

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
| Vault | 使用 UltiEconomy 时必需，其他模块按功能选装 | 经济接口。没有 Vault 时 UltiEconomy 不会加载；UltiKits 只有收费礼包需要它 |
| PlaceholderAPI | 按功能选装 | UltiSideBar 的默认内容需要 PlaceholderAPI 和 Player、Server、Vault 扩展，否则玩家可能看到 `%player_name%` 等原文。余额一行还需要 Vault 插件和经济插件。纯文字侧边栏无需这些插件。请用 PlaceholderAPI 2.12.3 或更高版本，旧版可能无法加载 |
| LuckPerms | 可选 | 权限管理，推荐安装 |

装有 PlaceholderAPI 时，玩家进服后 UltiTools 会尝试下载缺少的 Player、Server、Math、Vault、LocalTime 扩展，逐个注册下载的扩展，不会重载 PlaceholderAPI（自 UltiTools 7.13.1 起）。你自己放进 `expansions` 文件夹的扩展文件不会自动加载，请执行 `/papi reload` 或重启服务器。

## 与其他插件的兼容性

### 经济类插件

Vault 负责连接模块和经济插件。只有 Vault 还不能扣款，还要有一个提供余额和收付款功能的插件，例如 [UltiEconomy](/module/ultieconomy)。收费菜单、收费礼包、金币交易、付费背包页和死亡扣款都需要这两项。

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

未验证 Geyser。开放给基岩版玩家前，请用基岩版客户端检查箱子菜单的显示和点击位置，尤其是收费按钮。
