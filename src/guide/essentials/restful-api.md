# 网页面板

UltiTools 提供了网页面板（UltiCloud），让你可以通过浏览器远程管理 Minecraft 服务器。

<script setup>
import HomeShot from '../../../.vitepress/theme/components/home/HomeShot.vue'
</script>

<HomeShot name="panel-1-overview" alt="UltiCloud 总览中的实时日志、在线人数和服务器性能曲线" />

## 访问面板

面板地址：[panel.ultikits.com](https://panel.ultikits.com)

## 连接服务器

::: warning
关联后，服务器会向面板发送一些数据，其中错误报告和每小时统计即使没有人在看面板也会发送。关联之前，请先查看[关联后会发送哪些数据](./account-bind#关联后会发送哪些数据)，关掉不需要的开关。

**关联前先检查文件读取权限。** 只要 `file-read` 开着，关闭 `logs` 后仍能通过文件管理读取 `logs/latest.log`。其他插件的配置里也可能有密码。用不到就关掉文件读取。
:::

要将你的 Minecraft 服务器连接到面板，请在**服务器控制台**执行（不是游戏内）：

```text
ulticloud login
```

控制台会显示一个网址和一个设备码，还有一个可以直接打开的链接，设备码 10 分钟后过期。在浏览器中打开，登录 UltiKits 账号并批准关联。如果不是你自己发起的请求，请取消。

解除关联、重新连接和凭据泄露的处理，详见 [账号绑定](/guide/essentials/account-bind)。

回到控制台输入 `ulticloud status`。连接成功后，在面板打开这台服务器，把总览里的在线人数和控制台 `list` 的结果对照一下。看不到人数时先查 `monitoring` 是否开启。

## 功能与开关

下面的开关都在 `plugins/UltiTools/config.yml` 的 `ultipanel.capabilities` 下。远程执行命令、修改和删除文件默认关闭。**撤销待生效的模块变更没有单独的开关**，关闭 `commands` 后仍可撤销。

| 功能 | 开关 | 默认 |
|------|------|------|
| 查看控制台日志 | `logs` | 开 |
| 查看服务器状态和图表、在线玩家、插件和世界列表 | `monitoring` | 开 |
| 查看玩家进出记录 | `player-events` | 开 |
| 查看文件和模块配置 | `file-read` | 开 |
| 修改文件和模块配置 | `file-write` | **关** |
| 删除文件（不能远程删除目录） | `file-delete` | **关** |
| 执行服务器命令 | `commands` | **关** |
| 查看和修改 `server.properties` 中允许的设置 | `server-properties` | **关** |
| 关闭和重启服务器 | `power-actions` | **关** |
| 踢出玩家、修改游戏模式、传送玩家 | `player-actions` | **关** |
| 封禁或解封玩家（查看封禁名单由 `monitoring` 控制） | `player-bans` | **关** |
| 修改世界的游戏规则、难度、PvP、时间和天气，保存世界 | `world-settings` | **关** |
| 新建、修改、删除和手动运行定时任务（关闭后，已有任务仍按时运行） | `schedule` | **关** |

要打开一项功能，把对应的开关设为 `true`，再执行不带模块名的 `/ul reload` 或重启服务器。例如，找到已有的 `file-write`，改成下面的值就能允许面板编辑。保留同一节里的其他设置。

```yaml
ultipanel:
  capabilities:
    file-write: true
```

请注意：

- 即使打开了 `commands`，`ultipanel.commands.blocklist` 中的命令仍然不能从面板执行。修改这个列表后要重启服务器。
- 面板不能安装、更新或卸载模块，只能查看已安装的插件，以及撤销等待重启生效的模块变更。安装和更新请使用 [`/upm` 命令](/guide/essentials/module)。
- 状态、日志、图表和玩家进出需要服务器上的 UltiTools 为 7.9.0 或更新版本。

在「定时任务」里可以核对上次执行结果和下次运行时间。需要在游戏里停掉全部任务时，见[在游戏里查看定时任务](./module#schedule)。

<HomeShot name="panel-5-schedule" alt="「村庄集市」公告每天执行，列表显示上次执行结果和下次运行时间" />

## 修改模块配置

1. 先备份原文件，确认 `file-read` 已打开。在 `config.yml` 中把 `ultipanel.capabilities.file-write` 设为 `true`，执行 `/ul reload`。只查看不修改的话，可以跳过这一步。
2. 在面板打开这台服务器，从左栏服务器名下选择“设置与文件”，再点“结构化配置”。如果看不到面板列表，点页面上方的“服务器名 · 面板名”展开。
3. 选择模块和配置文件，修改后保存。
4. 重新打开文件核对保存的值，按[配置说明](./config#重载配置)重载或重启，再试对应功能。要撤销就恢复备份，按同样方式让它生效。只是临时开放写入的话，改完把开关关回去，再执行 `/ul reload`。

<HomeShot name="panel-4-files" alt="设置与文件里的 UltiMail 配置表单，可核对附件上限和登录提醒" />

服务器必须在线。表单没列出的设置，可以到同一页的“文件管理”找原文件。文件受保护或不在允许访问的目录里时，到服务器本地修改。

## 网络要求

服务器需要能够访问外部网络（出站连接）。面板通过 WebSocket 连接，不需要额外开放端口。如果防火墙限制出站连接，请放行到 `api.ultikits.com` 的 443 端口。
