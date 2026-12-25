---
footer: false
---

# 简介

UltiTools 是一款面向 Minecraft Paper 服务器的模块化基础插件框架。

## 什么是 UltiTools？

UltiTools 最初发布于 2020 年，经过多次重构，现在是 7.x 系列。它采用 **核心 + 模块** 的架构：核心框架负责模块加载、数据存储和配置管理，所有功能（基础指令、聊天、菜单、经济等）以独立模块的形式按需安装。

## 特点

- **模块化**：15 个官方模块，按需安装，不臃肿不冗余
- **UPM 包管理器**：通过 `/upm install` 一键安装和更新模块
- **多存储后端**：支持 JSON、SQLite、MySQL 三种数据存储方式
- **云端面板**：先在控制台用 `ulticloud login` [关联服务器](/guide/essentials/account-bind)，再通过 [panel.ultikits.com](https://panel.ultikits.com) 查看状态和日志。执行命令、修改文件等操作默认关闭，要在 `config.yml` 的 `ultipanel.capabilities` 里开启
- **多语言**：内置中英文支持，可自定义语言文件
- **免费开源**：UltiTools 框架和全部官方模块免费、开源。网页面板可以免费使用，另有付费的 Pro 套餐

## 系统要求

| 项目 | 要求 |
|------|------|
| Minecraft 版本 | 26.3 |
| 服务端 | Paper 26.3 build 258（最新版 UltiTools 的指定构建） |
| Java 版本 | Java 25 |
| 可选前置 | Vault、PlaceholderAPI、LuckPerms |

纯 Spigot 不受支持。旧版本要求见[兼容性](/guide/compatibility)。

## 快速链接

- [快速上手](/guide/quick-start) — 5 分钟安装并运行
- [模块列表](/module/) — 浏览所有官方模块
- [GitHub](https://github.com/UltiKits) — 源代码和问题反馈
