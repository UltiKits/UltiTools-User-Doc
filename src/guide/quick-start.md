---
footer: false
---

<script setup>
import ManualDiagram from '../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# 快速上手

第一次开服？先装 UltiTools，再装一个提供具体功能的模块。这里选 UltiMenu。装好后，你能在游戏里打开一个有四个按钮的菜单。

<ManualDiagram kind="steps" title="从空文件夹到第一个菜单" :items="[
  ['搭好服务器', '启动 Paper，再停服'],
  ['装 UltiTools', '放入插件包，开服'],
  ['装 UltiMenu', '提交安装请求，重启'],
  ['试用菜单', '进服打开示例']
]" />

## 前置条件

- 从空文件夹开始，照[搭建 Paper 服务器](/guide/paper-server)装 Java 25 和 **Paper 26.3 build 258**。第一次启动时阅读并接受许可协议后再继续。看到 `Done` 后，在控制台输入 `stop`，等服务器完全关闭。
- 已有服务器也要核对这两个版本。UltiTools 7.18.0 支持这套组合，别直接选下载页上更新的构建。纯 Spigot 不受支持。已有旧版 UltiTools 请看[升级指南](/guide/upgrade)。
- 首次装插件要联网。进服请用 Minecraft Java 版 26.3 客户端。下面带 `/` 的命令由游戏管理员（OP）在聊天栏输入。在服务器控制台输入时去掉开头的 `/`。

## 安装步骤

### 1. 下载 UltiTools

在 [UltiTools 7.18.0 发布页](https://github.com/UltiKits/UltiTools-Reborn/releases/tag/v7.18.0)的 **Assets** 里下载 `UltiTools-API-7.18.0.jar`。跳过带 `sources`、`javadoc` 或 `testkit` 的开发用文件。

### 2. 安装插件

1. 停服后，把下载的 JAR 放入服务器的 `plugins/` 文件夹。保留原文件名，不用解压。
2. 启动服务器。Paper 会下载所需的库。如果控制台报 `Error resolving libraries`，检查服务器网络，修好后重新启动。
3. 在控制台输入 `version UltiTools`，确认显示 `UltiTools version 7.18.0`。再检查是否生成了 `plugins/UltiTools/config.yml` 和空的 `plugins/UltiTools/plugins/`。

想让示例菜单用中文？**在第一次加载 UltiMenu 之前**，把上面文件里的 `fallback-language` 改成 `"zh"`。默认值 `"auto"` 在使用 UTC 时区的服务器上可能会生成英文示例。之后改语言不会改写已有菜单。

### 3. 安装功能模块

1. 进服输入 `/upm install UltiMenu`。等收到回复，再输入 `/upm pending`。清单里应有一项安装请求，模块名显示为 **UltiTools-Menu**。
2. **完整重启服务器**。重启后重新进服，输入 `/upm pending` 看安装结果，再输入 `/ul list`。看到 `UltiTools-Menu` 和版本号才说明加载成功。
3. 在游戏里输入 `/menu example`。把鼠标移到左边的书上，看看欢迎语里有没有你的玩家名。

<div class="module-gallery">

![清单中有一项等待重启的 UltiTools-Menu 安装请求](/images/modules/gallery/quick-start-queue-zh.webp "重启前，/upm pending 显示等待安装。")

![上次启动已安装 UltiTools-Menu，清单为空，末行列出模块名和版本](/images/modules/gallery/quick-loaded-zh.webp "重启后，/ul list 列出已加载的模块。版本号可能更新。")

![以玩家名为标题的箱子菜单，中间一排有书、知识之书、糖和书与笔](/images/modules/gallery/quick-first-zh.webp "打开示例菜单，看到四个按钮就可以开始用了。")

</div>

**没有安装请求？** 先看命令回复。也可以在游戏里输入 `/upm` 打开模块市场。想手动安装，先确认没有待生效的安装请求，再按 [UltiMenu 手动安装步骤](/module/ultimenu#方式二-手动安装)放好 JAR。两种方法选一种。

**能打开示例，其他玩家却打不开？** 普通玩家需要[菜单使用权限](/module/ultimenu#给普通玩家授权)。

### 4. 基本配置

单服可以先用默认设置。需要调整时，编辑 `plugins/UltiTools/config.yml` 里已有的键。

| 设置 | 默认值 | 修改后 |
|---|---|---|
| `language` | `auto`，跟随玩家客户端 | 统一语言可填 `zh` 或 `en`，执行 `/ul reload` |
| `fallback-language` | `auto`，决定控制台和缺少翻译时使用的语言 | 可填 `zh` 或 `en`，执行 `/ul reload` |
| `datasource.type` | `sqlite`，数据保存在本服 | 切换前先备份，修改后重启 |

::: danger 切换存储不会搬走原来的数据
要用 MySQL，先看[数据库配置和迁移步骤](/guide/essentials/database)。除了选择 `mysql`，还要开启 `mysql.enable` 并配置连接。重启后确认控制台显示 `数据存储方式：mysql` 或 `Data Storage Method: mysql`。

连接失败时，UltiTools 默认拒绝启动，**服务器却可能仍在运行，连登录保护也会失效**。旧版或允许回退时还可能改写到本地 JSON。先阻止玩家进服，按[存储故障处理步骤](/guide/essentials/database#store-unusable)修好并核对模块，再开放服务器。
:::

## 常用命令

| 管理员命令 | 用途 |
|---|---|
| `/upm list 1` | 在聊天栏或控制台看模块目录第一页 |
| `/upm pending` | 查看等待重启的变更和上次启动的结果 |
| `/ul list` | 核对已加载的模块名和版本 |
| `/ul reload` | 重读配置和消息。更换 JAR 必须重启 |
| `/ul reload UltiTools-Menu` | 按加载名重读模块设置。改菜单内容用 `/menu reload` |

## 下一步

- [自己做一个菜单](/module/ultimenu#快速开始)
- [查找模块、安装名和更新方法](/guide/essentials/module)
- [查看目录结构](/guide/essentials/directory-structure)和[配置选项](/guide/essentials/config)
