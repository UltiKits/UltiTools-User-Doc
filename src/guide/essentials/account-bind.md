<script setup>
import HomeShot from '../../../.vitepress/theme/components/home/HomeShot.vue'
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# 账号绑定

UltiKits 账号用于将你的 Minecraft 服务器连接到网页面板。用 `/upm` 安装和更新模块不需要账号，也不需要关联。

## 注册账号

访问 [panel.ultikits.com](https://panel.ultikits.com)，点击右上角的“注册”，创建你的 UltiKits 账号。用手机时，先打开左上角的菜单，再点“注册”。

## 绑定服务器

::: warning
关联后，服务器会向面板发送一些数据，其中错误报告和每小时统计即使没有人在看面板也会发送。不想发送的，请在关联之前先到 `config.yml` 关掉对应的开关，见[关联后会发送哪些数据](#关联后会发送哪些数据)。
:::

<ManualDiagram kind="steps" title="关联自己的服务器" :items="[
  ['服务器控制台', '申请设备码'],
  ['浏览器', '核对并批准'],
  ['回到控制台', '查看关联状态']
]" />

1. 在**服务器控制台**执行（不是游戏内）：

   ```text
   ulticloud login
   ```

2. 控制台会显示一个网址和一个设备码，还有一个可以直接打开的链接。在浏览器中打开其中一个，设备码 10 分钟后过期。
3. 登录 UltiKits 账号，确认后批准关联。
4. 回到同一台服务器的控制台，输入 `ulticloud status`，分别核对是否已关联、是否已连接。已关联但没连上时，输入 `ulticloud reconnect` 后再查一次。批准前设备码过期，就重新执行 `ulticloud login`。

如果你没有执行过这个命令却看到关联请求，请不要批准，直接取消。

看到以下回复时，服务器还没有绑定。请确认你批准了这台服的设备码。

```text
UltiCloud：尚未绑定
使用 /ulticloud login 绑定此服务器。
```

免费账号最多可以有 3 台已激活的服务器。更多服务器也能关联，但处于未激活状态，不能使用面板功能。

凭据保存在服务器根目录下的 `.ultikits/credentials.json`；请勿手动修改或分享该文件，也不要将账号密码填入 `config.yml`。

## 管理关联

以下命令都在服务器控制台执行：

| 命令 | 说明 |
|------|------|
| `ulticloud login` | 关联服务器 |
| `ulticloud login <代码>` | 用面板给出的代码重新接回服务器 |
| `ulticloud status` | 查看关联和连接状态 |
| `ulticloud reconnect` | 立即重试连接 |
| `ulticloud logout` | 解除关联 |

**解绑或撤销前**，需要保留近期记录的，请先把 `.ultikits/history/` 备份到私密位置。即使之后接回同一台服务器，UltiTools 收到凭据失效通知时也会清除本地历史。接回命令只可使用一次，请在面板显示的期限内执行，别外传。它需要 UltiTools 6.4.0 或更新版本。

**解除关联时连不上 UltiCloud**：`ulticloud logout` 只会删除本地凭据，云端的凭据可能仍然有效。请到面板打开这台服务器，在“设置与文件”的“访问凭据”中点“撤销凭据”。

**`credentials.json` 泄露了**：在同一个位置点“撤销并重新配对”，再把面板给出的命令（`ulticloud login <代码>`）复制到服务器控制台执行。服务器的名称和设置会保留，但 `.ultikits/history` 里最近的日志、玩家进出和性能记录会被删除，面板上也就看不到了。需要查这些记录的话，请在点击之前先复制这个目录。`logs/` 下的服务器日志不受影响。

## 绑定后可以做什么？

绑定后可以通过 [panel.ultikits.com](https://panel.ultikits.com) 远程查看和管理服务器。各项功能和对应的开关见[网页面板](/guide/essentials/restful-api)。

<HomeShot name="panel-3-players" alt="关联后在面板查看在线玩家和最近的进出记录" />

## 关联后会发送哪些数据

下面的开关都在 `plugins/UltiTools/config.yml` 的 `ultipanel` 下，设为 `false` 即可关闭。修改后执行不带模块名的 `/ul reload` 或重启服务器。

| 数据 | 什么时候发送 | 开关 | 默认 |
|------|--------------|------|------|
| 控制台日志 | 有人在面板查看，或查询历史时 | `capabilities.logs` | 开 |
| 服务器状态；在线玩家的名字、UUID、所在世界、生命值、游戏模式、是否 OP；插件和世界列表 | 有人在面板查看或刷新时 | `capabilities.monitoring` | 开 |
| 玩家进出（名字、UUID） | 有人在面板查看，或查询历史时 | `capabilities.player-events` | 开 |
| 玩家执行的命令名（这类事件不含参数） | 按需传输时，有人查看玩家事件才实时发送 | `capabilities.player-events` | 开 |
| 错误报告（错误类型、报错文字、堆栈、模块名、玩家名） | 出错后按上报设置发送，没有人看也会发 | `logging.error-reporting.enabled` | 开 |
| 每小时统计（运行时长、最高在线人数、玩家总在线时长） | 每小时一次，没有人看也会发 | `capabilities.monitoring` | 开 |
| UltiTools 版本和根据服务器简介（MOTD）生成的建议名称 | 执行 `ulticloud login` 时，早于你批准关联 | 无 | — |

<HomeShot name="panel-2-logs" alt="面板日志里勾选了命令分类，可以看到已执行的 list 命令" />

还需要留意：

- **日志可能含有个人信息**：视服务器和插件的日志设置而定，控制台日志可能包含玩家 IP 地址、聊天消息或命令参数。UltiTools 会遮蔽已登记为敏感命令的参数，其他内容不会遮蔽。
- **面板可以读取文件**：`capabilities.file-read` 默认开启，你可以在面板打开 `plugins/` 和 `logs/` 下的文本文件，包括其他插件的配置，里面可能有密码或令牌。只要它开着，即使关闭了 `logs`，面板仍能打开 `logs/latest.log`。不需要时请设为 `false`。
- **没有上传不等于以后看不到**：服务器会在自己的磁盘上（`.ultikits/history`）保留最近的日志、玩家进出和统计，之后可以在面板查询。它受同一组开关控制，解除关联或凭据被撤销后删除。

### 与关联无关的数据

不论是否关联，服务器还会发送：

- 每次启动时，把已安装模块的标识发给 UltiCloud，用来检查更新。
- bStats 匿名统计。要关闭，请把 `plugins/bStats/config.yml` 中的 `enabled` 设为 `false`。

## 更换邮箱

1. 登录面板，点头像，打开“账号”。
2. 在“资料”或“安全”里，点邮箱旁的“修改”，填写新邮箱，再点“发送验证码”。
3. 填写新邮箱收到的验证码，再输入当前密码。账号没有设置密码、原邮箱已经验证的，改为填写原邮箱收到的另一组验证码。
4. 点“确认修改”。

收不到原邮箱的验证码，或忘记了当前密码，请点对话框里的“无法验证？联系客服”。
