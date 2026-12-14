# 兼容性

## Minecraft 版本

| UltiTools | Paper | Java |
|---|---|---|
| [7.7.1](https://github.com/UltiKits/UltiTools-Reborn/releases/tag/v7.7.1) | 26.3 build 258（指定版本） | 25 |
| [6.3.0（历史版本）](https://github.com/UltiKits/UltiTools-Reborn/blob/v6.3.0/README.md#requirements) | 按 6.3.0 的要求为 1.19.2 build 163 或更新版本 | 按 6.3.0 发布时的要求，Paper 1.19.2–1.20.4 使用 17，从 1.20.5 起使用 21 |

如果你使用 Paper 1.21 和 Java 21，请查阅 6.3.0 的要求，并核对各模块的要求。切换版本系列前，请阅读[升级到 7.x](/guide/upgrade)。

## 服务端

### Paper（推荐）

请使用与你的 UltiTools 版本对应的 Paper 构建。

### Paper 分支（Purpur、Folia 等）

7.7.1 的目标仅为表中列出的 Paper 构建。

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
| Vault | 可选 | 经济 API 前置，UltiEconomy、UltiKits 等模块需要 |
| PlaceholderAPI | 可选 | 变量占位符，UltiSideBar 等模块需要 |
| LuckPerms | 可选 | 权限管理，推荐安装 |

## 与其他插件的兼容性

### 经济类插件

UltiTools 通过 Vault API 接入经济系统，所有支持 Vault 的经济插件均可正常使用。如果你安装了 UltiEconomy 模块，它会自动注册为 Vault 经济提供者。

### 登录插件（AuthMe 等）

如果你使用了其他登录插件，请不要同时启用 UltiLogin 模块，以避免命令冲突。

### LuckPerms

UltiTools 对 LuckPerms 有官方支持，详见 [权限与LuckPerms](/guide/essentials/permission)。

### BungeeCord/Velocity 群组服

UltiTools 没有 BungeeCord/Velocity 插件。在群组服环境下，只需在每个子服安装 UltiTools，并配置 MySQL 共享数据库即可实现数据同步。

详见 [数据库与多端同步](/guide/essentials/database)。

## 与 Geyser 的兼容性

官方没有对 Geyser 进行测试。用户反馈称 GUI 界面（基于 Inventory）在基岩版客户端可能出现错位问题。
