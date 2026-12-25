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

SQLite 运行时会在 `.db` 文件旁边生成 `-wal` 和 `-shm` 文件，最近的数据可能还在里面。备份 `sqliteDB/` 时请先停服，再复制整个目录；运行中复制出来的文件可能不完整或前后不一致。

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

::: danger 启动时连不上 MySQL，会改用本地 JSON 存储
这时服务器照常开放，但读写的是 `plugins/UltiTools/data/` 里的本地数据，玩家在 MySQL 里的数据看起来像是不见了。之后 MySQL 恢复，这段时间写入本地的数据**不会合并回去**。

控制台会出现以 `数据存储降级`（英文为 `Data store downgraded`）开头的一行，并写明原因。看到它时：

1. **先停服**，不要让玩家继续游戏。
2. 修好连接或 `config.yml`，步骤见[故障排除](/guide/essentials/troubleshoot#数据库连接失败)。
3. 启动服务器，确认控制台显示 `数据存储方式：mysql`。

`mysql.enable` 不是 `true`，或者 `datasource.type` 没有用小写（例如写成 `MySQL`），结果也一样。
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
