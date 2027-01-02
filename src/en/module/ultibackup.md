<script setup>
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# UltiBackup - Inventory Backup

If a player loses items in lava, use UltiBackup to find their inventory at death, inspect it and restore it for them.

::: danger Keep a full server backup as well
By default you get the main inventory and hotbar, armor, off-hand, ender chest, XP level and progress. **Buildings, regular chests, other modules’ data and server settings are outside the backup.** The world and coordinates help identify a backup. Restoring it does not teleport the player. [Back up the whole server](/en/guide/upgrade#backup) before upgrading or moving it.

**Restoring overwrites items without saving a copy first.** For a same-world backup with a valid checksum, `/backup restore <number>` does this immediately without confirmation. Follow the [preparation steps](#before-restoring-or-deleting) first.
:::

<div class="module-gallery">

![A gold death record among two columns of timed backups](/images/modules/gallery/ultibackup-1-timeline-en.webp "Browse inventory backups by time, with death backups highlighted.")

![Manual backup details above Back, Preview, Delete and Restore](/images/modules/gallery/ultibackup-2-detail-en.webp "Check the date, time, world, position and player level before restoring a backup.")

![An enchanted diamond sword tooltip over the inventory grid](/images/modules/gallery/ultibackup-3-preview-en.webp "Hover over the diamond sword to check its custom name, durability and enchantments.")

</div>

::: warning Upgrading from an older version?
Read [Upgrading](#upgrading) first. Stop the server and make a backup before you upgrade.
:::

## Installation

You need [UltiTools](https://github.com/UltiKits/UltiTools-Reborn/releases/latest) 7.15.0 or later. Choose one method.

- **Manual installation**. Stop the server. Download `UltiBackup-5.1.1.jar` from the [UltiBackup release](https://github.com/UltiKits/UltiBackup/releases/tag/v5.1.1), put it in `plugins/UltiTools/plugins/` and start the server.
- **Module manager**. As an operator, run `/upm install UltiBackup` in game. Check `/upm pending` for a compatible version in the queue, then restart the server. Omit the leading slash in the console.

Run `/ul list` and look for `UltiBackup` and its version. This guide covers 5.1.1.

After installation, the configuration file is automatically generated at `plugins/UltiTools/pluginConfig/UltiBackup/config/backup.yml`.

![The list includes UltiBackup 5.1.1](/images/modules/ultimodules-20270102-en.webp "Look for UltiBackup and its version in /ul list.")

## Quick Start

Automatic backups are on by default, but they are made **only for players with the `ultibackup.auto` permission**. By default only operators have it, so grant it to ordinary players after installation. With LuckPerms:

```text
/lp group default permission set ultibackup.auto true
```

With the defaults, eligible players get a backup on death, on quit and every 30 minutes while online. Leave viewing and restoring to [staff](#permissions).

1. Have a non-operator test player log out with three diamonds and rejoin.
2. As a staff member in game, run `/backup admin Steve`, replacing Steve with the test player's name. Select **On exit** and choose **Preview**. Look for three diamonds.
3. To try a restore, check that there is room for at least two more backups. On a test server, remove two diamonds from the player's inventory. Keep the player online in the same world. Run `/backup admin create Steve`, wait for confirmation and reopen their backup menu.
4. Check the time and select **On exit** for that time. Skip the newer **Admin** entry. Choose **Restore** and confirm. The player should have three diamonds again. **Items put in regular chests stay there**, so practice on a test server to avoid giving out extra items. To undo the restore, restore the copy from step 3.

![The On exit backup from village has three diamonds in the first hotbar slot](/images/modules/ultibackup-quit-en.webp "Check the time, world and stack size in the preview.")

In the plain dialog, scroll down if Restore is out of view. For your own backups, open `/backup`, save with `/backup create` and list recent copies with `/backup list`.

`/backup` lists up to 8 backups per page. Select one to check its time, reason, world, coordinates and level. Players who load the [server resource pack](/en/guide/essentials/module#dialog-panel) see the panel shown at the top of this page. Without it, a plain dialog offers the same actions.

If your client cannot display dialogs, use `/backup list` for up to five backups. At the limit, `/backup create` saves a new backup and deletes the oldest without confirmation. If the checksum is valid and the world matches, `/backup restore <number>` immediately overwrites your inventory without confirmation. The full list, preview, deletion and forced or cross-world restores require dialogs.

Choose **Preview** to inspect items without restoring them. With the resource pack, the panel shows all 36 inventory slots with the hotbar at the bottom. Without it, the plain dialog lists up to nine stacks per page. Hover for item details. **Restore** and **Delete** each ask for confirmation. **Cancel** comes first. Read [Before restoring or deleting](#before-restoring-or-deleting) first. For a cross-world restore, check both the source and destination worlds in the confirmation text.

![Backup details with Back, Preview, Delete and Restore](/images/modules/ultibackup-scroll-en.webp "With the resource pack, Restore is on the right.")

**Create New Backup** on the list requires `ultibackup.create` and shares a 30-second cooldown with `/backup create`.

## Usage Tutorials

### Before restoring or deleting

<ManualDiagram kind="steps" title="Restore a player’s inventory" :items="[
  ['Check the limit', 'Leave room for another backup'],
  ['Save a copy', 'Keep the current inventory'],
  ['Preview', 'Check the time, world and items'],
  ['Restore', 'Ask the player to check their items']
]" />

::: warning A restore replaces, it does not merge
With the default settings, a restore **replaces** the player's current inventory, armor, off-hand, ender chest and experience with what is in the backup. Items gained after the backup disappear, including items put into the ender chest since. The menu asks for confirmation. If the checksum is valid and the world matches, `/backup restore <number>` replaces the contents immediately without confirmation. Neither method saves the previous state automatically.

Before you restore, make a fresh backup of that player. If the player is at the backup limit, a new backup **automatically deletes** the oldest one, which may be the one you want to restore. Follow this order:

1. Open the player's backup menu (`/backup` for yourself, `/backup admin <player>` for another player) and see how many backups there are.
2. If the number has reached or is close to `max_backups_per_player` (default 10), raise the setting in the configuration file first, for example to `50`, and run `/ul reload UltiBackup`. Go on only after you see "Module 'UltiBackup' reloaded."; the new limit applies at once. If the reload fails, the old limit is still in force, so correct the configuration first.
3. Make the fresh backup: `/backup create` for yourself, or `/backup admin create <player>` for another player.
4. Restore the backup you need.
:::

![The confirmation names the player, time and items affected](/images/modules/ultibackup-confirm-en.webp "Cancel if any detail is wrong.")

These parts are not replaced:

- With `backup_armor: false`, or if the backup saved no armor, the current armor and off-hand stay as they are.
- With `backup_enderchest: false`, or if the backup saved no ender chest, the current ender chest stays as it is. If the ender chest was empty when the backup was made, a restore empties it.
- With `backup_exp: false`, or if the backup saved no experience, the current experience stays as it is and the preview shows the level as not backed up.

If items in the backup are damaged and cannot be read, the restore is refused and the inventory stays unchanged. This also applies to a force restore.

Deletion removes the database record before the file. If the console reports that a file could not be deleted, the record is already gone and only that file is left to deal with.

![Cancel and Delete backup buttons on a permanent deletion prompt](/images/modules/ultibackup-delete-en.webp "Deletion is permanent. Check the player and time first.")

### Backups from another world

Every backup records the world it was made in. If that is not the world the player is in now, or the backup has no world name:

- **With `ultibackup.admin`**, a confirmation page opens. It shows the world the backup comes from and the world it will be restored in. Nothing is restored until you confirm.
- **Without `ultibackup.admin`**, the restore is refused, and the message names the world the backup comes from. The player can go back to that world and restore there, or ask an admin. This includes death backups: one made in the Nether is restored in the Nether. If the backup has no world name, the message says so, and only an admin can restore it.

If you use UltiWorlds, check the [inventory groups](/en/module/ultiworlds#tutorial-4-configuring-inventory-isolation) before restoring across worlds. **Restoring across groups can duplicate items.** The restore overwrites the player's current inventory, and the original group may still hold the same items.

![A backup from myworld would be restored in world](/images/modules/ultibackup-cross-en.webp "Cancel and check the inventory groups if the worlds differ.")

If the permission is taken away while the confirmation page is open, or the player whose backup it is changes worlds, leaves or rejoins, nothing is restored and a message gives the reason.

### Scenario 1: Restoring an Inventory After Death

Steve falls into lava while exploring and loses everything. UltiBackup created a backup when he died, and an admin restores it:

1. Make sure Steve has respawned and is online
2. Run `/backup admin Steve` and see whether he is at the backup limit. If so, raise the limit and reload first, as described in [Before restoring or deleting](#before-restoring-or-deleting)
3. Run `/backup admin create Steve` to save what he has now
4. Run `/backup admin Steve` again and find **On death**.
5. Select the backup and choose **Preview** to check the items.
6. Close the preview, reopen the menu, select the same backup and choose **Restore**.
7. Check the player, time and, for a cross-world restore, both world names before confirming.

The preview has three tabs: Inventory, Armor, and Ender Chest. The off-hand item is on the Armor tab.

### Scenario 2: Admin Restoring a Player's Items

A player reports that items are missing, and an admin needs to go back to an earlier point in time.

1. Ask the player to stay online. While they are offline, restoring and creating backups only reports that the player is offline
2. Type `/backup admin PlayerName` and see whether the player is at the backup limit. If so, raise the limit and reload first, as described in [Before restoring or deleting](#before-restoring-or-deleting)
3. Type `/backup admin create PlayerName` to save what the player has now
4. Type `/backup admin PlayerName` again to open the player's backup menu
5. Browse the backup list and find a suitable point in time
6. Select the backup and choose **Preview** to check the items.
7. Return to the backup details, check the world and choose **Restore**. Verify the player and time before confirming. Only cross-world restores list both worlds on the confirmation screen.

The player sees "Admin XXX has restored your inventory backup." Everything the player gained after that point is replaced. If needed, the backup from step 3 brings it back.

![The selected player and time appear above the successful restore message](/images/modules/ultibackup-done-en.webp "Have the player check the actual inventory too.")

### Scenario 3: Checksum Verification Failure

If you see a red warning "Backup file checksum verification failed!" during restoration, the backup file was edited or is corrupted.

- When restoring in the menu, a confirmation page appears, warns you of the risks and lets you choose whether to continue
- When restoring with a command, run `/backup restore <number> force`. It opens the same confirmation page, and nothing is restored until you confirm
- Force restoration may result in item data anomalies, so use it carefully
- If the contents are too damaged to be loaded, a force restore fails as well with "Failed to load backup file!", and the inventory stays unchanged. Recover the file from your server backup

If you see "Backup file is missing or cannot be read!" instead, the file is not in the `backups/` directory, or the server is not allowed to read it. There is nothing to restore then, so no confirmation page appears, not even with `force`. Recover the file from your server backup, or correct its read permission, and restore again.

### Scenario 4: Batch Backup All Online Players

Before server maintenance, an admin wants to back up everyone's inventory:

```
/backup saveall
```

This creates a backup for every online player who has the `ultibackup.auto` permission.

If exactly one backup succeeds, you’ll see `✔ Created backup for 1 player!`

![The batch command reports one player backed up](/images/modules/ultibackup-saveall-en.webp "Compare the count with the number of eligible players online.")

### Scenario 5: Viewing Backup List via Command

If you prefer not to open the menu, you can quickly check with a command:

```
/backup list
```

![The newest backup appears first with a time and reason](/images/modules/ultibackup-list-en.webp "Numbers change. Recheck the time and reason before restoring.")

If the checksum is valid and the world matches, the command overwrites your inventory immediately without confirmation. Check the number before using `/backup restore <number>`, which needs `ultibackup.restore` or `ultibackup.admin`. The list shows only the 5 most recent backups; use the menu for earlier ones.

## Commands

All commands are player-only and cannot be used from the console.

Command aliases: `/backup`, `/invbackup`, `/bk`

### Basic Commands

| Command | Description | Permission | Cooldown |
|---------|-------------|------------|----------|
| `/backup` | Open the backup menu | `ultibackup.use` | None |
| `/backup list` | List your 5 most recent backups | `ultibackup.use` | None |
| `/backup create` | Create a backup. At the limit, this deletes the oldest without confirmation | `ultibackup.use` and `ultibackup.create` | 30 seconds |
| `/backup restore <number>` | Restore your backup immediately without confirmation if the checksum is valid and the world matches | `ultibackup.use` and `ultibackup.restore` | 30 seconds |
| `/backup restore <number> force` | Open the force-restore confirmation page; nothing is restored until you confirm | `ultibackup.use` and `ultibackup.restore` | 30 seconds |
| `/backup help` | Show help message | `ultibackup.use` | None |

For example: `/backup restore 1`, `/backup restore 2 force`.

With `ultibackup.admin` you do not need `ultibackup.restore`. `/backup help` lists the two restore commands only for people who may restore.

Number 1 is the newest backup. Every new backup moves the earlier ones down by one, so run `/backup list` right before you restore.

### Admin Commands

These commands all need `ultibackup.use` and `ultibackup.admin`.

| Command | Description | Cooldown |
|---------|-------------|----------|
| `/backup saveall` | Back up all online players who have `ultibackup.auto` | 60 seconds |
| `/backup admin <player>` | Open a player's backup menu | None |
| `/backup admin create <player>` | Create a backup for a player, who must be online | 30 seconds |

For example: `/backup admin Steve`, `/backup admin create Steve`.

While a player is offline, an admin can still open their backup menu to view, preview and delete backups. Creating and restoring have to wait until the player is online.

## Permissions

By default only operators have these permissions. We recommend this setup:

- **Ordinary players**: only `ultibackup.auto`, so that they get automatic backups.
- **Staff**: `ultibackup.use` and `ultibackup.admin`, so that they can do restores. Grant both: with `ultibackup.admin` alone, no `/backup` command works.

`ultibackup.admin` includes restoring, so staff do not need `ultibackup.restore` as well. With LuckPerms, assuming your staff group is called `admin`:

```text
/lp group default permission set ultibackup.auto true
/lp group admin permission set ultibackup.auto true
/lp group admin permission set ultibackup.use true
/lp group admin permission set ultibackup.create true
/lp group admin permission set ultibackup.admin true
```

::: warning Did you ever grant these permissions to all players? Check your default group
Until 2026-12-25 this page recommended `ultibackup.use`, `ultibackup.create` and `ultibackup.delete` for all players. These permissions are meant for staff, and ordinary players do not need them. **Take them back:**

```text
/lp group default permission unset ultibackup.use
/lp group default permission unset ultibackup.create
/lp group default permission unset ultibackup.delete
```

**What happens if you leave them:** in 4.0.1 and earlier, a player who has `ultibackup.use` can restore their own old inventory again and again. Items they have put in a chest or given to someone else are not taken back, so the same items exist twice. With the default settings, XP they have spent comes back too. Since 4.0.2, restoring also needs `ultibackup.restore`, so players who have only the old permissions can no longer restore. They can still create and delete their own backups, so take the permissions back even if you have updated.

Neither taking the permissions back nor updating the module removes extra items that already exist. For details, see the security advisories on [the old advice on this page](https://github.com/UltiKits/UltiTools-User-Doc/security/advisories/GHSA-3233-j3rg-cmp9) and [the permission to restore backups](https://github.com/UltiKits/UltiBackup/security/advisories/GHSA-h4mq-xgq9-5f7h).
:::

If someone you trust should restore their own backups without being an admin, grant that group both `ultibackup.use` and `ultibackup.restore`. The same backup can be restored again and again, and items that have left the inventory are not taken back, so anyone with `ultibackup.restore` can multiply items.

| Permission | Description | Default | Recommended for |
|------------|-------------|---------|---------|
| `ultibackup.auto` | Receive automatic backups (death, quit, timed). Also decides whether `/backup saveall` includes the player | OP | All players |
| `ultibackup.use` | Required for every `/backup` command. Open the menu, list and preview your own backups | OP | Staff |
| `ultibackup.restore` | Restore your own backups, with the command or in the menu. Not needed with `ultibackup.admin` | OP | Only people you trust |
| `ultibackup.create` | Create a backup of yourself. Both `/backup create` and the "Create New Backup" button in the menu need it, and they share a 30-second cooldown | OP | Staff |
| `ultibackup.delete` | Delete backups after confirmation in the menu. Not needed with `ultibackup.admin` | OP | Staff |
| `ultibackup.admin` | View, restore, create and delete backups of others, and back up everyone online | OP | Staff |

## Configuration

Configuration file path: `plugins/UltiTools/pluginConfig/UltiBackup/config/backup.yml`

These settings control the timer. The table below covers other triggers and retention.

```yaml
auto_backup:
  enabled: true
  interval_seconds: 1800
```

When upgrading an existing file, set `auto_backup.interval_seconds` in that file; do not replace your settings with this excerpt.

- Run `/ul reload` to apply a changed `interval_seconds`. The first timed backup after a start waits one full interval.
- If `interval_seconds` is out of range at startup, the module refuses to load. If you break it during a reload, the running interval is kept, the reload is reported as partial, and the other settings you changed still apply. If you are not sure what to enter, delete the line and restart; the module adds it back with the default 1800.
- The old `interval` is not converted. A value other than 30 gives a warning at load and reload. A value outside 1-1440 stops the module from loading or makes its whole reload fail. You can delete this line too and restart; the module adds it back as 30.
- If `max_backups_per_player` is outside 1-1000, the module refuses to load at startup. A reload fails as a whole: the other settings you changed do not apply either, and the module keeps all its previous settings. Correct the value and reload again.

| Setting | Type | Default | Meaning |
|---|---|---|---|
| `auto_backup.enabled` | Boolean | `true` | Enable timed backups |
| `auto_backup.interval_seconds` | Integer | `1800` | Seconds, 1-107374182 |
| `auto_backup.interval` | Integer | `30` | Deprecated, still validates 1-1440 |
| `auto_backup.on_death` / `auto_backup.on_quit` | Boolean | `true` | Death / quit backups |
| `max_backups_per_player` | Integer | `10` | Retained count, 1-1000 |
| `backup_armor` / `backup_enderchest` / `backup_exp` | Boolean | `true` | Armor and off-hand / ender chest / experience |

::: tip Consider keeping more backups
Death, quit, timed, manual and admin backups share one limit. With the default of 10 backups and a 30-minute interval, timed backups push out a death backup after about 5 hours online. A full day online adds 48 timed backups alone. Start with `50` and allow extra space for deaths, logouts and manual backups.
:::

### Custom messages

To change the English text for a single successful backup, add just the keys you need to `plugins/UltiTools/pluginConfig/UltiBackup/messages/en.yml`. Keep `<count>` for the number of successful backups.

| When one backup succeeds | Message key |
|---|---|
| Reply to the admin who ran `/backup saveall` | `backup.message.saveall_complete_one` |
| Server log entry for a scheduled backup | `backup.log.auto_completed_one` |

For Chinese, use `zh.yml` in the same folder. Save and run `/ul reload UltiBackup`. See [Custom language](/en/guide/essentials/language) for the format.

## Backup Storage Details

UltiBackup stores each backup in two parts:

- **Metadata** (backup time, reason, location, checksum, etc.) is stored in the database chosen in the UltiTools storage settings (SQLite/MySQL/JSON)
- **Backup contents** (item data) are stored as YAML files at `plugins/UltiTools/backups/{playerUUID}_{timestamp}.yml`. If two backups would get the same name, the later file gets a suffix such as `-1` or `-2`

In addition, `plugins/UltiTools/backup-server-id` holds an ID for this server, which the module creates by itself. Every backup is marked with the server that made it, and the module lists only backups with the same ID.

### Backing Up and Moving

For a full backup, and when you move or restore a server, these three things must be saved **together** and restored **together**:

1. The database
2. The `plugins/UltiTools/backups/` directory
3. The `plugins/UltiTools/backup-server-id` file

For the steps, see [Back up](/en/guide/upgrade#backup) and [Restoring everything](/en/guide/upgrade#restore-all) in the upgrade guide. When restoring, put all three in place before the first start.

If the database and item files are intact but `backup-server-id` is missing, the module creates a new ID and the earlier backups are no longer listed. The data is not lost. To repair this:

1. Stop the server
2. Put the original `backup-server-id` file back. If you no longer have it, use an old backup to find the old value:
   - In the `plugins/UltiTools/backups/` directory of **this server**, pick a file made before the ID was lost
   - In the `backup_metadata` table of the database, find the row whose `file_path` column holds this file, for example `backups/<file name>`
   - Write the value in the `server_id` column of that row into `plugins/UltiTools/backup-server-id`. If the value is empty, or is the same as the new ID now in the file, try an earlier backup file
3. Start the server and check with `/backup list`

The table can hold several different `server_id` values, and some may belong to other servers, so do not just pick one. After you put the old ID back, backups made while it was missing are no longer listed.

::: warning
Never copy `backup-server-id` to another server. If you create a new server by copying the folder of an existing one, delete this file in the copy before its first start.
:::

### Several Servers Sharing MySQL

<ManualDiagram kind="shared" title="Two servers share an index and keep separate item files" :items="[
  ['Survival', 'Local backups/ and backup-server-id'],
  ['Resources', 'Local backups/ and backup-server-id']
]" target="One MySQL table, backup_metadata, with records separated by server ID" />

::: warning
When several servers share MySQL, each server lists, restores, deletes and prunes only the backups it made, without affecting the others. The items are stored in each server's own `backups/` directory, so one server cannot restore a backup made on another. Save the `backups/` directory and `backup-server-id` of every server separately, as described above.
:::

### Backup File Format

Each backup starts with this warning. The next line begins with `# Checksum:` and contains a 64-digit hexadecimal SHA-256 checksum to detect changes.

```
# !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
# DO NOT MODIFY THIS FILE! 请勿修改此文件！
# Any modification will cause checksum verification failure
# 任何修改都会导致校验和验证失败，备份将无法恢复
# !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
```

### Backup Reasons

As of 5.1.1, `/backup list`, plain dialogs and the resource pack panel use the same default English labels.

| Display label | Stored reason | Trigger |
|---|---|---|
| Manual | `MANUAL` | `/backup create`, or "Create New Backup" in the menu |
| Auto | `AUTO` | Timed automatic backup (every 30 minutes by default) |
| On death | `DEATH` | Triggered automatically when a player dies |
| On exit | `QUIT` | Triggered automatically when a player quits |
| Admin | `ADMIN` | An admin runs `/backup admin create` or `/backup saveall` |

## FAQ

**Q: What if the plugin doesn't work after installation?**

A: Check the following:
1. Check that UltiTools-API 7.15.0 or later is installed
2. Confirm the JAR file is placed in `plugins/UltiTools/plugins/`, not the `plugins/` root directory
3. A server restart is required after installation; `/ul reload` only reloads configuration, it cannot load new module JARs
4. Check the server console for any error messages

**Q: Why are there no automatic backups for my players?**

A: Without the `ultibackup.auto` permission, a player is not backed up on death, on quit or by the timer, and no message says so. Grant it as shown in [Quick Start](#quick-start). Operators have it by default, so a test with an operator account does not reveal the problem.

**Q: Config changes not taking effect?**

A: Save `config/backup.yml`, run `/ul reload UltiBackup` and read the response. If it fails, check indentation and ranges. A partial reload can leave the old interval in place while applying other changes. Check [the settings](#configuration), correct the value and reload again.

**Q: How to set up permissions?**

A: Give ordinary players only `ultibackup.auto`. Give staff both `ultibackup.use` and `ultibackup.admin`, which includes restoring. See [Permissions](#permissions) for a complete example.

**Q: Why can a player not restore a backup?**

A: Check two things:
1. Restoring needs `ultibackup.restore` or `ultibackup.admin`. `ultibackup.use` alone is not enough since 4.0.2. Before you grant it, read [Permissions](#permissions)
2. Without `ultibackup.admin`, a backup from another world can be restored only in that world, and a backup without a world name only by an admin, see [Backups from another world](#backups-from-another-world)

**Q: Where are backup files stored? How do I manually back up the data?**

A: Backup contents are in the `plugins/UltiTools/backups/` directory, metadata is in the database, and the server ID is in `plugins/UltiTools/backup-server-id`. Save and restore all three together, see [Backing Up and Moving](#backing-up-and-moving).

**Q: The old backups are gone after moving the server?**

A: Check that the database and item files are intact. If only `backup-server-id` is missing, put it back as described in [Backing Up and Moving](#backing-up-and-moving).

**Q: Will automatic backups affect server performance?**

A: Only reading the player's items and experience happens on the main thread. Files and database records are written in the background, including those of death, quit and timed backups. If the disk or database is so slow that one timed round is still being written when the next is due, that next round is skipped and the console shows a warning. Stopping the server waits for backups that are still queued.

**Q: Why does checksum verification fail for some backups?**

A: The backup file (YAML file in the `backups/` directory) was manually edited or is corrupted. If you are confident the contents are fine, you can choose to force the restore on the confirmation page. If the message is "Backup file is missing or cannot be read!", recover the file from your server backup, see [Scenario 3](#scenario-3-checksum-verification-failure).

**Q: What happens when the backup limit is reached?**

A: When a player's backup count exceeds the `max_backups_per_player` setting (default 10), the oldest backups are deleted automatically. The reason does not matter, so death backups are pushed out as well. Raise the setting to keep backups longer.

## Upgrading

Remove overrides for four retired `backup.gui.*` keys and delete `<world>` from the cross-world title and confirmation button. Both world names now appear in the body. See the [translation changes](https://github.com/UltiKits/UltiBackup/blob/v5.0.0/CHANGELOG.md#500---2026-12-31).

::: warning Servers that share a database must be upgraded together
**Stop every server** that shares the database, back up settings and data, replace UltiTools and UltiBackup on each of them, and start them only **after all of them have been replaced**. Start them one at a time: let one finish loading before you start the next. Do not run old and new versions at the same time, because old versions remove the backup records of other servers.
:::

To update from 5.1.0 to 5.1.1, follow the steps below to back up, replace the JAR and restart. Existing message overrides stay in place. If you customized `backup.message.saveall_complete` or `backup.log.auto_completed`, add the matching `_one` key listed under [Custom messages](#custom-messages). Otherwise, when exactly one backup succeeds, you’ll see the default wording.

1. Stop the server.
2. Make a complete backup with [the steps in the upgrade guide](/en/guide/upgrade#backup). This module keeps its data in three places: the database, the `plugins/UltiTools/backups/` directory and the `plugins/UltiTools/backup-server-id` file (it does not exist yet if you are upgrading from 3.0.0 or earlier).
3. Remove the old UltiTools and UltiBackup JARs, then install the new ones.
4. Start the server and check with `/backup list` that the earlier backups are still listed.

::: warning From 4.0.1 or earlier: check who may restore backups
- Restoring now needs `ultibackup.restore`; `ultibackup.admin` includes it. Players who have only `ultibackup.use` can no longer restore their own backups after the update. Grant `ultibackup.restore` only to people you trust, not to all players: anyone who can restore their own backups can multiply items, see [Permissions](#permissions).
- A backup made in another world is no longer restored right away, see [Backups from another world](#backups-from-another-world).
- Until 2026-12-25 this page recommended `ultibackup.use` for all players. Check your default group and take the permission back if players do not need it, also if you are not updating yet: up to 4.0.1, `ultibackup.use` alone is enough to restore. The command is in [Permissions](#permissions).
:::

::: warning From 4.0.0 or earlier: check the permissions of your staff
Creating a backup of yourself in the menu needs `ultibackup.create`. If you gave some people only `ultibackup.use`, they can no longer use the "Create New Backup" button in the menu after the update. To let them keep it, grant `ultibackup.create` as well.
:::

If you are upgrading from 6.x, also note:

- `lang/` files you edited on 6.x are no longer read. Move your changed texts to `plugins/UltiTools/pluginConfig/UltiBackup/messages/en.yml`. See [Custom language](/en/guide/essentials/language) for the format and the [migration table](https://github.com/UltiKits/UltiBackup/blob/master/docs/migration-6x-to-7x.md) for the old and new keys.
- A 6.x server cannot read items that were saved on 7.x.

If one of several servers refuses to load UltiBackup while they are starting, restart that server. No data is affected.

**Going back to 3.0.0**: if several servers share a database, you must stop all of them, restore the backup made before the upgrade, and go back on all of them together. If you change only the JAR, 3.0.0 lists and removes the backups of other servers.

- If only UltiBackup goes back, restore only the `backup_metadata` table and each server's own `backups/` directory. **Do not restore the whole database.** With MySQL, all modules share one database, so that would also take the data of other modules, such as economy balances and remote bags, back to the time before the upgrade. For the steps, see [Going back with one module only](/en/guide/upgrade#restore-one).
- Restore the whole database only if the whole server goes back to the time before the upgrade. For the steps, see [Restoring everything](/en/guide/upgrade#restore-all).

## Changelog

For the full notes, see the [UltiBackup releases page](https://github.com/UltiKits/UltiBackup/releases).

### v5.1.1 (2027-01-02)

The backup list, plain dialogs and panel now use the same English labels for backup reasons. The `/backup saveall` reply and scheduled backup log say `1 player` when one backup succeeds. Requires UltiTools-API 7.15.0 or later. [Release notes for 5.1.1](https://github.com/UltiKits/UltiBackup/releases/tag/v5.1.1).

### v5.1.0 (2027-01-01)

Before restoring, inspect all 36 inventory slots in a read-only panel with the hotbar at the bottom. Without the resource pack, the list shows up to nine stacks per page. The preview distinguishes empty, unreadable and unsaved sections. Plain dialogs show restore warnings in white and omit custom colors from backup counts, reasons and action results. Requires UltiTools-API 7.15.0 or later. [Full release notes](https://github.com/UltiKits/UltiBackup/blob/v5.1.0/CHANGELOG.md#510---2027-01-01).

### v5.0.0 (2026-12-31)

Requires UltiTools-API 7.15.0 or later. The dialog lists up to eight backups per page. Restoring or deleting from the menu requires confirmation. [Full release notes](https://github.com/UltiKits/UltiBackup/blob/v5.0.0/CHANGELOG.md#500---2026-12-31).

### v4.0.2 (2026-12-26)

Requires UltiTools 7.8.0 or later. Read [Upgrading](#upgrading) first. See the [release page](https://github.com/UltiKits/UltiBackup/releases/tag/v4.0.2) for the full notes.

#### Changed

- Restoring a backup now needs `ultibackup.restore`, with the commands and in the menu. `ultibackup.admin` includes it. Players who have only `ultibackup.use` can no longer restore their own backups. Grant `ultibackup.restore` only to people you trust, see [Permissions](#permissions). Viewing, previewing, creating and deleting backups need the same permissions as before.
- If a backup is from another world than the one the player is in, or has no world name, an admin has to confirm on a page that shows both worlds. Without `ultibackup.admin` the restore is refused.
- If the permission is taken away while the confirmation page is open, or the player changes worlds, leaves or rejoins, nothing is restored and a message gives the reason.
- The menu and `/backup help` show how to restore only to people who may restore.

#### Fixed

- The backup menu and the preview now also open when a backup has no world name. They show the world as "not recorded".

### v4.0.1 (2026-12-25)

Requires UltiTools 7.8.0 or later. See [Upgrading](#upgrading) for the steps and the [release page](https://github.com/UltiKits/UltiBackup/releases/tag/v4.0.1) for the full notes.

#### Changed

- When you create a backup of yourself in the backup menu, the create button now needs `ultibackup.create` and has a 30-second cooldown, the same as `/backup create`. The button and the command share one cooldown. Nothing changes when an admin creates a backup for someone else.

#### Fixed

- When a backup file is missing or cannot be read, the restore command, the menu and `/backup restore <number> force` now say so and no longer offer a force restore that cannot work. A file that fails its checksum still offers it.
- `/backup admin <player>` no longer pauses the server while it looks up a name the server has not cached; the backup menu opens once the lookup finishes.

### v4.0.0 (2026-12-23)

See [Upgrading](#upgrading) for the steps.

#### Changed

- Requires UltiTools 7.8.0 or later.
- Servers sharing a database now list, restore, delete and prune only their own backups. The module creates `plugins/UltiTools/backup-server-id`; keep it together with the database and the `backups/` directory. Backups made before the upgrade are listed only on the server that still has their intact file.
- All backups are now written in the background and no longer pause the server. If a timed round is still being written, the next one is skipped with a warning. Stopping the server waits for queued backups.
- UltiTools 7.8.0 has new storage defaults. With SQLite, a power loss or system crash can lose the last few writes, so the most recent backups may no longer be listed. To avoid this, set `sqlite.synchronous` to `FULL` in `plugins/UltiTools/config.yml` and restart. With MySQL, a statement that gets no reply for 30 seconds fails.

#### Fixed

- Restoring a backup whose ender chest was empty now empties the ender chest; before, items added since stayed in it.
- A restore applies exactly the contents that passed the checksum, even if the file is replaced meanwhile.
- `/backup restore <number> force` warns about a damaged backup only when the check fails, and the result message and the console say whether it passed.
- If the database connection is lost while a backup is being saved, the backup file is now kept and the console names it. The backup is still reported as failed.

### v3.0.0 (2026-12-06)

#### Changed

- Requires UltiTools 7.1.0 or later, Paper 26.3 and Java 25. Save the `backups/` directory and the database before upgrading: 6.x cannot restore items saved on the newer server.
- Custom texts now go into the `messages/` directory; old `lang/` files are no longer read.
- While a backup menu is open, you can rearrange your own inventory, but menu icons and preview items cannot be taken.
- Running `/backup` in the console now reports an unknown command.

#### Fixed

- Two backups of the same player in the same millisecond no longer overwrite each other.
- When you click confirm, a force restore checks again that the target player is online. If the player has left, it says so instead of reporting a successful restore.

### v2.0.0 (2026-10-21)

#### Changed

- Require the released UltiTools-API 6.3.0 dependency. This is an independent MAJOR upgrade from
  the served 1.0.0 line: the module's UltiTools API level rises from 620 to 630, so operators must
  upgrade the framework before replacing the module JAR. The catalogue identity remains `ultibackup`.

- Automatic backups now follow a new key, `auto_backup.interval_seconds` in `config/backup.yml`, in seconds
  (default 1800, the same 30 minutes as before; 1 to 107374182). The interval is scheduled by UltiTools 6.3.0's
  config-bound scheduling: a changed value applies at `/ul reload` without moving the next backup earlier or later
  than the new interval allows, and an out-of-range value is refused, keeping the running interval, with the reload
  reported as partial. The first automatic backup still comes one interval after the module starts. The old minutes
  key `auto_backup.interval` no longer takes effect; it is never rewritten or converted, because a value of `30`
  read as seconds would have meant a backup every 30 seconds. If it holds anything other than its default 30, the
  module logs one warning at load and after each `/ul reload`, in the server's language, naming
  `auto_backup.interval_seconds`. The old key is still checked against 1-1440, so a value outside that range
  still refuses the module (see the README's known limitations). A server's
  existing file gains the new key with its default at the first start. Existing values stay unchanged, but the old
  default comment above `auto_backup.interval` is replaced with a deprecation notice.

- This version requires UltiTools 6.3.0 or later and declares `api-version: 630` in `plugin.yml` (the released 1.0.0 declared `620`).
  The config-bound scheduling above exists only from UltiTools 6.3.0: an older framework would ignore it and run
  the automatic backup once at load instead of on the interval, so an older framework now refuses to load the
  module and logs a warning instead. The README's framework minimum now says UltiTools 6.3.0+
  (UltiKits/UltiTools-Reborn#544).

- `plugin.yml` now declares `identify-string: ultibackup`, the key of this module's entry in the UltiCloud
  catalogue. The framework's update check and `/upm update` skip a module that does not declare it, so this module
  now takes part in both: a later published version carrying the same key is reported at startup and can be
  installed with `/upm update` (UltiKits/UltiTools-Reborn#474).

#### Fixed

- Deleting a backup now removes its database row first and its content file after it, so a failed database
  delete no longer leaves a row pointing at a missing file. Deleting a backup whose row is already gone (for
  example two admins deleting the same backup from open menus) now answers `Backup not found!` instead of
  `Backup deleted!`. If the file cannot be deleted after its row is gone, the console names the file.
  A database failure while saving a new backup now removes the backup file that was just written, once a lookup
  confirms no row was stored, and tells the player the backup failed, instead of leaving an orphan file and no
  reply; if the row was stored after all, or the lookup cannot tell, the file is kept and the console says so. A failure while pruning old backups
  after a new one was saved is logged and no longer reports the saved backup as failed (UltiKits/UltiBackup#29).

- A backup taken with `backup_exp: false` no longer resets the player's experience to level 0 when it is
  restored after `backup_exp` was turned on. Such a backup now holds no experience at all, and restoring
  it leaves experience as it is; its preview shows the level as not backed up. Backup files written by
  earlier versions still load, and still restore the experience they carry (UltiKits/UltiBackup#27).

- The automatic-backup interval in `config/backup.yml` now takes effect. Before, automatic backups ran every
  30 minutes whatever the file said: `auto_backup.interval` was read by nothing. The interval is now set by
  `auto_backup.interval_seconds` (see "Changed" above), and the first automatic backup comes one interval after
  the module starts; it used to run as the module started (UltiKits/UltiBackup#24).

- `/backup create`, `/backup saveall` and `/backup admin create <player>` now read the player's
  inventory, armor, off-hand, ender chest and experience on the server's main thread, at the moment the
  command runs; only writing the file and the database row happens in the background. The whole
  command used to run in the background, so a backup could capture an inventory while it was changing
  (UltiKits/UltiBackup#13).

- Restoring a backup whose items cannot be read no longer empties the player's inventory and reports
  success; the restore is refused and the inventory is left as it was. A backup file that is not
  valid YAML, that has no inventory section, that is cut off before its end, or whose entries are not
  what this module writes (a part that is not text, armor without the off-hand entry or the reverse,
  an experience value that is missing or not a number), is refused as a load
  failure, and a part holding a slot outside the inventory it is restored to cannot be read. When experience is
  restored, a negative level or a progress outside 0-1 is refused the same way, before anything changes (its
  part is named `expLevel` or `expProgress`). The console names the
  backup, the player and the part that could not be read, and the backup preview logs an unreadable
  part the same way (UltiKits/UltiBackup#21).

- Restoring a backup no longer destroys the armor and off-hand item the player is wearing when there
  is no armor to put back: with `backup_armor: false`, or with a backup taken while it was `false`,
  the restore replaces only the inventory's storage slots (UltiKits/UltiBackup#25).

- Reloading this module (`/ul reload` or `/ul reload UltiBackup`) now re-reads `config/backup.yml` and refreshes the
  language files, so an edited value such as `max_backups_per_player` applies to the next backup
  without a restart. Previously this module's reload method replaced the framework's and only logged
  a line, so neither step ran and the reload reported success without reloading anything.
  UltiTools 6.3.0 also runs its `@ConditionalOnConfig` drift check at this point (this module has no
  conditional beans, so it reports nothing) and logs its own per-module reload line
  (UltiKits/UltiBackup#14).

- After `/upm uninstall UltiBackup`, this module's commands are now really removed and its listeners
  stop firing. Previously this module's unload method replaced the framework's and only logged a
  line, so both stayed active until the server restarted (UltiKits/UltiBackup#14).

- `/backup list`, the backup browser's item lore and the backup preview's info panel now label each
  backup's reason with the language file's text in the server's `language` (`Death Backup`,
  `Quit Backup`, `Auto Backup`, `Manual Backup`, `Admin Backup`, or `Unknown` for a missing or
  unrecognised value). Previously all three showed the stored constant (`DEATH`, `QUIT`, `AUTO`,
  `MANUAL`, `ADMIN`, or `UNKNOWN`) whatever the language, and the six `backup.reason.*` language
  keys were never used (UltiKits/UltiBackup#15).

- Nine of this module's console lines now come from the language files and follow the framework's
  `language` setting: the enable line, backup created, backup creation failed, a backup's checksum
  that could not be read, a backup's content that could not be loaded, restore done, restore failed,
  the automatic-backup summary, and the force-restore warning. Previously they were English whatever
  `language` said; the English wording is unchanged.

#### Removed

- The module's own console lines `UltiBackup has been disabled!` (on unload) and
  `UltiBackup configuration reloaded!` (on `/ul reload` or `/ul reload UltiBackup`). Both were English literals, not
  language keys, so no language file changes. UltiTools 6.3.0 logs one reload line per module
  (`Module 'UltiBackup' reloaded.`) (UltiKits/UltiBackup#14).

### v1.0.0 (2026-02-15)

Initial release.

Added:
- Added: Full inventory backup covering main inventory, armor, offhand, ender chest, and experience
- Added: Automatic backup on death, quit, and timed intervals
- Added: GUI management interface with pagination, restore, and delete
- Added: Backup preview with three tabs (Inventory/Armor/Ender Chest) in read-only mode
- Added: SHA-256 data integrity verification to detect file tampering
- Added: Force restore option when checksum verification fails
- Added: Admin commands to view/create backups for other players
- Added: Batch backup for all online players
- Added: Command cooldowns to prevent abuse
- Added: Automatic cleanup of old backups when exceeding the per-player limit
- Added: Chinese and English language support
