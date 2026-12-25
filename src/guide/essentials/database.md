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
