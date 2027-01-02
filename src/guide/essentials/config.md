<script setup>
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# 配置文件

全服设置在 `plugins/UltiTools/config.yml`。第一次改可以先试控制台语言。备份文件，把 `fallback-language` 改成 `zh`，在控制台输入 `ul reload`，查看日志里的「后备语言」。改回原值再重载即可恢复。

```text
[UltiTools] 后备语言：zh（配置选择；可在 config.yml 中设置 fallback-language 覆盖）
```

<ManualDiagram kind="choice" title="我想改什么？" :items="[
  ['存储、语言或面板', 'config.yml'],
  ['某个模块的功能', 'pluginConfig/'],
  ['一条提示的文字', 'messages/']
]" />

- [换存储或迁移数据](./database#move-data)。**只改类型不会搬数据。** 先停掉所有写入同一份数据的服并备份。
- [改语言或提示文字](./language)、[固定玩家开关](./player-settings#fixed)、[改模块设置](#模块配置)。
- [限制面板能做的事](./restful-api#功能与开关)、[隐藏日志里的命令参数](#redact-sensitive-commands)。

找到已有的键，保留原来的缩进，用空格对齐。像 `"yes"`、`"12:00"` 这样的文字要加引号。改好后先查[哪些设置要重启](#重载配置)。

## 核心配置（config.yml）

### 7.18.0 新服的完整默认配置 {#完整配置示例-7-10-0-自带默认值}

下面只列自带的设置，省略注释。**用来对照，不要整份覆盖自己的配置。** 数据库密码和邮件服务器地址是示例。请勿分享实际密码。

::: warning 从旧版升级后请对照一遍
UltiTools 不会用新的默认值替换文件里已有的键。升级后，或者曾经照抄过旧版示例，请把自己的文件和下方默认值对照，重点看这两处：

- `ultipanel.commands.blocklist`：现在还包含 `execute`、`return` 和 `function`，旧文件里没有就自己补上。
- `mysql.connectionTimeout`：现在是 `3000`，旧文件里可能还是 `30000`。

从 7.18.0 起，启动时会把缺少的设置连同默认值和注释补进文件，包括 `datasource.allow-json-fallback` 和 `logging.redact-sensitive-commands`。更早的版本缺少这两项时使用默认值，要改时自己加上。

旧文件里的 `ultipanel.logging.batch` 已经不起作用，可以删掉。
:::

::: details 展开 config.yml 的全部默认值

```yaml
datasource:
  type: "sqlite"
  allow-json-fallback: false
  flushRate: 10
language: "auto"
fallback-language: "auto"
sqlite:
  synchronous: NORMAL
mysql:
  enable: false
  host: localhost
  port: 3306
  username: root
  password: password
  database: ultitools
  connectionTimeout: 3000
  connectTimeout: 3000
  socketTimeout: 30000
  failFastMillis: 5000
  keepaliveTime: 60000
  maxLifetime: 1800000
  connectionTestQuery: "select 1"
  maximumPoolSize: 8
  cachePrepStmts: true
  prepStmtCacheSize: 250
  prepStmtCacheSqlLimit: 2048
player-settings:
  enabled: true
  command: settings
  fixed:
email:
  enable: false
  smtp:
    host: "smtp.example.com"
    port: 587
    username: ""
    password: ""
    ssl: false
    starttls: true
    connectionTimeout: 10000
    readTimeout: 10000
  from:
    address: ""
    name: ""
  debug: false
logging:
  redact-sensitive-commands: true
snapshots:
  enabled: true
ultipanel:
  logging:
    error-reporting:
      enabled: true
      dedup-window-seconds: 300
      max-errors-per-batch: 10
      sample-after-count: 10
      sample-rate: 0.1
    action-log:
      max-size-bytes: 1048576
      max-files: 5
  commands:
    blocklist:
      - op
      - deop
      - stop
      - restart
      - reload
      - ban-ip
      - pardon-ip
      - whitelist
      - save-off
      - save-all
      - execute
      - return
      - function
  files:
    editable-roots:
      - plugins
      - logs
  capabilities:
    monitoring: true
    logs: true
    player-events: true
    file-read: true
    file-write: false
    file-delete: false
    commands: false
    server-properties: false
    power-actions: false
    player-actions: false
    player-bans: false
    world-settings: false
    schedule: false
item-names:
  enabled: true
dialog-panel:
  self-host: true
  mode: "auto"
  url: ""
  controls: "auto"
  controls-url: ""
  animations: true
  images:
    disabled: []
    merged: []
  colors: {}
```

:::

### 配置项说明

| 配置项 | 说明 | 默认值 |
|--------|------|--------|
| `datasource.type` | 数据存储方式：`json`、`sqlite` 或 `mysql`，必须小写 | `sqlite` |
| `datasource.allow-json-fallback` | 配置的存储用不了时怎么办（7.10.0 起）。`false` 时 UltiTools 拒绝启动；`true` 时改用 JSON 存储启动，期间的数据以后不会合并回去，见[数据库指南](/guide/essentials/database#store-unusable) | `false` |
| `datasource.flushRate` | JSON 自动保存间隔（秒）。`0` 按 10 秒处理；负数会关闭定时保存，并在控制台给出警告 | `10` |
| `language` | 界面语言。`auto` 跟随每位玩家的客户端语言，`zh` 或 `en` 对全服固定 | `auto` |
| `fallback-language` | 控制台语言，也用于玩家语言没有翻译的情况，见[语言指南](/guide/essentials/language) | `auto` |
| `sqlite.synchronous` | SQLite 的写盘方式，见[数据库指南](/guide/essentials/database#sqlite-设置) | `NORMAL` |
| `mysql.enable` | 启用 MySQL 连接 | `false` |
| `mysql` 的其他键 | 连接信息、超时和连接池，见[数据库指南](/guide/essentials/database#mysql-配置) | 见上方示例 |
| `email.enable` | 启用可选的 SMTP 邮件服务 | `false` |
| `email.smtp` / `email.from` | SMTP 连接与发件人设置 | 7.18.0 起新文件的两个发件人字段都留空，发信时用 `email.smtp.username` 作地址、`UltiTools` 作名字 |
| `logging.redact-sensitive-commands` | 服务器日志里隐藏敏感命令后面的内容（7.10.0 起），见[下文](#redact-sensitive-commands) | `true` |
| `snapshots.enabled` | 自动保存数据的副本（7.14.0 起），见[数据快照](/guide/essentials/database#data-snapshots) | `true` |
| `player-settings.enabled` | 提供玩家的个人设置页（7.14.0 起），见[个人设置页](/guide/essentials/player-settings) | `true` |
| `player-settings.command` | 打开个人设置页的命令（7.14.0 起） | `settings` |
| `player-settings.fixed` | 替所有有权限的玩家固定的开关（7.14.0 起），见[固定某一项](/guide/essentials/player-settings#fixed) | 空（没有） |
| `ultipanel.logging` | 错误报告与面板操作日志，见[日志设置](#日志设置) | 见上方示例 |
| `ultipanel.commands.blocklist` | 面板不能执行的命令 | 见上方示例 |
| `ultipanel.files.editable-roots` | 面板可以访问的目录，相对服务器根目录 | `plugins`、`logs` |
| `ultipanel.capabilities` | 面板各项功能的开关，见[网页面板](/guide/essentials/restful-api#功能与开关) | 见上方示例 |
| `item-names.enabled` | 页面首次需要某种语言的物品名时从 Mojang 下载。设为 `false` 就只显示英文，不下载 | `true` |
| `dialog-panel.mode` / `controls` | [面板材质包](./module#dialog-panel)和控件包，分别设为 `"off"` 取消对应询问 | 都是 `auto` |
| `dialog-panel.self-host` | 通过游戏端口用 HTTP 提供下载。代理拦截 HTTP 时可设为 `false` | `true` |
| `dialog-panel.animations` | 淡入和加载动画 | `true` |
| `dialog-panel.images` / `colors` | 图片包例外清单和自定义颜色 | 空 |

**玩家可以看到下载地址。** 不要把密钥写进 `dialog-panel.url` 或 `controls-url`。镜像要提供原样的 ZIP。下载图片包时，玩家客户端会直接访问作者的下载站。

7.14.0 到 7.17.0 缺少 `snapshots` 和 `player-settings` 时，要改默认值就自己加上。7.18.0 起，启动时会补上缺少的节。

绑定面板请在服务器控制台执行 `ulticloud login`；自带配置没有 `account.username` 或 `account.password` 设置。

关联面板后哪些数据会离开服务器、各由哪个开关控制，见[关联后会发送哪些数据](/guide/essentials/account-bind#关联后会发送哪些数据)。服务器还会在自己的磁盘上（`.ultikits/history`）保留最近的历史：最多 5,000 行控制台日志和 7 天的玩家进出记录，受同一组开关控制，解除关联或凭据被撤销后删除。

### 日志设置

下面两个键不在自带文件里，需要时加到 `ultipanel.logging` 下：

```yaml
ultipanel:
  logging:
    levels:
      - info
      - warning
      - error
    excluded-loggers:
      - "SomePlugin"
```

- `levels`：发给面板的日志级别，可选 `debug`、`info`、`warning`、`error`。不写时为 `info`、`warning`、`error`。
- `excluded-loggers`：名称以所填文字开头的日志来源不会发给面板，也不会产生错误报告。不写时不排除任何来源。

其余设置的取值范围：

| 配置项 | 说明 | 允许的值 |
|--------|------|----------|
| `error-reporting.dedup-window-seconds` | 同一错误在这段时间内只上报一次（秒） | 不小于 1 的整数 |
| `error-reporting.max-errors-per-batch` | 每批最多上报几个错误 | 不小于 1 的整数 |
| `error-reporting.sample-after-count` | 同一错误超过这个次数后开始抽样 | 不小于 0 的整数 |
| `error-reporting.sample-rate` | 抽样比例，`0.1` 即 10% | 0 到 1 |
| `action-log.max-size-bytes` | 单个面板操作日志文件的大小（字节） | 不小于 0 的整数 |
| `action-log.max-files` | 保留几个操作日志文件 | 不小于 1 的整数 |

超出范围的值不会生效，继续使用原来的值，控制台会有提示。如果 `dedup-window-seconds` 超出范围，`error-reporting` 下这次的其他修改也都不会生效。

### 隐藏日志里的敏感命令 {#redact-sensitive-commands}

7.10.0 起，玩家执行敏感命令时，服务器日志里 `issued server command` 那一行只留下命令名，后面的内容显示为 `***`，例如装了 UltiLogin 时的 `Steve issued server command: /logadmin ***`。`/login` 等带密码的命令会由 UltiLogin 再遮一次，显示为 `/login ******`。控制台和 `logs/latest.log` 都是如此。哪些命令算敏感命令由模块和插件登记，不用你设置。

要按玩家输入的原文记录，把 `config.yml` 里的开关改成 `false`，再执行 `/ul reload`：

```yaml
logging:
  redact-sensitive-commands: false
```

- 这里的 `logging` 写在最外层，和 `ultipanel.logging` 不是同一个。
- 发送到 UltiCloud 的内容始终隐藏，不受这个开关影响。UltiLogin 自己也会遮住日志里的密码，同样不受影响。
- 只处理这一行。命令执行出错时服务器写的报错，以及其他插件写的日志，仍可能包含原文。

## 模块配置

每个模块的配置文件存放在 `plugins/UltiTools/pluginConfig/模块名/` 目录下。“模块名”是 `/ul list` 显示的名称，其中四个模块与文档标题不同：UltiChat 是 `UltiTools-Chat`，UltiEconomy 是 `UltiTools-Economy`，UltiKits 是 `UltiTools-Kits`，UltiMenu 是 `UltiTools-Menu`。具体配置项请参考各模块的文档。

### 重置设置与留空设置（6.3.0 起）

下面讲的是模块配置文件。核心配置 `plugins/UltiTools/config.yml` 不存在时会自动创建。7.18.0 起，启动时还会补回删掉的设置。要让一节留空，只留下节名和冒号，例如 `email:`。`ultipanel:` 例外，留空也会补回。

- **恢复默认值**：删掉这个设置，然后重启服务器。要删的是：它的键所在的那一行、下面属于它的值的所有行（列表就是每一行 `- ...`），以及紧挨在它上面的说明注释。启动时框架会把缺少的设置连同默认值和说明注释补回，能安全写入时，文件里其他内容一个字节都不改。

  遇到手动对齐的行尾注释、行尾空格、YAML 锚点，或缺少的设置需要紧接在另一个冒号后没有值的设置后面插入（不同于下文整节删空的情况）等布局时，框架可能拒绝写入：文件保持不动，在内存中使用默认值。如果控制台显示 `Configuration file <path> was not written: <reason>. Keys this write would have changed: <keys>. The values in memory are used; the file is unchanged.`，请修改原因中指出的行；若没有行号，则检查列出的键，然后重启（锚点则按整份文件的警告处理）。

  如果列表只删了键那一行，留下了下面的 `- ...` 行，文件通常就无法读取了：控制台会显示 `Cannot load <文件>: ...; file will not be overwritten`，在你删掉这些行之前，这个文件里的所有设置都使用默认值；否则这些行会被上面那个设置当成它的值的一部分。
- **让文字设置留空**：写成空字符串，例如 UltiChat `chat.yml` 里 `join-quit.title` 下的进服标题副文本 `sub: ''`。**不要删掉这一行**——删掉的设置会在下次启动时以默认值补回，那是“恢复默认值”，不是“留空”。空字符串不会被启动、重载或保存改写。

  数字、true/false 这类非文字设置没有“留空”：写 `''` 时控制台会给出一条警告，并使用默认值，文件不会被改动。

  有些文字设置不能为空，例如 UltiChat `announcements.yml` 里 `announcements.chat` 下的 `prefix`：在这类设置上写 `''`，控制台会提示模块 `refused to load` 并指出字段（例如 `field 'chatPrefix' must not be empty`，这里显示的是代码里的字段名，与文件里的键名不同），模块不会加载；如果是 `/ul reload`，这次重载会被拒绝，继续使用运行中的值。这类设置请改写成别的文字。
- **删光了某一节下的所有设置**：例如删掉 `messages:` 下面唯一的一行，只留下 `messages:`（冒号后面什么都没有）。下次启动时，框架会把缺少的设置补回到这一行下面。这一行的键名和注释保持不变，只有多余的空格可能被整理（例如 `messages :   # 备注  ` 会变成 `messages: # 备注`）。你在下面注释掉的行会留在原处，前提是这些注释行紧跟在这一行下面、中间没有空行，并且缩进和文件其他地方一致；

  否则（前面有空行、两段注释之间有空行、或注释缩进得更深）框架不会补回，控制台会提示行号，删掉空行或调整缩进后再重启即可。
- **写成空值的节**：`messages: {}`、`messages: ~` 或 `messages: null` 是你自己写的值，框架不会改动它，缺少的设置也不会补进去。控制台会提示这一行的行号：删掉冒号后面的值（只留下 `messages:`），下次启动就会补回；或者手动添加这些设置。

## 重载配置

修改配置文件后，可以使用以下命令重载：

```text
/ul reload          # 重载核心配置和所有模块的配置
/ul reload 模块名   # 只重载指定模块的配置
```

模块名用 `/ul list` 显示的名称，不分大小写，例如 `/ul reload UltiTools-Chat`。

核心配置 `plugins/UltiTools/config.yml` 只有不带模块名的 `/ul reload` 才会重新读取，而且下表中有几项必须重启：

| 核心配置项 | 怎样生效 |
|------------|----------|
| `datasource`、`sqlite`、`mysql` | 重启服务器 |
| `email.smtp`、`email.debug` | 重启服务器 |
| `ultipanel.commands.blocklist` | 重启服务器 |
| `ultipanel.files.editable-roots` | 重启服务器 |
| `player-settings.enabled`、`player-settings.command` | 重启服务器 |
| `item-names`、`dialog-panel` | `/ul reload` 或重启。检查材质包询问时要重新进服 |
| `player-settings.fixed`、`snapshots.enabled` | `/ul reload` 或重启 |
| `language`、`fallback-language` | `/ul reload` 或重启 |
| `email.enable`、`email.from` | `/ul reload` 或重启 |
| `logging.redact-sensitive-commands` | `/ul reload` 或重启 |
| `ultipanel.logging`、`ultipanel.capabilities` | `/ul reload` 或重启 |

7.10.0 起，如果文件里有的设置用不了，被默认值代替或被跳过，`/ul reload <模块名>` 会提示 `只重载了一部分；未重载：`，后面写明文件、键名和原因；以前会提示重载成功。处理办法见[故障排除](/guide/essentials/troubleshoot#partial-reload)。

::: tip
`/ul reload` 只重载配置和消息，不会重新加载模块 JAR。如果你修改了模块的 JAR 文件，需要重启服务器。
:::
