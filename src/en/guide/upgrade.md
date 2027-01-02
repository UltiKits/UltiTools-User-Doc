<script setup>
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# Upgrade Guide

Check the **running UltiTools version** in the most recent startup log or run `version UltiTools` in the server console. Note the module versions from `ul list` and a record you can check later, such as a home location or balance.

<ManualDiagram kind="choice" title="Which upgrade path fits this server?" :items="[
  ['6.x', 'Replace Paper, Java and modules together'],
  ['7.x, one server', 'Update within 7.x'],
  ['Shared MySQL', 'Stop all servers together']
]" />

Start with [preparation](#prepare). Then follow [6.x to 7.x](#from-6x) or [updating within 7.x](#update-7x). **If you share a database, follow the [shared database procedure](#shared-database) in either case.** Already upgraded? Go to [startup checks](#check) or [rollback](#rollback).

::: danger Before you upgrade to 7.10.0 or later, check your log
A server whose log contains `Data store downgraded` (`数据存储降级` in Chinese) is really using JSON storage now. **With the default fallback policy, UltiTools will refuse to start if the configured store is still unavailable.** Do [Check which data store is in use](#check-datastore) first.
:::

The order is the same in every case: **stop → back up → replace UltiTools → replace the modules → start and check → let players in**. Minimum UltiTools versions vary by module. Check each module’s page before installing. The highest minimum is currently 7.15.0. An older UltiTools will refuse modules that need a newer version. Nothing a module does works while it is not loaded. If UltiLogin is not loaded, for example, players are not asked to log in. So keep players out until your checks are done.

## Before you upgrade {#prepare}

### Check which data store is in use {#check-datastore}

From 7.10.0, if the data store set in `config.yml` cannot be used, UltiTools refuses to start by default. The server keeps running, but all modules stop working, including login protection. UltiTools switches to JSON only if you explicitly enable `datasource.allow-json-fallback`.

Check this before you upgrade:

1. In the log of the latest start (`logs/latest.log`), search for `Data store downgraded` and `数据存储降级`. If `latest.log` does not contain the start (there is no `Data Storage Method` or `数据存储方式` line either), look in `logs/` for the compressed log (`.log.gz`) of the day of the latest start, or restart once and search again.
2. If you find neither, and the type after `Data Storage Method` (`数据存储方式` in Chinese) is the same as `datasource.type`, there is nothing to do.
3. If you find one, your server is using JSON now, not the store you configured. Stop the server and make a [backup](#backup). Then choose one of these before you replace UltiTools:
   - **Keep the current data**: set `datasource.type` to `json`.
   - **Use the store you configured**: correct the MySQL settings; see [Troubleshooting](/en/guide/essentials/troubleshoot#database-connection-failed). If `datasource.type` is misspelled or has the wrong letter case (for example `SQLite`), change it to the correct lower-case name. Your current data is in JSON and will not be in that store.

Data is not moved or merged between the two stores, so decide first which data you want to keep.

If you use MySQL, also make sure that MySQL starts before the Minecraft server. For the cases in which UltiTools refuses to start, how long it waits, and how to restore the earlier behavior, see [When the Configured Store Cannot Be Used](/en/guide/essentials/database#store-unusable).

### Read the upgrade notes

**Before upgrading**, check the [changes by version](#changes-since-7-7-1-that-server-owners-notice) below. If you go straight from 7.14.1 to 7.18.0, check resource packs, free disk space, database backups and scripts that run commands as players before replacing any JAR.

- UltiTools: read every version between yours and the latest on the [releases page](https://github.com/UltiKits/UltiTools-Reborn/releases).
- Modules: open `https://github.com/UltiKits/<module>/releases` and read the upgrade notes of every version in between. If you skip several versions, the notes of the latest one are not enough.

Some modules need an extra step:

| Module | What to do |
|---|---|
| [UltiEconomy](https://github.com/UltiKits/UltiEconomy/releases) | On a server that ever ran 2.0.0, 5.x may refuse to start until you set `account-currency` in `config/currencies.yml`. Enter the currency the accounts have always used; a wrong value mixes balances for good. Do not change the primary currency or add a currency in the restart that first runs the new version. Set the value before you upgrade: if 5.x refuses to start after an update with `/upm`, the old version is put back, and you must run the update command and restart again once the value is set |
| [UltiTrade](https://github.com/UltiKits/UltiTrade/releases) | Have players finish all trades before you stop the server. If you come from 3.0.0 or earlier and already use MySQL, stop the server, make the backup, and then run [`mysql-trade-log.sql`](https://github.com/UltiKits/UltiTrade/blob/v4.0.2/docs/mysql-trade-log.sql) on the database once. New installations, SQLite and JSON storage do not need it |
| [UltiWorlds](https://github.com/UltiKits/UltiWorlds/releases) | If inventory isolation is on, read [the UltiWorlds upgrade steps](/en/module/ultiworlds#with-inventory-isolation-enabled) first. When you come from 4.0.0 or earlier, a spawn that was saved with `/world setspawn` at X = 0 and never worked takes effect at once; see [the note](/en/module/ultiworlds#spawn-x0) |
| [UltiKits](https://github.com/UltiKits/UltiKits/releases) | From 4.0.0, a kit whose price is `.inf` becomes free. Set a normal price, or limit the kit with a permission, before upgrading |

On JSON storage, move copies you made by hand (for example `<id> - copy.json`) out of the data folders. If a file name does not match the ID inside the file, UltiTools refuses to open that table and the module may not load.

### Changes since 7.7.1 that server owners notice

Read every group that includes a release newer than yours, up to your target version. **From 7.14.1 to 7.18.0, start at [7.15](#v715) and read through [7.18](#v718).** Then [back up](#backup) before replacing files.

- [7.7.2–7.9 · Storage and startup](#v77)
- [7.10–7.13 · Permissions, errors and mail](#v710)
- [7.14 · Snapshots and player data](#v714)
- [7.15–7.16 · Packs and dialogs](#v715)
- [7.17 · Data conversion and disk space](#v717)
- [7.18 · Commands and configuration](#v718)


#### 7.7.2–7.9 · Storage and startup {#v77}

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

#### 7.10–7.13 · Permissions, errors and mail {#v710}

| Version | Change | What to do |
|---|---|---|
| 7.10.0 | If the configured data store cannot be used, UltiTools refuses to start instead of switching to JSON storage. The server keeps running, but no module works | **Before upgrading**, [check which data store is in use](#check-datastore). To restore the earlier behavior, set `datasource.allow-json-fallback: true`; the [database guide](/en/guide/essentials/database#store-unusable) explains the cost |
| 7.10.0 | Permission defaults declared in a module's `plugin.yml` now apply, so players may have more or fewer permissions | After upgrading, check the permissions with an ordinary player account. Override what does not suit you with a permission plugin or `permissions.yml`; see [Permissions](/en/guide/essentials/permission#module-defaults) |
| 7.10.0 | Option values in configuration files ignore upper and lower case. Before, `both` instead of `BOTH` was ignored and the default was used; now it takes effect | Before upgrading, search the log for `skipped or using the declared default`. If a value was ignored because of its letter case, make sure that it is the one you want |
| 7.10.0 | The server log shows `***` for what follows a sensitive command | Nothing. To log these commands as typed, see [Hiding Sensitive Commands in the Log](/en/guide/essentials/config#redact-sensitive-commands) |
| 7.10.0 | If `/ul reload <module>` finds settings it cannot use, it says that the module was reloaded partially and lists them. Before, it reported success | Correct the settings named in the reply and reload again |
| 7.10.0 | The new `/ul owed list` and related commands deal with items whose delivery was cut off by a crash. When it is used, the data store gets one more table, `ultitools_owed_items` | Normally nothing. If the startup log mentions `/ul owed list`, see [Troubleshooting](/en/guide/essentials/troubleshoot#owed-items) |
| 7.10.0 | On MySQL, the console warns about an existing column that is narrower than the module needs, and gives an `ALTER TABLE` statement | UltiTools never runs it. If you want to, stop the server and back up first, compare it with the result of `SHOW CREATE TABLE`, and add the character set, default and other settings you want to keep |
| 7.10.0 | `/upm uninstall` changes nothing if the name matches both a module that is not loaded and one that is waiting to be installed | Follow the commands in the reply: cancel the waiting install first, then uninstall |
| 7.10.0 | After a successful kick from the panel, the panel shows it as done. Before, it wrongly said that the kick was cancelled | Nothing |
| 7.13.1 | If the mail server uses a certificate that Java does not trust, such as a self-signed one, UltiTools cannot send email over SSL or STARTTLS | **Before upgrading**, use the Java that runs the server: copy `<Java folder>/lib/security/cacerts` (on Windows `<Java folder>\lib\security\cacerts`) into the server folder as `mail-truststore`, and make the copy writable if it is read-only (on Linux with `chmod u+w mail-truststore`). In the server folder, run `keytool -importcert -alias mail -file mail.cer -keystore mail-truststore -storepass changeit` to import the mail server's certificate `mail.cer`; `keytool` is in the `bin` folder of Java. Then add `-Djavax.net.ssl.trustStore=<full path of the copy>` before `-jar` in the start command |

#### 7.14 · Snapshots and player data {#v714}

| Version | Change | What to do |
|---|---|---|
| 7.14.0 | Copies of the SQLite and JSON data are saved automatically and use about 5 times the size of the data | Check the free disk space before upgrading. The first start after an update saves the data before opening it, and can take longer. To turn it off, see [Data Snapshots](/en/guide/essentials/database#data-snapshots) |
| 7.14.0 | With MySQL, no copy is saved | Export the database yourself before each update |
| 7.14.0 | If a module or plugin offers toggles, players can change them with `/settings` | Nothing. To fix a toggle, rename the command or turn it off, see [Player Settings Page](/en/guide/essentials/player-settings) |
| 7.14.0 | Modules and plugins can keep a player's inventory and experience during a game | Nothing. Before you go back to an older version, end all games; see [Troubleshooting](/en/guide/essentials/troubleshoot#player-holds) |
| 7.14.1 | If a text in a configuration file is not in quotes and YAML reads it as something else, the console shows a warning. For example, `12:00` is read as `720` and `yes` as `true`. Earlier versions read it the same way, but without a warning | Search the log for `not in quotes` and add the quotes as each warning shows. The log names up to 10 texts per file. If there are more, correct these and restart to see the rest |
| 7.14.1 | Some modules keep several configuration files in one folder. After you add or delete `.yml` files there, `/ul reload` loads the new files and stops using the deleted ones. Before, this needed a restart | After you delete a file, or when a new file cannot be loaded, the reply says that the module reloaded only partially and lists these files. This is normal for deleted files. Correct a file that could not be loaded, using the reason in the console, and reload again. If the module does not pick up the change, restart the server. Files that come with a module can be created again at the next start |
| 7.14.1 | If a module or plugin offers toggles, a player's choices are read while the player logs in. If the database is slow or cannot be reached, logging in takes up to 2 seconds longer, and the player can still join | Nothing |

#### 7.15–7.16 · Packs and dialogs {#v715}

| Version | Change | What to do |
|---|---|---|
| 7.15.0 | After the first component page or non-form dialog opens on the server, players may get an optional panel pack prompt on later joins. Declining leaves plain dialogs available | **Before upgrading**, check for plugins that kick players for declining a pack or failing to download it without checking which pack it was. If you use one, set `mode: "off"` under `dialog-panel` in `plugins/UltiTools/config.yml` while stopped. [Add the section](./essentials/module#dialog-panel) if missing |
| 7.15.1 | By default the server offers the panel and controls packs over HTTP on the game port. A failed download can retry once from GitHub | **Before upgrading**, if your proxy blocks HTTP on the game port, use GitHub as in 7.15.0. In `config.yml`, add `dialog-panel:` at the left margin if missing. Add or edit `self-host: false` on a line under it, indented two spaces. For your own HTTPS mirrors, set both `url` and `controls-url` |
| 7.15.2 | A dialog requested while the pack question is open waits for an answer or 200 server ticks (about 10 seconds) from the prompt | No change needed. The dialog can open while the pack downloads |
| 7.15.2 | If a normal stop cancels an item delivery before it begins, the items go back on the waiting list | The player receives them on the next join. For a delivery that began but has no known result, [check the record](./essentials/troubleshoot#owed-items) first |
| 7.16.0 | Panel pack v3 replaces v2. Players may be asked to download it again | Automatic downloads need no change. **Before upgrading**, if you [merge packs](./essentials/module#dialog-panel), replace all of `assets/ultitools` with the v3 copy and update the checksum. With v2 assets, all text in confirmations and notices appears as empty boxes, including button labels. Clear an old `dialog-panel.url` or point it to the exact v3 ZIP |

![An optional resource pack prompt with Yes and No buttons](/images/modules/guide-pack-en.webp "For the optional panel pack, players can choose No and still use plain dialogs.")

#### 7.17 · Data conversion and disk space {#v717}

| Version | Change | What to do |
|---|---|---|
| 7.17.0 | A module or connected plugin can convert its data at startup. Replacing UltiTools alone converts no data | **Before upgrading**, check free disk space. You need at least twice the size of the SQLite or JSON data being converted. Even with scheduled snapshots off, UltiTools must save a copy in `plugins/UltiTools/step-backups/`. If that fails, conversion stops and the new version does not load |
| 7.17.0 | MySQL gets no automatic copy. An older version may refuse to load converted data | **Before upgrading**, stop [all servers sharing the database](#shared-database), [export it](#backup), replace the JARs on all servers, then start just one for the conversion. For recovery after a failed update, see [startup checks](#check). To [go back](#rollback), restore matching data as well as the JAR |
| 7.17.0 | Startup adds missing `dialog-panel` and `item-names` settings. When a page first needs item names in another language, the server can download the language file from Mojang | To prevent downloads, edit `config.yml` **before upgrading**. Add `item-names:` at the left margin if missing. Add or edit `enabled: false` on a line under it, indented two spaces. Names then appear in English. For changes while running, use `/ul reload` |

#### 7.18 · Commands and configuration {#v718}

| Version | Change | What to do |
|---|---|---|
| 7.18.0 | For operators in game, `/upm` and `/upm list` open the market. `/ul`, `/ul schedule` and `/ul owed` open [Server status](./essentials/module#server-status), [Scheduled tasks](./essentials/module#schedule) and [Owed items](./essentials/troubleshoot#owed-items). After an operator opens a page, players may see the pack prompt on their next join | **Before upgrading**, change scripts that read chat as a player. Use `/upm help`, `/upm list 1`, `/ul help`, `/ul schedule list` and `/ul owed list`, respectively. Console and RCON output is unchanged |
| 7.18.0 | Startup adds missing settings to `config.yml` with defaults and comments. Existing values stay. Deleted or commented-out settings come back | To leave a section empty, keep only its name and colon, such as `email:`. The exception is `ultipanel:`, which is filled in again. If startup warns that it could not add settings, put each key on its own line and indent its contents |
| 7.18.0 | On new servers, `email.from.address` and `email.from.name` are empty | Mail then uses `email.smtp.username` as the address and `UltiTools` as the name. Existing sender settings stay as they are |
| 7.18.0 | A warning such as `ULTI-5012` names settings a module or plugin could not save | Correct the file or its permissions, run `/ul reload` and check the values. Reapply missing changes before restarting |
| 7.18.0 | A JSON conversion in 7.17.0 could stop when copying a value such as a zero balance to a renamed field | If this happened, install 7.18.0, restart and [check the module version](#check) |

### Back up {#backup}

These steps are the same for every module.

Stop the server normally first. If several servers share one database, **stop all of them before you begin**. While a server runs, the newest data may not be in the files yet, and the copy would be incomplete.

Then copy the whole server folder to a place outside the server directory, and make sure that the copy contains:

| What | Where |
|---|---|
| The JARs of Paper, UltiTools and other plugins | The server folder and `plugins/` |
| Module JARs, settings, custom messages and files that modules keep | The whole `plugins/UltiTools/` folder |
| SQLite data (the default) | `plugins/UltiTools/sqliteDB/<module>.db`. If `<module>.db-wal` or `<module>.db-shm` is still beside it after the stop, copy it together with the `.db` file. For most modules the file has the name of the module. Four are different: UltiEconomy uses `UltiTools-Economy.db`, UltiKits `UltiTools-Kits.db`, UltiMenu `UltiTools-Menu.db` and UltiChat `UltiTools-Chat.db` |
| JSON data | `plugins/UltiTools/data/`. The folders in it have the same names as the database files above, without `.db` |
| Worlds and player data | All world folders. The player data is in the main world folder: `players/data` on Paper 26.3; `playerdata` in an older save that has not been started on 26.3 yet, which the first start on 26.3 moves to the new place |
| Internal state of UltiTools | `.ultikits/` (a hidden folder) |

**If you use MySQL**, the data is not in these files. Also export the whole database that `mysql.database` in `plugins/UltiTools/config.yml` names, for example:

```bash
mysqldump -u root -p ultitools > ultitools-backup.sql
```

- **Do not add `--databases` or `--all-databases`.** Such a file contains the original database name, and a restore writes straight into the database in use.
- If GTIDs are on in MySQL (`gtid_mode=ON`; they are off by default), add `--set-gtid-purged=OFF`. Otherwise the file cannot be imported into the same MySQL server again.
- Make sure that the export ended without an error. The last line of a complete file normally says `Dump completed`.

Also note about the files and the database:

- **Back up the files and the database during the same stop**, without starting a server in between. Otherwise, after a restore, the items players carry do not match the records in the database: some may appear twice and others may be missing.
- **Make one copy per server** and label it. `plugins/UltiTools/` holds files that belong to that server only, so the copies cannot be swapped.

To restore a backup, see [Going back to an older version](#rollback).

### Keep players out while you check {#keep-players-out}

The server accepts connections as soon as it has started. Before you replace any JAR, use one of these ways to block connections from outside, and undo it after your checks:

- **Close the way in**: close the server port in the firewall, the router or your host's control panel, or allow only your own IP address.
- **Listen on this machine only**: while the server is stopped, set `server-ip` in `server.properties` to `127.0.0.1`. After the start, only this machine can connect. Note the old value first; after your checks, stop the server, put it back and start again.

A proxy such as BungeeCord or Velocity, and Geyser, have ports of their own. Stop them or close their ports as well, or players can still get in through them.

Do not rely on the whitelist alone: operators bypass it, and a server in offline mode does not verify that a name belongs to the player using it.

## Updating within 7.x {#update-7x}

If your servers share a database, do not follow this section one server at a time. Read [the next section](#shared-database) instead.

Check [what to do before upgrading](#prepare), including the changes for each version you will skip. We recommend replacing all JARs by hand during one stop.

1. Run `/upm pending`. If changes are still waiting for a restart, restart once first and check that they took effect.
2. Stop the server, make a [backup](#backup) and [keep players out](#keep-players-out).
3. Move the old `UltiTools-API-*.jar` out of `plugins/` and add `UltiTools-API-<version>.jar` from the [latest release](https://github.com/UltiKits/UltiTools-Reborn/releases/latest). Keep your `config.yml`. From 7.18.0, startup fills in missing settings and keeps existing values.
4. Download the latest JAR from each module's releases page. In `plugins/UltiTools/plugins/`, move the old module JARs outside the server folder and add the new ones.
5. Start the server and do the [startup checks](#check). Let players in only after they pass.

### Startup checks {#check}

- The startup log shows the intended UltiTools version. Check the record you noted earlier with a test account. Verify login protection and ordinary player permissions before reopening.
- `/ul list` shows every module with the right version.
- `/upm pending` shows no module that failed or was put back to its previous version.
- The “Data Storage Method” line in the console matches your setting, and there are no red errors.

![An empty queue and UltiTools-Menu 5.1.0 in the list of loaded modules](/images/modules/gallery/quick-loaded-en.webp "Check /upm pending for failures, then compare each name and version in /ul list with the versions you intended to install.")

If the console says “UltiTools did not start”, or there is no `/ul` command, no module is working; see [Troubleshooting](/en/guide/essentials/troubleshoot#database-connection-failed).

If anything is wrong, do not let players in. Stop the server, fix the cause given in the startup log, then start it and check again.

::: danger “Restored” does not mean that the old version is running
If the new version fails to load after an `/upm` update, **neither version is running during that startup**. The old version needs one more restart to load. Keep players out until `/ul list` shows the expected version and all startup checks pass.
:::

From 7.17.0, recovery after a failed update depends on how you installed it.

- **Module updated with `/upm`**. If SQLite or JSON conversion started, keep `plugins/UltiTools/step-backups/` intact. On the next start, UltiTools restores the module’s pre-update data before putting back its old JAR. On MySQL, only the JAR comes back. If the data was converted, [restore the matching backup](#rollback) yourself before restarting. Check `/upm pending` and the startup log.
- **JAR replaced by hand or external plugin updated**. UltiTools restores neither the JAR nor the data automatically. To [go back](#rollback), stop the server and restore the old JAR and its matching pre-update data together.

### Updating modules with UPM

You can use `/upm` instead of downloading modules by hand. It needs one more start, and **you must keep players out the whole time, from the backup until the checks pass**:

1. Do steps 1 to 3 above, and leave the module JARs alone.
2. Start the server, run `/upm update all`, and check the list with `/upm pending`.
3. Restart. The new modules are only put in place at this restart.
4. Do the [startup checks](#check). Let players in only after they pass.

If players were on the server in between, the backup no longer matches the moment the modules are replaced. Have them finish all trades again, stop the server, make a new backup, and then start it with the new modules.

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
4. If you come from UltiTrade 3.0.0 or earlier and have existing MySQL data, run `mysql-trade-log.sql` once now.
5. Replace UltiTools and all module JARs on every server.
6. When all of them are done, **start them one at a time**. Wait until one has finished loading (the console shows `Done`) before you start the next. The first server with UltiBackup changes a table; if two start together, one of them may refuse to load that module. Restart that server if this happens. No data is affected.
7. Do the [startup checks](#check) on every server. Let players in only after all of them pass.

::: danger Each server has its own ID files
The new versions create these two files, one of each per server. Back them up and restore them with their own server, and **never copy them to another server**. If a sync tool distributes your plugin folder, exclude them:

- `plugins/UltiTools/backup-server-id` (UltiBackup): without it, earlier backups are no longer listed.
- `plugins/UltiTools/UltiTrade/server-id` (UltiTrade): without it, items from a trade cut short by a crash are not returned automatically.
:::

If you use UltiRemoteBag, `plugins/UltiTools/pluginConfig/UltiRemoteBag/pending-deposits/` is also separate on every server. It can hold players' items, which are not in the shared database. Put it back only on the server it came from.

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
7. If you use UltiWorlds, check the terrain of every world with the [legacy world migration steps](https://github.com/UltiKits/UltiWorlds/blob/v4.0.2/docs/migration-6x-to-7x.md#legacy-world-saves).
8. Rewrite your custom messages. 7.x no longer reads the `lang/` folders; see [Localization](/en/guide/essentials/language). Each module repository lists the old and new keys in `docs/migration-6x-to-7x.md`.
9. When the test passes, repeat the same steps on the live server. If several servers share a database, stop and start them in the order given under [Servers that share a database](#shared-database).

## Going back to an older version {#rollback}

**Do not only swap the JARs back.** Stop the server before rolling back a module or external plugin by hand. If it converted its data, restore the matching pre-update data yourself, even if you chose the older version with `/upm install`. From 7.17.0, a module or plugin that does not recognize a recorded conversion refuses to load. UltiTools 7.16.0 and earlier do not check this.

| What you want | Read |
|---|---|
| The whole server as it was before the upgrade. Choose this if you are not sure | [Restoring everything](#restore-all) |
| Only one module on its old version, with the data of all other modules as it is now | [Going back with one module only](#restore-one) |

### Check a MySQL backup before you import it {#check-dump}

Skip this section if you do not use MySQL.

::: danger A backup file can write straight into the database in use
If the file has lines that start with `CREATE DATABASE` or `USE`, the import uses the database name in the file and **ignores the database you chose in the command or menu**, without any message. Files exported with `--databases`, `--all-databases` or other tools can be like this. Check before every import.
:::

Replace `ultitools-backup.sql` with the name of your backup file and run:

```bash
grep -naiE '^[[:space:]]*(/\*![0-9]+ *)?((CREATE|DROP) +(DATABASE|SCHEMA)|USE)[ `]' ultitools-backup.sql
```

Without a command line, open the backup in a text editor that can handle large files, such as Notepad++, and search for `CREATE DATABASE`, `DROP DATABASE` and `USE`. Only matches at the start of a line count, including those after a marker such as `/*!40000`. Matches inside the data do not count.

- **No matches**: check that the file was readable and the search finished without errors. These patterns only cover common dump formats. If you cannot verify how the file was exported, use the isolated restore procedure below.
- **The lines found name only one database**: remove these lines first, and do not import the file as it is. The command below saves the result as `ultitools-clean.sql` and leaves the original unchanged. You can also delete the lines in the editor and save a new file. Then check the new file again, make sure that nothing is found, and use the new file in all later steps.

  ```bash
  grep -vaiE '^[[:space:]]*(/\*![0-9]+ *)?((CREATE|DROP) +(DATABASE|SCHEMA)|USE)[ `]' ultitools-backup.sql > ultitools-clean.sql
  ```

- **Several database names, or lines you do not understand**: do not delete lines, and do not import the file into the MySQL server in use. Import it into another MySQL server that is not in use, then export the one database you need from there with the command in [Back up](#backup).

If an import fails with an error that mentions `GTID_PURGED`, the export was made without `--set-gtid-purged=OFF`. Check which statements have run before trying again. In a copy of the backup file, delete the statement that starts with `SET @@GLOBAL.GTID_PURGED=` (up to the semicolon) and import again.

### Restoring everything {#restore-all}

Everything that happened after the backup is lost: the data of all modules, the worlds and the items players carry. Servers that share a database must all be restored together. Use only files from the same [backup](#backup).

1. Stop the server. If several servers share a database, stop all of them and start none until all are restored. Also [keep players out](#keep-players-out).
2. **Put the files back**: rename the current server folder or move it away, then put the backup in its place. Replace the folder as a whole. **Do not copy the backup over the existing folder**, because newer files would stay in it.

   If you do not replace the whole server folder, at least replace all of `plugins/UltiTools/`, `.ultikits/` and every world folder. Then move the newer UltiTools JAR out of `plugins/` and put back the one from the backup.
3. **With SQLite**, make sure that the current `.db`, `.db-wal` and `.db-shm` files went away with the old folder. If you put back a single `.db` file, move these three files away first: an old `-wal` file left there can bring newer changes back into the restored database.
4. **With MySQL**, restore the database that `mysql.database` in `config.yml` names:
   1. Export its current data to another file first. Go on only when the export ended without an error and the file is complete.
   2. **[Check the backup file](#check-dump), and import it only if it passes.** Do this both before emptying the old database and before importing into a new one.
   3. Empty that database, then import the backup. If you do not empty it, tables that are not in the backup stay. If other plugins or programs use the same database, their data goes back to the backup too.
   4. You can also leave it as it is and import the backup into a new, empty database. Then set `mysql.database` in `config.yml` to the new name on **every** server, or the servers keep using the old one.
5. With several servers, give each one its own copy back. Do not swap them.
6. Start only when all of this is done, one server at a time. Do the [startup checks](#check) on each, and let players in after they pass.

### Going back with one module only {#restore-one}

In this case, **do not restore the whole database and do not replace the whole `plugins/UltiTools/` folder**. That would also take the data of other modules, such as economy balances and remote bags, back to the backup. First check what the module needs:

| Module | From 4.0.0 or later back to 3.0.0 |
|---|---|
| [UltiTrade](https://github.com/UltiKits/UltiTrade/releases/tag/v4.0.0) | Finish all trades and stop the server normally, then change the JAR. It does not require restoring data. After a crash, start the newer version once more first and let it recover the items |
| [UltiRemoteBag](https://github.com/UltiKits/UltiRemoteBag/releases/tag/v4.0.0) | First let players collect what is owed to them and make sure that `pending-deposits/` is empty on every server. Then stop the server and change the JAR. It does not require restoring data. The old version does not hand out items left there; see [the UltiRemoteBag upgrade notes](/en/module/ultiremotebag#upgrading) |
| [UltiBackup](https://github.com/UltiKits/UltiBackup/releases/tag/v4.0.0) | Its own data has to be restored; the steps are below. If you change only the JAR on a shared database, the old version lists and removes the backups of other servers |
| [UltiWorlds](https://github.com/UltiKits/UltiWorlds/releases/tag/v4.0.0) | Once it has started with inventory isolation on, it cannot go back on its own. Use [Restoring everything](#restore-all): the database, the player data and `worlds.yml` must come from the same backup |

For other modules, read their releases page first. If it does not say that the module can go back on its own, or if the data to restore contains players' items or balances, use [Restoring everything](#restore-all).

To restore the data of one module, with UltiBackup as the example:

1. Stop every server that shares the database, and make a complete [backup](#backup) of the current state first.
2. In `plugins/UltiTools/plugins/`, change this module's JAR back to the old version.
3. Restore only its data:
   - **SQLite**: move the current `UltiBackup.db`, `UltiBackup.db-wal` and `UltiBackup.db-shm` out of `plugins/UltiTools/sqliteDB/`, then put back the files of the same name from the backup.
   - **JSON**: replace the whole folder `plugins/UltiTools/data/UltiBackup/`.
   - **MySQL**: do not empty the database in use. Import the backup made before the upgrade into a temporary empty database, export only the tables of this module from it (`backup_metadata` for UltiBackup), and import them into the database in use, where they replace the tables of the same name.

     **[Check the backup file](#check-dump) first, and run the commands below only if it passes.** Otherwise the second command may skip the temporary database and overwrite the database in use.

     Below, `temp_restore` is the temporary database. `ultitools` is the database in use; replace it with the name in `mysql.database`. Run the commands one at a time and stop at any error. If you are told that `temp_restore` already exists, choose a name that is not in use. If GTIDs are on in MySQL, add `--set-gtid-purged=OFF` to `mysqldump`.

     ```bash
     mysql -u root -p -e "CREATE DATABASE temp_restore"
     mysql -u root -p temp_restore < ultitools-backup.sql
     mysqldump -u root -p temp_restore backup_metadata > backup_metadata.sql
     mysql -u root -p ultitools < backup_metadata.sql
     ```

     Delete the temporary database after everything is done and the startup checks have passed. **Delete `temp_restore`, not `ultitools`**, and check the name once more before you run this:

     ```bash
     mysql -u root -p -e "DROP DATABASE temp_restore"
     ```
4. Replace the module's own folder as a whole. For UltiBackup this is each server's own `plugins/UltiTools/backups/`.
5. When all servers are done, start them one at a time and do the [startup checks](#check).
