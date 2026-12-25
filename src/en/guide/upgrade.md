# Upgrade Guide

Find your situation first:

| Your situation | Read |
|---|---|
| You already run UltiTools 7.x | [Updating within 7.x](#update-7x) |
| Several servers share one database | Start with [Servers that share a database](#shared-database) |
| You still run UltiTools 6.x | [Upgrading from 6.x](#from-6x) |

::: danger Before you upgrade to 7.10.0 or later, check your log
A server whose log contains `Data store downgraded` (`数据存储降级` in Chinese) is really using JSON storage now. **If you upgrade it as it is, UltiTools refuses to start.** Do [Check which data store is in use](#check-datastore) first.
:::

The order is the same in every case: **stop → back up → replace UltiTools → replace the modules → start and check → let players in**. Current modules all need UltiTools 7.8.0 or later. If you replace only the modules, the old UltiTools refuses to load them. Nothing a module does works while it is not loaded. If UltiLogin is not loaded, for example, players are not asked to log in. So keep players out until your checks are done.

## Before you upgrade {#prepare}

### Check which data store is in use {#check-datastore}

From 7.10.0, if the data store set in `config.yml` cannot be used, UltiTools no longer switches to JSON storage. It refuses to start. The server keeps running, but no module works, and that includes login protection. Check this before you upgrade:

1. In the log of the latest start (`logs/latest.log`), search for `Data store downgraded` and `数据存储降级`. If `latest.log` does not contain the start (there is no `Data Storage Method` or `数据存储方式` line either), look in `logs/` for the compressed log (`.log.gz`) of the day of the latest start, or restart once and search again.
2. If you find neither, and the type after `Data Storage Method` (`数据存储方式` in Chinese) is the same as `datasource.type`, there is nothing to do.
3. If you find one, your server is using JSON now, not the store you configured. Stop the server and make a [backup](#backup). Then choose one of these before you replace UltiTools:
   - **Keep the current data**: set `datasource.type` to `json`.
   - **Use the store you configured**: correct the MySQL settings; see [Troubleshooting](/en/guide/essentials/troubleshoot#database-connection-failed). If `datasource.type` is misspelled or has the wrong letter case (for example `SQLite`), change it to the correct lower-case name. Your current data is in JSON and will not be in that store.

Data is not moved or merged between the two stores, so decide first which data you want to keep.

If you use MySQL, also make sure that MySQL starts before the Minecraft server. For the cases in which UltiTools refuses to start, how long it waits, and how to restore the earlier behavior, see [When the Configured Store Cannot Be Used](/en/guide/essentials/database#store-unusable).

### Read the upgrade notes

- UltiTools: read every version between yours and the latest on the [releases page](https://github.com/UltiKits/UltiTools-Reborn/releases).
- Modules: open `https://github.com/UltiKits/<module>/releases` and read the upgrade notes of every version in between. If you skip several versions, the notes of the latest one are not enough.

Some modules need an extra step:

| Module | What to do |
|---|---|
| [UltiEconomy](https://github.com/UltiKits/UltiEconomy/releases) | On a server that ever ran 2.0.0, 5.x may refuse to start until you set `account-currency` in `config/currencies.yml`. Enter the currency the accounts have always used; a wrong value mixes balances for good. Do not change the primary currency or add a currency in the restart that first runs the new version. Set the value before you upgrade: if 5.x refuses to start after an update with `/upm`, the old version is put back, and you must run the update command and restart again once the value is set |
| [UltiTrade](https://github.com/UltiKits/UltiTrade/releases) | Have players finish all trades before you stop the server. If you already use MySQL, also back up the `trade_logs` table after stopping, and run [`mysql-trade-log.sql`](https://github.com/UltiKits/UltiTrade/blob/v4.0.0/docs/mysql-trade-log.sql) on the database once. New installations, SQLite and JSON storage do not need it |
| [UltiWorlds](https://github.com/UltiKits/UltiWorlds/releases) | If inventory isolation is on, back up the database, the player data (in the main world folder; see the backup section below for the folder name) and `worlds.yml` together |
| [UltiKits](https://github.com/UltiKits/UltiKits/releases) | From 4.0.0, a kit whose price is `.inf` becomes free. Set a normal price, or limit the kit with a permission, before upgrading |

On JSON storage, move copies you made by hand (for example `<id> - copy.json`) out of the data folders. If a file name does not match the ID inside the file, UltiTools refuses to open that table and the module may not load.

### Back up {#backup}

Stop the server, then back up all of the following from the same moment and keep it outside the server folder:

1. The whole server folder, including all worlds (the player data is in the main world folder: `players/data` on Paper 26.3; `playerdata` in an older save that has not been started on 26.3 yet, which the first start on 26.3 moves to the new place), `plugins/` and `.ultikits/`. JSON and SQLite data is inside `plugins/UltiTools/`.
2. If you use MySQL, a dump of the whole database. A file backup does not contain the data in MySQL.
3. The Paper, UltiTools and module JARs you are running now.

The files and the database must be from the same moment. Otherwise, after a restore, the items players carry no longer match the records in the database.

### Keep players out while you check {#keep-players-out}

The server accepts connections as soon as it has started. Before you replace any JAR, use one of these ways to block connections from outside, and undo it after your checks:

- **Close the way in**: close the server port in the firewall, the router or your host's control panel, or allow only your own IP address.
- **Listen on this machine only**: while the server is stopped, set `server-ip` in `server.properties` to `127.0.0.1`. After the start, only this machine can connect. Note the old value first; after your checks, stop the server, put it back and start again.

A proxy such as BungeeCord or Velocity, and Geyser, have ports of their own. Stop them or close their ports as well, or players can still get in through them.

Do not rely on the whitelist alone: operators bypass it, and a server in offline mode does not verify that a name belongs to the player using it.

## Updating within 7.x {#update-7x}

If your servers share a database, do not follow this section one server at a time. Read [the next section](#shared-database) instead.

We recommend replacing all JARs by hand during one stop:

1. Run `/upm pending`. If changes are still waiting for a restart, restart once first and check that they took effect.
2. Stop the server, make a [backup](#backup) and [keep players out](#keep-players-out).
3. Delete the old `UltiTools-API-*.jar` from `plugins/` and add `UltiTools-API-<version>.jar` from the [latest release](https://github.com/UltiKits/UltiTools-Reborn/releases/latest). Leave `config.yml` alone: your settings are kept, and missing keys use the new defaults.
4. Download the latest JAR from each module's releases page. In `plugins/UltiTools/plugins/`, delete the old module JARs and add the new ones.
5. Start the server and do the [startup checks](#check). Let players in only after they pass.

### Startup checks {#check}

- `/ul list` shows every module with the right version.
- `/upm pending` shows no module that failed or was put back to its previous version.
- The “Data Storage Method” line in the console matches your setting, and there are no red errors.

If the console says “UltiTools did not start”, or there is no `/ul` command, no module is working; see [Troubleshooting](/en/guide/essentials/troubleshoot#database-connection-failed).

If anything is wrong, do not let players in. Stop the server, fix the cause given in the startup log, then start it and check again.

::: danger “Restored” does not mean that the old version is running
If a new version does not load after an update with `/upm`, UltiTools only puts the old JAR back in the folder. **Neither version is loaded during this run.** The old version loads after one more restart. Do not let players in until `/ul list` shows the module.
:::

### Updating modules with UPM

You can use `/upm` instead of downloading modules by hand. It needs one more start, and **you must keep players out the whole time, from the backup until the checks pass**:

1. Do steps 1 to 3 above, and leave the module JARs alone.
2. Start the server, run `/upm update all`, and check the list with `/upm pending`.
3. Restart. The new modules are only put in place at this restart.
4. Do the [startup checks](#check). Let players in only after they pass.

If players were on the server in between, the backup no longer matches the moment the modules are replaced. Have them finish all trades again, stop the server, make a new backup, and then start it with the new modules.

### Changes since 7.7.1 that server owners notice

| Version | Change | What to do |
|---|---|---|
| 7.7.2 | `mysql.connectionTimeout` now defaults to 3000 ms | An existing `30000` in your file is kept. For a shorter wait, change it to `3000` and restart |
| 7.7.2 | New MySQL tables use the `utf8mb4` encoding | Existing tables are not converted. One that does not use `utf8mb4` may be unable to store emoji, and the console warns about it at every start. Existing data is not affected, so you can leave it. To convert a table, stop the server, back up, and follow the `utf8mb4` paragraph in [COMPATIBILITY.md](https://github.com/UltiKits/UltiTools-Reborn/blob/v7.9.0/COMPATIBILITY.md) |
| 7.7.2 | Results of most `/upm` commands sent over RCON appear in the server console | Change scripts that rely on the RCON reply to read the console |
| 7.7.2 | A table is refused if a JSON data file's name does not match the ID inside it | Move copies made by hand away before upgrading |
| 7.7.4 | A mapping written on one line, such as `rules: {a: b}`, cannot get new entries | Write each entry on its own line |
| 7.8.0 | `sqlite.synchronous` defaults to `NORMAL` | A power loss or system crash can lose the last few writes. To write every commit to disk, set it to `FULL` and restart |
| 7.8.0 | `mysql.socketTimeout` defaults to 30 seconds | MySQL may still finish a statement that timed out. Check the data before repeating it |
| 7.9.0 | A module with two beans of the same name no longer loads (error `ULTI-2004`) | Ask the module's author for an update. If you run 7.8.0 now, search its log for `Duplicate @Bean name` before upgrading. Older versions give no such warning; search the startup log for `ULTI-2004` after upgrading |
| 7.9.0 | A server linked to the panel keeps recent history in `.ultikits/history`: the latest 5,000 console lines, and 7 days of player joins, leaves and performance figures | Nothing. Unlinking deletes the files. To stop recording a kind of data, turn off `logs`, `player-events` or `monitoring` under `ultipanel.capabilities` |
| 7.10.0 | If the configured data store cannot be used, UltiTools refuses to start instead of switching to JSON storage. The server keeps running, but no module works | **Before upgrading**, [check which data store is in use](#check-datastore). To restore the earlier behavior, set `datasource.allow-json-fallback: true`; the [database guide](/en/guide/essentials/database#store-unusable) explains the cost |
| 7.10.0 | Permission defaults declared in a module's `plugin.yml` now apply, so players may have more or fewer permissions | After upgrading, check the permissions with an ordinary player account. Override what does not suit you with a permission plugin or `permissions.yml`; see [Permissions](/en/guide/essentials/permission#module-defaults) |
| 7.10.0 | Option values in configuration files ignore upper and lower case. Before, `both` instead of `BOTH` was ignored and the default was used; now it takes effect | Before upgrading, search the log for `skipped or using the declared default`. If a value was ignored because of its letter case, make sure that it is the one you want |
| 7.10.0 | The server log shows `***` for what follows a sensitive command | Nothing. To log these commands as typed, see [Hiding Sensitive Commands in the Log](/en/guide/essentials/config#redact-sensitive-commands) |
| 7.10.0 | If `/ul reload <module>` finds settings it cannot use, it says that the module was reloaded partially and lists them. Before, it reported success | Correct the settings named in the reply and reload again |
| 7.10.0 | The new `/ul owed` command deals with items whose delivery was cut off by a crash. When it is used, the data store gets one more table, `ultitools_owed_items` | Normally nothing. If the startup log mentions `/ul owed list`, see [Troubleshooting](/en/guide/essentials/troubleshoot#owed-items) |
| 7.10.0 | On MySQL, the console warns about an existing column that is narrower than the module needs, and gives an `ALTER TABLE` statement | UltiTools never runs it. If you want to, stop the server and back up first, compare it with the result of `SHOW CREATE TABLE`, and add the character set, default and other settings you want to keep |
| 7.10.0 | `/upm uninstall` changes nothing if the name matches both a module that is not loaded and one that is waiting to be installed | Follow the commands in the reply: cancel the waiting install first, then uninstall |
| 7.10.0 | After a successful kick from the panel, the panel shows it as done. Before, it wrongly said that the kick was cancelled | Nothing |

## Servers that share a database {#shared-database}

When several servers share one MySQL database, **do not run old and new versions of these modules side by side**:

- UltiBackup
- UltiTrade
- UltiRemoteBag
- UltiEconomy
- UltiMail
- UltiWorlds (with inventory isolation on)

Mixed versions can hand out items twice, create the same bag page twice, or let the old version overwrite what the new one wrote. Do not run `/upm update all` on one server after another. Follow these steps instead:

1. Do everything under [Before you upgrade](#prepare). If you use UltiTrade, finish all trades first.
2. **Stop every server.**
3. Back up the database and the files of every server. See [Back up](#backup). Then [keep players out](#keep-players-out).
4. If you use UltiTrade with existing MySQL data, run `mysql-trade-log.sql` once now.
5. Replace UltiTools and all module JARs on every server.
6. When all of them are done, **start them one at a time**. Wait until one has finished loading (the console shows `Done`) before you start the next. The first server with UltiBackup changes a table; if two start together, one of them may refuse to load that module. Restart that server if this happens. No data is affected.
7. Do the [startup checks](#check) on every server. Let players in only after all of them pass.

::: danger Each server has its own ID files
The new versions create these two files, one of each per server. Back them up and restore them with their own server, and **never copy them to another server**. If a sync tool distributes your plugin folder, exclude them:

- `plugins/UltiTools/backup-server-id` (UltiBackup): without it, earlier backups are no longer listed.
- `plugins/UltiTools/UltiTrade/server-id` (UltiTrade): without it, items from a trade cut short by a crash are not returned automatically.
:::

If you use UltiRemoteBag, also include `plugins/UltiTools/pluginConfig/UltiRemoteBag/pending-deposits/` in your backups from now on. It can hold players' items.

## Upgrading from 6.x to 7.x {#from-6x}

7.x needs Paper 26.3 build 258 and Java 25, and it does not load 6.x modules (2.x and earlier for most modules, 3.x and earlier for UltiEconomy). Replace Paper, Java, UltiTools and all modules during the same downtime. Editing a module's descriptor does not make an old module compatible.

1. If any 6.x module updates are pending, restart on 6.x first and confirm that the updated modules loaded.
2. Do everything under [Before you upgrade](#prepare), stop the server and [back up](#backup). 6.x cannot read items that 7.x has saved, so this backup is your only way back. [Keep players out](#keep-players-out) before you start the server again.
3. Try the upgrade on a copy of the server first. If you use an external database, restore its backup to a separate test database, and point the copy's database connection to it before starting the copy.
4. Replace the following:
   - Install Java 25 and [Paper 26.3 build 258](/en/guide/paper-server).
   - Replace other plugins with versions that support Paper 26.3. PlaceholderAPI must be 2.12.3 or later.
   - Delete the old UltiTools JAR from `plugins/` and add `UltiTools-API-<version>.jar` from the [latest release](https://github.com/UltiKits/UltiTools-Reborn/releases/latest).
   - Delete all old module JARs from `plugins/UltiTools/plugins/` and add the latest ones from each module's releases page. `/upm update` does not help here: modules that were refused do not appear in the update list.
5. Start the server and do the [startup checks](#check).
6. Check player data. On the test server, make sure that saved items in inventories, backups, mail and kits can be read before you let modules write new data. See the [stored-item compatibility limits](https://github.com/UltiKits/UltiTools-Reborn/blob/v7.9.0/COMPATIBILITY.md#stored-item-limitations-and-backups).
7. If you use UltiWorlds, check the terrain of every world with the [legacy world migration steps](https://github.com/UltiKits/UltiWorlds/blob/v4.0.0/docs/migration-6x-to-7x.md#legacy-world-saves).
8. Rewrite your custom messages. 7.x no longer reads the `lang/` folders; see [Localization](/en/guide/essentials/language). Each module repository lists the old and new keys in `docs/migration-6x-to-7x.md`.
9. When the test passes, repeat the same steps on the live server. If several servers share a database, stop and start them in the order given under [Servers that share a database](#shared-database).

## Going back to an older version {#rollback}

**Do not only swap the JARs back.** Stop the server and restore the server files, the database and the JARs from the backup you made before upgrading, all together. Servers that share a database must all go back together. Everything that happened after the backup is lost.

For these modules, swapping the JAR alone is not enough to leave 4.0.0. Read their upgrade notes first:

- [UltiWorlds](https://github.com/UltiKits/UltiWorlds/releases/tag/v4.0.0): once it has started with inventory isolation on, restore the database, the player data and `worlds.yml` together. If the player data in the backup is `playerdata`, restore the whole main world folder; if it is `players/data`, restoring that folder is enough.
- [UltiBackup](https://github.com/UltiKits/UltiBackup/releases/tag/v4.0.0): on a shared database, the old version lists and removes the backups of other servers.
- [UltiRemoteBag](https://github.com/UltiKits/UltiRemoteBag/releases/tag/v4.0.0): first let players collect what is owed to them and make sure `pending-deposits/` is empty. The old version does not hand out items left there.
- [UltiTrade](https://github.com/UltiKits/UltiTrade/releases/tag/v4.0.0): first finish all trades and stop the server normally. After a crash, start 4.0.0 once more and let it recover the items.
