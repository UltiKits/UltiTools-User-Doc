# UltiChat - 智能聊天管理

用 UltiChat 区分全服消息和附近聊天，还能定时发公告、自动回答玩家的问题。下面用一个村庄集市做例子。

<div class="module-gallery">

![Steve 在全服频道询问集市位置，向导自动回复路线](/images/modules/gallery/ultichat-1-autoreply-zh.webp "频道名和玩家名用不同颜色显示。向导会自动回答问路消息。")

</div>

::: warning 从旧版本升级？
先看[升级](#从旧版本升级)。升级前要先停服并备份。
:::

## 功能概览

先改[聊天格式和频道](#快速开始)，再按需加[公告](#场景三-配置定时广播)和[自动回复](#directions)。还可以配置入退服消息、@ 提及、表情和防刷屏。已有转发插件的服主先看 [DiscordSRV 的转发范围](#与-discordsrv-等转发插件一起使用)。

## 安装

需要 [UltiTools](https://github.com/UltiKits/UltiTools-Reborn/releases/tag/v7.18.0) 7.8.0 或更高版本、Paper 26.3 build 258 和 Java 25。下面两种方式选一种。

### 方式一：通过 UPM 安装（推荐）

游戏管理员（OP）输入 `/upm install UltiChat`，用 `/upm pending` 确认请求后重启服务器。在控制台输入命令时，省略开头的 `/`。

### 方式二：手动安装

停服后，从 [UltiChat 发布页](https://github.com/UltiKits/UltiChat/releases/tag/v4.0.7)下载 `UltiChat-4.0.7.jar`。把旧包移出 `plugins/UltiTools/plugins/`，将新包放进去，再开服。

两种方式都用 `/ul list` 核对。加载名是 **UltiTools-Chat**。换 JAR 必须重启，`/ul reload` 只能重读设置和消息。

## 快速开始

先备份 `plugins/UltiTools/pluginConfig/UltiTools-Chat/config/`。下面的文件都在这里。每次只改示例对应的部分，保留其他设置。不要在文件末尾再写一份同名设置。恢复时放回备份，按同样的方法重载。

### 设置聊天格式和两个频道

1. 在 `chat.yml` 里替换 `chat` 这一段。大括号里的词会换成发言人的名字和原话。

```yaml
chat:
  format-enabled: true
  format: "&b{player} &7» &f{message}"
```

2. 在 `channels.yml` 里找到两层 `channels`。下面是新服只留两个公开频道的完整例子。已有员工频道时，只改 `global` 和 `local`，保留 `staff` 和其他受限频道。**不要删掉它们的权限限制。**

```yaml
channels:
  enabled: true
  default-channel: global
  channels:
    global:
      display-name: "&6[广场]"
      permission: ""
      range: -1
      cross-world: true
    local:
      display-name: "&a[附近]"
      permission: ""
      range: 100
      cross-world: false
      format: "{display} &e{player}&7: &f{message}"
```

3. 由 OP 执行 `/uchat reload`。如果改过 `channels.enabled`，请**重启服务器**，否则频道命令不会随之开关。
4. 用普通玩家输入 `/ch global`，发送 `Hello!`。广场频道没有自己的格式，频道名会自动放在名字前。

![广场里 Steve 的名字为青色，问候语为白色](/images/modules/ultichat-format-zh.webp "广场使用 chat.yml 的格式。")

5. 输入 `/ch local`，发送 `Hi!`。附近频道用自己的格式。只有同一世界、同一频道、相距不超过 100 格的玩家能收到。请另一位玩家先留在广场，再切到附近试一次。用 `/ch global` 切回。

![切换到附近后，Steve 的名字变成黄色](/images/modules/ultichat-channel-zh.webp "附近频道自己设置了名字颜色和分隔符。")

### 让向导回答问路消息 {#directions}

在 `autoreply.yml` 里把 `directions` 连同下方内容放到已有的 `rules` 下。保留其他规则。新服只需要这一条时，可以用整份示例。

```yaml
autoreply:
  enabled: true
  cooldown: 10
  rules:
    directions:
      keyword: "market"
      mode: contains
      case-sensitive: false
      response:
        - "&6向导 &7» &f{player}，集市在钟楼旁。"
```

执行 `/uchat reload`，再用 `/uchat autoreply list` 确认有 `directions`。让**非 OP** 玩家发 `Market?`。因为不区分大小写，句子含有 `market` 就能触发。提问发在频道里，向导只回复提问者。

![Steve 发 Market? 后，向导提示集市在钟楼旁](/images/modules/ultichat-market-zh.webp "回复里的玩家名来自提问者。")

**没有回复？** OP 默认跳过自动回复和防刷屏。普通玩家触发任意规则后，默认要等 10 秒才能再次触发。UltiChat 先选第一条匹配的规则，再查权限。即使没权限，也不会继续试下一条。改出厂的 `server-ip` 时要[同时改关键词和回复](#内置文字与语言)，别再加一条相同关键词的规则。

### 格式里的变量和颜色

| 写法 | 显示结果 |
|---|---|
| `{player}`、`{displayname}` | 玩家名、显示名（可能带称号） |
| `{message}`、`{world}` | 消息、所在世界 |
| `{display}` | 频道显示名，只放在频道自己的 `format` 里 |
| `&6`、`&a`、`&b`、`&e` | 金色、浅绿、青色、黄色 |
| `&7`、`&f`、`&l`、`&r` | 灰色、白色、粗体、重置格式 |

上表用于聊天格式。自动回复只替换 `{player}`，公告只写文字和颜色。其他位置见[变量对照](#软依赖)。玩家自己输入颜色需要 `ultichat.color`。

## 使用教程

下面每个例子改完后都执行 `/uchat reload`。

### 场景一：配置服务器入退消息

想让玩家进服和退服时看到自定义消息？编辑 `config/chat.yml`：

```yaml
join-quit:
  join-message-enabled: true
  join-message-format: "&a[+] &e%player_name% &7加入了服务器"
  quit-message-enabled: true
  quit-message-format: "&c[-] &e%player_name% &7离开了服务器"
  welcome-enabled: true
  welcome-lines:
    - ""
    - "&6欢迎，&e%player_name%&6！"
    - "&7在线：&f%online_players%&7/&f%max_players%"
    - "欢迎！输入 /help 获取帮助。"
    - ""
  title:
    enabled: true
    main: "&6欢迎回来"
    sub: "&e%player_name%"
  first-join-message: "&6欢迎新玩家 &e%player_name%&6！"
```

![Sam 进服时的公告](/images/modules/ultichat-joined-zh.webp "其他玩家看到带加入标记的消息。")

### 场景二：创建员工专属频道

**先检查转发插件和日志的可见范围。** 频道权限无法阻止控制台日志被转发。

在 `config/channels.yml` 里找到出厂的 `staff` 频道，直接修改它，不要重复添加。如果用了前面只留两个公开频道的完整示例，就在第二层 `channels` 下加回下面的 `staff` 段，与 `local` 对齐。

```yaml
channels:
  channels:
    staff:
      display-name: "&c[管理]"
      format: "{display} &f{player}&7: {message}"
      permission: "ultichat.channel.staff"
      range: -1
      cross-world: true
```

确认员工有 `ultichat.channel` 和 `ultichat.channel.staff`，再执行 `/uchat reload`，他们就可以用 `/ch staff` 切换到员工频道，在这个频道里的消息只有同频道的人能看到。使用 DiscordSRV 时，它是否转发到 Discord 见[与 DiscordSRV 等转发插件一起使用](#与-discordsrv-等转发插件一起使用)。

![切换到管理频道后发送 Ready!](/images/modules/ultichat-staff-zh.webp "执行 /ch staff 后，先核对频道名再发消息。")

### 场景三：配置定时广播

在 `announcements.yml` 中只替换 `announcements` 下的 `chat`。保留顶部进度条（`bossbar`）和屏幕标题（`title`）设置。

```yaml
announcements:
  chat:
    enabled: true
    interval: 15
    prefix: "&6[公告] &f"
    messages:
      - "村庄集市开张了！"
```

重载后等 15 秒左右，在聊天栏找金色的「公告」。有多条消息时按顺序轮播。测试后把 `interval` 改成 `600`（10 分钟），或将该段的 `enabled` 改成 `false`，再次重载。

![公告通知村庄集市开张](/images/modules/ultichat-news-zh.webp "前缀和正文分别设置。")

### 场景四：使用正则表达式自动回复

要用正则表达式匹配更复杂的消息，在 `config/autoreply.yml` 里修改出厂的 `server-ip` 规则。如果用了前面只留问路规则的完整示例，就在 `rules` 下加回下面的 `server-ip` 段，与 `directions` 对齐。

```yaml
autoreply:
  rules:
    server-ip:
      keyword: "(服务器IP|服务器地址|\\bip\\b)"
      mode: regex
      case-sensitive: false
      response:
        - "服务器地址：mc.example.net"
```

这条规则会在玩家消息中包含“服务器IP”、“服务器地址”或单独的单词 `ip` 时自动回复。`\b` 表示单词边界（在双引号里要写成 `\\b`），有了它，`ship`、`skip` 这类单词不会误触发。

![单独输入 ip 后收到示例地址](/images/modules/ultichat-regex-zh.webp "用单独的 ip 测试，确认回复来自这条规则。")

### 场景五：添加自定义表情

编辑 `config/emojis.yml`：

```yaml
emojis:
  enabled: true
  mappings:
    ":heart:": "&c❤&r"
    ":star:": "&e★&r"
    ":check:": "&a✔&r"
    ":cross:": "&c✘&r"
    ":fire:": "&c&l🔥&r"
```

玩家在聊天中输入 `:heart:` 就会自动替换为红色的心形符号。使用表情需要 `ultichat.emoji` 权限，映射里的颜色对所有能使用表情的玩家生效，不需要 `ultichat.color`。`ultichat.color` 只控制玩家自己能不能在聊天中输入颜色代码。

- 颜色和样式只作用于表情本身，后面的文字恢复原来的颜色，写不写 `&r` 都一样。
- 替换文本里要显示普通的 `&` 时，在它后面加一个空格，例如 `R & D`；写成 `R&D` 会把 `&D` 当成颜色代码。
- 想让自动回复匹配带颜色的表情，关键词里的颜色代码用 `§` 和小写字母，例如 `§c❤`。只写 `❤` 时，只在 `contains` 或 `regex` 模式下有效，而且关键词里表情前面不能有别的文字。

![Hi 和 Sam 之间显示红色爱心](/images/modules/ultichat-heart-zh.webp "输入 Hi :heart: Sam，爱心之后的 Sam 恢复原色。")

## 命令

### 管理命令

基础命令：`/uchat`，别名无。需要权限 `ultichat.admin`。玩家和控制台均可执行。

| 命令 | 说明 |
|------|------|
| `/uchat reload` | 重新加载所有配置文件 |
| `/uchat autoreply list` | 列出所有自动回复规则 |
| `/uchat autoreply add <名称> <回复内容>` | 添加一条自动回复规则（包含匹配模式，关键词先等于规则名称） |
| `/uchat autoreply setkeyword <名称> <关键词...>` | 把关键词改成规则名称以外的词或词组 |
| `/uchat autoreply remove <名称>` | 移除一条自动回复规则 |

在控制台试一条临时规则。每次用 `uchat autoreply list` 核对关键词，最后一条命令删除这条规则。

```text
uchat autoreply add ferry Boats leave at noon
uchat autoreply setkeyword ferry dock hours
uchat autoreply remove ferry
```

### 频道命令

基础命令：`/ch` 或 `/channel`。需要权限 `ultichat.channel`。频道切换和列表均只向玩家提供功能，控制台会收到仅限玩家的提示。

| 命令 | 说明 |
|------|------|
| `/ch list` | 列出你有权限加入的所有频道 |
| `/ch <频道名>` | 切换到指定频道 |

例如 `/ch local`。

> 频道系统受 `config/channels.yml` 中 `channels.enabled` 控制，关闭后频道命令将不可用。修改这个开关后必须**重启服务器**，`/uchat reload` 不会启用或停用频道命令。

## 权限

`ultichat.channel` 由模块注册为默认授予所有玩家，`ultichat.admin` 默认仅 OP 拥有。其他固定节点未注册默认授权，默认仅 OP 拥有；普通玩家需显式授权。例如用 LuckPerms 给默认玩家组授予表情权限：

```text
/lp group default permission set ultichat.emoji true
```

要限制 `/ch` 的使用，先对默认玩家组明确拒绝频道命令权限，再给需要使用的组单独授权：

```text
/lp group default permission set ultichat.channel false
```

| 权限节点 | 说明 | 默认 |
|----------|------|------|
| `ultichat.admin` | 使用管理命令（`/uchat`） | OP |
| `ultichat.channel` | 使用频道命令（`/ch`） | 所有玩家（模块注册为默认授予） |
| `ultichat.channel.<频道名>` | 加入并使用指定频道（在频道配置中的 `permission` 字段设置） | 视配置 |
| `ultichat.color` | 在聊天中输入 `&` 颜色代码；表情映射里的颜色不需要它 | OP |
| `ultichat.emoji` | 在聊天中使用表情短代码 | OP（需显式授权普通玩家） |
| `ultichat.spam.bypass` | 豁免防刷屏检测和自动禁言 | OP |
| `ultichat.autoreply.bypass` | 豁免自动回复触发 | OP |

## 软依赖

| 插件 | 用途 |
|------|------|
| [PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/) 2.12.3 或更高版本 | 在聊天格式、频道格式和进退服、欢迎文字中使用 `%xxx%` 变量 |
| [DiscordSRV](https://github.com/DiscordSRV/DiscordSRV/releases) 1.26.0 或更高的 1.x 版本 | 把玩家聊天转发到 Discord，见[与 DiscordSRV 等转发插件一起使用](#与-discordsrv-等转发插件一起使用) |

各处能用的变量：

| 位置 | 不需要 PlaceholderAPI | 安装 PlaceholderAPI 后 |
|------|------|------|
| 聊天格式、频道格式 | `{player}`、`{displayname}`、`{message}`、`{world}` | 可用 `%xxx%` 变量 |
| 进退服、欢迎、首次入服文字 | `%player_name%`、`{player}`、`{displayname}`、`%online_players%`、`%max_players%` | 可用 `%xxx%` 变量 |
| 自动回复的回复和命令 | `{player}` | 不支持 `%xxx%` 变量 |
| 定时广播 | 无 | 不支持 `%xxx%` 变量 |

没有安装 PlaceholderAPI 时，其他 `%xxx%` 变量会原样显示。聊天格式里的 `%player_world%` 是例外，仍会显示世界名。

安装 PlaceholderAPI 后，UltiChat 也向其他插件（例如计分板）提供两个变量：

| 变量 | 内容 |
|------|------|
| `%ultichat_channel%` | 玩家当前频道的名称，如 `global` |
| `%ultichat_channel_display%` | 玩家当前频道的显示名（含颜色），如 `[本地]` |

关闭频道系统时，这两个变量为空。安装或移除 PlaceholderAPI 后请重启服务器。

## 配置文件

UltiChat 使用 5 个独立的配置文件，全部位于 `plugins/UltiTools/pluginConfig/UltiTools-Chat/config/` 目录下。

下面列出的是新安装时的默认值。文件里的内置文字是英文，但玩家看到的是自己语言的版本，例如中文玩家看到“[公告] 请遵守服务器规则！”。你改过的文字会原样显示给所有人，详见[内置文字与语言](#内置文字与语言)。

### chat.yml - 主聊天配置

::: details 查看出厂配置
```yaml
# UltiChat - 主聊天配置

# 聊天格式化
chat:
  format-enabled: true  # 是否启用自定义聊天格式
  # 聊天格式，支持 PlaceholderAPI 变量
  # {player} = 玩家名，{message} = 消息内容，{displayname} = 显示名，{world} = 所在世界
  format: "&7[&f{world}&7] &f{player}&7: &f{message}"

# 入退服消息
join-quit:
  join-message-enabled: true  # 是否启用自定义进入消息
  # 进入消息格式，支持 PlaceholderAPI 变量
  join-message-format: "&a[+] &e%player_name% &7joined the server"
  quit-message-enabled: true  # 是否启用自定义离开消息
  # 离开消息格式
  quit-message-format: "&c[-] &e%player_name% &7left the server"
  welcome-enabled: true  # 是否启用入服欢迎消息（仅发送给进入的玩家）
  # 欢迎消息内容，每行一条
  welcome-lines:
    - "&7========================================"
    - "&6Welcome, &e%player_name%&6!"
    - "&7Online: &f%online_players%&7/&f%max_players%"
    - "&7========================================"
  title:
    enabled: true  # 是否在入服时显示标题
    main: "&6Welcome Back"  # 标题主文本
    sub: "&7%player_name%"  # 标题副文本
  # 首次入服广播消息（全服可见），留空则不广播
  first-join-message: "&6Welcome new player &e%player_name%&6!"

# @提及功能
mentions:
  enabled: true  # 是否启用 @提及
  format: "&e@{player}&r"  # 提及高亮格式，{player} = 被提及的玩家名
  sound: "ENTITY_EXPERIENCE_ORB_PICKUP"  # 被提及时播放的音效，留空（""）则不播放
  self-mention: false  # 是否允许 @自己

# 防刷屏
anti-spam:
  enabled: true  # 是否启用防刷屏
  cooldown: 2  # 两条消息之间的最小间隔（单位：秒，范围：0-60）
  max-duplicate: 3  # 允许的最大连续重复消息数（范围：1-20）
  duplicate-window: 0  # 秒，0-600；0 不按窗口过期，但 24 小时未发消息后清除记录
  caps-limit: 70  # 大写字母占比上限，超过则拒绝消息（百分比，范围：0-100，0 或 100=不限制；少于 5 个字符的消息不检查）
  auto-mute:
    enabled: false  # 是否自动禁言多次触发防刷屏的玩家
    threshold: 3  # 触发多少次后禁言（范围：2-20）
    window: 60  # 统计触发次数的时间窗口（单位：秒，范围：1-600）
    duration: 30  # 禁言时长（单位：秒，范围：5-600）
```
:::

**@提及的写法**：要写在线玩家的完整名字，大小写也要一致，例如 `@Steve`。写成 `@steve` 或 `@Ste` 时不会高亮，也没有提示音。

![Sam 发出的消息中，@Steve 以黄色显示](/images/modules/ultichat-mention-zh.webp "被提及的玩家会看到自己的名字高亮。")

**提及音效**：音效名推荐使用 Paper 的写法，例如 `minecraft:ui.button.click`。想知道有哪些可用名称，在游戏内输入 `/playsound ` 后按 Tab 查看补全列表。旧写法（如 `ENTITY_EXPERIENCE_ORB_PICKUP`）仍然有效。

**发言间隔**。让普通玩家连续发送两条消息。间隔短于 `anti-spam.cooldown` 时，第二条会被拦截。

![聊天栏提示稍等后再发消息](/images/modules/ultichat-cooldown-zh.webp "默认两次发言要相隔 2 秒。这条提醒本身不代表被禁言。")

**自动禁言**：默认关闭。把 `anti-spam.auto-mute.enabled` 改为 `true` 并执行 `/uchat reload` 即可开启，`anti-spam.enabled` 也必须为 `true`。按默认数值，玩家在 60 秒内第 3 次被防刷屏拦截时，会被禁言 30 秒；禁言期间继续发言不会延长时间。禁言在玩家重连和重载配置后仍然有效，服务器重启后清除。它只拦截聊天消息，不影响命令。没有单独的解除命令：可以临时给该玩家 `ultichat.spam.bypass` 权限，或关闭自动禁言并执行 `/uchat reload`，后一种做法会清除所有人的禁言。

### autoreply.yml - 自动回复配置

::: details 查看出厂配置
```yaml
# UltiChat - 自动回复配置

autoreply:
  enabled: true  # 是否启用自动回复
  cooldown: 10  # 全局冷却时间，同一玩家触发自动回复后需等待的秒数（范围：0-300）
  rules:
    server-ip:  # 规则名称（唯一标识）
      keyword: "server IP"  # 匹配关键词；未修改时中文“服务器IP”同样触发
      response: "Server address: play.example.com"  # 回复内容（字符串或列表）
      mode: contains  # 匹配模式：contains（包含）/ exact（精确）/ regex（正则表达式）
      case-sensitive: false  # 是否区分大小写
    rules-info:
      keyword: "rules"  # 未修改时中文“规则”同样触发
      response: "Please check /rules for server rules."
      mode: contains
      case-sensitive: false
```
:::

::: danger 自动回复可以执行控制台命令
下面的示例每次触发都会发 5 个面包。冷却结束后还可以再领。只想显示消息就删掉 `commands` 和它下面的命令。不要让玩家用聊天触发管理操作。
:::

```yaml
autoreply:
  enabled: true
  cooldown: 10
  rules:
    welcome:
      keyword: "新手帮助"
      mode: contains
      case-sensitive: false
      response:  # 多行回复，{player} = 触发回复的玩家名
        - "&a{player}，欢迎来到服务器！"
        - "&7输入 /help 获取帮助"
      permission: ""  # 留空表示所有人都能触发
      commands:  # 触发后以控制台身份执行的命令
        - "give {player} bread 5"
```

`response` 和 `commands` 里的文字请都加上引号。不带引号时，YAML 会改写一些值：`007` 变成 `7`，`yes` 变成 `true`，`12:30` 变成 `750`；列表里有不带引号的日期（如 `2026-12-25`）时，整个列表都不生效，控制台会警告。

不带引号、又含有冒号加空格的文字（如 `- say hi: there`）会被 YAML 读成键值对，这一条不会发送或执行，其余条目照常。启动和重载时，控制台会写明是哪条规则的第几条，`/uchat reload` 也会以“已忽略”列出位置。加上引号即可：`- "say hi: there"`。

`response` 和 `commands` 也可以只写一个值，不写成列表：`commands: "say hello"` 会执行一次。规则不需要命令时，不要写 `commands`；`commands: none` 会把 `none` 当作命令执行。

`cooldown` 从规则匹配时开始计时。每个玩家的所有规则共用一个冷却时间，冷却结束后才能再次触发自动回复。不能给单条规则设置冷却。

UltiChat 会等 2 个游戏刻（通常约 0.1 秒），先发送回复，再执行规则里的命令。这样回复通常会显示在提问下方。服务器严重卡顿时，回复仍可能显示在提问上方。

如果玩家提问后立刻下线，规则里的命令仍会执行。但针对该玩家的命令可能找不到人，因而不生效。

**用命令改规则**

命令创建规则可用完整句子回复，再用 `setkeyword` 设置词组；新规则名不能包含点。成功时只写入点名的规则（`setkeyword` 只改关键词），保留其他规则和文件内容。重复名称会被拒绝；缺少关键词行时需手动补上。

规则写成一行（例如 `rules: {one: {keyword: hi, ...}}`）时命令会拒绝保存，请先备份文件，把每个规则名及其每项设置各写成一个缩进行，再执行 `/uchat reload`。写入失败会回滚并说明原因，面板同时替换规则则提示重新执行。

删除过 `autoreply.yml` 后先 `/uchat reload` 再 add，否则只生成新规则，不恢复出厂示例。无法识别的颜色、音效或匹配模式会在日志说明回退值；非法正则不会触发。

### channels.yml - 频道配置

::: details 查看出厂配置
```yaml
# UltiChat - 频道配置

channels:
  enabled: true  # 是否启用频道系统
  default-channel: global  # 新玩家的默认频道
  channels:
    global:  # 频道名称
      display-name: "&f[Global]"  # 频道显示名称，支持颜色代码
      permission: ""  # 加入权限，留空表示所有人可用
      range: -1  # 同一频道内的传播距离，单位格（-1 或 0 = 不限距离）
      cross-world: true  # 是否跨世界传播
    local:
      display-name: "&a[Local]"
      permission: ""
      range: 100  # 同一频道、同一世界、100 格范围内的玩家才能看到消息
      cross-world: false  # 不跨世界
    staff:
      display-name: "&c[Staff]"
      permission: "ultichat.channel.staff"  # 需要权限才能加入
      range: -1
      cross-world: true
```
:::

只有和发送者**在同一频道**的玩家才能看到消息，`range` 和 `cross-world` 在此基础上进一步限制范围。`range` 大于 0 时只有同一世界的玩家能收到，即使 `cross-world` 为 `true`。

频道的 `permission` 在收发消息时也会检查：

- 玩家失去所在频道的权限后，不能再在该频道收发消息。他发送消息或本应收到消息时，会被移到默认频道，并收到一次提示；正在发送的那条消息不会发出。
- 权限恢复后不会自动换回，需要玩家自己用 `/ch <频道名>` 切换。
- 默认频道需要该玩家没有的权限时，改用他可以使用的 `global`，否则用文件中第一个他可以使用的频道。玩家进服时也按这个规则。
- 一个可用频道都没有的玩家，不能收发频道消息。

`permission` 还决定 DiscordSRV 是否转发这个频道的聊天：设了就不转发，留空则照常转发。规则和例外见[与 DiscordSRV 等转发插件一起使用](#与-discordsrv-等转发插件一起使用)。如果为了继续转发而去掉 `permission`，所有玩家都能加入这个频道。

出厂频道不设置 `format`，聊天显示为“频道显示名 + 全局聊天格式”。仅当 `channels.enabled` 与 `chat.format-enabled` 都为 true 时，频道自己的 `format` 才生效。旧版出厂的三条频道格式即使还留在文件里也不会使用；自定义格式应含 `{player}` 或 `{displayname}` 及 `{message}`，`{display}` 是频道显示名。

默认频道不存在时会警告并优先回退到不需要权限的 global，否则选文件中第一个免权限频道；没有合适频道时保留未定义名称，聊天无世界或范围过滤。重载删除了玩家所在频道时，会按[频道配置](#channels-yml-频道配置)里的规则把玩家移到可用的频道并通知。

### announcements.yml - 定时广播配置

::: details 查看出厂配置
```yaml
# UltiChat - 定时广播配置

announcements:
  # 聊天消息广播
  chat:
    enabled: true  # 是否启用聊天广播
    interval: 300  # 广播间隔（单位：秒，范围：1-107374182）
    prefix: "&6[Announcement] &f"  # 广播前缀
    messages:  # 广播消息列表，轮播显示
      - "Welcome! Type /help for assistance."
      - "Please follow server rules!"

  # Boss 栏广播
  bossbar:
    enabled: false  # 是否启用 Boss 栏广播
    interval: 60  # 广播间隔（单位：秒，范围：1-107374182）
    duration: 10  # Boss 栏显示时长（单位：秒，范围：1-60）
    color: BLUE  # Boss 栏颜色：BLUE / GREEN / PINK / PURPLE / RED / WHITE / YELLOW
    messages:  # 广播消息列表
      - "&eWelcome to the server!"

  # 标题广播
  title:
    enabled: false  # 是否启用标题广播
    interval: 600  # 广播间隔（单位：秒，范围：1-107374182）
    fade-in: 10  # 标题淡入时间（单位：tick，1秒=20tick，范围：0-100）
    stay: 70  # 标题停留时间（单位：tick，范围：1-200）
    fade-out: 20  # 标题淡出时间（单位：tick，范围：0-100）
    messages:  # 广播消息列表，用 || 分隔主标题和副标题
      - "&6Welcome!||&7Enjoy your stay"
```
:::

三个公告间隔按配置运行，单位秒，范围 1-107374182。重载保持周期位置；启动时非法间隔会让模块拒绝加载，重载时忽略非法值并保留运行间隔。其他有取值范围的设置（例如防刷屏的各项数值）不同：只要有一项超出范围，整次重载就会失败，改正后需要再重载一次。`/uchat reload` 会报告部分完成或失败原因。

### emojis.yml - 表情符号配置

::: details 查看出厂配置
```yaml
# UltiChat - 表情符号配置

emojis:
  enabled: true  # 是否启用表情符号
  mappings:  # 短代码到 Unicode 字符的映射
    ":heart:": "\u2764"  # 心形 ❤
    ":star:": "\u2605"  # 星星 ★
    ":smile:": "\u263A"  # 笑脸 ☺
    ":sword:": "\u2694"  # 剑 ⚔
```
:::

你可以添加更多自定义映射，格式为 `":短代码:": "替换文本"`。替换文本里可以写 `&` 颜色代码，颜色只作用于表情本身，见[添加自定义表情](#场景五-添加自定义表情)。

### 内置文字与语言

公告、进退服和欢迎文字、出厂频道显示名以及两条示例回复都是内置文字。没有改过的内置文字按每位玩家的语言显示，配置文件里的内容不会被改写。

- 想换成自己的文字，直接修改上面这些配置文件。改过的文字对所有玩家都一样。
- 示例回复规则的关键词和回复要一起改。只要改了其中一项，整条规则就完全按文件内容执行：例如只改 `response`，关键词就只剩文件里的 `server IP`，“服务器IP”不再触发。
- `language` 为 `auto` 时，两条示例规则的中英文关键词都能触发；固定为某种语言时，只认该语言的关键词。
- 命令回复、防刷屏提示等其他消息不在这些配置文件里。要修改它们，在 `plugins/UltiTools/pluginConfig/UltiTools-Chat/messages/` 中创建 `zh.yml`，做法见[自定义语言与国际化](/guide/essentials/language)。

## 与 DiscordSRV 等转发插件一起使用

使用 DiscordSRV 时：

1. 安装 1.26.0 或更高的 1.x 版本。
2. 在它的配置文件中设置以下选项，让它不转发被防刷屏拦截的消息：

   ```yaml
   UseModernPaperChatEvent: true
   ```

3. 重启服务器。

UltiChat 只处理 Paper 的新版聊天事件。转发插件如果只监听旧版聊天事件，就会在 UltiChat 检查之前读到消息，被防刷屏拦截的消息也可能转发出去。不支持新版聊天事件的转发插件与 UltiChat 不兼容。

### 哪些频道会转发

DiscordSRV 是否转发玩家聊天，由 `config/channels.yml` 里的频道设置控制，UltiChat 这边不需要另外设置。DiscordSRV 自己的 `DiscordChatChannelMinecraftToDiscord` 选项和玩家的 `discordsrv.chat` 权限也决定是否转发。`UseModernPaperChatEvent` 设为 `true` 或 `false`，下面的规则都有效。

| 情况 | 是否转发到 Discord |
|------|------|
| 频道没有 `permission` 或留空，例如出厂的 `global`、`local` | 照常转发 |
| 频道设了 `permission`，例如出厂的 `staff` | 不转发，不论谁发言 |
| `channels.enabled: false` | 全部照常转发 |
| `channels.enabled: true`，但频道没有定义，或无法确定消息属于哪个频道 | 不转发 |

- 想继续转发设了 `permission` 的频道，请去掉它的 `permission`。去掉后所有玩家都能加入这个频道。
- 玩家离开不转发的频道后约 1 秒内，在其他频道的发言也不转发；这期间每发一条，就从那一条起重新计算。游戏内的聊天不受影响。
- 以玩家发言时所在的频道为准。已知限制：说完话在同一瞬间切换频道时，服务器可能先处理切换，这条消息就按新频道算，游戏内显示和转发都以新频道为准。

DiscordSRV 的版本不合适时，日志里会有一条警告：

- 低于 1.26.0：`channels.enabled` 为 `true` 时，不转发任何玩家聊天。
- 没有 1.x API（例如 DiscordSRV 2）：频道的 `permission` 对它不起作用，所有频道的聊天仍可能被转发。

### 不受频道设置控制的转发

频道的 `permission` 只控制 DiscordSRV 转发的玩家聊天。以下几项不受它控制，请自行检查设置：

- 其他转发插件。
- DiscordSRV 的控制台频道：它同步服务器日志，日志里有所有频道的聊天。请只对可以阅读全部频道的人开放。
- DiscordSRV 的 `alerts.yml` 里由聊天事件触发的提醒：它直接读取聊天，不看频道。DiscordSRV 默认没有启用这样的提醒。

## 常见问题

### 安装后不生效怎么办？

请按以下步骤排查：
1. 确认 UltiTools 版本为 7.8.0 或更高，服务端为 Paper 26.3 build 258 和 Java 25
2. 确认 JAR 文件放在了 `plugins/UltiTools/plugins/` 目录（不是 `plugins/` 根目录）
3. 重启服务器（不是 `/ul reload`，新安装模块需要完整重启）
4. 查看控制台日志是否有 UltiChat 相关的报错信息

### 改了配置文件没效果？

执行 `/uchat reload` 重新加载配置。如果还是没效果，检查 YAML 格式是否正确——缩进必须使用空格而不是 Tab，冒号后面要有空格。`channels.enabled` 是例外，修改后需要重启服务器。

### 权限怎么设置？

UltiChat 的权限通过你使用的权限插件（如 LuckPerms、PermissionsEx 等）来管理。例如在 LuckPerms 中：

```
/lp group default permission set ultichat.channel true
/lp group admin permission set ultichat.admin true
/lp group admin permission set ultichat.channel.staff true
```

### PlaceholderAPI 变量不解析？

先确认变量写在支持的位置：定时广播和自动回复不解析 PlaceholderAPI 变量，见[软依赖](#软依赖)。

然后确保已安装 PlaceholderAPI 2.12.3 或更高版本，并下载了对应的扩展包。例如要使用 `%player_health%`，先执行 `/papi ecloud download Player` 安装 Player 扩展，再执行 `/papi reload` 启用它。只想显示世界名时，用 `{world}` 即可，不需要任何扩展。

### 频道切换后消息还是全服可见？

每条消息只有同一频道的玩家能看到。新服默认进入 `global`，切到其他频道的玩家就收不到广场消息。如果切换到其他频道后仍然全服可见，请检查：

- `config/channels.yml` 中 `channels.enabled` 是否为 `true`。改过这个开关要重启服务器才生效。
- 其他玩家是否也在这个频道。`range` 为 `-1` 或 `0` 时，频道内不限距离，但 `cross-world: false` 仍会限制在同一世界；想限制距离，请设置为具体数字（如 `100`）。

### 自动回复的正则表达式不生效？

先换成**不是 OP** 的账号测试，OP 默认不会触发自动回复。

然后确保 `mode` 设置为 `regex`，并且正则表达式语法正确。常见错误包括忘记转义特殊字符：要匹配 `.` 本身，在双引号里写 `\\.`，在单引号里写 `\.`。用应该命中的词和不应命中的词各试一次。

### 防刷屏误判正常玩家？

可以调整 `config/chat.yml` 中的防刷屏参数：
- 降低 `cooldown` 值（如从 2 改为 1）
- 增大 `max-duplicate` 值（如从 3 改为 5）
- 给信任玩家添加 `ultichat.spam.bypass` 权限

调整后用**不是 OP** 的账号测试，OP 默认不受防刷屏限制。

## 从旧版本升级

1. 停止服务器，备份 UltiChat 的 JAR 和 `plugins/UltiTools/pluginConfig/UltiTools-Chat/` 目录。
2. **开服前先完成下方适用于你的全部警告项**，特别是控制台命令和聊天转发。先更新 UltiTools，再更换 UltiChat 的 JAR。
3. 如果改过 `lang/` 里的文字，手工把它们搬到 `plugins/UltiTools/pluginConfig/UltiTools-Chat/messages/<语言>.yml`。UltiTools 7.x 不再读取 `lang/`；旧文字与新键名的对照见[迁移说明](https://github.com/UltiKits/UltiChat/blob/v4.0.7/docs/migration-6x-to-7x.md)。
4. 如果使用 DiscordSRV 或其他聊天转发插件，按[与 DiscordSRV 等转发插件一起使用](#与-discordsrv-等转发插件一起使用)检查设置。
5. 检查完毕后开服，核对 `/ul list`、自动回复规则和控制台警告。

::: warning 写过自动回复规则，从 4.0.5 或更早版本升级：先检查 config/autoreply.yml
**以前没有执行的控制台命令，升级后可能会开始执行。** 升级前请通读每条规则的 `commands`，删掉不想执行的：

- **`commands` 只写了一个值，不是列表**，例如 `commands: say hello`：以前会被忽略，现在会执行。
- **`commands: none`、`commands: no` 这类占位写法**：现在也会当作命令执行。规则不需要命令时，删掉 `commands` 这个键。
- **没加引号、带冒号加空格的条目**，例如 `- say hi: there`：以前它会让后面的条目中断，现在只跳过它自己，后面的命令会执行。如果它在 `response` 里，它后面的几行回复和这条规则的全部命令，现在也会生效。想让这一条本身也发送或执行，给它加上引号：`- "say hi: there"`。

升级并启动后，查看控制台有没有自动回复规则的警告。
:::

::: warning 使用 DiscordSRV，从 4.0.4 或更早版本升级：先检查频道设置和 DiscordSRV 版本
- **设了 `permission` 的频道（包括出厂的 `staff`）**：聊天不再转发到 Discord。想继续转发，请去掉该频道的 `permission`，但去掉后所有玩家都能加入；否则请改用 DiscordSRV 聊天转发以外的办法。
- **DiscordSRV 低于 1.26.0**：`channels.enabled` 为 `true` 时，所有玩家聊天都不再转发。请把 DiscordSRV 升级到 1.26.0 或更高的 1.x 版本。
- **没有 1.x API 的 DiscordSRV（例如 DiscordSRV 2）**：频道的 `permission` 对它不起作用，所有频道的聊天仍可能被转发，只会在日志里记录一条警告。请改用 1.26.0 或更高的 1.x 版本。
- **`channels.enabled` 为 `true`，但玩家所在的频道没有定义（例如 `channels.channels` 是空的）**：聊天不再转发。请定义该频道，或把 `channels.enabled` 设为 `false`。
- **以前已经转发的消息**：仍留在 Discord。不应公开的，请自己到 Discord 删除。
:::

::: warning 从 4.0.3 或更早版本升级：先检查两个文件
**`config/emojis.yml`**

- 映射里没写 `&r` 时，颜色不再延续到表情后面的文字。如果你以前靠它给后面的文字上色，升级后不再有这个效果。
- 映射里有普通的 `&`，后面又紧跟 `0`-`9`、`a`-`f`、`k`-`o` 或 `r`（不分大小写）时，会被当成颜色代码。例如 `R&D` 里的 `&D` 不再显示。没有转义写法，请在 `&` 后面加一个空格：`R & D`。

**`config/autoreply.yml`**

- `response` 或 `commands` 列表里有不带引号的数字或 `yes`/`no` 时，以前会中断，后面的回复和命令都不执行；现在会照常发送和执行。请逐条看一遍这些规则，尤其是由控制台执行的 `commands`，删掉不想执行的。
- 关键词里写了映射的颜色代码原文（例如 `&c❤`）的规则不再触发。把 `&` 改成 `§`，字母用小写：`§c❤`。
:::

从 4.0.2 或更早版本升级时，还要看一下 `config/channels.yml` 的 `channels.default-channel`。如果它指向需要权限的频道，没有该权限的玩家现在会改放到其他可用的频道。想让他们进入默认频道，请授予该权限，或改用不需要权限的默认频道。

同样从 4.0.2 或更早版本升级时，请检查 `config/autoreply.yml`：`response` 或 `commands` 列表里有空项（只写了 `-`）时，空项后面的回复和命令以前不执行，现在会发送和执行。不想执行的，升级前删掉。

不要用整份示例覆盖已有文件。首次启动时会自动补上缺少的设置（例如 `anti-spam.auto-mute`，默认关闭），你原有的值不变。已有文件里的 `chat.format` 也不会改动，想使用 `{world}` 需要自己修改。

从 1.0.0 升级时，旧文件里的 `duplicate-window: 60` 会真的生效，使慢速重复更容易通过；设为 `0` 后执行 `/uchat reload` 可恢复不按窗口过期的计数方式，但闲置 24 小时仍清除历史。重连不会重置防刷屏或自动回复冷却。旧的 `anti-spam.mute-duration` 没有作用，删去它可以消除弃用警告；自动禁言只由 `anti-spam.auto-mute` 控制。

## 更新日志

完整记录见 [GitHub 发布页](https://github.com/UltiKits/UltiChat/releases)。

### v4.0.7 (2027-01-02)

自动回复现在会显示在玩家的提问下方。服务器严重卡顿时，回复仍可能显示在提问上方。

- 规则匹配后，UltiChat 等 2 个游戏刻（通常约 0.1 秒）再发送回复，随后执行规则里的命令。冷却从规则匹配时开始计算。
- 如果玩家提问后立刻下线，命令仍会执行。但针对该玩家的命令可能找不到人，因而不生效。

完整说明见 [4.0.7 发布页](https://github.com/UltiKits/UltiChat/releases/tag/v4.0.7)。

### v4.0.6 (2026-12-25)

写过自动回复规则的服务器，升级前请先看[从旧版本升级](#从旧版本升级)里的检查项：以前没有执行的控制台命令可能会开始执行。

- 自动回复的 `commands` 只写一个值时（例如 `commands: say hello`），现在会执行一次；以前会被忽略，也没有提示。`commands: none` 这类占位写法也会当作命令执行。
- `response` 或 `commands` 列表里没有被 YAML 读成文字的条目（例如没加引号的 `- say hi: there`）只跳过这一条，不再中断后面的条目。以前它在 `response` 里时，这条规则的命令也不执行，冷却也不生效。
- 启动和每次重载时，控制台会写明每个被跳过的条目，`/uchat reload` 也会列出位置。
- `response` 的值整个是键值对时（例如 `response:` 下面写着 `Note: hi`），玩家不再收到 `{Note=hi}`，什么也不发送，控制台会写明是哪条规则。

完整说明见 [4.0.6 发布页](https://github.com/UltiKits/UltiChat/releases/tag/v4.0.6)。

### v4.0.5 (2026-12-25)

使用 DiscordSRV 的服务器，升级前请先看[从旧版本升级](#从旧版本升级)里的检查项。

- 频道的 `permission` 对 DiscordSRV 也生效：设了 `permission` 的频道，聊天不再转发到 Discord。没有 `permission` 的频道照常转发，`channels.enabled` 为 `false` 时全部照常转发。
- `channels.enabled` 为 `true` 时，频道没有定义或无法确定的消息不转发。
- 玩家离开不转发的频道后约 1 秒内，在其他频道的发言也不转发。
- DiscordSRV 需要 1.26.0 或更高的 1.x 版本。版本更低且 `channels.enabled` 为 `true` 时，不转发任何玩家聊天。
- 其他转发插件、DiscordSRV 的控制台频道和 `alerts.yml` 里的聊天提醒不受频道设置控制，见[不受频道设置控制的转发](#不受频道设置控制的转发)。

完整说明见 [4.0.5 发布页](https://github.com/UltiKits/UltiChat/releases/tag/v4.0.5)。

### v4.0.4 (2026-12-25)

升级前请先看[从旧版本升级](#从旧版本升级)里的检查项。

- 表情映射里的颜色代码对所有能使用表情的玩家生效，不再需要 `ultichat.color`。
- 表情的颜色只作用于表情本身，映射里没写 `&r` 时也一样。
- 映射里 `R&D` 这样的写法，`&D` 会被当成颜色代码，请写成 `R & D`。
- 自动回复关键词里的 `&c❤` 不再匹配，请写成 `§c❤`。
- 自动回复的 `response` 和 `commands` 列表里，不带引号的数字或 `yes`/`no` 按文字使用，不再中断后面的回复和命令。

完整说明见 [4.0.4 发布页](https://github.com/UltiKits/UltiChat/releases/tag/v4.0.4)。

### v4.0.3 (2026-12-25)

- 玩家失去所在频道的权限后，不能再在该频道收发消息，会被移到默认频道并收到一次提示。
- 默认频道需要玩家没有的权限时，改用他可以使用的频道，不再直接放进默认频道。
- `/uchat autoreply list` 遇到没有内容的规则（例如 `foo: ~`）时，会标明该规则不会触发，并继续列出后面的规则。
- `response` 或 `commands` 列表里的空项会被跳过，不再中断后面的内容。

完整说明见 [4.0.3 发布页](https://github.com/UltiKits/UltiChat/releases/tag/v4.0.3)。

### v4.0.2 (2026-12-24)

- 其他插件清空的进服或退服消息保持清空，UltiChat 不再重新显示；进服消息被清空的玩家也不再触发首次进服广播。如果有别的插件清空了所有进退服消息，请在那个插件里关闭该功能，UltiChat 的消息才会显示。
- 欢迎消息和欢迎标题中的在线人数，只计算进服玩家看得见的玩家（包括自己）。

### v4.0.1 (2026-12-24)

- @ 一个自己看不见的玩家（例如处于隐身状态）时，名字不再高亮，看起来和 @ 不在线的玩家一样。被提及的玩家仍会听到提示音。

### v4.0.0 (2026-12-23)

- 需要 UltiTools 7.8.0 或更高版本。请先升级 UltiTools，再更换模块 JAR。
- 聊天格式和频道格式新增 `{world}`，不需要 PlaceholderAPI。新安装的默认格式使用它，已有的配置文件不会改动。
- @提及必须写在线玩家的完整名字。Bob 在线时，`@Bobby` 不再高亮，也不会给 Bob 播放提示音。
- 未安装 PlaceholderAPI 时，聊天格式中的 `%player_world%` 显示发送者所在世界，不再原样显示。
- 写在 `{player}` 或 `{message}` 之后的 PlaceholderAPI 变量现在会正常替换。
- `autoreply.yml` 的规则写在一行里时，`/uchat autoreply add` 和 `setkeyword` 会拒绝保存。处理办法见[从旧版本升级](#从旧版本升级)。

### v3.0.0 (2026-12-06)

- 需要 Paper 26.3、Java 25 和 UltiTools 7.1.0 或更高版本。如果使用 PlaceholderAPI，需要 2.12.3 或更高版本。
- 新增自动禁言（`anti-spam.auto-mute`），默认关闭。
- 新增变量 `%ultichat_channel%` 和 `%ultichat_channel_display%`。
- 内置公告、进退服和欢迎文字、频道显示名和示例回复按每位玩家的语言显示，不再改写配置文件。改过关键词或回复的示例规则完全按配置执行。
- 只处理 Paper 的新版聊天事件。DiscordSRV 须设置 `UseModernPaperChatEvent: true`，不支持新版聊天事件的转发插件不兼容。
- 不再读取 `lang/`。改过的文字需要手工搬到 `messages/<语言>.yml`。
- 提及音效支持 `minecraft:ui.button.click` 这样的名称，旧名称仍然有效。
- 移除没有实际用途的 Vault 软依赖。
- 旧版出厂的频道格式留在 `channels.yml` 中，不再删除，也不会使用。

### v2.0.0 (2026-10-21)

以下内容描述 2.0.0 发布时的行为，其中涉及 `lang/` 和内置文字改写的部分只适用于 UltiTools 6.x。

#### 变更

- 需要 UltiTools-API 6.3.0 或更高版本。模块的 `api-version` 从已发布的 `v1.0.0` 中的 `620`
  提升至 `630`；更早的框架会拒绝加载本模块。

- `plugin.yml` 现在声明 `identify-string: ultichat`，即本模块在 UltiCloud 模块目录中的条目键。框架的更新检查和
  `/upm update` 会跳过未声明该键的模块，因此本模块现在会参与两者：带有同一键的更高发布版本会在启动时提示，
  并可用 `/upm update` 安装（UltiKits/UltiTools-Reborn#474）。更早的框架会拒绝加载本模块，并给出 UltiTools 版本过旧的警告
  （拒绝信息以 `plugin.yml` 的 `name:` 即 `UltiTools-Chat` 指称本模块）。

- `/uchat autoreply add <名称> <回复...>` 现在把该行剩余内容作为回复，`/uchat autoreply setkeyword <名称> <关键词...>`
  把该行剩余内容作为关键词，因此通过命令创建的规则可以用一句话回复、匹配词组。此前两者都只接受一个词，更长的内容会被当作用法错误拒绝
  （UltiKits/UltiChat#26）。

- `config/announcements.yml`、`config/chat.yml`、`config/channels.yml` 与 `config/autoreply.yml`
  中的消息与标题设置（公告、进出服消息、出厂频道的显示名与两条示例自动回复规则）在模块启动时按服务器语言写入，
  文件内容即模块显示的内容；此前它们是写死的英文，`language: zh` 对它们不起作用。
  仍为内置文本（任一语言的内置文本，或旧版本的出厂默认值）的设置会跟随 `language`：模块启动或执行 `/ul reload` 后改写为当前语言的文本。你改过的设置保持不变。若想保留内置文本又不让它跟随语言，
  请至少改动一个字符。示例自动回复规则只有在关键词与回复合起来仍是同一语言的内置文本时才算内置；关键词或回复任一被改过，
  该规则即归你所有。请在配置文件中修改这些设置：修改解压出的语言文件不会改变它们，已发布的版本也从不从语言文件读取它们。
  修改后的 `language` 在重启或完整的 `/ul reload` 后生效，单个模块的重载（如 `/uchat reload` 或 `/ul reload UltiChat`）不会读取它（UltiKits/UltiChat#18）。

- 早期版本出厂的三条频道格式（`{display}&f: {message}`、`{display}&7: {message}`、
  `&c[Staff] &f{player}&7: {message}`）现在会在模块启动时从 `config/channels.yml` 中移除，
  使文件与聊天显示一致；聊天行保持不变（UltiKits/UltiChat#16、#18）。

- `config/chat.yml` 中的 `anti-spam.duplicate-window` 现在会生效。它此前被文档描述为重复检测的时间窗口，
  但从未被读取：只要玩家最近 `anti-spam.max-duplicate` 条被接受的消息都是同一内容，无论发送于多久以前，
  新消息都会被判为重复。现在它的含义是：`0`（新的声明默认值）表示不按窗口过期，即上述旧的计数规则，
  但玩家 24 小时未发消息后其重复记录会被清除（内存上限，见下文 UltiKits/UltiChat#40 的条目）；
  正值（最大 600）表示以秒为单位的时间窗口，早于该窗口的保留消息不再计数。允许范围改为 0-600（原为 10-600）。
  **升级后果：**运行过早期版本的服务器，其自己的文件中已有 `duplicate-window: 60`（框架曾把旧默认值写入该文件），
  这个 60 现在会生效，因此该服务器上的重复检测会比升级前更宽松：在默认 `max-duplicate: 3` 下，
  同一消息发送三次后，只有当这三次中的第一次发送于 60 秒以内时，第四次才会被拦截。
  模块启动时与每次重载时，只要时间窗口大于 0，就会记录一条指明文件、键名与当前值的警告；
  将其设为 `0` 并执行 `/uchat reload`，即可恢复之前的重复计数规则（UltiKits/UltiChat#14）。

- 你在本版本之前编辑过的频道格式现在会生效。频道格式此前从未被应用，因此编辑它（例如把出厂的
  `{display}&f: {message}` 改色为 `{display}&e: {message}`）不会有任何显示；改动后它已不再是三条旧出厂字符串之一，
  因此现在会按原样生效：不含 `{player}` 或 `{displayname}` 的格式不会显示发送者名字，不含 `{message}` 的格式不会显示消息内容。
  模块启动时与每次重载时，对每个格式生效且缺少上述内容的频道，会记录一条指明文件、频道与需要添加什么的警告（UltiKits/UltiChat#16）。

#### 移除

- 从 `lang/en.json` 与 `lang/zh.json` 中移除语言文件条目 `spam_muted` 与 `no_permission`：从未有任何代码显示它们。
  玩家从不会被自动禁言（自动禁言已作为功能请求记录在 UltiKits/UltiChat#30），权限拒绝消息来自 UltiTools 自身已翻译的消息。

- 从 `config/chat.yml` 中移除了自动禁言设置 `anti-spam.mute-duration`。自动禁言此前有文档说明，
  但从未真正发生：本应禁言玩家的代码从未被调用，因此无论该设置为何值，都没有任何玩家被禁言过。
  防刷屏的行为与之前完全相同——触发冷却、重复或大写字母检测的消息会被拦截，玩家之后仍可照常发送合规消息。
  自己的文件中仍保留该键的升级服务器，会在模块启动与每次重载时收到一条指明文件与键名的警告；
  删除该键即可消除警告。移除该设置并不是否决自动禁言：它已作为功能请求记录在 UltiKits/UltiChat#30 中
  （UltiKits/UltiChat#15）。

#### 修复

- `/uchat autoreply add`、`setkeyword` 和 `remove` 现在只把被点名的那条规则写入 `config/autoreply.yml`（`remove` 则删除它），
  不写其他内容：其他每条规则（包括服务器运行期间服主手动添加或修改的规则）以及文件的其他每一行都逐字节保持不变。`add` 会拒绝文件中
  已有的规则名（包括上次重载后服主手动添加的规则），回复「规则 '<名称>' 已存在」；`setkeyword` 只写该规则的关键词，因此该规则
  响应内容的手动修改会保留；若服主已手动删除该规则，则不写入任何内容（回复见下文 UltiKits/UltiChat#51）。
  规则名按整体读取（包括其中的点）。此前命令保存整个配置：在框架 6.3.0 的写入规则下，手动改过的规则不会被修改或删除，
  命令却报告成功；框架拒绝的写入也被报告为成功。现在被拒绝的写入会回滚，并回复「规则 '<名称>' 未保存：<原因>。更改已回滚；
  请按服务器日志的提示修正 config/autoreply.yml，然后重新执行该命令。」模块自己关于覆盖服主修改的那一行，以及本版本早先用来
  取代它的框架覆盖警告（UltiTools-Reborn#527）都已不存在：服主写下的内容不再被覆盖（UltiKits/UltiChat#50）。

- `/uchat autoreply add` 和 `setkeyword` 现在向框架询问 `config/autoreply.yml` 是否已有该规则，询问与写入基于对文件的同一次读取
  （框架的 `MUST_BE_ABSENT` 与 `MUST_BE_PRESENT` 写入条件），不再在模块内部第二次读取该文件。有效的文件不再被拒绝：
  文件没有 `autoreply` 段、没有 `rules` 键、`rules:` 留空、`rules: {}`、只有注释，或设置写成扁平的 `"autoreply.rules":` 形式时，
  `add` 都会写入规则。此前命令回复「config/autoreply.yml 无法按当前内容读取，请执行 /uchat reload」，而该建议并无帮助，
  因为重载后文件依然如此。服主在上次重载后手动写入的规则仍不会被替换（「规则 '<名称>' 已存在」；只写了 `~` 的条目也算同名规则）。
  `setkeyword` 针对服主已删除的规则、或条目中没有 `keyword:` 行的规则，不写入任何内容，并回复「规则 '<名称>' 在
  config/autoreply.yml 中没有 keyword 行（……），因此未保存任何内容」；要给这样的规则设置第一个关键词，请直接编辑文件。
  框架无法读取或解析的文件，回复框架给出的原因（「规则 '<名称>' 未保存：<原因>。更改已回滚；……」）。被拒绝或失败的写入现在
  无论出于什么原因都会回滚内存中的规则集；此前只在 `IOException` 时回滚。**变更：** 服务器运行期间被服主删除的文件不含任何规则，
  因此 `add` 现在会重新创建该文件并只写入新规则（服主写下的内容不会被覆盖）；`setkeyword` 仍不写入任何内容。
  删除 `config/autoreply.yml` 后，请先执行 `/uchat reload` 再执行 `/uchat autoreply add`，否则文件中只有新规则，出厂示例规则
  `server-ip` 与 `rules-info` 不会恢复（UltiKits/UltiChat#51）。

- `/uchat reload` 现在如实反映框架的重载结果。框架只完成部分重载时，回复未重载的部分；重载失败时回复失败原因；
  只有全部重载成功才回复「UltiChat 配置已重新加载」。此前回复总是成功，重载失败时还会表现为未处理的错误
  （UltiKits/UltiChat#48）。

- `/uchat reload` 或 `/ul reload` 之后，已切换到某个已从 `channels.channels` 删除的频道的玩家，会被移到新玩家所进入的频道
  （见下方 `channels.default-channel` 条目：不需要权限的频道），并收到一行提示。此前该玩家仍留在被删除的频道里：
  聊天只在持有同一名称的玩家之间、不受范围或世界限制，不再送达其他人，也没有任何日志（UltiKits/UltiChat#45）。

- 当 `channels.default-channel` 指向 `channels.channels` 下没有定义的频道时，模块启动和每次重载时（频道启用的情况下）
  会在控制台点名，并说明新玩家改为进入哪个频道：已定义且不需要权限的 `global` 时用 `global`，否则用文件中第一个不需要权限的频道
  （不会选中 `/ch` 会拒绝玩家加入的频道）。此前该设置被无声接受，新玩家被放进一个不存在的频道。没有这样的频道时，
  新玩家都被放进那一个未定义的频道，警告中会如实说明（UltiKits/UltiChat#44）。

- 装有 PlaceholderAPI 时，进入、退出和欢迎文本现在会把模块自己的 `%online_players%` 与 `%max_players%` 显示为数字。
  出厂欢迎语此前把它们原样显示为占位符，因为文本先交给了 PlaceholderAPI，而没有任何扩展提供这两个占位符。
  现在先一次性替换模块自己的占位符，再把结果交给 PlaceholderAPI；昵称里含有的 `%token%` 仍按原样显示。
  这些文本里模块自己的 `{player}` 与 `{displayname}` 现在也会被替换；装有 PlaceholderAPI 时它们此前同样原样显示
  （UltiKits/UltiChat#42）。

- 在 `anti-spam.duplicate-window: 600` 时，与玩家保留的最新副本恰好相隔 600 秒的重复消息，现在按窗口设定被当作重复消息拦截；
  此前历史记录被提早一毫秒清除，该重复消息会被放行。冷却时间的比较已在同一轮核对，与它自己的清理一致（UltiKits/UltiChat#41）。

- UltiChat 无法使用的配置值现在会在模块启动和每次重载时于控制台点名，并说明实际做法：不是 Boss 栏颜色的
  `announcements.bossbar.color`（使用蓝色）、不是音效的 `mentions.sound`（现在播放默认音效，此前不播放）、
  不是 `contains`、`exact` 或 `regex` 的自动回复规则 `mode`（按 `contains` 匹配），以及无法编译的自动回复正则表达式（该规则永远不会触发）。
  此前这些情况都不会有任何提示。

- 防刷屏与自动回复冷却记录现在按经过时间清理，而不是在玩家离开服务器时清理。重连不会重置这两类记录，
  因此不能通过重连绕过检测。消息冷却检测会丢弃已满 60 秒的记录；`anti-spam.duplicate-window` 为正数时，
  超过 600 秒未发送被接受的消息后清除重复记录；为 `0` 时则在超过 24 小时后清除。自动回复冷却记录
  在 300 秒后过期。每分钟也会清理一次过期记录，因此停止聊天的玩家不会在服务器整个运行期间一直留下记录。
  并发聊天处理在清理过期记录时不再丢失刚记录的重复消息；每条聊天消息或匹配的自动回复也不再扫描所有
  被追踪的玩家（UltiKits/UltiChat#20、#34、#40）。

- 使用 `{displayname}` 的聊天格式现在按原样插入玩家显示名。此前显示名在填入 `{message}` 与 PlaceholderAPI 之前就放进了格式，
  因此含有 `{message}` 的昵称会让消息重复出现，含有 PlaceholderAPI 占位符（如 `%server_name%`）的昵称会像管理员写入的一样被展开。
  显示名中的颜色代码仍显示为颜色。出厂的 `chat.format` 使用 `{player}`，不受影响（UltiKits/UltiChat#32）。

- 消息中的引号现在只显示一个，例如 `Auto-reply rule 'greet' added.`。此前语言条目把每个引号都写成两个，玩家会看到两个。
  jar 中的文字已更正，服务器上由旧版本解压出的语言文件中的双引号也会显示为一个（UltiKits/UltiChat#37）。

- `/ch` 频道列表现在按配置原样显示频道显示名；未安装 PlaceholderAPI 时，加入、退出与欢迎消息按原样插入玩家显示名。此前值中若含有
  随后的占位符（如 `{1}`、`%online_players%`），会被其改写。

- `/uchat autoreply list` 与 `/uchat autoreply setkeyword` 现在按原样显示规则名、关键词和回复。此前值中若含有 `{1}`、`{2}`
  或 `{3}`，会被随后填入的占位符改写，显示出规则并不具有的内容（UltiKits/UltiChat#39）。

- `/uchat autoreply add`、`setkeyword` 或 `remove` 的保存恰好与面板更新自动回复规则同时发生时，命令现在会说明更改未生效（保存时面板替换了规则，
  请重新执行）。面板更新会整体替换规则集，因此命令的更改既未生效也未保存，而命令此前却报告成功。面板写入的规则保持不变
  （UltiKits/UltiChat#29）。

- `/uchat autoreply add` 现在拒绝包含 `.` 的规则名并说明原因。配置文件以规则名作为路径保存规则，`my.rule` 写入文件时会被拆成两个键：
  规则被改名为 `my` 且永远不会触发，而命令却报告已添加（UltiKits/UltiChat#25）。

- 防刷屏的拒绝提示现在跟随 `language` 设置。冷却、重复与大写字母过多三种拒绝提示原先在任何语言下都是写死的中文，
  而语言文件里其实已有它们；现在分别来自 `spam_cooldown`、`spam_duplicate` 与 `spam_caps`（`language: en` 下为
  `Please wait before sending another message.`、`Stop sending duplicate messages!`、
  `Please reduce the amount of uppercase letters.`），以红色显示。`language: zh` 下的措辞取自语言文件，与原先写死的文本
  略有不同（UltiKits/UltiChat#18）。

- `language: zh` 现在也对原先写死为英文的内容生效：`/ch` 与 `/uchat` 的帮助、从控制台执行 `/ch` 时的「仅限玩家」提示、
  两个命令的描述（由 `/help` 显示），以及关于频道格式缺少发送者或消息占位符、已应用的 `anti-spam.duplicate-window`、
  本版本不再读取的配置键与 `config/autoreply.yml` 保存失败的控制台日志。它们的英文措辞不变。

- `config/announcements.yml` 中的公告间隔设置 `announcements.chat.interval`、
  `announcements.bossbar.interval` 与 `announcements.title.interval` 现在会生效。它们此前有文档说明却从未被读取：
  无论文件中写什么，公告一直分别每 300、60、600 秒播报一次。数值单位为秒，默认值不变（300 / 60 / 600），
  因此从未改过的服务器不会看到任何变化；改过的服务器现在会按其配置的间隔播报——**包括升级前编辑过的值：
  它此前不起作用，本版本首次加载时开始生效**。原先 10 到 3600 秒的允许范围已取消，范围改为框架的 1 秒到约 3.4 年，
  因此 1 到 9 秒（原范围不接受）以及超过一小时的间隔都会被接受并生效——聊天公告设 `interval: 1` 即每秒发送一条。
  修改后的值在执行
  `/ul reload`（或 `/uchat reload`）时生效，无需重启，并保持每条公告在周期中的位置——下一次播报在上一次之后
  一个新间隔，若该时刻已过则在下一个 tick。小于 1 秒（或大于约 3.4 年）的值会在启动时使模块拒绝加载，
  并提示键名；重载时则忽略该值并警告，继续使用正在运行的间隔。此功能使用框架的配置绑定定时器
  （UltiKits/UltiTools-Reborn#531），因此本版本需要 UltiTools 6.3.0 或更高版本，并声明 `api-version: 630`
  （UltiKits/UltiChat#13）。

- `config/channels.yml` 中频道自己的 `format:` 现在会作用于该频道成员的聊天行，前提是 `channels.enabled`
  与（`config/chat.yml` 中的）`chat.format-enabled` 均为 true（默认如此）；任一关闭时不使用任何频道格式，与之前相同。
  它此前有文档说明却从未被使用：
  每个频道的聊天行都是全局 `chat.format` 前加频道显示名，未设置自有格式的频道现在仍是如此。
  在频道格式中，`{display}` 会被替换为频道显示名，与 `{player}`、`{displayname}`、`{message}` 并用。
  本模块出厂的频道不再设置格式。**升级的服务器：**早期版本曾把三条格式写入每台服务器的 `channels.yml`
  （global 为 `{display}&f: {message}`，local 为 `{display}&7: {message}`，
  staff 为 `&c[Staff] &f{player}&7: {message}`），其中两条不含玩家名。与这三条字符串之一完全相同的格式
  会在模块启动时从 `channels.yml` 中移除，因此升级后服务器的聊天显示与之前完全相同，文件也如实反映这一点。
  代价是：无法刻意选用这三条字符串本身——只要改动任意一个字符（例如加一个空格），该格式就会被视为你自己的格式并生效
  （UltiKits/UltiChat#16、#18）。

- 使用 `/uchat autoreply add`、`/uchat autoreply setkeyword` 与 `/uchat autoreply remove`
  更改的自动回复规则，现在会在命令执行时立即写入 `config/autoreply.yml`，
  因此能在 `/uchat reload` 与 `/ul reload` 后保留；此前只有干净地停止服务器才会保存，
  任一 reload 都会静默丢弃自上次停止以来的所有规则更改。若文件无法写入，
  规则集会保持原样，且发送者会收到保存失败的提示，而不是被告知已添加、已更改或已移除。
  只写入命令点名的规则；文件其余部分的处理见上文 UltiKits/UltiChat#50（UltiKits/UltiChat#17）。

- 卸载本模块（`/upm uninstall UltiTools-Chat`）现在会真正移除其命令（`/uchat`，以及启用频道时的 `/ch`/`/channel`），
  并使其聊天、进出服、频道与自动回复监听器停止触发。此前本模块的空卸载方法替换了
  框架的卸载方法，因此执行 `/upm uninstall` 后其命令与监听器会一直生效，直到服务器重启
  （UltiKits/UltiChat#23）。

### v1.0.0 (2026-02-18)

- 新增：自动回复系统，支持包含/精确/正则三种匹配模式，多行回复，控制台命令触发
- 新增：自定义聊天格式，支持 PlaceholderAPI 变量和颜色代码
- 新增：入退服消息定制，包括进入消息、离开消息、欢迎文字、欢迎标题和首次入服广播
- 新增：定时广播系统，支持聊天消息、Boss 栏和标题三种广播方式
- 新增：@提及功能，高亮提示和音效通知
- 新增：聊天频道系统，支持全局/本地/自定义频道，范围限制和跨世界控制
- 新增：防刷屏功能，包括发送冷却、重复检测、大写限制（这个版本也列出了自动禁言，但它没有生效，自 3.0.0 起才可用）
- 新增：自定义表情符号，`:shortcode:` 短代码替换为 Unicode 字符
