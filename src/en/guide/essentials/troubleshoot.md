<script setup>
import ManualDiagram from '../../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# Troubleshooting

**Keep players out** if login protection is missing, balances look wrong or inventories appear empty. Stop the server and preserve the logs and data. Paper can still print `Done` when UltiTools has failed to start.

<ManualDiagram kind="choice" title="What do you see?" :items="[
  ['Only a player gets “unknown command”', 'Check permissions'],
  ['A module is missing', 'Check upm pending'],
  ['Data looks wrong', 'Check the storage log']
]" />

- [Unknown command](#commands-not-working) · [UltiTools missing](#plugin-won-t-load) · [Module missing](#modules-won-t-load)
- [Storage error or missing data](#database-connection-failed) · [Partial reload](#partial-reload)
- [Interrupted item delivery](#owed-items) · [Inventory held during a game](#player-holds)

Use the server console for the checks below and omit the leading `/`. If the server is stopped, start with its most recent startup log.

## Common Issues

### Commands Not Working

**Symptoms:** `/ul` or `/upm` commands don't respond or show errors.

**Possible Causes:**
- No OP permission. You then see the server's own unknown-command message, the same as for a command that does not exist
- `ulticloud` was run in game; it works only from the server console
- Plugin not loaded correctly

**Solution:** Confirm you are OP (`/ul` and `/upm` have no permission node, so a permission plugin cannot grant them) or run the command in the server console, and check that UltiTools appears green (loaded) in the `/plugins` list.

### Plugin Won't Load

**Symptoms:** No UltiTools messages in the startup log.

**Possible Causes:**
- JAR file not in the correct location (should be in `plugins/`)
- Plain Spigot is unsupported.
- The current UltiTools version requires exactly Paper 26.3 build 258 with Java 25. Check the server and Java versions in use against [Compatibility](/en/guide/compatibility).

**Solution:** Check `logs/latest.log` for UltiTools-related error messages.

### Modules Won't Load

**Symptoms:** Modules installed via `/upm install` don't take effect.

**Possible Causes:**
- Server not restarted after installation (`/ul reload` doesn't load new modules)
- A plugin the module needs is missing, for example Vault for UltiEconomy. The log contains `Module '…' requires …, which is not installed or not enabled`
- The module was built for a newer or older UltiTools. The log contains `requires api-version …; refusing to load`, or `declares api-version …, below the minimum …`
- Corrupted module JAR file

**Solution:**
1. Run `/upm pending`. It shows the result of each module change at the last start, and the changes still waiting for a restart. Restart the server if any are waiting
2. Search `logs/latest.log` for the module name and fix the cause listed above: install the missing plugin, or use a module version that matches your UltiTools
3. Only if the module still won't load, stop the server, back up the module and its data, move its JAR outside the server folder and install a compatible copy. Restart and check `ul list` again.

### Database Connection Failed

**Symptoms:** The startup log contains one of these messages, sometimes alongside a MySQL connection error.

- One that starts with `UltiTools did not start` (`UltiTools 没有启动` when the console language is Chinese): this is what 7.10.0 and later do. The server is running, but no module works, and `/ul` and `/upm` are not available either.
- One that starts with `Data store downgraded` (`数据存储降级` in Chinese): this is what 7.9.0 and earlier do, or later versions with `datasource.allow-json-fallback` turned on. UltiTools uses local JSON storage instead, and player data seems to be gone.

::: danger Stop the server first, then repair
While UltiTools is not running, nothing the modules provide is in effect, including login protection. Do not let players in until it is fixed. If UltiTools uses JSON storage instead, the data written locally in the meantime is **not merged back** into MySQL later. The longer the server stays open, the more new data is lost.
:::

This server selected MySQL but left it disabled. Check which store held the original data first.

```text
[UltiTools] UltiTools did not start. datasource.type in config.yml is 'mysql', but this data store cannot be used. Reason: mysql.enable is false, so the MySQL data source was never initialized
```

**Possible Causes:**
- MySQL service not running, or started later than the Minecraft server
- `mysql.enable: true` is not set in `config.yml`
- `datasource.type` is not in lower case, for example `MySQL`, or is an unknown type
- Incorrect connection details in `config.yml`, so MySQL refuses the login
- Database doesn't exist (must be created beforehand)
- Firewall blocking the connection

**If your data was stored in SQLite or JSON**, restore the original configuration and data path, restart, then verify the storage type, modules and a known player record.

**If your data was stored in MySQL**

1. Stop the Minecraft server
2. Read the reason in the console, and verify MySQL is running
3. Check `datasource.type`, `mysql.enable`, host, port, username, and password in `config.yml`
4. Confirm the host and database name. For an existing server, find the original database or restore a backup. **Do not point it at an empty database.** For a fresh installation only, create the database, for example `CREATE DATABASE ultitools;`
5. Test connectivity from the server to MySQL
6. Start the server and check that the console prints `Data Storage Method: mysql` (`数据存储方式：mysql` in Chinese). Do not let players in yet
7. Check with `/ul list` that every module you expect is loaded with the right version, then check the results of module changes with `/upm pending`. If a module update or new install was applied at the start where UltiTools did not start, this start takes it back: run `/upm update` or `/upm install` again, restart, and repeat these checks
8. Verify a known player record, such as a balance. Let players in only after everything checks out.

For the retry times and the `allow-json-fallback` switch, see [When the Configured Store Cannot Be Used](/en/guide/essentials/database#store-unusable).

If this happens right after an upgrade to 7.10.0, your server may have been using JSON storage all along. Read [the check before upgrading](/en/guide/upgrade#check-datastore) first and decide which data to keep.

### A Reload Says "Reloaded Partially" {#partial-reload}

**Symptoms:** After `/ul reload <module>`, the reply says `reloaded partially; not reloaded:` (`只重载了一部分；未重载：` in Chinese). If you run the command in the server console, the details are in the console log.

**Cause:** The configuration file has a setting that cannot be used, for example text where a number belongs. UltiTools uses the default for it, or skips that entry. The file is not changed. Before 7.10.0, the reply said that the reload had succeeded, and only the console showed a warning.

**Solution:** Correct the setting at the file and key named in the reply, then reload again.

From 7.14.1, `removed files that are no longer in use:` (`已删除、不再使用的文件：` in Chinese) in the reply lists files that you deleted or renamed, and you do not need to do anything. Files that come with a module can be created again at the next start. After `new files that could not be loaded and are not in use` (`新增但无法载入、没有使用的文件` in Chinese), correct the listed files using the reasons in the console, then reload again.

### The Log Mentions Unfinished Deliveries of Owed Items {#owed-items}

**Symptoms:** The startup log contains `deliveries of items owed to players did not finish` and mentions `/ul owed list`.

**Cause:** From 7.10.0, a module can record items owed to a player and deliver them when the player is online. If the server crashes during a delivery, UltiTools does not know whether the player got the items. It does not deliver them again on its own; you decide. There are no such records if no module uses this feature.

::: warning Check with the player and the server before deciding
Make sure the server named in the record has stopped delivering. Another server sharing the database can still be handing out the items even if this page does not say “Running”. Ask the player what arrived. If you are unsure, leave the record alone.
:::

#### In game from 7.18.0

![Sam and Alex each have an unresolved delivery of three diamonds](/images/modules/guide-owed-en.webp "The same items can go to different players. Select Alex in the second row to inspect that delivery.")

As an operator, run `/ul owed`. The page lists deliveries with an unknown result. Select a record to check the player, items, source, reason, start time, server and record ID. A delivery marked **Running** is still in progress here. Wait for it to finish and return to the list. Neither action is available while it runs.

![Alex’s fishing contest prize with Back, Write off and Deliver again below the details](/images/modules/guide-owed-detail-en.webp "Check whether Alex received the three diamonds. If you are unsure, select Back.")

- **Deliver again** if the player received nothing. This puts the items back on the waiting list for delivery now or on the next join. A player who already got them can end up with two copies.
- **Write off** if the player received the items. This stops further delivery of this record permanently. If the player received nothing, they will get nothing.

Both actions ask for confirmation. Go back to cancel. The confirmation button ignores clicks during the first second. Wait a second and click it again. A saved decision cannot be undone, even by restarting.

If the list fails to load, click **Try again**. If the record changed, your choice did not apply. Check the new list. Closing the page while saving does not cancel the decision. Check chat for the result. If the database did not confirm the change, check the list before trying again. A record that has disappeared has already been handled.

#### Text commands from 7.10.0

Use these as an operator, in the console or over RCON. With RCON, look in the server console for the list, confirmation code and result.

1. Run `/ul owed list` to see the ID, player and items of each record, and the server that was delivering them
2. Make sure that server is not still delivering, then ask the player whether the items arrived
3. If they did not, run `/ul owed redeliver <id>` to deliver them again. If they did, run `/ul owed void <id>` to write them off
4. That command shows a full command with a confirmation code. Nothing changes until you run that one too

Servers that share one MySQL database also share these records. If the player is offline, the items are delivered on the next server the player joins, which may not be the server that owes them.

### The Log Says Things Were Given Back or Cannot Be Read {#player-holds}

From 7.14.0, modules and plugins can keep a player's inventory and experience for the length of a game and give them back unchanged. The things are stored in the player's own save file. If no module or plugin uses this, none of the following appears.

**The log has `Gave <player> back what <module or plugin> had taken on <time>`**: the game did not end normally before the last stop, for example because the server crashed. The player got their own things back on this join. The numbers say how many items were given back and how many items of the game they replaced. You need not do anything. The player is not moved back; if they are stuck in the arena, teleport them out.

**A player reads "this server is not saving your inventory"**: `players.disable-saving` is `true` in `spigot.yml`. A crash would lose the things, so UltiTools refuses to keep them, and the console has a warning. Set it to `false` and restart the server.

**A player reads "Your things are being kept, but could not be given back"**: UltiTools cannot read what is stored. It changed nothing, and no command removes the record. On every join of this player, the log names the save file (`players/data/<player UUID>.dat` in the main world folder) and which case it is:
- `can only be read by a newer version`: a newer version of UltiTools or Minecraft stored the things. Go back to the version that was used then and let the player join again.
- `is damaged`: the record is damaged. Stop the server, keep a copy of the file, and restore the file from a backup, which also takes the player's inventory and location back to that time. Without a backup, you can remove `ultitools:player_hold` from `BukkitValues` with an NBT editor. The player can then play again, but the kept things are gone.

::: warning End all games before a downgrade
Before you go back to a version below 7.14.0, let all players leave their games or the server, and stop the server normally. An older version does not give the kept things back. After a later upgrade, they replace the items the player gained under the older version.
:::

## Log Location

- Server log: `logs/latest.log`
- UltiTools outputs error messages to the server log

## Reporting Bugs

If the above doesn't solve your problem:

1. **GitHub Issues**: [github.com/UltiKits/UltiTools-Reborn/issues](https://github.com/UltiKits/UltiTools-Reborn/issues)
2. [Community support](/en/community)

Please include:
- Server software and version (e.g., Paper 26.3 build 258)
- Java version
- UltiTools version
- Full error and surrounding log lines, with passwords, tokens, IP addresses and personal details removed
- Steps to reproduce
