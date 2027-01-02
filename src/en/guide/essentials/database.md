<script setup>
import ManualDiagram from '../../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# Database & Sync

Starting one server? Keep the default SQLite setup. To share data such as balances across servers, check that the module supports sharing, then set up MySQL. If you already have player data, [plan the move first](#move-data).

## Comparison

<ManualDiagram kind="choice" title="Which storage should I use?" :items="[
  ['One server', 'SQLite'],
  ['Servers that share data', 'MySQL'],
  ['Inspect test data as text', 'JSON']
]" />

**With JSON, you may lose recent changes if the system crashes or loses power.** SQLite and JSON store files locally. Give each running server its own folder.

## Configuration

Find the existing `datasource` section in `plugins/UltiTools/config.yml`. This is the default for a new server. The other values are `json` and `mysql`, both lowercase.

```yaml
datasource:
  type: "sqlite"
```

**Restart the server** and look for `Data Storage Method` or `数据存储方式` in the console. The default should read `sqlite`. Running `/ul reload` cannot switch stores.

### How to move existing player data {#move-data}

::: danger Changing the setting does not move your data
On an empty database, players may see starting balances or empty inventories. **Keep players out.** New records written to different stores won't merge automatically. Keep the current store until you have a reliable way to convert the data.
:::

1. Record the original settings, module versions and a few values you can check, such as a player's balance. Check each module's migration instructions for support for the new store and a way to export and import the records. Before combining servers, decide how to handle duplicate player records.
2. Stop every server that writes to the data. [Back up the entire server](/en/guide/upgrade#backup), including settings, modules and data. Export MySQL separately. Rehearse on a copy and make sure you can restore it.
3. Prepare an empty destination. Follow each module's instructions to convert and import its data. If there are no instructions, check with the module author first. Never copy SQLite files into the MySQL data folder.
4. Change the settings and start one server. Check the console, `/ul list` and the values from step 1. Change one value with a test account and check it again after restarting. [Check each additional server](#multi-server-sync) before letting players back in.
5. If anything differs, stop the server, save a separate copy of the destination, then restore the original settings, files and database from the same backup. Restart and check again. If players have already made changes, keep both copies and reconcile them before rolling back.

### SQLite Setting

```yaml
sqlite:
  synchronous: NORMAL  # Options: NORMAL, FULL
```

- `NORMAL` (default): faster. A power loss or an operating system crash can lose the last few writes.
- `FULL`: waits for the disk on every commit. Safer when the power fails, but writes are slower.

Without write-ahead logging (WAL), SQLite uses `FULL`. An invalid setting also falls back to `FULL`. Restart after a change.

While running, SQLite keeps `-wal` and `-shm` files next to each `.db` file, and the latest data may still be in them. For your own backup, stop the server before you copy `sqliteDB/`, and copy the whole directory. Files copied while the server is running can be incomplete or inconsistent. The default module location is `plugins/UltiTools/sqliteDB/`.

From 7.14.0, UltiTools also saves copies of this data by itself; see [Data Snapshots](#data-snapshots) below.

## MySQL Setup

Create the database first. Give the game server an account that can create and alter tables and read and write data in that database. Start MySQL first. For existing data, [follow the migration steps](#move-data).

The example assumes MySQL runs on the same machine as the game server. Edit both existing sections in `config.yml` with your own host, port, database, username and password. Leave other settings in place.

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

Restart the game server. Look for `Data Storage Method: mysql` or `数据存储方式：mysql` in the console. UltiTools creates tables as needed. Run `/ul list` to check modules and versions, then check actual records in game.

### When the Configured Store Cannot Be Used {#store-unusable}

::: danger From UltiTools 7.10.0, UltiTools refuses to start
If the store set in `config.yml` cannot be used, UltiTools does not start. **The server keeps running**, but no module or plugin that depends on UltiTools works, and that includes login protection. The console prints a line that starts with `UltiTools did not start` (`UltiTools 没有启动` in Chinese) and gives the reason. When you see it:

1. **Do not let players in**, and stop the server.
2. Fix the database or `config.yml` according to the reason in the console; see [Troubleshooting](/en/guide/essentials/troubleshoot#database-connection-failed).
3. **Start the server again** and check that the console prints `Data Storage Method: mysql`. While UltiTools is not running there is no `/ul` command, so a reload cannot fix this.
4. Follow the last steps in [Troubleshooting](/en/guide/essentials/troubleshoot#database-connection-failed) to check that every module is loaded, and only then let players in.
:::

If you see `Public Key Retrieval is not allowed`, ask your database administrator to check whether MySQL accepts encrypted connections (TLS).

Other reasons startup can fail include the following.

- `datasource.type` is `mysql`, but MySQL cannot be reached or refuses the login.
- `datasource.type` is `mysql`, but `mysql.enable` is `false`.
- `datasource.type` is an unknown type or has the wrong letter case, for example `MySQL`.

The MySQL connection checks do not apply when you select `sqlite` or `json`.

UltiTools makes three attempts. Each waits up to `mysql.connectionTimeout` plus 2 seconds, with up to another half second for cleanup. Allow about 17 seconds with the defaults. An outright refusal can be much faster. An old timeout of `30000` can mean a wait of over 90 seconds.

If an install or update was in progress, check `/upm pending` and `/ul list` after the next start. If the change was rolled back, [queue it again](/en/guide/essentials/module) and restart before reopening.

#### Restoring the Earlier Behavior

Older versions could start on local JSON instead. Keep `datasource.allow-json-fallback` at its default of `false` unless you accept the risk. To opt in, edit the existing section and restart.

```yaml
datasource:
  type: "mysql"
  allow-json-fallback: true  # default: false
```

JSON cannot see the MySQL records. Players may appear to have lost accounts, balances or inventories. Anything written to `plugins/UltiTools/data/` during the outage **will not merge back** into MySQL.

::: warning On 7.9.0 or earlier, or with the switch above turned on
UltiTools then uses JSON storage and keeps running, and the console prints a line that starts with `Data store downgraded` (`数据存储降级` in Chinese). When you see it, **stop the server first**, so that nobody keeps playing. Then fix the database or `config.yml`, start the server and check that it prints `Data Storage Method: mysql`. If the server has been running like this for a while, first decide which data to keep; see [the check before upgrading](/en/guide/upgrade#check-datastore).
:::

### Connection Pool Settings

These settings are under `mysql`. The defaults suit most servers. Restart after changing them.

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

::: danger Stop every server before upgrading. Never mix versions.
When upgrading UltiBackup, UltiTrade or UltiRemoteBag, finish any trades, stop all servers sharing the database and back them up. Replace the JARs on all of them before starting any of them.
:::

<ManualDiagram kind="shared" title="Two servers read and write the same MySQL database" :items="[
  ['Survival server', 'Local UltiTools plugin'],
  ['Resource server', 'Local UltiTools plugin']
]" target="One shared MySQL database · ultitools" />

1. Use [MySQL Setup](#mysql-setup) on each server. Point them at the same database host, port and database name. If the database is on another machine, replace `127.0.0.1`. That address points back to the game server itself.
2. Start MySQL first. Start one game server, check for `Data Storage Method: mysql` and confirm the modules with `/ul list`. Wait for it to finish loading, then start and check the others one at a time.
3. With a test account, change a value the module supports sharing. Log out and check it on another server. The module determines when changes appear. Worlds, settings and local module files stay on each server.

::: warning Keep each server's UltiBackup files
MySQL holds the backup records. The items are in local YAML files. With separate data folders, each server lists and cleans up only its own backups and cannot restore items from another server. Save the database, each server's `plugins/UltiTools/backups/` and any existing `plugins/UltiTools/backup-server-id`. See [UltiBackup storage details](/en/module/ultibackup#backup-storage-details).
:::

## Data Snapshots (from 7.14.0) {#data-snapshots}

UltiTools saves a checked copy of the SQLite and JSON data that it manages. Use it to go back after an update damaged the data, or when a data file is broken.

| When it is saved | How many are kept |
|---|---|
| Once a day. Checks start after 5 minutes and repeat every 30 minutes | The 3 newest |
| After an update of a module, a plugin or UltiTools, before its data is first opened | The 2 newest for each module or plugin |

A daily snapshot (`-daily`) covers the local data UltiTools has opened since startup. A pre-upgrade snapshot (`-upgrade`) covers just one module or plugin. A framework upgrade can trigger several copies, so the first start may take longer.

If a data file is damaged, empty or missing later, the last good copy of it is kept longer. After you change the storage type (`datasource.type`), the last good copy of the data in the old storage stays until you delete it.

### What Is Not Included

- **MySQL data is not saved.** Export it yourself before an update, for example `mysqldump --single-transaction -h HOST -P PORT -u USER -p DATABASE > backup.sql`.
- Worlds, player inventories and files managed separately by modules or other plugins are outside the snapshot.
- UltiTools logs a warning and skips snapshots over 1 GiB. The limit applies to the whole daily snapshot or to one module or plugin before an upgrade. Stop the server regularly and make your own backup.

::: warning Snapshots do not replace a server backup
They are on the same disk as the data, so a broken disk loses both. Keep [backing up the whole server](/en/guide/upgrade#backup), and store the backup somewhere else.
:::

### Location and Disk Space

Snapshots are in `plugins/UltiTools/snapshots/`, in one folder each. The folder name is the date, the time and the kind, for example `2027-01-15_040000-daily` or `2027-01-15_201500-upgrade` (before an update).

Budget about five times your data size, or six times while saving. For 100 MB of data, allow 500 MB plus another 100 MB during a save. Renamed folders and extra good copies take more space. When free space drops below twice the data size, UltiTools skips the snapshot and logs a warning. Check any separate quota your host enforces.

To keep a snapshot for good, rename its folder.

The file manager of the UltiCloud panel cannot open this folder, and no setting allows it. Copy a snapshot from the server itself.

### Restoring

::: danger Think before you restore
Worlds and inventories do not go back with the data, so players may keep purchased items and get the money back. Restore modules that belong together, such as an economy and a shop, at the same time: from one `-daily` snapshot, or from the `-upgrade` snapshots of the same start if each of them has one. `UltiTools.db` (or `UltiTools.json.zip`) includes pending item deliveries and player preferences. Restoring it can deliver the same items twice and reset player choices.
:::

Restoring is done by hand with the server stopped. The `RESTORE.txt` in each snapshot has the full steps and lists where each file belongs. Read it to the end before you start:

1. Run `stop` and wait until the server process has ended.
2. Open `snapshot.json` in the snapshot. Check the time, the versions and the number of rows of each table. Check each entry under `entries`. If its `status` is `incomplete`, read `problem` and look for an older good copy. In `RESTORE.txt`, `../` points to an earlier folder and `(none)` means no copy was found. In a snapshot from before an update (`-upgrade`), `from` under `upgrades` is the version that wrote the data; `null` means that it is not known.
3. Create an empty folder, for example `plugins/UltiTools/before-restore`, and move the present data file there. Do not delete it. Files beside it with the same name plus `-wal`, `-shm` or `-journal` must move too; if one stays behind, the restored data can be wrong. With JSON storage, move the whole data folder, including the hidden `.ultitools-journal` in it. Do not start the server before the next step is done.
4. **Copy** the file from the snapshot to the place that `RESTORE.txt` gives, and give it the name shown there. On Linux, give it the same owner as the files beside it. Unpack a `.json.zip` file into a new, empty data folder.
5. If a new version of a module or plugin damaged the data, put its previous JAR back as well. For an `-upgrade` snapshot, check `from`. If it is `null`, verify the old version against your backup before you start.
6. Start the server and check that the log has no database error. Check a value you remember in the game, change it and restart. The change must still be there.
7. If something is wrong, stop the server. Set aside the restored files and their companion files, then put the originals from step 3 back with the matching JARs. If all is well, delete that folder after a few days.

### Turning It Off

Edit the existing section in `plugins/UltiTools/config.yml` and run `/ul reload`. Existing snapshots stay; you can delete them yourself. With MySQL, this also turns off the log line that reminds you to export the database after a version change.

```yaml
snapshots:
  enabled: false
```
