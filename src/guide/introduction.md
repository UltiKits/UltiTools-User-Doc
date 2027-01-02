---
footer: false
---

<script setup>
import ManualDiagram from '../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# 简介

想给 Minecraft Java 版服务器加菜单、聊天频道或游戏货币？先装 UltiTools，再选提供这些功能的模块。

## 什么是 UltiTools？

<ManualDiagram kind="steps" title="以游戏菜单为例，按这个顺序安装" :items="[
  ['Paper', '运行服务器，让玩家进服'],
  ['UltiTools', '作为 Paper 插件加载，管理模块、配置和数据'],
  ['模块', '装上 UltiMenu，玩家就能按权限打开菜单']
]" />

只装 UltiTools 还没有菜单。照[快速上手](/guide/quick-start)装好 UltiMenu，管理员就能在游戏里用 `/menu example` 打开示例。

![示例菜单标题里有玩家名，中间一排有四个按钮](/images/modules/gallery/quick-first-zh.webp "装好 UltiMenu 后，输入 /menu example 就能看到这四个按钮。")

## 先选你需要的功能 {#特点}

- 在[模块总览](/module/)里按用途选模块。管理员可以用游戏里的 `/upm` 打开市场，安装或更新后要重启服务器。
- 单服可先用默认的 SQLite 保存数据。要改用 JSON 或 MySQL，先看[备份和迁移](/guide/essentials/database)。提示文字默认跟随玩家的语言，支持[自定义中英文提示](/guide/essentials/language)。
- [网页面板](https://panel.ultikits.com)可以查看状态和日志。需要时再[关联服务器](/guide/essentials/account-bind)。远程执行命令和修改文件默认关闭。

## 系统要求

UltiTools 7.18.0 使用 Paper 26.3 build 258 和 Java 25。玩家用 Minecraft Java 版 26.3 进服。纯 Spigot 不受支持。旧版本和 Vault 等额外插件的要求见[兼容性](/guide/compatibility)。

## 快速链接

- 还没有服务器？从[搭建 Paper 服务器](/guide/paper-server)开始。
- 已经在用旧版？先看[升级指南](/guide/upgrade)。
- 查看[费用说明](/guide/q-a#ultitools-是免费的吗)或[源代码和问题记录](https://github.com/UltiKits)。
