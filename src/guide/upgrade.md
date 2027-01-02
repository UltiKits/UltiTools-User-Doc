<script setup>
import ManualDiagram from '../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# 升级指南

先查**正在运行的 UltiTools 版本**。看最近一次启动日志，或在控制台输入 `version UltiTools`。再用 `ul list` 记下模块版本，选一条能在升级后核对的玩家记录，例如家的位置或账户余额。

<ManualDiagram kind="choice" title="现在用哪个版本？怎么升？" :items="[
  ['6.x', '同时换服务端、Java 和模块'],
  ['7.x 单服', '在 7.x 内更新'],
  ['多服共用 MySQL', '全部停服，一起更新']
]" />

先做[升级前的准备](#prepare)，再看[从 6.x 升级](#from-6x)或[7.x 之内更新](#update-7x)。**不论哪个版本，多服共用数据库都要按[共用数据库的顺序](#shared-database)操作。** 已经换好版本了？看[启动检查](#check)或[退回旧版本](#rollback)。

::: danger 升级到 7.10.0 或更新版本之前，先查一遍日志
日志里有 `数据存储降级`（英文为 `Data store downgraded`）的服务器，现在实际用的是 JSON 存储，**原存储仍不可用时，按新版本的默认设置启动，UltiTools 会拒绝启动**。请先完成[检查正在使用的数据存储](#check-datastore)。
:::

三种情况都遵守同一个顺序：**停服 → 备份 → 换 UltiTools → 换模块 → 启动检查 → 放玩家进来**。各模块要求的最低 UltiTools 版本不同，目前最高为 7.15.0。安装前请核对各模块页面的版本要求。只换模块时，旧框架会拒绝加载要求更高版本的模块。模块没有加载时，它的功能全部失效：例如 UltiLogin 没有加载，玩家就不会被要求登录。所以检查完成之前不要让玩家进服。

## 升级前的准备 {#prepare}

### 检查正在使用的数据存储 {#check-datastore}

7.10.0 起，`config.yml` 里配置的数据存储用不了时，UltiTools 默认拒绝启动。服务器会继续运行，但所有模块都不工作，包括登录保护。只有主动打开 `datasource.allow-json-fallback` 才会改用 JSON。

升级前请这样检查：

1. 在最近一次启动的日志里（`logs/latest.log`）搜索 `数据存储降级` 和 `Data store downgraded`。`latest.log` 里找不到启动记录时（连 `数据存储方式` 或 `Data Storage Method` 那一行也没有），去 `logs/` 里看最近一次启动那天的压缩日志（`.log.gz`），或者重启一次再查。
2. 两个都没有，也确认 `数据存储方式`（英文为 `Data Storage Method`）后面的类型和 `datasource.type` 一致，就不用处理。
3. 找到了，说明服务器现在用的是 JSON，不是你配置的存储。停服并[备份](#backup)后，在换 UltiTools 之前选一种：
   - **保留现在的数据**：把 `datasource.type` 改成 `json`。
   - **改用原来配置的存储**：修好 MySQL 的设置，见[故障排除](/guide/essentials/troubleshoot#数据库连接失败)；如果是 `datasource.type` 写错或大小写不对（例如 `SQLite`），改成正确的小写。现在的数据在 JSON 里，不会出现在改用的存储里。

数据不会在两种存储之间搬动，也不会合并，请先想清楚要保留哪一份。

使用 MySQL 的，还要保证 MySQL 比 Minecraft 服务器先启动。哪些情况会拒绝启动、要等多久、怎样恢复以前的行为，见[配置的存储用不了时](/guide/essentials/database#store-unusable)。

### 阅读升级说明

**升级前**先看下方的[各版本变化](#_7-7-1-之后服主会注意到的变化)。从 7.14.1 直接升到 7.18.0 时，换 JAR 前要检查材质包、磁盘空间、数据库备份和以玩家身份执行命令的脚本。

- UltiTools：看[发布页](https://github.com/UltiKits/UltiTools-Reborn/releases)里从你现在的版本到最新版之间的每一版。
- 模块：打开 `https://github.com/UltiKits/<模块名>/releases`，看中间每一版的 Upgrade notes（升级说明）。跨多个版本时不能只看最新一版。

有些模块升级前后要多做一步：

| 模块 | 要做什么 |
|---|---|
| [UltiEconomy](https://github.com/UltiKits/UltiEconomy/releases) | 运行过 2.0.0 的服务器，升到 5.x 时可能拒绝启动，直到在 `config/currencies.yml` 里设好 `account-currency`。填写账户一直使用的货币，填错会把余额永久混在一起。首次启动新版本的那次重启不要更换主货币，也不要新增货币。请在升级前先设好：用 `/upm` 更新时，如果 5.x 拒绝启动，会退回旧版本，设好后要重新执行一次更新命令并重启 |
| [UltiTrade](https://github.com/UltiKits/UltiTrade/releases) | 停服前先让玩家结束所有交易。从 3.0.0 或更早版本升级、并且已在使用 MySQL 的，停服备份后对数据库执行一次 [`mysql-trade-log.sql`](https://github.com/UltiKits/UltiTrade/blob/v4.0.2/docs/mysql-trade-log.sql)。新安装以及 SQLite、JSON 存储不用执行 |
| [UltiWorlds](https://github.com/UltiKits/UltiWorlds/releases) | 开启了背包隔离的，先看 [UltiWorlds 的升级步骤](/module/ultiworlds#已经启用背包隔离)。从 4.0.0 或更早版本升级时，以前在 X 坐标为 0 处用 `/world setspawn` 保存、一直没有生效的出生点，会直接生效，见[说明](/module/ultiworlds#spawn-x0) |
| [UltiKits](https://github.com/UltiKits/UltiKits/releases) | 价格写成 `.inf` 的礼包在 4.0.0 起会变成免费。升级前改成正常的价格，或用权限限制领取 |

使用 JSON 存储时，请把数据文件夹里手动复制的副本（例如 `<id> - 副本.json`）移到别处。文件名与文件里的 ID 不一致时，对应的数据表会被拒绝打开，模块可能因此不加载。

### 7.7.1 之后服主会注意到的变化

从当前版本的下一版开始，一直读到目标版本。**从 7.14.1 升到 7.18.0，就从 [7.15](#v715) 读到 [7.18](#v718)**。之后先[备份](#backup)，再换文件。

- [7.7.2–7.9 · 存储与启动](#v77)
- [7.10–7.13 · 权限、报错和邮件](#v710)
- [7.14 · 快照和玩家数据](#v714)
- [7.15–7.16 · 材质包和对话框](#v715)
- [7.17 · 数据转换和磁盘空间](#v717)
- [7.18 · 命令和配置](#v718)


#### 7.7.2–7.9 · 存储与启动 {#v77}

| 版本 | 变化 | 要不要做什么 |
|---|---|---|
| 7.7.2 | `mysql.connectionTimeout` 的默认值改为 3000 毫秒 | 配置文件里已有的 `30000` 会保留。想缩短等待，改成 `3000` 后重启 |
| 7.7.2 | 新建的 MySQL 表使用 `utf8mb4` 编码 | 已有的表不会自动转换，编码不是 `utf8mb4` 的可能存不了表情符号，每次启动时控制台会对这样的表给出警告。不影响现有数据，可以不处理；要转换的话，停服备份后按 [COMPATIBILITY.md](https://github.com/UltiKits/UltiTools-Reborn/blob/v7.9.0/COMPATIBILITY.md) 里 `utf8mb4` 一段（英文）手动转换 |
| 7.7.2 | 通过 RCON 执行的多数 `/upm` 命令，结果显示在服务器控制台 | 依赖 RCON 返回内容的脚本要改为查看控制台 |
| 7.7.2 | JSON 数据文件名与文件里的 ID 不一致时，拒绝打开该表 | 升级前移走手动复制的副本 |
| 7.7.4 | 写成一行的映射（例如 `rules: {a: b}`）不能追加新条目 | 改成每个条目单独一行 |
| 7.8.0 | `sqlite.synchronous` 默认为 `NORMAL` | 断电或系统崩溃可能丢失最后几次写入。想每次写入都落盘，设为 `FULL` 并重启 |
| 7.8.0 | `mysql.socketTimeout` 默认为 30 秒 | 超时的语句仍可能在 MySQL 里执行完成，重做之前先核对数据 |
| 7.9.0 | 模块里有两个同名的 Bean 时不再加载（错误码 `ULTI-2004`） | 向模块作者要更新版本。正在用 7.8.0 的，可以在升级前搜索日志里的 `Duplicate @Bean name`；更旧的版本不会提示，升级后请在启动日志里搜索 `ULTI-2004` |
| 7.9.0 | 已关联面板的服务器会在 `.ultikits/history` 保留近期记录：最近 5,000 行控制台日志，7 天内的玩家进出和运行指标 | 不用处理。解除关联会删除这些文件；关闭 `ultipanel.capabilities` 里的 `logs`、`player-events` 或 `monitoring` 可以不记录对应内容 |

#### 7.10–7.13 · 权限、报错和邮件 {#v710}

| 版本 | 变化 | 要不要做什么 |
|---|---|---|
| 7.10.0 | 配置的数据存储用不了时，UltiTools 拒绝启动，不再改用 JSON 存储。服务器继续运行，但模块都不工作 | **升级前**先[检查正在使用的数据存储](#check-datastore)。要恢复以前的行为，设置 `datasource.allow-json-fallback: true`，代价见[数据库指南](/guide/essentials/database#store-unusable) |
| 7.10.0 | 模块 `plugin.yml` 里声明的权限默认值开始生效，玩家的权限可能变多或变少 | 升级后用一个普通玩家账号核对权限。不合适的，用权限插件或 `permissions.yml` 覆盖，见[权限](/guide/essentials/permission#module-defaults) |
| 7.10.0 | 配置文件里的选项值不再区分大小写。以前把 `BOTH` 写成 `both` 会被忽略并使用默认值，现在会生效 | 升级前在日志里搜索 `skipped or using the declared default`，看有没有因为大小写被忽略的值，确认它就是你想要的 |
| 7.10.0 | 服务器日志里，敏感命令后面的内容显示为 `***` | 不用处理。要按原文记录，见[隐藏日志里的敏感命令](/guide/essentials/config#redact-sensitive-commands) |
| 7.10.0 | `/ul reload <模块名>` 遇到用不了的设置时，提示只重载了一部分，并列出这些设置；以前提示成功 | 按提示改正设置后再重载 |
| 7.10.0 | 新增 `/ul owed list` 等文字命令，处理发放途中因崩溃中断的物品。用到它时，数据存储里会多一张 `ultitools_owed_items` 表 | 平时不用处理。启动日志提到 `/ul owed list` 时，见[故障排除](/guide/essentials/troubleshoot#owed-items) |
| 7.10.0 | 使用 MySQL 时，已有的列比模块需要的窄，控制台会给出警告和一条 `ALTER TABLE` 语句 | UltiTools 不会自己执行它。要执行的话，先停服备份，并和 `SHOW CREATE TABLE` 的结果对照，补上要保留的字符集、默认值等设置 |
| 7.10.0 | `/upm uninstall` 的名字同时对应一个没有加载的模块和一个等待安装的模块时，不做任何改动 | 按提示里列出的命令，先撤销等待中的安装，再卸载 |
| 7.10.0 | 从面板成功踢出玩家后，面板显示已完成；以前会误报踢出被取消 | 不用处理 |
| 7.13.1 | 邮件服务器使用 Java 不信任的证书（例如自签名证书）时，UltiTools 通过 SSL 或 STARTTLS 发不出邮件 | **升级前**用运行服务器的那个 Java 处理：把 `<Java 目录>/lib/security/cacerts`（Windows 上是 `<Java 目录>\lib\security\cacerts`）复制到服务器目录，命名为 `mail-truststore`，副本只读时改为可写（Linux 上执行 `chmod u+w mail-truststore`）；在服务器目录执行 Java `bin` 目录里的 `keytool -importcert -alias mail -file mail.cer -keystore mail-truststore -storepass changeit`，导入邮件服务器的证书 `mail.cer`；再在启动命令的 `-jar` 之前加上 `-Djavax.net.ssl.trustStore=<副本的完整路径>` |

#### 7.14 · 快照和玩家数据 {#v714}

| 版本 | 变化 | 要不要做什么 |
|---|---|---|
| 7.14.0 | 自动保存 SQLite 和 JSON 数据的副本，约占数据大小的 5 倍 | 升级前看一眼硬盘剩余空间。更新后第一次启动会先保存再打开数据，可能更慢。不想要就关掉，见[数据快照](/guide/essentials/database#data-snapshots) |
| 7.14.0 | 使用 MySQL 时不会自动保存副本 | 每次更新前自己导出数据库 |
| 7.14.0 | 模块或插件提供开关时，玩家可以用 `/settings` 自己开关 | 不用处理。要固定某一项、改名或关闭，见[个人设置页](/guide/essentials/player-settings) |
| 7.14.0 | 模块或插件可以在游戏期间替玩家保管背包和经验 | 平时不用处理。退回旧版本之前先结束所有游戏，见[故障排除](/guide/essentials/troubleshoot#player-holds) |
| 7.14.1 | 配置文件里的文字没加引号，被 YAML 读成别的内容时，控制台会给出警告，例如 `12:00` 读成 `720`，`yes` 读成 `true`。以前也这样读，只是没有提示 | 在日志里搜索 `not in quotes`，按每条警告给出的写法加上引号。每个文件最多逐条列出 10 处，更多的改完并重启后会再列出 |
| 7.14.1 | 有的模块把多个配置文件放在同一个文件夹里。在里面增删 `.yml` 文件后，执行 `/ul reload` 就会读入新文件、停用删掉的文件；以前要重启 | 删过文件，或者新文件读不进时，回复会说只重载了一部分，并列出这些文件。删掉的文件出现在里面是正常的；读不进的按控制台写的原因改好，再重载。模块没有跟着变化时，重启服务器。模块自带的文件删掉后，下次启动可能重新生成 |
| 7.14.1 | 模块或插件提供开关时，玩家登录期间就会读取自己的选择。数据库很慢或连不上时，登录最多多等 2 秒，玩家仍能进服 | 不用处理 |

#### 7.15–7.16 · 材质包和对话框 {#v715}

| 版本 | 变化 | 要不要做什么 |
|---|---|---|
| 7.15.0 | 全服第一次打开组件页面或非表单对话框后，玩家再进服时可能会收到可选的面板材质包下载询问。拒绝后仍能用普通对话框 | **升级前**检查有没有插件不区分材质包，只要玩家拒绝或下载失败就踢人。有的话，停服后在 `plugins/UltiTools/config.yml` 的 `dialog-panel` 下设 `mode: "off"`。缺少这一节就[手动添加](./essentials/module#dialog-panel) |
| 7.15.1 | 面板包和控件包默认由服务器通过游戏端口提供，使用 HTTP。下载失败时可以从 GitHub 重试一次 | 如果代理会拦截游戏端口上的 HTTP 请求，**升级前**可改回 7.15.0 的 GitHub 下载方式。`config.yml` 里没有 `dialog-panel:` 就顶格加上。在它下面缩进两格，添加或修改为 `self-host: false`。自备 HTTPS 下载地址时，分别填写 `url` 和 `controls-url` |
| 7.15.2 | 玩家还没回答材质包询问时，登录表单等对话框会等玩家回答后再显示。最多等到询问发出后 200 个服务器刻（约 10 秒） | 不用处理。玩家可以一边下载一边填写表单 |
| 7.15.2 | 正常停服时，排队但还没开始发放的物品会回到待发放清单 | 玩家下次进服时会收到。如果发放已经开始但结果不明，先[核对记录](./essentials/troubleshoot#owed-items) |
| 7.16.0 | 面板材质包从第 2 版升到第 3 版，玩家可能再次收到下载询问 | 自动下载不用改。自行[合包](./essentials/module#dialog-panel)的，**升级前**用第 3 版的 `assets/ultitools` 整个替换旧目录，更新校验值。沿用第 2 版资源，确认页和提示页上的文字会全部变成空方框，包括按钮上的文字。自定义的 `dialog-panel.url` 还指向旧包时，清空它或改成第 3 版原始 ZIP 的地址 |

![玩家进服后可选择是否下载资源包](/images/modules/guide-pack-zh.webp "这是可选的面板包询问。选「否」仍能使用普通对话框。")

#### 7.17 · 数据转换和磁盘空间 {#v717}

| 版本 | 变化 | 要不要做什么 |
|---|---|---|
| 7.17.0 | 模块或已连接的插件可以在启动时转换自己的数据。只换 UltiTools 不会转换数据 | **升级前**留出至少相当于待转换 SQLite 或 JSON 数据大小两倍的可用空间。即使关闭了定时快照，转换前也要在 `plugins/UltiTools/step-backups/` 保存副本。保存失败就不转换，新版本也不会加载 |
| 7.17.0 | MySQL 不自动留副本。旧版本可能拒绝加载转换后的数据 | **升级前**停掉[共用数据库的所有服务器](#shared-database)，[导出数据库](#backup)，换好 JAR 后先启动一台做转换。更新失败后如何恢复，见[启动检查](#check)。要[退回旧版](#rollback)，换回 JAR 时也要还原对应的数据 |
| 7.17.0 | 启动时补齐缺少的 `dialog-panel` 和 `item-names` 设置。页面第一次需要其他语言的物品名时，服务器可能从 Mojang 下载语言文件 | 要禁止下载，**升级前**修改 `config.yml`。没有 `item-names:` 就顶格加上。在它下面缩进两格，添加或修改为 `enabled: false`。物品名会显示为英文。运行中修改后执行 `/ul reload` |

#### 7.18 · 命令和配置 {#v718}

| 版本 | 变化 | 要不要做什么 |
|---|---|---|
| 7.18.0 | 游戏里的 OP 输入 `/upm` 和 `/upm list` 会打开市场，`/ul`、`/ul schedule` 和 `/ul owed` 分别打开[服务器状态](./essentials/module#server-status)、[定时任务](./essentials/module#schedule)和[待发物品](./essentials/troubleshoot#owed-items)。OP 打开页面后，玩家下次进服时也可能收到材质包询问 | **升级前**修改以玩家身份执行命令并读取聊天栏的脚本。以上五条依次改用 `/upm help`、`/upm list 1`、`/ul help`、`/ul schedule list`、`/ul owed list`。控制台和 RCON 输出不变 |
| 7.18.0 | 启动时把缺少的设置连同默认值和注释补进 `config.yml`。已有的值不变，删掉或注释掉的设置会再出现 | 要让一节留空，只保留节名和冒号，例如 `email:`。`ultipanel:` 例外，留空也会补回。如果启动时提示无法补齐，把每个键单独写一行，下级设置缩进 |
| 7.18.0 | 新服的 `email.from.address` 和 `email.from.name` 默认留空 | 发信时分别使用 `email.smtp.username` 和 `UltiTools`。已有的发件人设置不变 |
| 7.18.0 | 模块或插件未能保存设置时，日志会用 `ULTI-5012` 等警告列出受影响的设置 | 修好对应文件或写入权限，执行 `/ul reload` 并核对设置。没保存的改动请在重启前重新设置 |
| 7.18.0 | 7.17.0 转换 JSON 数据时，给字段改名遇到余额为 0 等初始值，转换可能中断。7.18.0 已修复 | 遇到这个问题时，装好 7.18.0，重启并[核对模块版本](#check) |

### 备份 {#backup}

这一套步骤对所有模块都适用。

先正常停服。多台服务器共用一个数据库时，**全部停下以后再开始**。服务器运行时，最新的数据可能还没有写进文件，复制出来的内容会不完整。

停服后，把整个服务器文件夹复制到服务器目录以外，并确认里面有：

| 内容 | 位置 |
|---|---|
| Paper、UltiTools 和其他插件的 JAR | 服务器文件夹和 `plugins/` |
| 各模块的 JAR、设置、自定义文字，以及模块自己存的文件 | 整个 `plugins/UltiTools/` |
| SQLite 数据（默认） | `plugins/UltiTools/sqliteDB/<模块名>.db`。停服后旁边如果还有 `<模块名>.db-wal`、`<模块名>.db-shm`，要和 `.db` 一起复制。多数模块的文件名就是模块名，以下四个不同：UltiEconomy 是 `UltiTools-Economy.db`，UltiKits 是 `UltiTools-Kits.db`，UltiMenu 是 `UltiTools-Menu.db`，UltiChat 是 `UltiTools-Chat.db` |
| JSON 数据 | `plugins/UltiTools/data/`，里面的文件夹名和上面的数据库文件名相同，只是没有 `.db` |
| 世界和玩家数据 | 所有世界文件夹。玩家数据在主世界文件夹里：Paper 26.3 是 `players/data`；还没有用 26.3 启动过的旧存档是 `playerdata`，第一次用 26.3 启动时会移到新位置 |
| UltiTools 的内部状态 | `.ultikits/`（隐藏文件夹） |

**使用 MySQL 时**，数据不在这些文件里，还要另外导出整个数据库。库名是 `plugins/UltiTools/config.yml` 中 `mysql.database` 写的那个，例如：

```bash
mysqldump -u root -p ultitools > ultitools-backup.sql
```

- **不要加 `--databases` 或 `--all-databases`。** 这样导出的文件写有原来的库名，还原时会直接写进正在使用的数据库。
- 如果 MySQL 开启了 GTID（`gtid_mode=ON`，默认关闭），请加上 `--set-gtid-purged=OFF`，否则文件无法导入回同一台 MySQL。
- 确认导出没有报错。完整的导出文件，最后一行通常写有 `Dump completed`。

关于文件和数据库，还要注意：

- **文件和数据库必须在同一次停服期间备份**，中间不能启动过服务器。否则还原后，玩家身上的物品会和数据库里的记录对不上，可能多出来，也可能少掉。
- **每台服务器各备份一份**，标明是哪一台。`plugins/UltiTools/` 里有只属于这台服务器的文件，不能互换。

还原的步骤见[退回旧版本](#rollback)。

### 检查期间挡住玩家 {#keep-players-out}

服务器一启动完就会接受连接。换 JAR 之前，先用下面任一种办法让外面连不进来，检查完再恢复：

- **关掉外部入口**：在防火墙、路由器或主机商面板里关闭服务器端口，或者只允许你自己的 IP。
- **只监听本机**：停服时把 `server.properties` 的 `server-ip` 改成 `127.0.0.1`，启动后只有这台机器自己能连。先记下原来的值，检查完停服改回，再启动。

使用 BungeeCord、Velocity 等代理或 Geyser 的，它们有自己的端口，也要一起停掉或关闭端口，否则玩家仍能从那里进来。

不要只靠白名单：OP 不受白名单限制，离线模式的服务器也不会验证玩家的名字是不是本人的。

## 7.x 之内更新 {#update-7x}

共用数据库的服务器请不要照这一节逐台更新，改看[下一节](#shared-database)。

先看[升级前的准备](#prepare)，核对中间每个版本的变化。推荐在同一次停服里手动换好全部 JAR。

1. 执行 `/upm pending`。如果还有等待重启的变更，先重启一次，确认已经生效。
2. 停服，完成[备份](#backup)，并[挡住玩家](#keep-players-out)。
3. 把 `plugins/` 里的旧 `UltiTools-API-*.jar` 移到服务器目录外，放入[最新版](https://github.com/UltiKits/UltiTools-Reborn/releases/latest)的 `UltiTools-API-<版本>.jar`。保留自己的 `config.yml`。7.18.0 起，启动时会补齐缺少的设置，已有的值不变。
4. 从各模块的发布页下载最新 JAR。把 `plugins/UltiTools/plugins/` 里的旧模块 JAR 移到服务器目录外，再放入新的。
5. 启动，做[启动检查](#check)，通过后再放玩家进来。

### 启动检查 {#check}

- 启动日志里的 UltiTools 版本正确。用测试账号核对先前记下的记录，确认登录保护和普通玩家权限符合预期，再对外开放。
- `/ul list` 里每个模块都在，版本号正确；
- `/upm pending` 里没有失败或被恢复成旧版本的模块；
- 控制台显示的「数据存储方式」和你的设置一致，没有红色报错。

![清单中没有等待中的变更，已加载的模块为 UltiTools-Menu 5.1.0](/images/modules/gallery/quick-loaded-zh.webp "先用 /upm pending 查有没有失败项，再对照 /ul list 核对每个模块的名称和目标版本。")

控制台出现「UltiTools 没有启动」，或者没有 `/ul` 命令时，模块都没有工作，处理办法见[故障排除](/guide/essentials/troubleshoot#数据库连接失败)。

有任何一项不对，就不要放玩家进来。停服，按启动日志处理，再启动并重新检查。

::: danger 「已恢复旧版本」不等于旧版本在运行
用 `/upm` 更新时，如果新版本加载失败，**这次启动里新旧两个版本都没有运行**。要再重启一次，旧版本才能加载。直到 `/ul list` 里的版本正确、启动检查全部通过，才能放玩家进来。
:::

从 7.17.0 起，更新失败后的恢复方式取决于你怎么更新。

- **用 `/upm` 更新模块**。如果已开始转换 SQLite 或 JSON 数据，请保留 `plugins/UltiTools/step-backups/` 里的副本。下次启动时，UltiTools 会先恢复这个模块更新前的数据，再放回旧 JAR。使用 MySQL 时只会放回旧 JAR。数据已转换的，请在重启前自行[还原对应的备份](#rollback)。用 `/upm pending` 和启动日志核对结果。
- **手动换 JAR 或更新外部插件**。UltiTools 不会自动放回旧 JAR，也不会自动恢复数据。要[退回旧版](#rollback)，请停服，把旧 JAR 和更新前对应的数据一起还原。

### 用 UPM 更新模块

也可以用 `/upm` 代替手动下载模块，但要多启动一次，而且**从备份到检查通过，全程都要挡住玩家**：

1. 完成上面的第 1 到第 3 步，模块 JAR 先不动。
2. 启动服务器，执行 `/upm update all`，用 `/upm pending` 核对清单。
3. 重启。新模块在这次重启时才换上。
4. 做[启动检查](#check)，通过后再放玩家进来。

如果中途让玩家进来过，备份就和换模块的时间对不上了。请重新结束所有交易，停服后重新备份，再启动换上新模块。

## 共用数据库的服务器 {#shared-database}

以下模块在多台服务器共用一个 MySQL 数据库时，**不能一台新、一台旧地运行**：

- UltiBackup
- UltiTrade
- UltiRemoteBag
- UltiEconomy
- UltiMail
- UltiWorlds（开启了背包隔离时）

新旧版本混用可能让物品重复发放、同一页背包被重复创建，或让旧版本覆盖新版本写入的数据。请不要逐台执行 `/upm update all`，按下面的步骤做：

1. 完成[升级前的准备](#prepare)。使用 UltiTrade 的，先结束所有交易。
2. **停止全部服务器。**
3. 备份数据库和每一台服务器的文件，见[备份](#backup)，并[挡住玩家](#keep-players-out)。
4. 从 UltiTrade 3.0.0 或更早版本升级、并且已有 MySQL 数据的，此时执行一次 `mysql-trade-log.sql`。
5. 在每一台服务器上换好 UltiTools 和全部模块的 JAR。
6. 全部换完后，**一台一台启动**：等前一台加载完成（控制台显示 `Done`），再启动下一台。UltiBackup 的第一台服务器会修改数据表，两台同时启动时其中一台可能拒绝加载该模块；遇到时重启那一台即可，数据不受影响。
7. 在每一台服务器上做[启动检查](#check)，全部通过后再让玩家进入。

::: danger 每台服务器自己的标识文件
下面两个文件由新版本创建，每台服务器各有一份。请随这台服务器一起备份和还原，**不要复制到其他服务器**，用同步工具分发插件目录时也要排除它们：

- `plugins/UltiTools/backup-server-id`（UltiBackup）：缺少它，之前的备份不再列出。
- `plugins/UltiTools/UltiTrade/server-id`（UltiTrade）：缺少它，因崩溃中断的交易物品不会自动退还。
:::

使用 UltiRemoteBag 的，每台服务器的 `plugins/UltiTools/pluginConfig/UltiRemoteBag/pending-deposits/` 也是各自独立的，里面可能存有玩家的物品，不在共用的数据库里。同样只放回原来那台服务器。

## 从 6.x 升级到 7.x {#from-6x}

7.x 需要 Paper 26.3 build 258 和 Java 25，并且不加载 6.x 的模块（多数模块的 2.x、UltiEconomy 的 3.x 及更早版本）。Paper、Java、UltiTools 和全部模块要在同一次停服里换好。仅修改模块的描述文件无法让旧模块兼容。

1. 如果 6.x 有待确认的模块更新，请先在 6.x 上重启，确认更新后的模块均已加载。
2. 完成[升级前的准备](#prepare)，停服并[备份](#backup)。6.x 读不了 7.x 保存过的物品，这份备份是唯一的退路。启动之前先[挡住玩家](#keep-players-out)。
3. 先在服务器副本上试一遍。使用外部数据库的，把备份恢复到独立的测试数据库，并在启动副本之前把它的数据库连接改到测试数据库。
4. 换好以下内容：
   - 安装 Java 25 和 [Paper 26.3 build 258](/guide/paper-server)。
   - 其他插件换成支持 Paper 26.3 的版本。PlaceholderAPI 至少要 2.12.3。
   - 从 `plugins/` 删除旧的 UltiTools JAR，放入[最新版](https://github.com/UltiKits/UltiTools-Reborn/releases/latest)的 `UltiTools-API-<版本>.jar`。
   - 从 `plugins/UltiTools/plugins/` 删除全部旧模块 JAR，放入从各模块发布页下载的最新版。`/upm update` 在这一步用不上：被拒绝加载的旧模块不会出现在更新列表里。
5. 启动，做[启动检查](#check)。
6. 检查玩家数据：在测试服务器上确认背包、备份、邮件、礼包里已保存的物品能正常读取，再让模块写入新数据。限制见[已保存物品的兼容性说明](https://github.com/UltiKits/UltiTools-Reborn/blob/v7.9.0/COMPATIBILITY.md#stored-item-limitations-and-backups)（英文）。
7. 使用 UltiWorlds 的，按[旧世界存档迁移步骤](https://github.com/UltiKits/UltiWorlds/blob/v4.0.2/docs/migration-6x-to-7x.md#legacy-world-saves)（英文）核对每个世界的地形。
8. 重写自定义文字：7.x 不再读取 `lang/` 文件夹，做法见[自定义语言](/guide/essentials/language)。新旧键名对照表在各模块仓库的 `docs/migration-6x-to-7x.md` 里。
9. 测试通过后，在正式服务器上重复同样的步骤。多台服务器共用数据库的，按[共用数据库的服务器](#shared-database)的顺序停服和启动。

## 退回旧版本 {#rollback}

**不要只换回旧的 JAR。** 手动退回模块或外部插件时，请先停服。数据转换过的，还要自行还原更新前对应的数据，即使用 `/upm install` 指定了旧版本也一样。7.17.0 起，模块或插件认不出已完成的转换记录就会拒绝加载。UltiTools 7.16.0 及更早版本不会做这项检查。

| 你想做什么 | 看哪一节 |
|---|---|
| 整台服务器回到升级之前。拿不准时选这个 | [整体还原](#restore-all) |
| 只把一个模块换回旧版，其他模块的数据保持现在的样子 | [只退回一个模块](#restore-one) |

### 导入 MySQL 备份前先检查 {#check-dump}

不使用 MySQL 时跳过这一节。

::: danger 备份文件可能会直接写进正在使用的数据库
如果备份文件里有 `CREATE DATABASE` 或 `USE` 开头的行，导入时会改用文件里写的库名，**忽略你在命令或菜单里选的数据库**，而且没有任何提示。用 `--databases`、`--all-databases` 或其他工具导出的文件都可能这样。每次导入之前都要检查。
:::

把 `ultitools-backup.sql` 换成你的备份文件名，执行：

```bash
grep -naiE '^[[:space:]]*(/\*![0-9]+ *)?((CREATE|DROP) +(DATABASE|SCHEMA)|USE)[ `]' ultitools-backup.sql
```

不使用命令行时，用能打开大文件的文本编辑器（例如 Notepad++）打开备份，搜索 `CREATE DATABASE`、`DROP DATABASE` 和 `USE`。只看写在行首的，包括前面有 `/*!40000` 这类标记的；数据内容里出现的不算。

- **没有找到**：先确认文件能读、搜索没有报错。这个检查只覆盖常见的导出格式。拿不准文件是怎么导出的，按下面的方法先在独立的 MySQL 里还原。
- **找到的行里只有一个库名**：先去掉这些行，不要直接导入。下面的命令会另存为 `ultitools-clean.sql`，原文件不变；也可以在编辑器里删掉这些行，另存为新文件。然后对新文件再检查一次，确认什么都找不到，之后的步骤都用新文件。

  ```bash
  grep -vaiE '^[[:space:]]*(/\*![0-9]+ *)?((CREATE|DROP) +(DATABASE|SCHEMA)|USE)[ `]' ultitools-backup.sql > ultitools-clean.sql
  ```

- **找到多个库名，或看不懂找到的内容**：不要删行，也不要导入正在使用的 MySQL。请把文件导入另一台没有在用的 MySQL，再从那里按[备份](#backup)里的命令重新导出需要的那个数据库。

如果导入时报错并提到 `GTID_PURGED`，说明导出时没有加 `--set-gtid-purged=OFF`。重试前先核对已经执行了哪些语句。请在备份文件的副本里删掉 `SET @@GLOBAL.GTID_PURGED=` 开头的那条语句（到分号为止），再重新导入。

### 整体还原 {#restore-all}

备份之后产生的变化会全部丢失，包括所有模块的数据、世界和玩家身上的物品。共用数据库的服务器要全部一起还原。只使用同一次[备份](#backup)里的文件。

1. 停服。多台服务器共用数据库时，全部停下，全部还原完之前一台也不要启动。同时[挡住玩家](#keep-players-out)。
2. **换回文件**：把现在的服务器文件夹改名或移到别处，再把备份放回原来的位置。要整个替换，**不要把备份复制到现有文件夹上覆盖**，否则较新的文件会留在里面。

   不换整个服务器文件夹时，至少要整个换掉 `plugins/UltiTools/`、`.ultikits/` 和所有世界文件夹，再把 `plugins/` 里较新的 UltiTools JAR 移走，放回备份里的那个。
3. **使用 SQLite 时**，确认现有的 `.db`、`.db-wal`、`.db-shm` 都已经随旧文件夹移走。如果只是单独放回某个 `.db`，要先把现有的这三个文件移走：留下的旧 `-wal` 可能把较新的改动带回还原后的数据库。
4. **使用 MySQL 时**，还原 `config.yml` 中 `mysql.database` 写的那个数据库：
   1. 先把现有数据另外导出一份，确认没有报错、文件完整，再继续。
   2. **[检查备份文件](#check-dump)，通过后才能导入。** 清空旧库和导入新库都要先做这一步。
   3. 清空这个数据库，然后导入备份。不清空的话，备份里没有的表会留下来。其他插件或程序也用这个数据库时，它们的数据会一起回到备份时的样子。
   4. 也可以不清空，改为导入一个新的空数据库。这时要把**每台**服务器 `config.yml` 中的 `mysql.database` 都改成新名字，否则服务器仍会使用原来的数据库。
5. 有多台服务器时，每台放回自己的那一份备份，不要互换。
6. 全部完成后再启动，多台服务器一台一台来。每台都做[启动检查](#check)，通过后再放玩家进来。

### 只退回一个模块 {#restore-one}

这时**不要还原整个数据库，也不要替换整个 `plugins/UltiTools/`**，否则经济余额、远程背包等其他模块的数据也会回到备份时。先看这个模块的要求：

| 模块 | 从 4.0.0 或更新版本退回 3.0.0 时 |
|---|---|
| [UltiTrade](https://github.com/UltiKits/UltiTrade/releases/tag/v4.0.0) | 先结束所有交易并正常停服，再换 JAR，不要求还原数据。发生过崩溃的，先用新版本再启动一次，等它找回物品 |
| [UltiRemoteBag](https://github.com/UltiKits/UltiRemoteBag/releases/tag/v4.0.0) | 先让玩家领完待归还的物品，并确认每台服务器的 `pending-deposits/` 都为空，再停服换 JAR，不要求还原数据。旧版本不会发放留在那里的物品，见 [UltiRemoteBag 的升级说明](/module/ultiremotebag#升级) |
| [UltiBackup](https://github.com/UltiKits/UltiBackup/releases/tag/v4.0.0) | 要还原它自己的数据，步骤见下。共用数据库时如果只换 JAR，旧版本会列出并清理其他服务器的备份 |
| [UltiWorlds](https://github.com/UltiKits/UltiWorlds/releases/tag/v4.0.0) | 开启背包隔离启动过之后，不能单独退回，请用[整体还原](#restore-all)：数据库、玩家数据和 `worlds.yml` 必须来自同一次备份 |

其他模块先看它的发布页。发布页没有写可以单独退回，或者要还原的数据里有玩家的物品或余额时，请用[整体还原](#restore-all)。

只还原一个模块的数据，以 UltiBackup 为例：

1. 停止共用数据库的全部服务器，先给现在的状态做一份完整[备份](#backup)。
2. 在 `plugins/UltiTools/plugins/` 里把这个模块的 JAR 换回旧版。
3. 只还原它的数据：
   - **SQLite**：先移走 `plugins/UltiTools/sqliteDB/` 里现有的 `UltiBackup.db`、`UltiBackup.db-wal` 和 `UltiBackup.db-shm`，再放回备份里的同名文件。
   - **JSON**：整个替换 `plugins/UltiTools/data/UltiBackup/`。
   - **MySQL**：不要清空正在使用的数据库。把升级前的备份导入一个临时的空数据库，从里面只导出这个模块的表（UltiBackup 是 `backup_metadata`），再导入正在使用的数据库，替换同名的表。

     **先[检查备份文件](#check-dump)，通过后才能执行下面的命令。** 否则第二条命令可能不进临时库，而是直接覆盖正在使用的数据库。

     下面的 `temp_restore` 是临时库，`ultitools` 是正在使用的库，请换成 `mysql.database` 写的名字。一条一条执行，有报错就停下；提示 `temp_restore` 已经存在时，请换一个没用过的名字。MySQL 开启了 GTID 时，`mysqldump` 要加 `--set-gtid-purged=OFF`。

     ```bash
     mysql -u root -p -e "CREATE DATABASE temp_restore"
     mysql -u root -p temp_restore < ultitools-backup.sql
     mysqldump -u root -p temp_restore backup_metadata > backup_metadata.sql
     mysql -u root -p ultitools < backup_metadata.sql
     ```

     全部完成并通过启动检查后，再删掉临时库。**要删的是 `temp_restore`，不是 `ultitools`**，执行前请再核对一遍库名：

     ```bash
     mysql -u root -p -e "DROP DATABASE temp_restore"
     ```
4. 整个替换这个模块自己的文件夹。UltiBackup 是每台服务器各自的 `plugins/UltiTools/backups/`。
5. 全部服务器都换好后，再一台一台启动，并做[启动检查](#check)。
