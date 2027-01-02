---
layout: home
tagline: 为你的 Minecraft 服务器按需添加功能
game:
  install: 查看安装方法
  modules: 查看全部模块
  note: 框架和 手册中的 15 个活跃模块免费开源
  title: 精美的游戏界面
  intro: 在 UltiTools 的游戏内面板中，|玩家可以浏览列表、填写表单、确认选择。
  features:
    - { icon: layers, title: 统一的面板样式, text: "不同页面可以共用一套配色，自由组合卡片、按钮和表格。" }
    - { icon: check, title: 填错不用重来, text: "表单会提示哪里填错了，|已经填好的内容会保留。" }
    - { icon: dialog, title: 材质包可选, text: "玩家即使不下载面板材质包，|也能用普通对话框完成相同操作。" }
  slides:
    - { name: ultimenu-1-main, alt: "星湾群岛的旅人指南，夕阳下方有出发探险、我的家等六个图标按钮" }
    - { name: ultiremotebag-1-list, alt: "三页背包各有一条容量条，底部可购买第四页" }
    - { name: ultimail-1-inbox, alt: "收件箱列出发件人、未读标记和待领取的附件" }
    - { name: ultiessentials-3-hud, alt: "樱花林上方显示在线玩家列表，右侧列出玩家的等级和生命值" }
    - { name: ultikits-1-list, alt: "礼包列表分成两列，显示每份礼包的图标、价格或领取条件" }
    - { name: ultisocial-1-list, alt: "好友列表显示七名玩家的头像和在线状态，底部有一条待处理的好友请求" }
    - { name: ultibackup-1-timeline, alt: "背包备份按时间排列，死亡备份用黄色标出" }
cloud:
  intro: 在浏览器里管理服务器，无需额外开放端口。
  open: 打开 UltiCloud
  link: 如何关联服务器
  tap: 轻触图片查看原图
  login: 在控制台执行 `ulticloud login` 关联服务器。
  access: 默认可以查看状态、日志、玩家和文件。执行命令、修改文件和管理定时任务需
  settings: 单独开启
  schedule: 。关闭定时任务管理后，已有任务仍按时运行。
  slides:
    - { name: panel-1-overview, tab: "总览", alt: "总览显示实时日志、在线人数和服务器性能曲线" }
    - { name: panel-2-logs, tab: "日志", alt: "日志页按级别筛选控制台消息" }
    - { name: panel-3-players, tab: "玩家", alt: "在线玩家列表和最近进出记录" }
    - { name: panel-4-files, tab: "设置与文件", alt: "设置与文件页中的 UltiMail 配置表单" }
    - { name: panel-5-schedule, tab: "定时任务", alt: "定时任务列表显示下次执行时间和上次执行结果" }
safety:
  title: 数据安全
  intro: UltiTools 默认每天保存并核对数据副本。模块或插件换版后，首次读取数据前会再存一份。
  limit: 仅支持 SQLite 和 JSON。超过 1 GB 的数据不会保存副本。MySQL 请自行导出。
  restore: 查看停服后手动恢复数据的步骤
  guide: 查看 UltiBackup 指南
  slides:
    - { name: ultibackup-1-timeline, tab: "背包备份", icon: "restore", text: "安装 UltiBackup 后，玩家背包也能备份。", alt: "UltiBackup 按时间列出背包备份，死亡备份以金色标出" }
    - { name: ultibackup-3-preview, tab: "物品预览", icon: "preview", text: "用 UltiBackup 在恢复前查看物品、耐久和附魔。", alt: "UltiBackup 的背包预览中展开了钻石剑的耐久和附魔提示" }
language:
  title: 每位玩家看到自己的语言
  intro: '设为 `language: auto` 后，提示会跟随玩家的客户端语言。内置中文和英文，你也能改写提示文字。'
  guide: 设置语言和提示文字
  captions: [中文版的家列表, 英文版的家列表]
shared:
  title: 多服共享数据
  intro: 让各个子服连接同一个 MySQL 数据库，就能共用模块存到这里的数据。
  limit: 背包备份中的物品保存在本地，不能跨服恢复。
  guide: 配置多服共享
  servers: [生存服, 创造服]
  label: 生存服和创造服连接到同一个 MySQL 数据库
addons:
  title: 按需安装
  intro: 从 7.18.0 起，管理员（OP）在游戏里输入 `/upm` 打开模块市场。选好模块，点「安装」，再重启服务器。旧版本用下面的命令。
  guide: 查看模块管理指南
  slides:
    - { name: install-2-install, tab: "选择模块", note: "打开 UltiMail，点「安装 5.1.1」，等它加入待生效的变更。", alt: "模块市场的 UltiMail 详情页，右下角是「安装 5.1.1」按钮" }
    - { name: install-3-loaded, tab: "重启后", note: "再用 `/upm` 打开市场，点「待生效的变更」查看上次启动的结果。", alt: "上次启动已安装 UltiMail 5.1.1，没有等待重启的变更" }
steps:
  - title: 下载插件
    text: 从发布页的 Assets 下载 `UltiTools-API-<版本>.jar`。
    link: 前往发布页
  - title: 放进插件目录
    text: 停服，把 JAR 放进 `plugins/`，再启动服务器。首次启动需要联网。
    link: 查看目录结构
  - title: 安装模块并重启
    text: 用 OP 权限输入 `/upm`，选模块并点「安装」。重启服务器后用 `/ul list` 确认已加载。
    link: 管理模块
help: [从旧版本升级, 排查启动和配置问题, 社区与支持]
---

<script setup>
import ManualHome from '../.vitepress/theme/components/home/ManualHome.vue'
</script>

<ManualHome />
