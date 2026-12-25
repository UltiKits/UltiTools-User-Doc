# Upgrade Guide

Find your situation first:

| Your situation | Read |
|---|---|
| You already run UltiTools 7.x | [Updating within 7.x](#update-7x) |
| Several servers share one database | Start with [Servers that share a database](#shared-database) |
| You still run UltiTools 6.x | [Upgrading from 6.x](#from-6x) |

The order is the same in every case: **stop → back up → replace UltiTools → replace the modules → start**. Current modules all need UltiTools 7.8.0 or later. If you replace the modules first, the old UltiTools refuses to load them.

## Before you upgrade {#prepare}

### Read the upgrade notes

- UltiTools: read every version between yours and the latest on the [releases page](https://github.com/UltiKits/UltiTools-Reborn/releases).
- Modules: open `https://github.com/UltiKits/<module>/releases` and read the upgrade notes of every version in between. If you skip several versions, the notes of the latest one are not enough.

Some modules need an extra step:

| Module | What to do |
|---|---|
| [UltiEconomy](https://github.com/UltiKits/UltiEconomy/releases) | On a server that ever ran 2.0.0, 5.x may refuse to start until you set `account-currency` in `config/currencies.yml`. Enter the currency the accounts have always used; a wrong value mixes balances for good. Do not change the primary currency or add a currency in the restart that first runs the new version |
| [UltiTrade](https://github.com/UltiKits/UltiTrade/releases) | Have players finish all trades before you stop the server. If you already use MySQL, also back up the `trade_logs` table after stopping, and run [`mysql-trade-log.sql`](https://github.com/UltiKits/UltiTrade/blob/v4.0.0/docs/mysql-trade-log.sql) on the database once. New installations, SQLite and JSON storage do not need it |
| [UltiWorlds](https://github.com/UltiKits/UltiWorlds/releases) | If inventory isolation is on, back up the database, the player data (`playerdata`) and `worlds.yml` together |
| [UltiKits](https://github.com/UltiKits/UltiKits/releases) | From 4.0.0, a kit whose price is `.inf` becomes free. Set a normal price, or limit the kit with a permission, before upgrading |

On JSON storage, move copies you made by hand (for example `<id> - copy.json`) out of the data folders. If a file name does not match the ID inside the file, UltiTools refuses to open that table and the module may not load.

### Back up {#backup}

Stop the server, then back up all of the following from the same moment and keep it outside the server folder:

1. The whole server folder, including all worlds (`playerdata` is in the main world save), `plugins/` and `.ultikits/`. JSON and SQLite data is inside `plugins/UltiTools/`.
2. If you use MySQL, a dump of the whole database. A file backup does not contain the data in MySQL.
3. The Paper, UltiTools and module JARs you are running now.

The files and the database must be from the same moment. Otherwise, after a restore, the items players carry no longer match the records in the database.

## Updating within 7.x {#update-7x}

If your servers share a database, do not follow this section one server at a time. Read [the next section](#shared-database) instead.

1. Run `/upm pending`. If changes are still waiting for a restart, restart once first and check that they took effect.
2. Stop the server and make a [backup](#backup).
3. Delete the old `UltiTools-API-*.jar` from `plugins/` and add `UltiTools-API-<version>.jar` from the [latest release](https://github.com/UltiKits/UltiTools-Reborn/releases/latest). Leave `config.yml` alone: your settings are kept, and missing keys use the new defaults.
4. Update the modules in one of two ways:
   - **By hand**: download the latest JAR from each module's releases page. In `plugins/UltiTools/plugins/`, delete the old module JARs and add the new ones.
   - **With UPM**: start the server, run `/upm update all`, check the list with `/upm pending`, then restart. The updates only take effect at this restart.
5. After the start, check three things before you let players in:
   - `/ul list` shows every module with the right version.
   - `/upm pending` shows no module that failed or was put back to its previous version.
   - The “Data Storage Method” line in the console matches your setting, and there are no red errors.

### Changes since 7.7.1 that server owners notice

| Version | Change | What to do |
|---|---|---|
| 7.7.2 | `mysql.connectionTimeout` now defaults to 3000 ms | An existing `30000` in your file is kept. For a shorter wait, change it to `3000` and restart |
| 7.7.2 | New MySQL tables use the `utf8mb4` encoding | Nothing. Existing tables stay as they are |
| 7.7.2 | Results of most `/upm` commands sent over RCON appear in the server console | Change scripts that rely on the RCON reply to read the console |
| 7.7.2 | A table is refused if a JSON data file's name does not match the ID inside it | Move copies made by hand away before upgrading |
| 7.7.4 | A mapping written on one line, such as `rules: {a: b}`, cannot get new entries | Write each entry on its own line |
| 7.8.0 | `sqlite.synchronous` defaults to `NORMAL` | A power loss or system crash can lose the last few writes. To write every commit to disk, set it to `FULL` and restart |
| 7.8.0 | `mysql.socketTimeout` defaults to 30 seconds | MySQL may still finish a statement that timed out. Check the data before repeating it |
| 7.9.0 | A module with two beans of the same name no longer loads (error `ULTI-2004`) | Ask the module's author for an update. A module is affected if the 7.8.0 log contains `Duplicate @Bean name` for it |
| 7.9.0 | A server linked to the panel keeps recent history in `.ultikits/history`: the latest 5,000 console lines, and 7 days of player joins, leaves and performance figures | Nothing. Unlinking deletes the files. To stop recording a kind of data, turn off `logs`, `player-events` or `monitoring` under `ultipanel.capabilities` |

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
3. Back up the database and the files of every server. See [Back up](#backup).
4. If you use UltiTrade with existing MySQL data, run `mysql-trade-log.sql` once now.
5. Replace UltiTools and all module JARs on every server.
6. When all of them are done, **start them one at a time**. Wait until one has finished loading (the console shows `Done`) before you start the next. The first server with UltiBackup changes a table; if two start together, one of them may refuse to load that module. Restart that server if this happens. No data is affected.
7. Let players in only after every server has started and passed your checks.

::: danger Each server has its own ID files
The new versions create these two files, one of each per server. Back them up and restore them with their own server, and **never copy them to another server**. If a sync tool distributes your plugin folder, exclude them:

- `plugins/UltiTools/backup-server-id` (UltiBackup): without it, earlier backups are no longer listed.
- `plugins/UltiTools/UltiTrade/server-id` (UltiTrade): without it, items from a trade cut short by a crash are not returned automatically.
:::

If you use UltiRemoteBag, also include `plugins/UltiTools/pluginConfig/UltiRemoteBag/pending-deposits/` in your backups from now on. It can hold players' items.

## Upgrading from 6.x to 7.x {#from-6x}

7.x needs Paper 26.3 build 258 and Java 25, and it does not load 6.x modules (2.x and earlier for most modules, 3.x and earlier for UltiEconomy). Replace Paper, Java, UltiTools and all modules during the same downtime. Editing a module's descriptor does not make an old module compatible.

1. If any 6.x module updates are pending, restart on 6.x first and confirm that the updated modules loaded.
2. Do everything under [Before you upgrade](#prepare), stop the server and [back up](#backup). 6.x cannot read items that 7.x has saved, so this backup is your only way back.
3. Try the upgrade on a copy of the server first. If you use an external database, restore its backup to a separate test database, and point the copy's database connection to it before starting the copy.
4. Replace the following:
   - Install Java 25 and [Paper 26.3 build 258](/en/guide/paper-server).
   - Replace other plugins with versions that support Paper 26.3. PlaceholderAPI must be 2.12.3 or later.
   - Delete the old UltiTools JAR from `plugins/` and add `UltiTools-API-<version>.jar` from the [latest release](https://github.com/UltiKits/UltiTools-Reborn/releases/latest).
   - Delete all old module JARs from `plugins/UltiTools/plugins/` and add the latest ones from each module's releases page. `/upm update` does not help here: modules that were refused do not appear in the update list.
5. Start the server and do the checks in step 5 of [Updating within 7.x](#update-7x).
6. Check player data. On the test server, make sure that saved items in inventories, backups, mail and kits can be read before you let modules write new data. See the [stored-item compatibility limits](https://github.com/UltiKits/UltiTools-Reborn/blob/v7.9.0/COMPATIBILITY.md#stored-item-limitations-and-backups).
7. If you use UltiWorlds, check the terrain of every world with the [legacy world migration steps](https://github.com/UltiKits/UltiWorlds/blob/v4.0.0/docs/migration-6x-to-7x.md#legacy-world-saves).
8. Rewrite your custom messages. 7.x no longer reads the `lang/` folders; see [Localization](/en/guide/essentials/language). Each module repository lists the old and new keys in `docs/migration-6x-to-7x.md`.
9. When the test passes, repeat the same steps on the live server. If several servers share a database, stop and start them in the order given under [Servers that share a database](#shared-database).

## Going back to an older version {#rollback}

**Do not only swap the JARs back.** Stop the server and restore the server files, the database and the JARs from the backup you made before upgrading, all together. Servers that share a database must all go back together. Everything that happened after the backup is lost.

For these modules, swapping the JAR alone is not enough to leave 4.0.0. Read their upgrade notes first:

- [UltiWorlds](https://github.com/UltiKits/UltiWorlds/releases/tag/v4.0.0): once it has started with inventory isolation on, restore the database, `playerdata` and `worlds.yml` together.
- [UltiBackup](https://github.com/UltiKits/UltiBackup/releases/tag/v4.0.0): on a shared database, the old version lists and removes the backups of other servers.
- [UltiRemoteBag](https://github.com/UltiKits/UltiRemoteBag/releases/tag/v4.0.0): first let players collect what is owed to them and make sure `pending-deposits/` is empty. The old version does not hand out items left there.
- [UltiTrade](https://github.com/UltiKits/UltiTrade/releases/tag/v4.0.0): first finish all trades and stop the server normally. After a crash, start 4.0.0 once more and let it recover the items.
