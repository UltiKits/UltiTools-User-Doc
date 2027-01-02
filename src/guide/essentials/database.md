<script setup>
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# 数据库与多端同步

新开一台服，保留默认的 SQLite 就能用。多台服要共用余额等数据，先确认模块支持共享，再准备 MySQL。已经有玩家数据的服，请先看[怎么迁移](#move-data)。

## 存储方式对比

<ManualDiagram kind="choice" title="我该选哪种存储方式？" :items="[
  ['只给本服用', 'SQLite'],
  ['多台服共用数据', 'MySQL'],
  ['临时测试，想直接读文本', 'JSON']
]" />

**用 JSON 时，系统崩溃或断电可能丢失最近的数据。** SQLite 和 JSON 都把数据放在本服。别让几台运行中的服务器共用同一个文件夹。

## 配置存储方式

在 `plugins/UltiTools/config.yml` 里找到已有的 `datasource`。新服默认如下，其他选项是小写的 `json` 和 `mysql`。

```yaml
datasource:
  type: "sqlite"
```

**重启服务器**后，在控制台找「数据存储方式」或 `Data Storage Method`，核对实际使用的类型。默认应为 `sqlite`。`/ul reload` 不能切换存储。

### 已有玩家数据，怎么迁移？ {#move-data}

::: danger 只改配置不会迁移数据
连到空库后，玩家可能看到初始余额或空背包。**先阻止玩家进服。** 两边各自写入的新记录不会自动合并。如果没有可靠的转换方法，保留原存储，不要直接切换。
:::

1. 记下原配置、模块版本和几条能核对的记录，比如某位玩家的余额。查各模块的迁移说明，确认它支持目标存储，并能导出和导入这些记录。多服合并前先决定同一玩家的重复记录保留哪份。
2. 停掉所有写入这些数据的服务器。[完整备份服务器](/guide/upgrade#backup)，保留原配置、模块和数据。MySQL 另做数据库导出。先在副本上演练，确认能退回原状。
3. 准备空的目标库，按各模块的说明转换并导入。没有说明时，先向模块作者确认。不要把 SQLite 文件直接放进 MySQL 目录。
4. 改好存储设置，先只开一台服。核对控制台、`/ul list` 和第 1 步的记录，再用测试账号改一项，重启验证。多服还要[逐台核对](#多服同步)。都对了才让玩家进服。
5. 有出入就停服，另存目标库，恢复原配置和同一次备份里的文件、数据库，再重启核对。若已经有玩家写入新数据，先保留两边的数据，核清差异再回退。

### SQLite 设置

```yaml
sqlite:
  synchronous: NORMAL  # 可选值：NORMAL, FULL
```

- `NORMAL`（默认）：速度较快。服务器断电或操作系统崩溃时，可能丢失最后几次写入。
- `FULL`：每次提交都等数据写到磁盘，断电时更稳妥，但写入更慢。

未启用预写日志（WAL）或设置值无效时，使用 `FULL`。修改后要重启服务器。

SQLite 运行时会在 `.db` 文件旁边生成 `-wal` 和 `-shm` 文件，最近的数据可能还在里面。自己备份 `sqliteDB/` 时请先停服，再复制整个目录；运行中复制出来的文件可能不完整或前后不一致。模块的默认位置是 `plugins/UltiTools/sqliteDB/`。

7.14.0 起，UltiTools 还会自动保存这些数据的副本，见下面的[数据快照](#data-snapshots)。

## MySQL 配置

先创建数据库，给服务器准备能在这个库里建表、修改表结构和读写数据的账号。先启动 MySQL。已有数据请先按[迁移步骤](#move-data)处理。

下面以 MySQL 和游戏服在同一台机器为例。修改 `config.yml` 中已有的两段，换成自己的地址、端口、库名、用户名和密码，保留其他设置。

```yaml
datasource:
  type: "mysql"

mysql:
  enable: true
  host: 127.0.0.1
  port: 3306
  username: minecraft
  password: "REPLACE_ME"
  database: ultitools
```

重启游戏服，确认控制台显示 `数据存储方式：mysql` 或 `Data Storage Method: mysql`。UltiTools 会按需建表。再用 `/ul list` 核对模块和版本，进服检查实际数据。

### 配置的存储用不了时 {#store-unusable}

::: danger UltiTools 7.10.0 起会拒绝启动
`config.yml` 里配置的存储用不了时，UltiTools 不启动。**服务器仍会继续运行**，但依赖 UltiTools 的模块和插件都不工作，包括登录保护。控制台会出现以 `UltiTools 没有启动`（英文为 `UltiTools did not start`）开头的一行，并写明原因。看到它时：

1. **不要让玩家进服**，停止服务器。
2. 按控制台写的原因，修好数据库或 `config.yml`，步骤见[故障排除](/guide/essentials/troubleshoot#数据库连接失败)。
3. **重新启动服务器**，确认控制台显示 `数据存储方式：mysql`。UltiTools 没有启动时没有 `/ul` 命令，不能靠重载恢复。
4. 按[故障排除](/guide/essentials/troubleshoot#数据库连接失败)的最后几步核对模块都已加载，之后再让玩家进服。
:::

看到 `Public Key Retrieval is not allowed` 时，请数据库管理员检查 MySQL 是否支持加密连接（TLS）。

还要检查下面几种常见原因。

- `datasource.type` 是 `mysql`，但 MySQL 连不上，或者拒绝登录；
- `datasource.type` 是 `mysql`，但 `mysql.enable` 是 `false`；
- `datasource.type` 写了不认识的类型，或大小写不对，例如 `MySQL`。

选择 `sqlite` 或 `json` 时，不需要靠 MySQL 连接才能启动。

UltiTools 会尝试连接三次。每次最多等 `mysql.connectionTimeout` 加 2 秒，清理时还可能多等半秒。默认设置下合计约 17 秒。连接被直接拒绝时可能只用几秒。旧配置若仍是 `30000`，可能等超过一分半钟。

如果当时有安装或更新请求，下次启动后查 `/upm pending` 和 `/ul list`。若变更已撤回，[重新提交请求](/guide/essentials/module)并重启，核对后再开放。

#### 恢复以前的行为

旧版遇到上述情况会改用本地 JSON 存储。建议保留默认的 `datasource.allow-json-fallback: false`。确实能接受风险时，再修改已有配置并重启。

```yaml
datasource:
  type: "mysql"
  allow-json-fallback: true  # 默认 false
```

代价是：JSON 里没有 MySQL 中的数据，玩家的数据看起来像是不见了，这包括所有模块的数据，例如账号、余额和背包；这段时间写入 `plugins/UltiTools/data/` 的数据，之后**不会合并回** MySQL。

::: warning 使用 7.9.0 或更早版本，或者打开了上面的开关
这时 UltiTools 会改用 JSON 存储并照常运行，控制台出现以 `数据存储降级`（英文为 `Data store downgraded`）开头的一行。看到它时请**先停服**，不要让玩家继续游戏，再修好数据库或 `config.yml`，然后启动并确认显示 `数据存储方式：mysql`。如果服务器已经这样运行了一段时间，先决定要保留哪一份数据，见[升级前的检查](/guide/upgrade#check-datastore)。
:::

### 连接池参数

以下参数都在 `mysql` 下。通常保留默认值即可，改动后要重启服务器。

| 参数 | 说明 | 默认值 |
|------|------|--------|
| `connectionTimeout` | 从连接池取得连接最多等多久（毫秒），不能小于 250 | 3000 |
| `connectTimeout` | 与数据库建立网络连接最多等多久（毫秒） | 3000 |
| `socketTimeout` | 等数据库返回结果最多等多久（毫秒），`0` 表示不限 | 30000 |
| `failFastMillis` | 连续两次连接失败后，这段时间内的请求直接报错，不再等待（毫秒），`0` 表示关闭 | 5000 |
| `keepaliveTime` | 连接保活时间（毫秒） | 60000 |
| `maxLifetime` | 连接最大生命周期（毫秒） | 1800000 |
| `maximumPoolSize` | 最大连接数 | 8 |

数据库离得远、需要更长的连接时间时，请把 `connectionTimeout` 和 `connectTimeout` 一起调大。

## 多服同步

::: danger 先停所有子服，禁止混用新旧版本
更新 UltiBackup、UltiTrade 或 UltiRemoteBag 时，先结束交易，停掉共用这个库的所有子服，备份后全部换好版本再逐台启动。不要边开服边逐台替换。
:::

<ManualDiagram kind="shared" title="两台子服读写同一个 MySQL 数据库" :items="[
  ['生存服', '本服的 UltiTools'],
  ['资源服', '本服的 UltiTools']
]" target="共用一个 MySQL 数据库 · ultitools" />

1. 在每台子服上按 [MySQL 配置](#mysql-配置)填写同一台数据库服务器的地址、端口和库名。若数据库在另一台机器，不能照抄 `127.0.0.1`，它指的是子服自己。
2. 先启动 MySQL。启动第一台子服，确认显示 `数据存储方式：mysql`，用 `/ul list` 核对模块。等它加载完成再逐台启动其余子服，每台都做同样的检查。
3. 用测试账号在第一台服改一项模块支持共享的数据，退出后到另一台核对。生效时间由模块决定。共用数据库不会同步世界、配置或模块留在本地的文件。

::: warning UltiBackup 还要备份每台服的文件
MySQL 只保存备份记录，物品内容在各服本地的 YAML 文件里。数据目录独立时，每台服只列出和清理自己的备份，不能恢复别服的物品。保留数据库、各服的 `plugins/UltiTools/backups/` 和已有的 `plugins/UltiTools/backup-server-id`。详见 [UltiBackup 备份存储说明](/module/ultibackup#备份存储说明)。
:::

## 数据快照（7.14.0 起） {#data-snapshots}

UltiTools 会自动给它管理的 SQLite 和 JSON 数据保存一份核对过的副本。更新弄坏了数据，或数据文件损坏时，可以用它退回去。

| 什么时候保存 | 保留几份 |
|---|---|
| 服务器运行时每天一次，启动 5 分钟后首次检查，之后每 30 分钟检查一次 | 最新 3 份 |
| 更新了模块、插件或 UltiTools 之后，第一次打开它的数据之前 | 每个模块或插件最新 2 份 |

每日快照（`-daily`）包含本次启动以来 UltiTools 打开过的本地数据。更新前的快照（`-upgrade`）每份只含一个模块或插件的数据。升级框架时可能要存好几份，第一次启动会慢一些。

如果某个数据文件后来损坏、变空或不见了，它最后一份完好的副本会保留得更久。换了存储方式（`datasource.type`）后，旧存储里数据的最后一份完好副本会一直保留，直到你删除它。

### 哪些数据不在里面

- **MySQL 的数据不保存。** 更新前请自己导出，例如 `mysqldump --single-transaction -h 地址 -P 端口 -u 用户名 -p 数据库名 > backup.sql`。
- 世界、玩家背包、模块或其他插件自行管理的文件都不包含在快照里。
- 数据合计超过 1 GiB 时不保存（更新前的快照按单个模块或插件计算），控制台会提示。请定期停服，自己备份。

::: warning 快照不能代替整服备份
快照和数据在同一块硬盘上，硬盘坏了会一起丢失。请照常[备份整个服务器](/guide/upgrade#backup)，并把备份放到别的地方。
:::

### 位置与占用空间

快照在 `plugins/UltiTools/snapshots/`，每份一个文件夹，名称是日期、时间和种类，例如 `2027-01-15_040000-daily`（每日）或 `2027-01-15_201500-upgrade`（更新前）。

它们共占数据大小的约 5 倍，正在保存时约 6 倍：数据有 100 MB 时约 500 MB。因为后来的没存成或变空而多留的完好副本，以及你改过名的文件夹，不算在内。硬盘剩余空间不到数据的 2 倍时不保存，控制台会提示。用面板服的，请留意套餐的空间限制，UltiTools 看不到这个限制。

想长期保留某一份，把它的文件夹改个名字。

UltiCloud 面板的“文件管理”打不开这个文件夹，也不能用设置放开。要取快照，请直接到服务器上拿。

### 恢复

::: danger 恢复之前先想清楚
世界和背包不会跟着一起退，玩家可能保留买来的物品，又拿回花掉的钱。互相有关系的模块（例如经济和商店）要一起恢复：用同一份 `-daily`；如果它们都有同一次启动存下的 `-upgrade`，也可以用那几份。`UltiTools.db`（或 `UltiTools.json.zip`）里有还欠玩家的物品和玩家的开关选择，恢复它以后，已经发过的物品可能会再发一次，玩家后来改过的选择会变回去。
:::

恢复要停服后手动做。每份快照里的 `RESTORE.txt` 有完整步骤，并列出每个文件该放回哪里。请先看完它，再动手：

1. 执行 `stop`，等服务器进程真的结束。
2. 打开快照里的 `snapshot.json`，核对时间、版本和每张表的行数。逐项看 `entries` 里的 `status`。若为 `incomplete`，查看 `problem` 并找更早的完好副本。`RESTORE.txt` 里的 `../` 指向旧目录，`(none)` 表示没有找到副本。更新前的快照（`-upgrade`）里，写下这些数据的是哪个版本，看 `upgrades` 下的 `from`；`null` 表示没有记录。
3. 新建一个空文件夹，例如 `plugins/UltiTools/before-restore`，把现在的数据文件移进去，不要删除。旁边同名并带有 `-wal`、`-shm` 或 `-journal` 的文件必须一起移走，漏掉一个，恢复出来的数据就可能是错的。使用 JSON 存储时，移走整个数据文件夹，连同里面隐藏的 `.ultitools-journal`。做完下一步之前不要开服。
4. 把快照里的文件**复制**到 `RESTORE.txt` 写的位置，并改成那里写的文件名。Linux 上，文件所有者要和旁边的文件一致。`.json.zip` 文件要解压到新建的空数据文件夹里。
5. 如果是模块或插件的新版本弄坏了数据，把旧版本的 JAR 也换回去。用 `-upgrade` 快照时看 `from`。若为 `null`，先从备份核实旧版本再开服。
6. 启动服务器，确认日志里没有数据库错误。进服查一个你记得的数，改它一次，再重启，改动还在才算成功。
7. 不对的话，停服，另存恢复出来的文件及同名附属文件，再把第 3 步的原件和对应的 JAR 放回去。没问题的话，过几天再删掉那个文件夹。

### 关闭

在 `plugins/UltiTools/config.yml` 里修改已有的设置，再执行 `/ul reload`。已有的快照会留下，不需要时可以自己删除。使用 MySQL 时，换版本后提醒你导出数据库的那条日志也会一起关掉。

```yaml
snapshots:
  enabled: false
```
