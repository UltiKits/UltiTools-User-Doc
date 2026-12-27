# 数据库与多端同步

UltiTools 支持三种数据存储方式，你可以根据需要选择。

## 存储方式对比

| 存储方式 | 优点 | 缺点 | 适用场景 |
|----------|------|------|----------|
| JSON | 可手动编辑数据文件 | 性能最低，崩溃可能丢失数据 | 临时测试 |
| SQLite | 本地存储，性能稳定 | 无法跨服同步 | 单服务器（推荐） |
| MySQL | 性能最高，支持多服同步 | 需要额外搭建数据库 | 群组服/多服务器 |

## 配置存储方式

编辑 `plugins/UltiTools/config.yml`：

```yaml
datasource:
  type: "sqlite"  # 可选值：json, sqlite, mysql（必须小写）
```

修改后必须**重启服务器**，`/ul reload` 不会切换存储方式。

::: danger 重要
切换存储方式**不会自动迁移数据**。切换前请做好备份。
:::

### SQLite 设置

```yaml
sqlite:
  synchronous: NORMAL  # 可选值：NORMAL, FULL
```

- `NORMAL`（默认）：速度较快。服务器断电或操作系统崩溃时，可能丢失最后几次写入。
- `FULL`：每次提交都等数据写到磁盘，断电时更稳妥，但写入更慢。

修改后要重启服务器。

SQLite 运行时会在 `.db` 文件旁边生成 `-wal` 和 `-shm` 文件，最近的数据可能还在里面。自己备份 `sqliteDB/` 时请先停服，再复制整个目录；运行中复制出来的文件可能不完整或前后不一致。

7.14.0 起，UltiTools 还会自动保存这些数据的副本，见下面的[数据快照](#data-snapshots)。

## 数据快照（7.14.0 起） {#data-snapshots}

UltiTools 会自动给它管理的 SQLite 和 JSON 数据保存一份核对过的副本。更新弄坏了数据，或数据文件损坏时，可以用它退回去。

| 什么时候保存 | 保留几份 |
|---|---|
| 服务器运行时每天一次，启动 5 分钟后第一次检查 | 最新 3 份 |
| 更新了模块、插件或 UltiTools 之后，第一次打开它的数据之前 | 每个模块或插件最新 2 份 |

每日的快照（`-daily`）包含服务器启动以来用到的全部数据。更新前的快照（`-upgrade`）每份只有一个模块或插件的数据：只更新一个模块时，其他模块没有这一份；更新 UltiTools 时，每个模块和插件各存一份。因此更新 UltiTools 后第一次开服会慢一点：每个数据文件约 0.1 秒，40 个文件约 4.5 秒，硬盘慢时更久。

如果某个数据文件后来损坏、变空或不见了，它最后一份完好的副本会保留得更久。换了存储方式（`datasource.type`）后，旧存储里数据的最后一份完好副本会一直保留，直到你删除它。

### 哪些数据不在里面

- **MySQL 的数据不保存。** 更新前请自己导出，例如 `mysqldump --single-transaction -h 地址 -P 端口 -u 用户名 -p 数据库名 > backup.sql`。
- 世界、玩家背包、其他插件的数据，以及模块和插件自己写的文件都不保存。
- 数据合计超过 1 GB 时不保存（更新前的快照按单个模块或插件计算），控制台会提示。请定期停服，自己备份。

::: warning 快照不能代替整服备份
快照和数据在同一块硬盘上，硬盘坏了会一起丢失。请照常[备份整个服务器](/guide/upgrade#backup)，并把备份放到别的地方。
:::

### 位置与占用空间

快照在 `plugins/UltiTools/snapshots/`，每份一个文件夹，名称是日期、时间和种类，例如 `2027-01-15_040000-daily`（每日）或 `2027-01-15_201500-upgrade`（更新前）。

它们共占数据大小的约 5 倍，正在保存时约 6 倍：数据有 100 MB 时约 500 MB。因为后来的没存成或变空而多留的完好副本，以及你改过名的文件夹，不算在内。硬盘剩余空间不到数据的 2 倍时不保存，控制台会提示。用面板服的，请留意套餐的空间限制，UltiTools 看不到这个限制。

想长期保留某一份，把它的文件夹改个名字。

UltiCloud 面板的“文件管理”打不开这个文件夹，也不能用设置放开。要取快照，请直接到服务器上拿。

### 恢复

恢复要停服后手动做。每份快照里的 `RESTORE.txt` 有完整步骤，并列出每个文件该放回哪里。请先看完它，再动手：

1. 执行 `stop`，等服务器进程真的结束。
2. 打开快照里的 `snapshot.json`，核对时间、版本和每张表的行数。`status` 是 `incomplete` 时，`problem` 里写明的文件在这份快照里也读不了，更早的一份里可能还有好的。更新前的快照（`-upgrade`）里，写下这些数据的是哪个版本，看 `upgrades` 下的 `from`；`null` 表示没有记录。
3. 新建一个空文件夹，例如 `plugins/UltiTools/before-restore`，把现在的数据文件移进去，不要删除。旁边同名并带有 `-wal`、`-shm` 或 `-journal` 的文件必须一起移走，漏掉一个，恢复出来的数据就可能是错的。使用 JSON 存储时，移走整个数据文件夹，连同里面隐藏的 `.ultitools-journal`。做完下一步之前不要开服。
4. 把快照里的文件**复制**到 `RESTORE.txt` 写的位置，并改成那里写的文件名。Linux 上，文件所有者要和旁边的文件一致。`.json.zip` 文件要解压到新建的空数据文件夹里。
5. 如果是模块或插件的新版本弄坏了数据，把旧版本的 JAR 也换回去。用 `-upgrade` 快照恢复时，就换回 `from` 写的那个版本。
6. 启动服务器，确认日志里没有数据库错误。进服查一个你记得的数，改它一次，再重启，改动还在才算成功。
7. 不对的话，停服，把第 3 步移走的文件放回去。没问题的话，过几天再删掉那个文件夹。

::: danger 恢复之前先想清楚
世界和背包不会跟着一起退，之后被玩家换成物品的钱会变成两份。互相有关系的模块（例如经济和商店）要一起恢复：用同一份 `-daily`；如果它们都有同一次启动存下的 `-upgrade`，也可以用那几份。`UltiTools.db` 里有还欠玩家的物品和玩家的开关选择，恢复它以后，已经发过的物品可能会再发一次，玩家后来改过的选择会变回去。
:::

### 关闭

在 `plugins/UltiTools/config.yml` 里写上下面的设置，再执行 `/ul reload`。已有的快照会留下，不需要时可以自己删除。使用 MySQL 时，换版本后提醒你导出数据库的那条日志也会一起关掉。

```yaml
snapshots:
  enabled: false
```

## MySQL 配置

如果选择 MySQL 存储，还需要配置数据库连接：

```yaml
datasource:
  type: "mysql"

mysql:
  enable: true
  host: localhost
  port: 3306
  username: root
  password: "your_password"
  database: ultitools
```

修改后重启服务器，再确认实际使用的存储方式：控制台应显示 `数据存储方式：mysql`（控制台语言为英文时是 `Data Storage Method: mysql`）。

::: tip
你需要提前创建好数据库，UltiTools 会自动创建所需的表。
:::

### 配置的存储用不了时 {#store-unusable}

::: danger UltiTools 7.10.0 起会拒绝启动
`config.yml` 里配置的存储用不了时，UltiTools 不启动。**服务器仍会继续运行**，但依赖 UltiTools 的模块和插件都不工作，包括登录保护。控制台会出现以 `UltiTools 没有启动`（英文为 `UltiTools did not start`）开头的一行，并写明原因。看到它时：

1. **不要让玩家进服**，停止服务器。
2. 按控制台写的原因，修好数据库或 `config.yml`，步骤见[故障排除](/guide/essentials/troubleshoot#数据库连接失败)。
3. **重新启动服务器**，确认控制台显示 `数据存储方式：mysql`。UltiTools 没有启动时没有 `/ul` 命令，不能靠重载恢复。
4. 按[故障排除](/guide/essentials/troubleshoot#数据库连接失败)的最后几步核对模块都已加载，之后再让玩家进服。
:::

以下情况会触发：

- `datasource.type` 是 `mysql`，但 MySQL 连不上，或者拒绝登录；
- `datasource.type` 是 `mysql`，但 `mysql.enable` 是 `false`；
- `datasource.type` 写了不认识的类型，或大小写不对，例如 `MySQL`。

使用默认的 `sqlite`，或使用 `json` 的服务器不受影响。

请先启动 MySQL，再启动 Minecraft 服务器。UltiTools 会尝试连接三次，每次最多等 `mysql.connectionTimeout` 再加 2 秒，默认设置下三次合计最长约 17 秒。MySQL 还没启动、连接被直接拒绝时，几秒就会放弃。旧配置文件里的 `connectionTimeout` 可能还是 `30000`，那样最长可能超过一分半钟。

那次没有启动成功时，如果正好应用了模块的更新或新安装，下次启动会把它撤回。请在让玩家进服之前，重新执行 `/upm update` 或 `/upm install`，再重启一次。

#### 恢复以前的行为

7.10.0 之前，遇到上面的情况会改用本地 JSON 存储启动。确实需要这样时，在 `config.yml` 的 `datasource` 下加上这个开关，然后重启：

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

以下参数都在 `mysql` 下，可保持默认值，除非你有特殊需求。修改后要重启服务器。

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

在 BungeeCord/Velocity 群组服环境下，可以让所有子服使用同一个 MySQL 数据库，共享模块存在里面的数据：

1. 搭建一个 MySQL 数据库
2. 停掉所有子服，在每个子服的 `config.yml` 中配置相同的 MySQL 连接信息
3. 启动所有子服，逐台确认控制台显示 `数据存储方式：mysql`

一台子服上的变化多久能在另一台看到，由各模块决定，请查看模块文档。

更新 UltiBackup、UltiTrade 或 UltiRemoteBag 时，请先停掉共用这个数据库的所有子服，全部换好后再启动，不要新旧版本混用。

::: warning
UltiBackup 只通过 MySQL 共享备份元数据，物品数据仍保存在本地 YAML 文件中。各子服使用独立的插件数据目录时，无法恢复其他子服的备份；每个子服只列出和清理自己的备份。制作恢复副本时，请同时保留元数据和对应的 YAML 文件。详见 [UltiBackup 备份存储说明](/module/ultibackup#备份存储说明)。
:::
