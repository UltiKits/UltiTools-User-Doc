---
wide: true
title: 官方模块文档
description: UltiTools 采用模块化架构，所有功能以独立模块的形式提供。你可以按需安装，只启用你需要的功能。
---

# 模块总览 {#官方模块文档}

15 个模块，按需安装。安装前请核对各模块要求的最低 UltiTools 版本，目前最高为 7.15.0。

## 模块列表

| 模块 | 说明 | 安装名 | 下载 |
|------|------|------|------|
| [UltiEssentials](./ultiessentials) | 基础功能（家、TPA、飞行、治愈、死亡惩罚等） | `UltiEssentials` | [最新版](https://github.com/UltiKits/UltiEssentials/releases/latest) |
| [UltiWorlds](./ultiworlds) | 多世界管理（创建、传送、设置、独立规则） | `UltiWorlds` | [最新版](https://github.com/UltiKits/UltiWorlds/releases/latest) |
| [UltiLogin](./ultilogin) | 登录注册（命令/GUI两种模式、邮箱找回密码） | `UltiLogin` | [最新版](https://github.com/UltiKits/UltiLogin/releases/latest) |
| [UltiChat](./ultichat) | 智能聊天（自动回复、聊天格式、频道、反刷屏） | `UltiChat` | [最新版](https://github.com/UltiKits/UltiChat/releases/latest) |
| [UltiMenu](./ultimenu) | 自定义菜单（YAML配置GUI、物品绑定、子菜单） | `UltiMenu` | [最新版](https://github.com/UltiKits/UltiMenu/releases/latest) |
| [UltiKits](./ultikits) | 礼包系统（GUI领取、经济整合、冷却、权限） | `ultikits.kits` | [最新版](https://github.com/UltiKits/UltiKits/releases/latest) |
| [UltiMail](./ultimail) | 游戏邮箱（发送物品/消息、GUI界面） | `UltiMail` | [最新版](https://github.com/UltiKits/UltiMail/releases/latest) |
| [UltiBackup](./ultibackup) | 背包备份（自动/手动备份、一键恢复） | `UltiBackup` | [最新版](https://github.com/UltiKits/UltiBackup/releases/latest) |
| [UltiRemoteBag](./ultiremotebag) | 随身仓库（每个玩家有自己的多页存储空间，随处可开；管理员可查看和编辑） | `UltiRemoteBag` | [最新版](https://github.com/UltiKits/UltiRemoteBag/releases/latest) |
| [UltiSideBar](./ultisidebar) | 侧边栏（记分板显示服务器信息、PlaceholderAPI） | `UltiSideBar` | [最新版](https://github.com/UltiKits/UltiSideBar/releases/latest) |
| [UltiSocial](./ultisocial) | 好友系统（添加/删除好友、传送到好友） | `UltiSocial` | [最新版](https://github.com/UltiKits/UltiSocial/releases/latest) |
| [UltiTrade](./ultitrade) | 一对一交易（GUI交易界面、确认机制） | `UltiTrade` | [最新版](https://github.com/UltiKits/UltiTrade/releases/latest) |
| [UltiCleaner](./ulticleaner) | 智能清道夫（定时/智能清理、TPS自适应） | `UltiCleaner` | [最新版](https://github.com/UltiKits/UltiCleaner/releases/latest) |
| [UltiRecipe](./ultirecipe) | 自定义合成（YAML配置自定义合成配方） | `UltiRecipe` | [最新版](https://github.com/UltiKits/UltiRecipe/releases/latest) |
| [UltiEconomy](./ultieconomy) | 经济系统（Vault双钱包、银行利息、财富排行榜） | `UltiEconomy` | [最新版](https://github.com/UltiKits/UltiEconomy/releases/latest) |

- **安装名**用于 `/upm install` 和 `/upm versions`，不区分大小写。
- **运行名**是 `/ul list` 显示的名字，用于 `/ul reload`、`/upm update`、配置文件夹和 SQLite 数据库文件名。从 7.10.1 起，`/upm update` 也认安装名，找不到完全匹配的名字时会忽略大小写。

有 4 个模块的运行名和安装名不同：UltiChat 是 `UltiTools-Chat`，UltiEconomy 是 `UltiTools-Economy`，UltiKits 是 `UltiTools-Kits`，UltiMenu 是 `UltiTools-Menu`。其他模块的运行名就是安装名。

要查看或编辑玩家身上的背包和末影箱，请用 UltiEssentials 的 `/invsee` 和 `/endersee`，不是 UltiRemoteBag。

UltiBackup 用来把玩家的背包恢复到以前的样子，UltiRemoteBag 给玩家一个随身的额外仓库。

UltiBot 已停止维护，不再更新，也不再提供下载。服务器上还装着它的，请看[停用说明](./ultibot)。

## 安装方式

**方式一：通过 UPM 安装（推荐）**

```
/upm install 安装名
```

例如安装 UltiKits 要写 `/upm install ultikits.kits`。UPM 会选择你的 UltiTools 能用的最新版本。

**方式二：手动安装**

1. 从上方对应模块的下载链接下载模块 JAR 文件
2. 放入服务器的 `plugins/UltiTools/plugins/` 目录
3. 重启服务器

模块要求的 UltiTools 版本高于你安装的版本时，会被拒绝加载，控制台会写明原因。请先更新 UltiTools，见[升级指南](/guide/upgrade)。

:::tip
新安装的模块需要重启服务器才能生效，`/ul reload` 只能重载配置文件。安装、更新和卸载命令的详细用法见[功能模块](/guide/essentials/module)。
:::
