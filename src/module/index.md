---
wide: true
title: 模块总览
description: 按用途选择模块，核对每个模块需要的 UltiTools 版本、额外插件和安装名。
---

<script setup>
import ManualDiagram from '../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# 模块总览 {#官方模块文档}

从下面 15 个模块中选你需要的功能。先装好 [UltiTools](/guide/quick-start)。每张卡片列出了当前版本的最低要求，没写额外插件的基本功能只需 UltiTools。

<ManualDiagram kind="choice" title="我想管理玩家的物品，该选哪个？" :items="[
  ['查看现有背包或末影箱', 'UltiEssentials'],
  ['恢复以前的背包', 'UltiBackup'],
  ['增加随身储物空间', 'UltiRemoteBag']
]" />

装好 UltiEssentials 后，管理员在游戏里用 `/invsee 玩家名` 查看和编辑其他在线玩家的背包，末影箱用 `/endersee 玩家名`。需要收费时，先了解 [Vault 和经济插件的区别](/guide/compatibility#经济类插件)。要用 PlaceholderAPI 显示额外变量，请装 2.12.3 或更高版本。

## 模块列表

| 模块 | 说明 | 安装名 | 下载 |
|------|------|------|------|
| [UltiEssentials](./ultiessentials) | 设置家、请求传送、飞行、治疗或设置死亡惩罚。死亡时扣金币需要 Vault 和经济插件。额外变量可用 PlaceholderAPI。需 UltiTools 7.15.0+。 | `UltiEssentials` | [最新版](https://github.com/UltiKits/UltiEssentials/releases/latest) |
| [UltiWorlds](./ultiworlds) | 创建多个世界，在世界间传送，单独设置各世界的规则。 需 UltiTools 7.15.0+。 | `UltiWorlds` | [最新版](https://github.com/UltiKits/UltiWorlds/releases/latest) |
| [UltiLogin](./ultilogin) | 用命令或界面注册和登录。用邮箱找回密码需配置框架发信服务。不要与其他登录插件同时启用。 需 UltiTools 7.15.0+。 | `UltiLogin` | [最新版](https://github.com/UltiKits/UltiLogin/releases/latest) |
| [UltiChat](./ultichat) | 设置聊天格式、频道、自动回复和防刷屏。额外变量用 PlaceholderAPI，转发到 Discord 用 DiscordSRV。按模块说明设置转发，避免发出被拦截的消息。 需 UltiTools 7.8.0+。 | `UltiChat` | [最新版](https://github.com/UltiKits/UltiChat/releases/latest) |
| [UltiMenu](./ultimenu) | 用配置文件做菜单，把物品绑定到菜单或打开子菜单。收费按钮需要经济插件和 Vault，额外变量用 PlaceholderAPI。 需 UltiTools 7.15.0+。 | `UltiMenu` | [最新版](https://github.com/UltiKits/UltiMenu/releases/latest) |
| [UltiKits](./ultikits) | 让玩家从菜单领取礼包，设置领取间隔和权限。只有收费礼包需要 Vault 和经济插件。 需 UltiTools 7.15.0+。 | `ultikits.kits` | [最新版](https://github.com/UltiKits/UltiKits/releases/latest) |
| [UltiMail](./ultimail) | 在游戏里收发消息和物品附件，无需配置外部邮箱。 需 UltiTools 7.15.0+。 | `UltiMail` | [最新版](https://github.com/UltiKits/UltiMail/releases/latest) |
| [UltiBackup](./ultibackup) | 自动或手动备份玩家背包，按时间恢复物品。每台服只能恢复自己的备份。 需 UltiTools 7.15.0+。 | `UltiBackup` | [最新版](https://github.com/UltiKits/UltiBackup/releases/latest) |
| [UltiRemoteBag](./ultiremotebag) | 给每位玩家多页随身仓库，管理员也能查看和编辑。收费扩容需要 Vault 和经济插件，经济不可用时可免费开新页。 需 UltiTools 7.15.0+。 | `UltiRemoteBag` | [最新版](https://github.com/UltiKits/UltiRemoteBag/releases/latest) |
| [UltiSideBar](./ultisidebar) | 在侧边栏显示服务器信息。默认内容需要 PlaceholderAPI 及其 Player、Server 和 Vault 扩展。显示余额还要装 Vault 和经济插件。改成纯文字就可以省去这些依赖。需 UltiTools 7.8.0+。 | `UltiSideBar` | [最新版](https://github.com/UltiKits/UltiSideBar/releases/latest) |
| [UltiSocial](./ultisocial) | 让玩家互加好友，传送到好友身边。 需 UltiTools 7.15.0+。 | `UltiSocial` | [最新版](https://github.com/UltiKits/UltiSocial/releases/latest) |
| [UltiTrade](./ultitrade) | 两位玩家在界面里确认交易。金币交易需要 Vault 和经济插件，交易统计变量用 PlaceholderAPI。 需 UltiTools 7.15.0+。 | `UltiTrade` | [最新版](https://github.com/UltiKits/UltiTrade/releases/latest) |
| [UltiCleaner](./ulticleaner) | 定时清理掉落物，也能根据服务器运行速度调整清理。 需 UltiTools 7.8.0+。 | `UltiCleaner` | [最新版](https://github.com/UltiKits/UltiCleaner/releases/latest) |
| [UltiRecipe](./ultirecipe) | 在 YAML 配置文件中自定义物品合成配方。 需 UltiTools 7.8.0+。 | `UltiRecipe` | [最新版](https://github.com/UltiKits/UltiRecipe/releases/latest) |
| [UltiEconomy](./ultieconomy) | 提供现金、银行存款、利息和财富排行。必须先装 Vault。显示余额变量可选装 PlaceholderAPI。 需 UltiTools 7.8.0+。 | `UltiEconomy` | [最新版](https://github.com/UltiKits/UltiEconomy/releases/latest) |

UltiBot 已停止维护和分发。旧服请看[停用说明](./ultibot)。

## 安装方式

### 用命令安装

1. 管理员（OP）在游戏里输入 `/upm install 安装名`。例如礼包模块用 `/upm install ultikits.kits`。系统会选当前框架能用的最新版本。
2. 等命令回复，再输入 `/upm pending`。确认有安装请求后，完整重启服务器。`/ul reload` 只重载配置和提示文字。
3. 输入 `/ul list` 查运行名和版本。例如礼包模块显示 `UltiTools-Kits`。玩家用不了时，再按模块文档[授权](/guide/essentials/permission)。

<div class="module-gallery">

![等待重启的清单中有一项 UltiTools-Menu 安装请求](/images/modules/gallery/quick-start-queue-zh.webp "以菜单模块为例，输入 /upm install UltiMenu 后，用 /upm pending 查看等待安装的 UltiTools-Menu。")

![重启后清单为空，最后一行显示 UltiTools-Menu 5.1.0](/images/modules/gallery/quick-loaded-zh.webp "重启后用 /upm pending 看安装结果，再用 /ul list 核对版本。你装的版本可能更新。")

</div>

卡片没有另列运行名时，运行名与安装名相同。`/upm install` 和 `/upm versions` 用安装名，不区分大小写。`/ul reload`、配置目录和模块的 SQLite 文件用运行名。7.10.1 起 `/upm update` 也认安装名。更新、卸载和大小写规则见[模块管理](/guide/essentials/module#names)。

### 手动安装

确认没有同一个模块的待安装请求，再从卡片的下载链接打开发布页。核对版本要求，在 Assets 里下载模块 JAR。停服后把它放进 `plugins/UltiTools/plugins/`，再启动并用 `/ul list` 核对。

如果模块需要更高版本的 UltiTools，加载会被拒绝。先看控制台里的原因，按[升级指南](/guide/upgrade)备份和更新框架。
