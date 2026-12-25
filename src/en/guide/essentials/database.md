# Database & Sync

UltiTools supports three storage backends. Choose the one that fits your needs.

## Comparison

| Backend | Pros | Cons | Best For |
|---------|------|------|----------|
| JSON | Human-readable data files | Lowest performance, crash risk | Testing only |
| SQLite | Local storage, stable | No cross-server sync | Single server (recommended) |
| MySQL | Best performance, multi-server sync | Requires database setup | Proxy networks |

## Configuration

Edit `plugins/UltiTools/config.yml`:

```yaml
datasource:
  type: "sqlite"  # Options: json, sqlite, mysql (lower case)
```

**Restart the server** after a change. `/ul reload` does not switch the storage backend.

::: danger Important
Switching storage backends **does not migrate data automatically**. Back up your data first.
:::

### SQLite Setting

```yaml
sqlite:
  synchronous: NORMAL  # Options: NORMAL, FULL
```

- `NORMAL` (default): faster. A power loss or an operating system crash can lose the last few writes.
- `FULL`: waits for the disk on every commit. Safer when the power fails, but writes are slower.

Restart the server after a change.

While running, SQLite keeps `-wal` and `-shm` files next to each `.db` file, and the latest data may still be in them. Stop the server before you back up `sqliteDB/`, then copy the whole directory. Files copied while the server is running can be incomplete or inconsistent.

## MySQL Setup

If using MySQL, configure the connection:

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

Restart the server, then check which backend is really in use: the console should print `Data Storage Method: mysql` (`数据存储方式：mysql` when the console language is Chinese).

::: tip
You need to create the database beforehand. UltiTools will automatically create the required tables.
:::

### When the Configured Store Cannot Be Used {#store-unusable}

::: danger From UltiTools 7.10.0, UltiTools refuses to start
If the store set in `config.yml` cannot be used, UltiTools does not start. **The server keeps running**, but no module or plugin that depends on UltiTools works, and that includes login protection. The console prints a line that starts with `UltiTools did not start` (`UltiTools 没有启动` in Chinese) and gives the reason. When you see it:

1. **Do not let players in**, and stop the server.
2. Fix the database or `config.yml` according to the reason in the console; see [Troubleshooting](/en/guide/essentials/troubleshoot#database-connection-failed).
3. **Start the server again** and check that the console prints `Data Storage Method: mysql`. While UltiTools is not running there is no `/ul` command, so a reload cannot fix this.
4. Follow the last steps in [Troubleshooting](/en/guide/essentials/troubleshoot#database-connection-failed) to check that every module is loaded, and only then let players in.
:::

It happens in these cases:

- `datasource.type` is `mysql`, but MySQL cannot be reached or refuses the login.
- `datasource.type` is `mysql`, but `mysql.enable` is `false`.
- `datasource.type` is an unknown type or has the wrong letter case, for example `MySQL`.

Servers on the default `sqlite`, or on `json`, are not affected.

Start MySQL before you start the Minecraft server. UltiTools tries to connect three times. Each try takes at most `mysql.connectionTimeout` plus 2 seconds, so with the default settings the three tries take at most about 17 seconds. If MySQL has not started yet and the connection is refused outright, UltiTools gives up within a few seconds. An older config file may still have a `connectionTimeout` of `30000`; the longest wait can then be more than a minute and a half.

If a module update or new install was applied at the start that failed, the next start takes it back. Before you let players in, run `/upm update` or `/upm install` again and restart once more.

#### Restoring the Earlier Behavior

Before 7.10.0, UltiTools started on local JSON storage in these cases. If you really want that, add this switch under `datasource` in `config.yml` and restart:

```yaml
datasource:
  type: "mysql"
  allow-json-fallback: true  # default: false
```

The cost: JSON does not contain the data in MySQL, so your players' data seems to be gone. This includes the data of every module, such as accounts, balances and inventories. What is written to `plugins/UltiTools/data/` in the meantime is **not merged back** into MySQL later.

::: warning On 7.9.0 or earlier, or with the switch above turned on
UltiTools then uses JSON storage and keeps running, and the console prints a line that starts with `Data store downgraded` (`数据存储降级` in Chinese). When you see it, **stop the server first**, so that nobody keeps playing. Then fix the database or `config.yml`, start the server and check that it prints `Data Storage Method: mysql`. If the server has been running like this for a while, first decide which data to keep; see [the check before upgrading](/en/guide/upgrade#check-datastore).
:::

### Connection Pool Settings

These settings are under `mysql` and can be left at defaults unless you have specific requirements. Restart the server after a change.

| Setting | Description | Default |
|---------|-------------|---------|
| `connectionTimeout` | Longest wait for a connection from the pool (ms); must be at least 250 | 3000 |
| `connectTimeout` | Longest wait for the network connection to the database (ms) | 3000 |
| `socketTimeout` | Longest wait for an answer from the database (ms); `0` means no limit | 30000 |
| `failFastMillis` | After two failed connections in a row, requests fail at once for this long instead of waiting (ms); `0` turns this off | 5000 |
| `keepaliveTime` | Keep-alive interval (ms) | 60000 |
| `maxLifetime` | Max connection lifetime (ms) | 1800000 |
| `maximumPoolSize` | Max pool connections | 8 |

If the database is far away and connecting takes longer, raise both `connectionTimeout` and `connectTimeout`.

## Multi-Server Sync

For BungeeCord/Velocity proxy networks, all sub-servers can use the same MySQL database and share the data that modules store there:

1. Set up a MySQL database
2. Stop all sub-servers and configure the same MySQL connection in every sub-server's `config.yml`
3. Start all sub-servers and check on each one that the console prints `Data Storage Method: mysql`

How quickly a change on one server shows up on another depends on the module; see the module's page.

When you update UltiBackup, UltiTrade or UltiRemoteBag, stop every sub-server that uses this database, replace the module on all of them, and only then start them. Do not run old and new versions together.

::: warning
UltiBackup shares only backup metadata through MySQL. The inventory contents stay in local YAML files. With separate plugin data directories, one server cannot restore another server’s backup; each server lists and cleans up only its own backups. Keep both the metadata and the corresponding YAML files in your recovery copy. See [UltiBackup storage details](/en/module/ultibackup#backup-storage-details).
:::
