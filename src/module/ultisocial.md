# UltiSocial - 好友系统

UltiSocial 是一个基于 UltiTools-API 的好友系统插件模块，提供完整的好友管理、私聊、传送和黑名单功能。

::: warning 从旧版本升级？
先看[升级](#升级)。升级前要先停服并备份。
:::

## 功能概述

UltiSocial 为你的服务器添加一套完整的社交系统。玩家可以互相发送好友请求，成为好友后可以查看对方的在线状态、传送到对方身边、发送私聊消息，还能把不想打交道的玩家加入黑名单。

好友关系是双向的：A 添加 B 后，B 的好友列表里也会有 A。好友请求有超时机制，超时后自动失效。如果双方同时向对方发送请求，系统会自动匹配并建立好友关系。

插件提供美观的 GUI 界面来管理好友列表和黑名单，支持分页浏览。好友列表中会显示在线状态、所在世界、游戏模式等信息，还支持收藏功能把常联系的好友排在前面。

黑名单功能是双向屏蔽的：一旦拉黑对方，双方都无法向对方发送好友请求、传送到对方或给对方发私聊。拉黑操作会自动解除已有的好友关系，并取消双方之间待处理的好友请求。

所有数据（好友关系、黑名单）都通过 UltiTools-API 的数据层自动持久化到 JSON、SQLite 或 MySQL，无需额外配置。

## 安装

### 前置依赖

- **UltiTools** [最新版](https://github.com/UltiKits/UltiTools-Reborn/releases/latest)。UltiSocial 4.x 需要 7.8.0 或更高版本
- Paper 26.3 build 258 和 Java 25

### 安装方式一：通过 UPM 安装

在服务器控制台或游戏内执行：

```
/upm install UltiSocial
```

UPM 会选择与当前 UltiTools 兼容的最新版本。命令执行后需要重启服务器，模块才会加载。

### 安装方式二：手动安装

1. 从 [UltiSocial 发布页](https://github.com/UltiKits/UltiSocial/releases/latest)下载最新版 JAR
2. 将 JAR 文件放入服务器的 `plugins/UltiTools/plugins/` 目录；如果目录里有旧版 UltiSocial 的 JAR，先把它移走
3. 重启服务器
4. 编辑配置文件 `plugins/UltiTools/pluginConfig/UltiSocial/config/social.yml`

## 快速开始

命令权限 `ultisocial.use` 默认只有 OP 拥有，请用[下文的 LuckPerms 命令](#_3-权限怎么设置)授予普通玩家。

授权后，玩家就可以在游戏中使用好友系统了。下面是一个典型的使用流程：

1. 玩家 A 想和玩家 B 成为好友，执行 `/friend add B`
2. 玩家 B 收到提示消息，执行 `/friend accept A` 接受请求
3. 双方成为好友，可以看到对方的在线状态
4. 玩家 A 想传送到 B 身边，执行 `/friend tp B`
5. 玩家 A 想给 B 发私聊，执行 `/friend msg B 你好!`
6. 执行 `/friend` 打开好友列表 GUI 界面，可以直接点击操作

## 命令

| 命令 | 说明 |
|------|------|
| `/friend` | 打开好友列表 GUI |
| `/friend list` | 文字列出所有好友（含在线状态和收藏标记） |
| `/friend add <玩家>` | 向在线玩家发送好友请求 |
| `/friend accept <玩家>` | 接受来自某玩家的好友请求 |
| `/friend deny <玩家>` | 拒绝来自某玩家的好友请求 |
| `/friend remove <玩家>` | 删除好友（双向解除） |
| `/friend requests` | 查看所有待处理的好友请求 |
| `/friend tp <好友>` | 传送到在线好友的位置 |
| `/friend msg <好友> <消息>` | 向在线好友发送私聊消息 |
| `/friend block <玩家>` | 将玩家加入黑名单 |
| `/friend unblock <玩家>` | 将玩家从黑名单移除 |
| `/friend blocklist` | 打开黑名单管理 GUI |
| `/friend help` | 显示帮助信息 |

例如 `/friend add Steve`、`/friend msg Steve 你好!`。

所有命令仅限玩家执行（不支持控制台）。

`remove`、`tp`、`msg` 和 `unblock` 按好友或黑名单里**保存的名字**查找玩家：

- 对方改名后再次进服，保存的名字就会更新，命令、Tab 补全和菜单都改用新名字，等待处理的好友请求也一样。在此之前仍显示旧名字，命令也要用旧名字。
- 多台服务器共用一个数据库时，对方进入其中任何一台都会更新。其他服务器上的 `/friend list`、Tab 补全和菜单可能暂时仍显示旧名字，你重新进服后就会更新。
- 有两条记录名字相同时，命令不执行任何操作，并提示“有多名玩家匹配”。请在菜单中选择正确的玩家。

命令别名：`/friends`、`/f`（例如 `/f add Steve` 等价于 `/friend add Steve`）

### 权限节点

| 权限 | 说明 | 默认 |
|------|------|------|
| `ultisocial.use` | 使用 `/friend` 的所有功能 | OP（需授权普通玩家） |
| `ultisocial.notify.world` | 接收和触发好友进入世界通知。设为拒绝后，该玩家收不到通知，进入世界时也不会通知好友 | 未设置时允许 |

所有子命令（add、remove、tp、msg、block 等）共享同一个权限节点 `ultisocial.use`。

## 配置文件

配置文件位置：`plugins/UltiTools/pluginConfig/UltiSocial/config/social.yml`

```yaml
# 每位玩家最多拥有的好友数量
# 范围：1-500
max_friends: 50

# 好友请求超时时间（单位：秒）
# 超过此时间未处理的请求自动失效
# 范围：10-3600
request_timeout: 60

# 通知设置
notifications:
  # 好友上线时是否通知你
  friend_online: true

  # 好友下线时是否通知你
  friend_offline: true

  # 好友进入你所在的世界时是否通知你
  friend_world_change:
    enabled: false

    # 同一玩家两次通知的最短间隔（单位：秒）
    # 范围：0-3600（0 表示不限制）
    cooldown: 30

# 好友传送设置
tp_to_friend:
  # 是否启用好友传送功能
  enabled: true

  # 传送冷却时间（单位：秒）
  # 范围：0-3600（0 表示无冷却）
  cooldown: 30

# 好友列表 GUI 标题
# {COUNT} = 当前好友数，{MAX} = 最大好友数
# 支持 & 颜色代码
gui_title: "&6好友列表 &7({COUNT}/{MAX})"

# 消息模板
# {PLAYER} 会被替换为对应的玩家名
# 支持 & 颜色代码
messages:
  # 成为好友时双方收到的消息
  friend_added: "&a你和 {PLAYER} 成为了好友！"

  # 删除好友时你收到的消息
  friend_removed: "&c你已删除好友 {PLAYER}"

  # 好友上线通知
  friend_online: "&a你的好友 {PLAYER} 上线了！"

  # 好友下线通知
  friend_offline: "&7你的好友 {PLAYER} 下线了"

  # 好友请求已发送
  request_sent: "&a已向 {PLAYER} 发送好友请求！"

  # 收到好友请求
  request_received: "&e{PLAYER} 想和你成为好友！输入 /friend accept {PLAYER} 接受"

  # 拒绝好友请求
  request_denied: "&c已拒绝 {PLAYER} 的好友请求"

  # 好友数量已达上限
  max_friends_reached: "&c你的好友数量已达上限！"

  # 已经是好友
  already_friends: "&c你已经和 {PLAYER} 是好友了！"

  # 黑名单阻止（双向屏蔽提示）
  blocked: "&c无法与 {PLAYER} 进行好友操作，因为存在黑名单关系"

```

新文件中的标题和消息默认值总是中文。没有改过时，英文玩家看到的是对应的英文，见[自定义消息](#自定义消息)。

::: warning 超出范围或留空的后果
启动时，只要有一个值超出范围，或有一条消息留空，整个模块都不会加载，`/friend` 命令也不存在；控制台会指出是哪个键。重载时，只要有一个这样的值，这次重载就会失败，文件里的其他修改也不生效，继续使用原来的设置；改正后再重载一次。

想关闭上下线提示，请把 `notifications.friend_online`、`notifications.friend_offline` 设为 `false`，不要清空消息。
:::

### 好友进入世界通知

默认关闭。把 `notifications.friend_world_change.enabled` 设为 `true` 并执行 `/ul reload UltiSocial` 后，玩家切换世界时，已经在目标世界里的好友会收到通知。玩家登录进服不触发，任何一方拉黑了对方也不通知。

想让某个玩家不参与，拒绝他的 `ultisocial.notify.world` 权限：

```
/lp user Steve permission set ultisocial.notify.world false
```

### 配置项速查

| 键 | 类型 | 默认值 | 约束 |
|---|---|---|---|
| `max_friends` | number | `50` | 1–500 |
| `request_timeout` | number | `60` | 10–3600 s |
| `notifications.friend_online` | bool | `true` | 开启/关闭 |
| `notifications.friend_offline` | bool | `true` | 开启/关闭 |
| `notifications.friend_world_change.enabled` | bool | `false` | 开启/关闭 |
| `notifications.friend_world_change.cooldown` | number | `30` | 0–3600 s |
| `tp_to_friend.enabled` | bool | `true` | 开启/关闭 |
| `tp_to_friend.cooldown` | number | `30` | 0–3600 s |
| `gui_title` | text | `"&6好友列表 &7({COUNT}/{MAX})"` | 非空文本 |
| `messages.friend_added` | text | `"&a你和 {PLAYER} 成为了好友！"` | 非空文本 |
| `messages.friend_removed` | text | `"&c你已删除好友 {PLAYER}"` | 非空文本 |
| `messages.friend_online` | text | `"&a你的好友 {PLAYER} 上线了！"` | 非空文本 |
| `messages.friend_offline` | text | `"&7你的好友 {PLAYER} 下线了"` | 非空文本 |
| `messages.request_sent` | text | `"&a已向 {PLAYER} 发送好友请求！"` | 非空文本 |
| `messages.request_received` | text | `"&e{PLAYER} 想和你成为好友！输入 /friend accept {PLAYER} 接受"` | 非空文本 |
| `messages.request_denied` | text | `"&c已拒绝 {PLAYER} 的好友请求"` | 非空文本 |
| `messages.max_friends_reached` | text | `"&c你的好友数量已达上限！"` | 非空文本 |
| `messages.already_friends` | text | `"&c你已经和 {PLAYER} 是好友了！"` | 非空文本 |
| `messages.blocked` | text | `"&c无法与 {PLAYER} 进行好友操作，因为存在黑名单关系"` | 非空文本 |

### 自定义消息

消息分两部分，修改的位置不同：

- **好友列表标题和十条 `messages.*` 消息**：直接修改 `config/social.yml`，使用 `&` 颜色代码。没有改过的内置文字按每位玩家的语言显示，文件内容不会被改写；改过的文字对所有玩家都一样。
- **其他消息**（例如拉黑和解除拉黑的回复、菜单按钮、好友进入世界通知）：创建 `plugins/UltiTools/pluginConfig/UltiSocial/messages/zh.yml`，只写要改的条目，使用 MiniMessage 标签和 `<player>` 这样的占位符。例如：

```yaml
social.player.blocked: "<red>你已拉黑 <player>"
```

保存后执行 `/ul reload UltiSocial`。通用做法见[自定义语言与国际化](/guide/essentials/language)，旧文字与新键名的对照见[迁移说明](https://github.com/UltiKits/UltiSocial/blob/master/docs/migration-6x-to-7x.md)。

UltiTools 7.x 不再读取 `lang/` 文件夹，旧的修改需要手工抄过来。也不要再设置 `language: zh-myserver`，它只会让所有玩家固定看到内置中文。

### 重载与卸载

修改配置后执行 `/ul reload UltiSocial` 会重新读取文件，`tp_to_friend.enabled` 等设置对下一条命令生效，不必重启。

`/upm uninstall UltiSocial` 在**下次重启时**才生效，重启前 `/friend` 仍可使用。重启前想撤销，执行 `/upm revoke UltiSocial`。

## GUI 界面说明

### 好友列表 GUI

执行 `/friend` 打开。54 格界面，上方 45 格显示好友头像，底部 9 格为导航栏。

每位好友显示为一个玩家头颅物品：
- 绿色名字 = 在线，灰色名字 = 离线。其他插件对你隐藏的好友显示为离线，见[对你隐藏的好友](#hidden-friends)；[有拉黑关系的好友](#blocked-friends)也显示为离线
- 金色星号标记 = 收藏的好友
- 如果设置了备注，会显示"备注名 (原名)"格式
- 在线好友还会显示所在世界和游戏模式

![好友列表，一共四位好友，每个头颅是一位。鼠标停在在线好友 Mia 上，名字是绿色，说明里写着所在世界、游戏模式、添加时间，以及传送、私聊、收藏、删除各用哪个键。](/images/modules/ultisocial-friends-online-zh.webp "UltiSocial 4.0.4：好友在线时名字是绿色，左键点击就能传送过去。")

鼠标操作：
- **左键点击**（在线好友）：传送到好友身边
- **右键点击**（在线好友）：提示使用私聊命令
- **右键点击**（离线好友）：关闭菜单并提示对方不在线，不会删除好友
- **左键**或**右键点击**[有拉黑关系的好友](#blocked-friends)：关闭菜单并回复 `messages.blocked` 这条提示
- **Shift + 左键**：收藏 / 取消收藏好友
- **Shift + 右键**：删除好友，在线和离线都可以

![同一个好友列表，鼠标停在离线好友 Alex 上。名字是灰色，前面有一颗星，表示已收藏；说明里写着离线，没有传送这一项。](/images/modules/ultisocial-friends-offline-zh.webp "UltiSocial 4.0.4：好友离线时名字是灰色。带星号的是收藏的好友，排在最前面。")

底部导航栏：
- 左下角箭头：上一页
- 右下角箭头：下一页
- 第 47 格的书本：有待处理请求时显示数量，点击后关闭菜单并在聊天栏显示请求；没有请求时是玻璃板，点击没有反应。中间第 49 格为页码

### 对你隐藏的好友 {#hidden-friends}

其他插件对你隐藏了某位好友时，这位好友在你这里按离线显示和处理，包括好友列表、菜单、传送、私聊、好友请求、Tab 补全和上下线通知。这不只是隐身插件，也包括让玩家隐藏他人的插件，例如大厅里的“隐藏其他玩家”。不再对你隐藏后，会恢复显示为在线。看得见这位好友的玩家不受影响。

服主请注意：如果玩家隐身进服时好友仍收到上线通知，请把负责隐藏的插件设置为在进服时隐藏，而不是进服之后。

### 有拉黑关系的好友 {#blocked-friends}

拉黑好友时，会当场解除好友关系。解除拉黑不会恢复好友关系，需要重新加好友，收藏也要重新设置。

如果好友关系和拉黑记录同时保存着，两人之间按下面的规则处理。无论是谁拉黑了对方，效果都一样。

- 双方都不能传送到对方那里，也不能给对方发私聊。
- `/friend tp`、`/friend msg` 以及好友菜单中的左键、右键点击，都回复 `messages.blocked` 这条提示，不论对方是否在线。点击时还会关闭菜单。如果好友传送功能已关闭，`/friend tp` 会提示功能已禁用。
- 这位好友仍留在 `/friend list` 和好友菜单里，显示为离线。双方都不会收到对方的上下线通知。`/friend tp`、`msg` 的 Tab 补全不列出这位好友，`/friend remove` 仍会列出。
- 双方的黑名单里都没有对方之后，两人之间一切恢复正常。如果互相拉黑了，需要双方都解除。
- 想彻底解除好友关系，可以用 `/friend remove`，或在好友菜单中 Shift+右键点击。拉黑对方的一方也可以再执行一次 `/friend block`。

### 菜单与收藏

请求按钮在第 47 格（从 0 编号），不是中间页码书本；点击后关闭菜单，在聊天栏显示 `/friend requests` 的结果。没有待处理请求时，这一格显示为玻璃板，点击它没有反应。菜单打开期间最后一个请求过期或已处理时，点击按钮不会关闭菜单，按钮会变成玻璃板。250 毫秒内重复左键点击同一个图标，第二次会被忽略。备注仅显示已有数据，本模块没有设置备注的命令或菜单。

收藏星标在存储失败或好友行已被其他服删除时，控制台会记录“更新好友数据失败”，玩家仍可能看到“已更新好友收藏状态！”。以刷新后看到的结果为准。拉黑好友时会另外提示“（已自动解除好友关系）”，对方在线与离线都一样。

### 黑名单管理 GUI

执行 `/friend blocklist` 打开。显示所有被拉黑的玩家。

每位被拉黑的玩家显示为红色 X 标记的头颅：
- 显示拉黑时间
- 如果记录里有拉黑原因也会显示。本模块的命令和菜单都不能填写原因，所以通常看不到

鼠标操作：
- **左键点击**：解除拉黑

![黑名单界面，里面有一名玩家 Griefer。鼠标停在头颅上，名字前有红色的叉，说明里写着拉黑时间，左键点击可以解除拉黑。下方的书用来返回好友列表。](/images/modules/ultisocial-blocklist-zh.webp "UltiSocial 4.0.4：用 /friend blocklist 打开的黑名单，左键点击头颅解除拉黑。")

底部导航栏有"返回好友列表"按钮，点击可以切换到好友列表界面。

## 使用教程

### 场景一：添加好友的完整流程

假设你想和一个叫 Alex 的玩家成为好友：

1. 确认 Alex 在线，执行 `/friend add Alex`
2. Alex 会收到消息提示，告诉他你想成为好友
3. Alex 可以执行 `/friend accept 你的名字` 接受，或者 `/friend deny 你的名字` 拒绝
4. 如果 Alex 在 60 秒（默认超时时间）内没有回应，请求自动失效。对方拒绝或请求过期时，你都不会收到通知
5. 接受后，双方都会收到"你和 XX 成为了好友！"的消息。接受时会检查双方的好友数量，任何一方达到上限都不能成为好友

小技巧：如果你向 Alex 发了请求，同时 Alex 也向你发了请求，系统会自动匹配，直接建立好友关系。

### 场景二：使用好友传送

当你想找好友一起玩的时候：

1. 执行 `/friend tp Alex`
2. 如果传送功能已启用且 Alex 在线，你会直接传送到 Alex 的位置
3. 传送后会进入冷却时间（默认 30 秒），冷却期间无法再次传送。传送被其他插件取消时不进入冷却，可以马上重试
4. 也可以在好友列表 GUI 中直接左键点击在线好友的头像来传送。如果对方已下线，会提示不在线，菜单保持打开；如果已不是好友，或双方之间有拉黑关系，菜单会关闭并提示原因

如果管理员关闭了传送功能（`tp_to_friend.enabled: false`），使用传送命令会收到"传送到好友功能已禁用"的提示。

### 场景三：好友私聊

好友之间可以发送只有对方能看到的私聊消息：

1. 执行 `/friend msg Alex 今晚一起挖矿吗？`
2. Alex 会收到紫色的 `[私聊]` 前缀消息
3. 你也会看到发送确认
4. 只有好友才能互相发送私聊，非好友玩家无法发送

### 场景四：管理黑名单

如果有人骚扰你，可以把他拉黑：

1. 执行 `/friend block Griefer`（可以对在线玩家使用；离线玩家必须曾经进过本服）。服务器没有缓存这个名字时，会在后台查询，稍后才回复；查完之前你自己下线，就不会拉黑
2. 如果 Griefer 之前是你的好友，好友关系会自动解除；双方之间待处理的好友请求也会取消
3. 拉黑后，Griefer 无法向你发送好友请求、传送到你身边或给你发私聊，你对 Griefer 也一样（双向屏蔽）
4. 执行 `/friend blocklist` 打开黑名单界面查看和管理
5. 想解除拉黑时，执行 `/friend unblock Griefer`

### 场景五：收藏好友

如果你经常和某些好友一起玩，可以把他们收藏，收藏的好友会排在好友列表最前面：

1. 执行 `/friend` 打开好友列表 GUI
2. 按住 Shift 键，左键点击想收藏的好友头像
3. 头像名字前会出现金色星号标记
4. 再次 Shift + 左键可以取消收藏

## 常见问题

### 1. 安装后不生效怎么办？

确认以下几点：
- UltiTools 版本是否为 7.8.0 或更高，服务端是否为 Paper 26.3 build 258 和 Java 25
- JAR 文件是否放在 `plugins/UltiTools/plugins/` 目录下（注意不是 `plugins/` 根目录）
- 是否重启了服务器（首次安装需要重启）
- 检查控制台是否有报错信息。`config/social.yml` 中的值超出范围或留空也会让模块不加载

### 2. 改了配置文件没效果？

保存配置文件后需要使用 `/ul reload UltiSocial` 或重启服务器来重新加载配置。注意检查 YAML 格式是否正确，缩进必须使用空格而不是 Tab。重载时如果有值超出范围或留空，控制台会报错，整次重载失败，文件里的其他修改也不生效。

### 3. 权限怎么设置？

UltiSocial 用一个权限节点 `ultisocial.use` 控制 `/friend` 的所有子命令。它默认只有 OP 拥有，需要明确授予普通玩家。好友进入世界通知另有权限 `ultisocial.notify.world`，见[权限节点](#权限节点)。如果你想限制某些玩家使用好友系统，可以通过 LuckPerms 等权限插件进行管理：

```
/lp group default permission set ultisocial.use true
/lp user Griefer permission set ultisocial.use false
```

### 4. 好友请求发出去了但对方没收到？

- 确认对方确实在线（执行 `/friend add` 时对方必须在线）
- 确认双方之间没有黑名单关系（任意一方拉黑了对方都无法发送请求）
- 确认你没有重复发送过（每个对象只能有一个未处理的请求）
- 请求有超时时间（默认 60 秒），超时后自动失效

### 5. 好友传送不了怎么办？

检查以下几点：
- 配置中 `tp_to_friend.enabled` 是否为 `true`
- 对方是否在线（不能传送到离线好友，也不能传送到[对你隐藏的好友](#hidden-friends)）
- 是否在冷却时间内（默认 30 秒冷却，命令会提示剩余时间）
- 对方是否确实是你的好友
- 双方之间是否有黑名单关系（见[有拉黑关系的好友](#blocked-friends)）

### 6. 好友列表 GUI 中点击没有反应？

- 确认你是用正确的鼠标操作（左键传送、右键显示私聊用法、Shift+左键收藏、Shift+右键删除）
- 传送操作需要对方在线
- 如果传送功能被管理员禁用，左键点击在线好友不会触发传送

### 7. 拉黑了对方但对方仍然能给我发消息？

黑名单只阻止好友请求和好友操作，包括好友传送和 `/friend msg` 私聊。它不会阻止服务器聊天中的公共消息。如果你需要完全屏蔽某人的聊天，请使用聊天管理插件（如 UltiChat）的功能。

## 数据存储

所有数据通过 UltiTools-API 的数据层自动保存，支持 JSON、SQLite 和 MySQL 三种存储方式（取决于 UltiTools 的全局配置）。

使用 SQLite（默认）时，断电或操作系统崩溃可能丢失最后几次好友或拉黑变更，只是服务器进程崩溃则不会。如需每次变更都立即写入磁盘，在 `plugins/UltiTools/config.yml` 中把 `sqlite.synchronous` 设为 `FULL` 并重启服务器。

数据表：
- **friendships** — 好友关系表。字段：`player_uuid`、`friend_uuid`、`friend_name`、`created_time`、`nickname`（备注名）、`favorite`（是否收藏）
- **blacklist** — 黑名单表。字段：`player_uuid`、`blocked_uuid`、`blocked_name`、`created_time`、`reason`（拉黑原因）

好友请求不持久化，存储在内存中，服务器重启后清空。过期请求由定时任务每 60 秒自动清理。

## 升级

1. 停止服务器，备份 `plugins/UltiTools/pluginConfig/UltiSocial/` 目录和好友数据（数据库或数据文件）。
2. 先更新 UltiTools，再更换 UltiSocial 的 JAR。更旧的 UltiTools 会拒绝加载新版模块。
3. 启动服务器。`/ul reload` 不能加载新的 JAR，必须完整重启。
4. 从 6.x 升级且改过 `lang/` 里的文字时，手工把它们搬到新的位置，见[自定义消息](#自定义消息)。
5. 如果自定义过 `social.gui.click.remove.offline` 这条消息，请修改文字：4.0.0 起右键点击离线好友不再删除好友。
6. 从 4.0.1 或更早版本升级时，更新前就改过名的玩家要再进服一次，好友列表和黑名单里的名字才会更新。

从 7.x 回退到 6.x 时，请恢复升级前的备份。

旧文件里可能还留着 `notifications.friend_join_world`、`messages.player_blocked`、`messages.player_unblocked` 三个键。它们从未生效，删除后可消除启动和重载时的警告。要在好友进入你所在的世界时收到通知，请使用新的 [`notifications.friend_world_change`](#好友进入世界通知) 设置。

## 更新日志

完整记录见 [GitHub 发布页](https://github.com/UltiKits/UltiSocial/releases)。

### v4.0.4 (2026-12-26)

需要 UltiTools 7.8.0 或更高版本。从 4.0.3 升级时，更换 JAR 并重启即可；从更早的版本升级，见[升级](#升级)。

- 好友关系和拉黑记录同时保存着时，双方不能再互相传送或发消息。这样的好友仍在列表里，显示为离线；解除拉黑后恢复正常。拉黑好友时仍会解除好友关系，与以前一样。见[有拉黑关系的好友](#blocked-friends)。
- 对方已在黑名单中时，再执行一次 `/friend block` 会一并解除仍然保存着的好友关系。更新本身不会删除任何好友关系。

完整说明见 [4.0.4 发布页](https://github.com/UltiKits/UltiSocial/releases/tag/v4.0.4)。

### v4.0.3 (2026-12-26)

需要 UltiTools 7.8.0 或更高版本。从 4.0.2 升级时，更换 JAR 并重启即可；从更早的版本升级，见[升级](#升级)。

- 其他插件对某位玩家隐藏了他的好友时，这位好友现在在他那里按离线显示和处理，包括好友列表、菜单、各个好友命令、Tab 补全和上下线通知。让玩家隐藏他人的插件也算在内。`/friend block` 对所有玩家仍然可用。见[对你隐藏的好友](#hidden-friends)。

完整说明见 [4.0.3 发布页](https://github.com/UltiKits/UltiSocial/releases/tag/v4.0.3)。

### v4.0.2 (2026-12-25)

- 玩家改名后再次进服，好友列表、黑名单、命令、Tab 补全和等待处理的好友请求都改用新名字。更新前就改过名的玩家，更新后也要再进服一次。
- 用旧名字拉黑一名在线的改名玩家时，保存的是他现在的名字。

完整说明见 [4.0.2 发布页](https://github.com/UltiKits/UltiSocial/releases/tag/v4.0.2)。

### v4.0.1 (2026-12-25)

- `/friend block` 遇到没有缓存的名字时在后台查询，不再让服务器卡住，查完后再回复。
- 好友列表没有待处理请求时，点击玻璃板不再关闭菜单。

完整说明见 [4.0.1 发布页](https://github.com/UltiKits/UltiSocial/releases/tag/v4.0.1)。

### v4.0.0 (2026-12-23)

#### 变更

- 需要 UltiTools 7.8.0 或更高版本。请先升级 UltiTools，再更换模块 JAR。
- 右键点击离线好友不再删除好友，只提示对方不在线。删除好友统一使用 Shift + 右键。
- 拉黑玩家会取消双方之间待处理的好友请求；任何一方拉黑了对方时，请求不能再被接受。
- 两名好友或两名被拉黑的玩家保存的名字相同时，`/friend remove`、`tp`、`msg` 和 `unblock` 不执行任何操作，并提示有多名玩家匹配。
- 数据库无法查询拉黑或好友记录时，接受请求、从菜单传送和解除拉黑会中止，并在控制台报错。
- 使用 SQLite 时默认不再对每次变更都强制写入磁盘，见[数据存储](#数据存储)。

#### 修复

- 好友上限现在对发出请求的一方也生效。
- 添加或删除好友会同时更新双方的列表。以前留下的单方记录不会自动修复。
- 已过期的好友请求不再妨碍重新发送。
- 好友传送被其他插件取消时，不再提示成功，也不进入冷却。
- 修改收藏不再覆盖较新的备注。
- 解除拉黑会删除该玩家的所有重复拉黑记录。
- 解除拉黑后，黑名单标题显示新的人数；最后一页变空时，菜单退回上一页。

### v3.0.0 (2026-12-06)

#### 新增

- 好友进入世界通知（`notifications.friend_world_change`），默认关闭。可以用权限 `ultisocial.notify.world` 让单个玩家不参与。

#### 变更

- 需要 Paper 26.3、Java 25 和 UltiTools 7.1.0 或更高版本。
- 不再读取 `lang/`。改过的文字需要手工搬到 `messages/<语言>.yml`。
- `config/social.yml` 中没有改过的内置文字按每位玩家的语言显示，不再改写文件。
- 打开菜单时，玩家可以整理自己背包里的物品。250 毫秒内重复左键点击同一个图标会被忽略。

#### 修复

- 从菜单点击传送后，如果对方在传送前下线、已不是好友或存在拉黑关系，会拒绝传送并关闭列表。
- 删除好友会删除旧数据中该好友的重复记录。

### v2.0.0 (2026-10-21)

以下内容描述 2.0.0 发布时的行为，其中涉及 `lang/` 和内置文字改写的部分只适用于 UltiTools 6.x。

#### 新增

- 新增对本版本已不再读取的设置项的警告。若已移除的 `notifications.friend_join_world`（见下方“移除”）仍保留在你的 `config/social.yml` 中（运行过旧版本的服务器都会如此），本模块会在启用时以及每次重载本模块时（`/ul reload` 或 `/ul reload UltiSocial`）输出一条警告，指明模块、文件和键，并说明没有其他设置取代它。从文件中删除该键即可消除警告；保留它不会产生其他任何影响（UltiKits/UltiSocial#15）。

#### 变更

- 本版本需要 UltiTools 6.3.0 或更高版本，并在 `plugin.yml` 中声明 `api-version: 630`，上一个发布版本 1.0.0 声明的是 `620`。6.3.0 之前的框架会在加载时拒绝本模块，警告中含 `UltiSocial load failed` 与 `UltiTools version is outdated`，模块自身的启动逻辑不会运行；视框架版本而定，该警告之前可能先出现一段错误堆栈（UltiKits/UltiTools-Reborn#544）。

- `plugin.yml` 现在声明 `identify-string: ultisocial`，即本模块在 UltiCloud 模块目录中的条目键。框架的更新检查和 `/upm update` 会跳过未声明该键的模块，因此本模块现在会参与两者：带有同一键的更高发布版本会在启动时提示，并可用 `/upm update` 安装（UltiKits/UltiTools-Reborn#474）。

- `config/social.yml` 中的消息与标题设置——好友列表标题（`gui_title`）与十条消息（`messages.friend_added`、`friend_removed`、`friend_online`、`friend_offline`、`request_sent`、`request_received`、`request_denied`、`max_friends_reached`、`already_friends`、`blocked`）——在模块启动时按服务器语言写入，文件内容即模块显示的内容；此前它们是写死的中文，`language: en` 对它们不起作用（UltiKits/UltiSocial#14）。仍为内置文本（任一语言的内置文本，或旧版本的出厂默认值）的设置会跟随 `language`：模块启动或执行 `/ul reload` 后改写为当前语言的文本。你改过的设置保持不变。若想保留内置文本又不让它跟随语言，请至少改动一个字符。写入的是本模块的内置文本：请在 `config/social.yml` 中修改这些设置；修改已解压的语言文件不会改变它们（旧版本同样从不从语言文件读取它们）。

#### 修复

- 当某个好友关系在存储中的记录已不存在（例如共用同一数据库的另一个服务器已将其删除）时，切换好友收藏星标（在 `/friend` 中 Shift+左键）现在在所有存储类型下都会记录“更新好友数据失败”。此前这次写入什么也没做且没有任何日志（JSON 存储则以原始错误失败）。`FriendService#setNickname`（本模块没有命令或菜单调用它）同样如此。存储层写入失败时，模块现在会连同原因一起记录日志，点击继续进行（菜单刷新并提示“已更新好友收藏状态！”），此前该失败会使点击以控制台错误中止。两种情况下缓存的好友列表都会被丢弃，下次查看会重新读取存储中的记录（UltiKits/UltiSocial#29）。

- 好友列表（`/friend`）中的待处理请求按钮（第 47 格）现在会在下一个服务器 tick 关闭菜单并执行 `/friend requests`，而不是在点击事件内执行；Paper 不允许在点击事件中改变玩家视图，框架现在也会在命令被派发的那一刻执行命令。玩家看到的效果不变：菜单关闭，请求列表显示在聊天栏中（UltiKits/UltiSocial#27）。好友列表中其他会关闭菜单的点击（传送到好友、私聊提示、删除好友）以及黑名单界面的「返回」按钮（关闭黑名单并打开好友列表）同样如此：关闭或打开界面以及随后的操作，现在都在下一个 tick 的同一个任务中完成，而不是在点击事件内；传送冷却在该任务运行时会再次检查，因此同一 tick 内的两次点击仍只传送一次（UltiKits/UltiSocial#30）。

- 关于本版本已不再读取的配置键的警告，现在会原样打印配置文件路径。此前路径中若含有 `{KEY}` 或 `{REASON}`，会被随后填入的占位符改写。

- README 中的配置示例现在写明实际的文件 `config/social.yml`、实际的键名（`max_friends`、`request_timeout`、`notifications.*`、`tp_to_friend.*`、`gui_title`、`messages.*`）与默认值（`tp_to_friend.cooldown` 为 30）。此前它写的是 `config/social_config.yml` 和任何代码都不读取的 Java 字段名（UltiKits/UltiSocial#22）。

- 用 `/friend block <玩家>` 拉黑好友时，现在会另外提示好友关系已被自动解除（对在线和离线玩家都有效）。此前命令在拉黑已经解除好友关系之后才判断两人是否为好友，所以这行提示从不发送（UltiKits/UltiSocial#17）。

- `language: en` 现在对本模块显示或记录的全部内容生效：`/friend` 的所有回复与帮助、两个界面（标题、说明、游戏模式名称、点击提示、按钮）、界面点击的回复、命令描述以及控制台日志。其中大部分原先在任何语言下都是写死的中文，而语言文件中其实已有无人读取的英文文本；控制台日志原先写死为英文，现在也跟随 `language: zh`（UltiKits/UltiSocial#14）。私聊消息本身按原样显示。启用日志现为“UltiSocial 已启用！”，此前其中写的版本号 v1.1.0 本模块从未有过。

- 重载本模块（`/ul reload UltiSocial`，或对所有模块执行 `/ul reload`）现在会重新读取 `config/social.yml` 并刷新语言文件，修改后的 `tp_to_friend.enabled` 等配置无需重启即可对下一条命令生效。框架的重载本已执行这两步，但本模块的重载方法替换了它且只输出一行日志，因此这两步都不会执行，重载报告成功却什么也没有重载。UltiTools 6.3.0 还会输出自己的模块重载日志（UltiKits/UltiSocial#13）。

- 执行 `/upm uninstall UltiSocial` 后，本模块的 `/friend` 命令（及其 `/friends`、`/f` 别名）现在会被真正移除，其监听器（好友上线/下线通知，以及好友列表与黑名单界面的点击）也不再触发；本模块自身没有卸载工作。此前两者都会一直生效到服务器重启（UltiKits/UltiSocial#13）。

#### 移除

- `messages.player_blocked` 与 `messages.player_unblocked` 从未生效，现已移除，可从现有的 `config/social.yml` 中删除。从未有代码读取它们：`/friend block` 与 `/friend unblock` 的回复原为写死的文本，现在来自语言文件（`lang/en.yml`、`lang/zh.yml`）；要自定义这两条回复，请把官方语言文件复制为以其语言代码加连字符开头的文件（例如 `lang/zh-myserver.yml`），在副本中修改，并在 `plugins/UltiTools/config.yml` 中设置 `language: zh-myserver`（直接修改官方文件的改动会在下次启动或模块重载时被恢复，UltiKits/UltiTools-Reborn#616）。仍含其中任一键的文件，会在启动时以及每次重载本模块时收到与 `notifications.friend_join_world` 相同的警告（UltiKits/UltiSocial#23）。

- 移除本模块自身的控制台行 `UltiSocial has been disabled!`（卸载时）和 `UltiSocial configuration reloaded!`（`/ul reload UltiSocial` 或 `/ul reload` 时）。两者均为英文字面量而非语言键；同时从两个语言文件中移除描述卸载行但从未被使用的 `social_disabled` 语言键。UltiTools 6.3.0 会为每个模块输出一行重载日志（`Module 'UltiSocial' reloaded.`）（UltiKits/UltiSocial#13）。

- 移除 `config/social.yml` 中的 `notifications.friend_join_world` 设置项（默认 `false`，说明为"好友进入你所在世界时通知"）。它在任何版本中都从未生效：没有任何代码读取它，本模块也根本没有"好友进入你所在世界"的通知，因此开启或关闭它从未改变玩家看到的任何内容。该通知已作为功能请求记录在 UltiKits/UltiSocial#21——删除设置并不代表否决该功能。从旧版本升级的服务器，其 `social.yml` 中仍会保留该键，因为框架从不删除服主配置文件中的键；直接删除该键即可，保留它也不会改变玩家看到的任何内容（UltiKits/UltiSocial#15）。

### v1.0.0 (2026-02-15)

初始版本发布。

新增：
- 好友请求系统（发送、接受、拒绝，支持超时自动失效）
- 好友列表 GUI 界面，分页浏览，在线/离线状态显示
- 好友收藏功能
- 好友上下线通知
- 中英文双语支持
