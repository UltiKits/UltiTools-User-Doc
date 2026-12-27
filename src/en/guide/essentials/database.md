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

While running, SQLite keeps `-wal` and `-shm` files next to each `.db` file, and the latest data may still be in them. For your own backup, stop the server before you copy `sqliteDB/`, and copy the whole directory. Files copied while the server is running can be incomplete or inconsistent.

From 7.14.0, UltiTools also saves copies of this data by itself; see [Data Snapshots](#data-snapshots) below.

## Data Snapshots (from 7.14.0) {#data-snapshots}

UltiTools saves a checked copy of the SQLite and JSON data that it manages. Use it to go back after an update damaged the data, or when a data file is broken.

| When it is saved | How many are kept |
|---|---|
| Once a day while the server runs, first checked 5 minutes after startup | The 3 newest |
| After an update of a module, a plugin or UltiTools, before its data is first opened | The 2 newest for each module or plugin |

A daily snapshot (`-daily`) contains all data used since the server started. A snapshot from before an update (`-upgrade`) contains the data of one module or plugin only. If you update one module, the others get none. If you update UltiTools, each module and plugin gets its own. The first start after an update of UltiTools therefore takes a little longer: about 0.1 seconds for each data file, about 4.5 seconds for 40 files, and more on a slow disk.

If a data file is damaged, empty or missing later, the last good copy of it is kept longer. After you change the storage type (`datasource.type`), the last good copy of the data in the old storage stays until you delete it.

### What Is Not Included

- **MySQL data is not saved.** Export it yourself before an update, for example `mysqldump --single-transaction -h HOST -P PORT -u USER -p DATABASE > backup.sql`.
- Worlds, inventories, data of other plugins, and files that a module or plugin writes itself are not saved.
- Nothing is saved if the data is larger than 1 GB in total (before an update, that of the one module or plugin). The console says so. Stop the server regularly and make your own backup.

::: warning Snapshots do not replace a server backup
They are on the same disk as the data, so a broken disk loses both. Keep [backing up the whole server](/en/guide/upgrade#backup), and store the backup somewhere else.
:::

### Location and Disk Space

Snapshots are in `plugins/UltiTools/snapshots/`, in one folder each. The folder name is the date, the time and the kind, for example `2027-01-15_040000-daily` or `2027-01-15_201500-upgrade` (before an update).

Together they use about 5 times the size of the data, and about 6 times while one is being saved: about 500 MB for 100 MB of data. Good copies that stay longer because newer ones failed or are empty, and folders you renamed, come on top. If the free disk space is less than twice the data, nothing is saved and the console says so. On a hosting panel, watch the space limit of your plan, because UltiTools cannot see it.

To keep a snapshot for good, rename its folder.

The file manager of the UltiCloud panel cannot open this folder, and no setting allows it. Copy a snapshot from the server itself.

### Restoring

Restoring is done by hand with the server stopped. The `RESTORE.txt` in each snapshot has the full steps and lists where each file belongs. Read it to the end before you start:

1. Run `stop` and wait until the server process has ended.
2. Open `snapshot.json` in the snapshot. Check the time, the versions and the number of rows of each table. If `status` is `incomplete`, the files named under `problem` cannot be read in this snapshot either; an older one may still have them. In a snapshot from before an update (`-upgrade`), `from` under `upgrades` is the version that wrote the data; `null` means that it is not known.
3. Create an empty folder, for example `plugins/UltiTools/before-restore`, and move the present data file there. Do not delete it. Files beside it with the same name plus `-wal`, `-shm` or `-journal` must move too; if one stays behind, the restored data can be wrong. With JSON storage, move the whole data folder, including the hidden `.ultitools-journal` in it. Do not start the server before the next step is done.
4. **Copy** the file from the snapshot to the place that `RESTORE.txt` gives, and give it the name shown there. On Linux, give it the same owner as the files beside it. Unpack a `.json.zip` file into a new, empty data folder.
5. If a new version of a module or plugin damaged the data, put its previous JAR back as well. With an `-upgrade` snapshot, that is the version in `from`.
6. Start the server and check that the log has no database error. Check a value you remember in the game, change it and restart. The change must still be there.
7. If something is wrong, stop the server and move the files from step 3 back. If all is well, delete that folder after a few days.

::: danger Think before you restore
Worlds and inventories do not go back with the data, so money that players have since turned into items exists twice. Restore modules that belong together, such as an economy and a shop, at the same time: from one `-daily` snapshot, or from the `-upgrade` snapshots of the same start if each of them has one. `UltiTools.db` holds items still owed to players and what players switched on or off: after restoring it, items already handed over can be handed over again, and players find their old choices.
:::

### Turning It Off

Add this to `plugins/UltiTools/config.yml` and run `/ul reload`. Existing snapshots stay; you can delete them yourself. With MySQL, this also turns off the log line that reminds you to export the database after a version change.

```yaml
snapshots:
  enabled: false
```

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
