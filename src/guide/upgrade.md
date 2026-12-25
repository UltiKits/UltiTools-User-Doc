# 升级指南

升级前先找到你的情况：

| 你的情况 | 看哪一节 |
|---|---|
| 已经在用 UltiTools 7.x | [7.x 之内更新](#update-7x) |
| 多台服务器共用一个数据库 | 先看[共用数据库的服务器](#shared-database) |
| 还在用 UltiTools 6.x | [从 6.x 升级](#from-6x) |

三种情况都遵守同一个顺序：**停服 → 备份 → 换 UltiTools → 换模块 → 启动**。现行模块都需要 UltiTools 7.8.0 或更高版本，先换模块会被旧的 UltiTools 拒绝加载。

## 升级前的准备 {#prepare}

### 阅读升级说明

- UltiTools：看[发布页](https://github.com/UltiKits/UltiTools-Reborn/releases)里从你现在的版本到最新版之间的每一版。
- 模块：打开 `https://github.com/UltiKits/<模块名>/releases`，看中间每一版的 Upgrade notes（升级说明）。跨多个版本时不能只看最新一版。

有些模块升级前后要多做一步：

| 模块 | 要做什么 |
|---|---|
| [UltiEconomy](https://github.com/UltiKits/UltiEconomy/releases) | 运行过 2.0.0 的服务器，升到 5.x 时可能拒绝启动，直到在 `config/currencies.yml` 里设好 `account-currency`。填写账户一直使用的货币，填错会把余额永久混在一起。首次启动新版本的那次重启不要更换主货币，也不要新增货币 |
| [UltiTrade](https://github.com/UltiKits/UltiTrade/releases) | 停服前先让玩家结束所有交易。已在使用 MySQL 的，停服后另外备份 `trade_logs` 表，并对数据库执行一次 [`mysql-trade-log.sql`](https://github.com/UltiKits/UltiTrade/blob/v4.0.0/docs/mysql-trade-log.sql)。新安装以及 SQLite、JSON 存储不用执行 |
| [UltiWorlds](https://github.com/UltiKits/UltiWorlds/releases) | 开启了背包隔离的，数据库、玩家数据（`playerdata`）和 `worlds.yml` 要一起备份 |
| [UltiKits](https://github.com/UltiKits/UltiKits/releases) | 价格写成 `.inf` 的礼包在 4.0.0 起会变成免费。升级前改成正常的价格，或用权限限制领取 |

使用 JSON 存储时，请把数据文件夹里手动复制的副本（例如 `<id> - 副本.json`）移到别处。文件名与文件里的 ID 不一致时，对应的数据表会被拒绝打开，模块可能因此不加载。

### 备份 {#backup}

先停服，再在同一时间点备份以下内容，并放到服务器目录以外：

1. 整个服务器文件夹，包括所有世界（`playerdata` 在主世界存档里）、`plugins/` 和 `.ultikits/`。JSON 和 SQLite 的数据都在 `plugins/UltiTools/` 里。
2. 使用 MySQL 时，整个数据库的导出。只备份文件不包含 MySQL 里的数据。
3. 正在使用的 Paper、UltiTools 和各模块的 JAR 文件。

文件和数据库必须是同一时间点的，否则还原后玩家身上的物品会和数据库里的记录对不上。

## 7.x 之内更新 {#update-7x}

共用数据库的服务器请不要照这一节逐台更新，改看[下一节](#shared-database)。

1. 执行 `/upm pending`。如果还有等待重启的变更，先重启一次，确认已经生效。
2. 停服，并完成[备份](#backup)。
3. 从 `plugins/` 删除旧的 `UltiTools-API-*.jar`，放入[最新版](https://github.com/UltiKits/UltiTools-Reborn/releases/latest)的 `UltiTools-API-<版本>.jar`。`config.yml` 不用换：已有设置会保留，缺少的键按新默认值处理。
4. 更新模块，任选一种方法：
   - **手动**：从各模块的发布页下载最新 JAR。在 `plugins/UltiTools/plugins/` 里删除旧的模块 JAR，再放入新的。
   - **UPM**：先启动服务器，执行 `/upm update all`，用 `/upm pending` 核对清单，然后重启。更新在这次重启时才生效。
5. 启动后先不要放玩家进来，检查三项：
   - `/ul list` 里每个模块都在，版本号正确；
   - `/upm pending` 里没有失败或被恢复成旧版本的模块；
   - 控制台显示的「数据存储方式」和你的设置一致，没有红色报错。

### 7.7.1 之后服主会注意到的变化

| 版本 | 变化 | 要不要做什么 |
|---|---|---|
| 7.7.2 | `mysql.connectionTimeout` 的默认值改为 3000 毫秒 | 配置文件里已有的 `30000` 会保留。想缩短等待，改成 `3000` 后重启 |
| 7.7.2 | 新建的 MySQL 表使用 `utf8mb4` 编码 | 已有的表不变，不用处理 |
| 7.7.2 | 通过 RCON 执行的多数 `/upm` 命令，结果显示在服务器控制台 | 依赖 RCON 返回内容的脚本要改为查看控制台 |
| 7.7.2 | JSON 数据文件名与文件里的 ID 不一致时，拒绝打开该表 | 升级前移走手动复制的副本 |
| 7.7.4 | 写成一行的映射（例如 `rules: {a: b}`）不能追加新条目 | 改成每个条目单独一行 |
| 7.8.0 | `sqlite.synchronous` 默认为 `NORMAL` | 断电或系统崩溃可能丢失最后几次写入。想每次写入都落盘，设为 `FULL` 并重启 |
| 7.8.0 | `mysql.socketTimeout` 默认为 30 秒 | 超时的语句仍可能在 MySQL 里执行完成，重做之前先核对数据 |
| 7.9.0 | 模块里有两个同名的 Bean 时不再加载（错误码 `ULTI-2004`） | 向模块作者要更新版本。7.8.0 的日志里能搜到 `Duplicate @Bean name` 的就是这类模块 |
| 7.9.0 | 已关联面板的服务器会在 `.ultikits/history` 保留近期记录：最近 5,000 行控制台日志，7 天内的玩家进出和运行指标 | 不用处理。解除关联会删除这些文件；关闭 `ultipanel.capabilities` 里的 `logs`、`player-events` 或 `monitoring` 可以不记录对应内容 |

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
3. 备份数据库和每一台服务器的文件，见[备份](#backup)。
4. 使用 UltiTrade 且已有 MySQL 数据的，此时执行一次 `mysql-trade-log.sql`。
5. 在每一台服务器上换好 UltiTools 和全部模块的 JAR。
6. 全部换完后，**一台一台启动**：等前一台加载完成（控制台显示 `Done`），再启动下一台。UltiBackup 的第一台服务器会修改数据表，两台同时启动时其中一台可能拒绝加载该模块；遇到时重启那一台即可，数据不受影响。
7. 全部启动并检查无误后，再让玩家进入。

::: danger 每台服务器自己的标识文件
下面两个文件由新版本创建，每台服务器各有一份。请随这台服务器一起备份和还原，**不要复制到其他服务器**，用同步工具分发插件目录时也要排除它们：

- `plugins/UltiTools/backup-server-id`（UltiBackup）：缺少它，之前的备份不再列出。
- `plugins/UltiTools/UltiTrade/server-id`（UltiTrade）：缺少它，因崩溃中断的交易物品不会自动退还。
:::

使用 UltiRemoteBag 的，以后还要把 `plugins/UltiTools/pluginConfig/UltiRemoteBag/pending-deposits/` 一起备份，里面可能存有玩家的物品。

## 从 6.x 升级到 7.x {#from-6x}

7.x 需要 Paper 26.3 build 258 和 Java 25，并且不加载 6.x 的模块（多数模块的 2.x、UltiEconomy 的 3.x 及更早版本）。Paper、Java、UltiTools 和全部模块要在同一次停服里换好。仅修改模块的描述文件无法让旧模块兼容。

1. 如果 6.x 有待确认的模块更新，请先在 6.x 上重启，确认更新后的模块均已加载。
2. 完成[升级前的准备](#prepare)，停服并[备份](#backup)。6.x 读不了 7.x 保存过的物品，这份备份是唯一的退路。
3. 先在服务器副本上试一遍。使用外部数据库的，把备份恢复到独立的测试数据库，并在启动副本之前把它的数据库连接改到测试数据库。
4. 换好以下内容：
   - 安装 Java 25 和 [Paper 26.3 build 258](/guide/paper-server)。
   - 其他插件换成支持 Paper 26.3 的版本。PlaceholderAPI 至少要 2.12.3。
   - 从 `plugins/` 删除旧的 UltiTools JAR，放入[最新版](https://github.com/UltiKits/UltiTools-Reborn/releases/latest)的 `UltiTools-API-<版本>.jar`。
   - 从 `plugins/UltiTools/plugins/` 删除全部旧模块 JAR，放入从各模块发布页下载的最新版。`/upm update` 在这一步用不上：被拒绝加载的旧模块不会出现在更新列表里。
5. 启动，按[7.x 之内更新](#update-7x)的第 5 步检查。
6. 检查玩家数据：在测试服务器上确认背包、备份、邮件、礼包里已保存的物品能正常读取，再让模块写入新数据。限制见[已保存物品的兼容性说明](https://github.com/UltiKits/UltiTools-Reborn/blob/v7.9.0/COMPATIBILITY.md#stored-item-limitations-and-backups)（英文）。
7. 使用 UltiWorlds 的，按[旧世界存档迁移步骤](https://github.com/UltiKits/UltiWorlds/blob/v4.0.0/docs/migration-6x-to-7x.md#legacy-world-saves)（英文）核对每个世界的地形。
8. 重写自定义文字：7.x 不再读取 `lang/` 文件夹，做法见[自定义语言](/guide/essentials/language)。新旧键名对照表在各模块仓库的 `docs/migration-6x-to-7x.md` 里。
9. 测试通过后，在正式服务器上重复同样的步骤。多台服务器共用数据库的，按[共用数据库的服务器](#shared-database)的顺序停服和启动。

## 退回旧版本 {#rollback}

**不要只换回旧的 JAR。** 停服后，把升级前备份的服务器文件、数据库和 JAR 一起还原；共用数据库的服务器要全部一起退回。备份之后产生的变化会丢失。

以下模块的 4.0.0 不能只靠换 JAR 退回，操作前请先读它们的升级说明：

- [UltiWorlds](https://github.com/UltiKits/UltiWorlds/releases/tag/v4.0.0)：开启背包隔离启动过之后，必须把数据库、`playerdata` 和 `worlds.yml` 三样一起还原。
- [UltiBackup](https://github.com/UltiKits/UltiBackup/releases/tag/v4.0.0)：共用数据库时，旧版本会列出并清理其他服务器的备份。
- [UltiRemoteBag](https://github.com/UltiKits/UltiRemoteBag/releases/tag/v4.0.0)：退回前先让玩家领完待归还的物品，并确认 `pending-deposits/` 为空，旧版本不会发放留在那里的物品。
- [UltiTrade](https://github.com/UltiKits/UltiTrade/releases/tag/v4.0.0)：退回前先结束所有交易并正常停服。发生过崩溃的，先用 4.0.0 再启动一次，等它找回物品。
