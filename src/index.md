---
layout: home
tagline: 为你的 Minecraft 服务器按需添加功能
featured:
  - key: ultimail
    tab: 邮箱
    title: 游戏邮箱
    image: 1
    text: 玩家可以给离线的朋友寄信、附上物品，对方上线后就能在收件箱里领取。
  - key: ultitrade
    tab: 交易
    title: 玩家交易
    image: 1
    text: 两名玩家在同一个窗口核对彼此放入的物品，双方确认后才完成交易。
  - key: ultikits
    tab: 礼包
    title: 礼包
    image: 1
    text: 把物品配成礼包。玩家打开列表就能看到价格、领取状态和剩余冷却时间。
  - key: ultilogin
    tab: 登录
    title: 登录注册
    image: 2
    text: 在离线模式的服务器上，玩家可以用命令或图形界面注册和登录。
steps:
  - title: 下载插件
    text: 从发布页的 Assets 下载 `UltiTools-API-<版本>.jar`。
    link: 前往发布页
  - title: 放进插件目录
    text: 停服，把 JAR 放进 `plugins/`，再启动服务器。首次启动需要联网。
    link: 查看目录结构
  - title: 安装模块并重启
    text: 用 OP 权限执行上面的安装命令。重启后用 `/ul list` 确认模块已加载。
    link: 管理模块
panel: 关联服务器后，你可以在网页上查看服务器状态和日志、管理文件。执行命令和修改文件默认关闭，需要时可在配置中开启。
help: [升级指南, 故障排除, 加入社区]
---

<script setup>
import ManualHome from '../.vitepress/theme/components/home/ManualHome.vue'
</script>

<ManualHome />
