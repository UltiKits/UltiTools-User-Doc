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
  type: "sqlite"  # 可选值：json, sqlite, mysql
```

::: danger 重要
切换存储方式**不会自动迁移数据**。切换前请做好备份。
:::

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

::: tip
你需要提前创建好数据库，UltiTools 会自动创建所需的表。
:::

### 连接池参数

以下参数可保持默认值，除非你有特殊需求：

| 参数 | 说明 | 默认值 |
|------|------|--------|
| `connectionTimeout` | 连接超时（毫秒） | 30000 |
| `keepaliveTime` | 连接保活时间（毫秒） | 60000 |
| `maxLifetime` | 连接最大生命周期（毫秒） | 1800000 |
| `maximumPoolSize` | 最大连接数 | 8 |

## 多服同步

在 BungeeCord/Velocity 群组服环境下，所有子服使用同一个 MySQL 数据库即可实现数据同步：

1. 搭建一个 MySQL 数据库
2. 在每个子服的 `config.yml` 中配置相同的 MySQL 连接信息
3. 重启所有子服

子服共享各模块存入同一个 MySQL 数据库的数据。

::: warning
UltiBackup 只通过 MySQL 共享备份元数据，物品数据仍保存在本地 YAML 文件中。各子服使用独立的插件数据目录时，无法恢复其他子服的备份，保留数量限制也可能清理其他子服的元数据，而对应的 YAML 文件仍留在原子服上。制作恢复副本时，请同时保留元数据和对应的 YAML 文件。 [UltiBackup 备份存储说明](/module/ultibackup#备份存储说明)
:::
