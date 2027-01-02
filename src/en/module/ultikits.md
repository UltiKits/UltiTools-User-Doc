# UltiKits - Kit System

Give players a set of items with one command. Start with a free, one-time kit, then set up a cooldown or charge for a kit.

<div class="module-gallery">

![Eight kits including claimed, cooling down and available entries](/images/modules/gallery/ultikits-1-list-en.webp "The kit list shows prices, claim status and remaining cooldowns.")

![The first Expedition page shows a diamond sword, diamond pickaxe and iron chestplate](/images/modules/gallery/ultikits-2-content-en.webp "The Expedition kit preview lists items and quantities across several pages.")

![A barrier, book and emerald across the bottom of the kit editor](/images/modules/gallery/ultikits-3-editor-en.webp "Server owners can arrange equipment, food and supplies in the kit editor.")

</div>

::: warning Upgrading from an older version?
Read [Upgrading](#upgrading) first. Stop the server and make a backup before you upgrade.
:::

## Feature Overview

Use `/kits create` to copy items from your inventory. For a paid or restricted kit, [set the terms first](#creating-a-paid-vip-kit) so nobody can claim it for free.

## Installation

### Method 1: Via UPM (Recommended)

Run in-game or from the console:

```
/upm install ultikits.kits
```

UPM picks a compatible version. Check `/upm pending`, then restart the server.

### Method 2: Manual Installation

1. Install the [latest UltiTools](https://github.com/UltiKits/UltiTools-Reborn/releases/latest). Requires UltiTools-API 7.15.0 or later.
2. Stop the server. Download `UltiKits-5.1.2.jar` from the [UltiKits release](https://github.com/UltiKits/UltiKits/releases/tag/v5.1.2) and put it in `plugins/UltiTools/plugins/`.
3. Restart the server

PlaceholderAPI, if installed, must be 2.12.3 or later. UltiKits itself uses no placeholders.

Check `/ul list` for `UltiTools-Kits` and its version (5.1.2 here). Use `ultikits.kits` with `/upm install` and `/upm update`. Use `UltiTools-Kits` to reload or uninstall.

## Quick Start

On a test server, use an operator account and a regular player who has never claimed `welcome`.

1. As the operator, put **only two loaves of bread** in your 36 inventory and hotbar slots. The command copies **everything** in those slots. It skips armor and the offhand.
2. Run `/kits create welcome` in game. You keep the bread. The kit immediately becomes available for free, once per player.
3. Check that every unrestricted kit is safe to share. With [LuckPerms](/en/guide/essentials/permission), run this in the server console to give the default group access.

```text
lp group default permission set ultikits.kits.use true
```

4. As the regular player, run `/kits list` and look for `welcome`. Leave one slot free and run `/kits claim welcome`. Check for two more loaves. A second attempt should give you no more bread.
5. Open `/kits` to browse the kit. To change its contents, the operator can use [the editor](#using-the-gui-editor). Editing the items does not reset claims.

**Only use the claim command when you know the price.** It charges immediately. To review a paid kit before paying, open `/kits` instead.

![The first welcome claim succeeds and the second says the kit was already claimed.](/images/modules/ultikits-welcome-en.webp "Two attempts give one kit. Check for two extra loaves.")

## Commands

| Command | Description | Who Can Run |
|---------|-------------|-------------|
| `/kits` | Open the kit browser GUI | Player only |
| `/kits claim <name>` | Claim a specific kit; Tab suggests only the kits you see in `/kits list` | Player only |
| `/kits list` | List the kits; players see only those they have permission for | Player / Console |
| `/kits create <name>` | Copy the items in your inventory into a new kit | Player only |
| `/kits edit <name>` | Open the kit content editor | Player only |
| `/kits delete <name>` | Delete a kit | Player / Console |
| `/kits reload` | Reload all kit configurations | Player / Console |

For example: `/kits claim starter`, `/kits create vip`.

Command aliases: both `/kit` and `/kits` work.

A new kit name can have up to 32 characters and cannot contain `/`, `\` or `..`. Put a name with spaces in double quotes, for example `/kits create "my kit"`.

## Permissions

Only operators have these permissions by default. Give regular players just the first one, as in [Quick Start](#quick-start).

| Permission | Description | Default |
|------------|-------------|---------|
| `ultikits.kits.use` | Basic access: browse GUI, claim kits, list kits | OP (grant explicitly to players) |
| `ultikits.kits.admin` | Admin access: create, edit, delete, reload kits; `ultikits.kits.use` is needed as well | OP only |

Additionally, each kit can have its own custom permission node (see the `permission` field in kit configuration). Kits a player has no permission for are hidden from the browser and from `/kits list`; they are not shown as locked.

## Configuration

### Main Configuration File

File path: `plugins/UltiTools/pluginConfig/UltiTools-Kits/config/config.yml`

```yaml
# Enable the kit system
enabled: true

# Minimum interval between claim attempts in the dialog (milliseconds)
# Range: 50-5000
click_cooldown_ms: 200

# Kits per page. Values above 8 display 8.
# Range: 7-28
kits_per_page: 28
```

With a value outside the range, the module does not load at startup, and a reload keeps the old values. The file is not changed in either case, and the console names the setting.

### Kit Configuration Files

Each kit has its own YAML file stored in `plugins/UltiTools/pluginConfig/UltiTools-Kits/kits/`. The filename (lowercase) becomes the kit name.

Below is an annotated version of the bundled example `kits/starter.yml`. The keys and values match the file; the comments explain more than those in the file:

```yaml
# Kit display name (supports color codes)
displayName: "&aStarter Kit"

# Description on the kit details page
description:
  - "&7A kit for new players"
  - "&7Basic gear and tools"

# GUI display icon material (Bukkit Material enum name)
icon: GRASS_BLOCK

# Cost to claim (0 = free, requires Vault economy plugin)
price: 0

# Minimum player level required (0 = no requirement)
levelRequired: 0

# Required permission node (empty string = no requirement)
permission: ""

# Can be claimed multiple times (false = one-time kit)
reBuyable: false

# Cooldown in seconds between claims (only applies when reBuyable is true)
cooldown: 0

# Commands executed as the player on claim (supports {player} placeholder)
playerCommands: []

# Commands executed as console on claim (supports {player} placeholder)
consoleCommands: []

# Serialized item data (auto-generated by /kits create or /kits edit, do not modify manually)
items: ""
```

### Example kit

On the first start, if the `kits` folder does not exist yet, the module adds a `starter.yml`. An existing folder is not changed. A Chinese server gets 新手礼包, every other language gets the English Starter Kit. If `language` in UltiTools is `auto`, `fallback-language` decides. The example has empty `items`: add items with the editor before players can claim it.

### Custom messages

Put the entries you want to change into `plugins/UltiTools/pluginConfig/UltiTools-Kits/messages/en.yml` (`zh.yml` for Chinese), in MiniMessage format, then run `/ul reload UltiTools-Kits`. See [Custom Language](/en/guide/essentials/language). To move texts from 6.x, look up the new keys in the [key table](https://github.com/UltiKits/UltiKits/blob/master/docs/migration-6x-to-7x.md).

## Usage Tutorials

### Creating a Paid VIP Kit

Install Vault and [an economy provider](/en/module/ultieconomy) first. This example charges 500 once per player. **Do not start with `/kits create vip`.** Anyone with basic access could claim it for free before you set the restrictions.

Save `vip.yml` in `plugins/UltiTools/pluginConfig/UltiTools-Kits/kits/`. Back up any existing file outside this folder first. On Linux, the server account must own the file and be able to write it. Correct ownership with `chown <server-user> vip.yml` if necessary.

```yaml
displayName: "vip"
icon: BREAD
price: 500
permission: "ultikits.kit.vip"
reBuyable: false
cooldown: 0
items: ""
```

1. Run `/kits reload`. The kit is empty and cannot be claimed yet. No charge or claim is recorded.
2. Run `/kits edit vip`, put two loaves in the top five rows and left-click the emerald to save.
3. Check that a regular player cannot see `vip` in `/kits list`. To allow Alex to claim it, run `lp user Alex permission set ultikits.kit.vip true` in the console.
4. Give Alex room for the bread and at least 500 in cash. Check the balance, run `/kits claim vip`, then check again. Alex should have two more loaves and 500 less cash. With UltiEconomy, use `/money`. To remove the extra grant, run `lp user Alex permission unset ultikits.kit.vip`.

![The vip details show a price of 500, permission ultikits.kit.vip, one claim per player and two loaves.](/images/modules/ultikits-vip-detail-en.webp "Open vip in /kits to check the price and requirements before claiming.")

![After Alex claims vip, the wallet holds 150 and the bank still holds 350.](/images/modules/ultikits-vip-en.webp "The kit cost 500 of the original 650 in cash. Savings stayed untouched.")

### Creating a Daily Kit

Save `daily.yml` alongside `vip.yml`. Run `/kits reload`, then `/kits edit daily`. Add two loaves and save with the emerald. Try `/kits claim daily` twice. The second attempt shows the time remaining. The 24 hours start when you claim the kit, even if midnight comes first.

```yaml
displayName: "daily"
icon: BREAD
price: 0
permission: ""
reBuyable: true
cooldown: 86400
items: ""
```

![The daily kit shows time remaining, a cooldown of 86,400 seconds and two loaves.](/images/modules/ultikits-daily-detail-en.webp "The countdown on the left shows how long to wait. The cooldown on the right shows the full interval.")

![The first daily claim succeeds. A second attempt shows 23 hours, 59 minutes and 58 seconds remaining.](/images/modules/ultikits-daily-en.webp "Try again immediately to see the countdown.")

### Creating a Free One-Time Kit

Save `once.yml` in the same folder. Run `/kits reload` and `/kits edit once`. Add two loaves and save. Run `/kits claim once` twice. With `reBuyable: false` the second claim is refused, even with a zero cooldown.

```yaml
displayName: "once"
icon: BREAD
price: 0
permission: ""
reBuyable: false
cooldown: 0
items: ""
```

![The free once kit shows Claimed and One claim per player above two loaves.](/images/modules/ultikits-once-detail-en.webp "A one-time kit stays claimed with no countdown.")

![Chat confirms the once claim and rejects the next attempt.](/images/modules/ultikits-once-en.webp "A zero cooldown does not make this kit repeatable.")

### Creating a Kit with Command Rewards

Save as `reward.yml` in the same folder. Run `/kits reload`, then use `/kits edit reward` to add an item and save. **Commands alone cannot be claimed.** The player needs level 10 and 100 in cash. Check the item, balance and extra 100 experience points after claiming.

```yaml
displayName: "&d&lReward Kit"
description:
  - "&7Grants bonus rewards on claim"
icon: EXPERIENCE_BOTTLE
price: 100
levelRequired: 10
permission: ""
reBuyable: true
# 1 hour
cooldown: 3600
playerCommands:
  - "me claimed the Reward Kit"
consoleCommands:
  - "xp add {player} 100 points"
  - "say {player} claimed the Reward Kit"
items: ""
```

![After Steve claims reward, chat shows a player action and a server announcement.](/images/modules/ultikits-reward-en.webp "The messages come from me and say. Check the XP bar separately to verify the points.")

Players who load the [server resource pack](/en/guide/essentials/module#dialog-panel) see the panel shown at the top of this page. Without it, a plain dialog offers the same actions.

UltiTools 7.15.2 and later use a substitute texture for panel icons without a matching image. On 7.15.0 and 7.15.1 these icons may appear blank.

If your client cannot display dialogs, use `/kits list` to see kits and `/kits claim <name>` to claim one. The command charges for paid kits immediately without confirmation.

At startup and on `/kits reload`, kits load in ascending, case-sensitive filename order. The list shows kits you can see in that order.

The details panel previews up to three stacks per page. Choose **Claim** on a paid kit to see the price before paying.

The kit details panel currently shows items without custom names in English. Hover to see the item name in your client language. Enchantment names on enchanted books and potion effect names appear in English in both the panel and the tooltip.

If the price or items change, reopen `/kits` to check the new offer. The old offer will be rejected.

In the plain dialog, hover over a kit name for its price and status.

### Using the GUI Editor

1. Run `/kits edit starter` to open a 6-row chest interface
2. The first 5 rows (45 slots) are the item area: you can move and add items, also with Shift-click and dragging. While you edit, the items the kit already had cannot be dropped or cloned, not even from your own inventory
3. Save and Cancel have switched places. The barrier at bottom left cancels your edits, the center book shows the full kit name, and the emerald at bottom right saves your edits.
4. Use a plain left or right click on the emerald to save or the barrier to cancel. Inventory shortcuts leave the editor open with your changes pending.

### The editor does not open a kit

`/kits edit` does not open two sorts of kits, and gives the reason in chat. The kit file is not changed.

**The items cannot be read**: the console log names the kit, the file and the reason. Restore the file from a backup and run `/kits reload`. Without a backup, replace the whole `items` value with `""`, run `/kits reload` and start with an empty kit. Until then players cannot claim the kit; they see `Kit is empty`, nothing is charged and no claim is recorded.

**More than 45 item stacks**: the editor shows at most 45. The kit can still be listed and claimed. To change its contents:

1. Back up the kit file **outside** the `kits` folder, because every `.yml` file in there loads as a kit
2. Replace the whole `items` value in the original file with `""` and run `/kits reload`. From now until you save new items, nobody can claim the kit
3. Run `/kits edit <name>`, put in the new items (up to 45 stacks) and click the emerald to save

The kit's other settings and the claim records stay as they were.

### How the main configuration applies

| Key | Type | Default | Behavior |
|---|---|---|---|
| `enabled` | Boolean | true | false refuses commands, claims, saves and page turns; open windows are not force-closed |
| `kits_per_page` | Integer | 28 | Accepts 7–28. Set 7 for seven kits per page. Values of 8–28 show up to eight. |
| `click_cooldown_ms` | Integer | 200 | 50–5000 ms between claim attempts in the dialog |

After changing these keys run `/ul reload UltiTools-Kits`. After editing kit YAML run `/kits reload` (with enabled true). If fewer kits or a changed page size invalidates an open page, the browser shows the last real page with working arrows. Write `price`, `cooldown` and `levelRequired` as unquoted non-negative numbers. Negative or non-numeric values, and also `.inf` and `.nan`, count as 0 with a warning. The kit still loads, so a mistake can make it free or remove a requirement: correct it. To keep players from claiming a kit for a while, set a `permission` on it instead of a huge price. A missing displayName uses Kit / 礼包 according to language.

### Claim failures and reward commands

1. **Charge.** A missing economy provider and insufficient funds give different messages. A refused charge delivers and records nothing. The console warns once per kit per session, reset by `/kits reload`. If the price changed, reopen `/kits`. The stale offer costs nothing.
2. **Record the claim.** If the write fails, the module stops and tries to refund the price. A failed refund alerts the player and logs the player, kit and amount for manual repayment.
3. **Deliver items, then schedule rewards.** After a crash, compare the claim record, inventory, balance and console log before replacing items or refunding money. A recorded claim alone does not prove delivery. Check these even if a second attempt says the player cannot afford the kit. The balance check comes first.

Claim records do not survive every failure. With SQLite, the default storage, a power loss or a crash of the operating system can lose the last few claim records; a crash of the server process alone does not. To write every record to disk at once, set `sqlite.synchronous: FULL` in `plugins/UltiTools/config.yml` and restart; writes become a little slower. JSON storage writes at intervals, and a failed write cannot be seen at claim time.

Space checks follow the running server's stack behavior, refusing before payment when items will not fit. Any leftovers during delivery are dropped at the player's feet with a message, not destroyed.

Player reward commands run next tick in list order, before console commands, so a reward can open another GUI. If the player leaves right after claiming, the player commands do not run and each is logged. The console commands still run, but a command aimed at a player who is offline usually does nothing and may leave no log line. Failed player commands notify the player; every failed player/console reward logs kit, command and player. The claim still stands, with no refund or automatic retry. Check what the player really received before you give a reward by hand.

`/kits list` and insufficient-funds prices use the economy's own format rather than a hard-coded dollar sign.

### Editing, saving and file conflicts

A successful save replies `Saved kit: <kit>` and changes only `items` in the original file, preserving other settings, comments and unknown keys byte for byte. A disk edit since load refuses the save: run `/kits reload`, then reopen the editor. Non-UTF-8 text or a write affecting other content (such as YAML anchors) also refuses, with a logged reason. Failure leaves the loaded kit unchanged. Closing without saving returns added items and reclaims pre-filled ones, reclaiming first to free space; the cursor is checked even when Esc closes mid-drag. Cancel never writes the file.

A comment behind a setting can also make the editor refuse to save, for example `cooldown: 3600  # 1 hour`, as in earlier examples on this page. If that happens, move `# 1 hour` to its own line above the setting, starting at the beginning of the line. Then run `/kits reload` and open the editor again.

While the editor is open, clicking outside the window does not drop the item on the cursor; it stays there. Your own items that have nothing to do with the kit can still be dropped from your inventory with Q.

On Linux, the editor can only save a kit file that is writable and belongs to the account that runs the server. A file uploaded with another account may load and be claimable, but saving is refused and the console gives the reason. Correct the owner, run `/kits reload` and open the editor again. On Linux, saving and creating never leave a half-written file; on Windows, a crash during a write can leave the file incomplete, so keep backups.

If several files define the same kit, the last file to load successfully wins. For example, if both `VIP.yml` and `vip.yml` are valid, `vip.yml` wins. Players can claim the kit, but you cannot edit, save, create or delete it until you back up and move the extra files out of the folder and run `/kits reload`. `/kits create` does not overwrite a file that is not loaded yet or cannot be read. A failed delete reports not deleted, stays loaded and logs the path: resolve permissions and retry.

### Switching off and uninstalling

`/upm uninstall UltiTools-Kits` takes effect at the next restart; until then `/kits` and `/kit` keep working. To stop the module at once, set `enabled` to `false` in `config.yml` and run `/ul reload UltiTools-Kits`. To turn it on again, set it back to `true` and run the same command; `/kits reload` is switched off too and cannot do it.

## FAQ

### Why does the kit list ask me to try again?

If you see “Could not load your kit claims. Try /kits again.” when opening the list or changing pages, run `/kits` again. If it keeps happening, ask the server owner to look for `Could not load kit claims` in the server log and check the error that follows.

If the database is slow and you die and respawn in the same world while the list is loading, it can still open after you respawn. This does not affect items or payments.

### What if the plugin doesn't work after installation?

Check the following:
- The JAR file is in `plugins/UltiTools/plugins/` (not the `plugins/` root directory)
- The server has been fully restarted (not just `/reload`)
- There are no errors in the console
- Check that UltiTools-API 7.15.0 or later is installed

### Config changes not taking effect?

After modifying kit YAML files, run `/kits reload` to reload them. After modifying the main `config.yml`, run `/ul reload` or restart the server.

### How to set up permissions?

1. The basic permission `ultikits.kits.use` is operators-only by default; grant it explicitly to players
2. Admin permission `ultikits.kits.admin` is OP-only by default
3. Individual kit permissions are set in each kit's `permission` field -- leave it empty to skip the per-kit check; `ultikits.kits.use` is still required
4. Use a permissions plugin (e.g., LuckPerms) to assign permissions to players or groups

### Economy system not working?

UltiKits pricing requires Vault and an economy plugin (e.g., EssentialsX, CMI). Make sure:
- Vault is installed on the server
- At least one Vault-compatible economy plugin is installed
- The kit's `price` field is set to a value greater than 0

### How do I create a kit if my inventory is empty?

The `/kits create` command reads only the 36 storage slots of your inventory, not worn armor or the off-hand. If those slots are empty, it answers "Inventory is empty". Put the items into the storage slots first, then run the command. You can also write a kit file with `items: ""` by hand, run `/kits reload` and add the items with `/kits edit <name>`.

### How to set up cooldown timers?

1. Set `reBuyable` to `true` (allow repeated claims)
2. Set `cooldown` to the number of seconds, for example:
   - `cooldown: 3600` for 1 hour
   - `cooldown: 86400` for 1 day
   - `cooldown: 604800` for 1 week
3. If `reBuyable` is `false`, the kit can only be claimed once and the cooldown setting has no effect

## Upgrading

To upgrade from 5.1.1 to 5.1.2, stop the server and back up as described below. Replace only the UltiKits JAR and restart. Keep your kits, settings and claim history.

Check the console for duplicate kit warnings before upgrading. If several files define the same kit, a different file may take effect than in 5.1.0.

1. Stop the server and back up the whole `plugins/UltiTools/` directory, together with the database if you use MySQL
2. Replace the UltiKits JAR. If UltiTools is older than 7.15.0, update it first.
3. Start the server and look for kit warnings in the console

Coming from 6.x, read [Upgrading to 7.x](/en/guide/upgrade) first. `/ul reload` cannot load a new JAR and does not replace existing values with new defaults.

:::warning Coming from 4.0.1 or earlier? Check these two points first
- **You customized `kits.log.deserialize_failed`**: when a kit's items cannot be read, the console log now uses the new key `kits.log.kit_items_unreadable`; the old key is no longer used for kits. Write your text again under the new key in `messages/`. It can use `<kit>`, `<file>` and `<reason>`.
- **A kit stores more than 45 item stacks**: it can still be listed and claimed, but `/kits edit` no longer opens it. If you saved such a kit in the editor of an older version, the stacks after the 45th are already gone; restore the kit file from a backup. To change the contents, see [The editor does not open a kit](#the-editor-does-not-open-a-kit).
:::

Before you upgrade, check the points for your current version:

- **From 3.0.0 or earlier**: since 4.0.0, `price`, `cooldown` and `levelRequired` written as `.inf` or `.nan` in a kit file count as `0`, with a warning. A kit you closed off with `price: .inf` therefore becomes free. Set a `permission` on it before you upgrade
- **From 2.x or earlier**: custom texts in the old `lang/` files are no longer read, see "Custom messages" above. An older server may not be able to load kit items that were saved on a newer server; to go back to an old version, restore the backup from before the upgrade
- **From 1.0.0**: `enabled`, `kits_per_page` and `click_cooldown_ms` only take effect since 2.0.0. If the old file says `enabled: false`, the whole kit system is off after the upgrade

## Changelog

This list covers what server owners notice. The full notes are on the [UltiKits releases page](https://github.com/UltiKits/UltiKits/releases).

### v5.1.2 (2027-01-02)

Opening or paging through `/kits` now loads claim history in the background. If the read fails, the player gets a retry message and the server logs the error. Requires UltiTools-API 7.15.0 or later. [Release notes for 5.1.2](https://github.com/UltiKits/UltiKits/releases/tag/v5.1.2).

### v5.1.1 (2027-01-01)

Check the console for duplicate kit warnings before upgrading. If several files define the same kit, a different file may take effect than in 5.1.0. Startup and reload now use case-sensitive filename order. The last file to load successfully wins. Only plain left or right clicks activate Save and Cancel in `/kits edit`. Requires UltiTools-API 7.15.0 or later. [Full release notes](https://github.com/UltiKits/UltiKits/blob/v5.1.1/CHANGELOG.md#511---2027-01-01).

### v5.1.0 (2027-01-01)

**Save and Cancel have switched places in `/kits edit`. Cancel is at bottom left and Save at bottom right.** The editor title is dark blue. Hover over the center book to see the full kit name. Plain dialogs use white buttons and detail text, including kit descriptions and custom item names. Custom kit names and list tooltips keep their colors. Requires UltiTools-API 7.15.0 or later. [Full release notes](https://github.com/UltiKits/UltiKits/blob/v5.1.0/CHANGELOG.md#510---2027-01-01).

### v5.0.0 (2026-12-31)

Requires UltiTools-API 7.15.0 or later. Kit panels preview up to three item stacks per page. Paid claims in the dialog require price confirmation. [Full release notes](https://github.com/UltiKits/UltiKits/blob/v5.0.0/CHANGELOG.md#500---2026-12-31).

### v4.0.3 (2026-12-26)

Full notes: [GitHub Release](https://github.com/UltiKits/UltiKits/releases/tag/v4.0.3).

- When part of a claimed kit does not fit in the inventory, only the player who claimed it can pick up the items dropped at their feet. Before, any player could. A kit that does not fit is still refused before anything is charged; items drop only when the inventory fills up during the claim
- When the kit editor closes without saving and your own items do not fit back in your inventory, only you can pick up the items dropped at your feet. If you die without `keepInventory` while the editor is open, they still join the ordinary death drops. An item still on the cursor when the editor closes is not part of this change
- Mobs no longer pick up these two kinds of dropped items, until the chunk unloads or the server restarts. Hoppers can still collect them

### v4.0.2 (2026-12-25)

Read [Upgrading](#upgrading) first. Full notes: [GitHub Release](https://github.com/UltiKits/UltiKits/releases/tag/v4.0.2).

- `/kits edit` no longer opens a kit that stores more than 45 item stacks, and says how many it has and what to do. Before, saving deleted the items that were not shown
- When a kit's items cannot be read, the console log names the kit and the file. **The key for a custom text is now `kits.log.kit_items_unreadable`**

### v4.0.1 (2026-12-25)

Full notes: [GitHub Release](https://github.com/UltiKits/UltiKits/releases/tag/v4.0.1).

- When a kit's items cannot be read, `/kits edit` no longer opens an empty editor, and the kit file stays as it is. Before, clicking Save replaced the stored items
- A player who meets all other conditions always sees `Kit is empty` when claiming a kit with damaged item data; nothing is charged and no claim is recorded
- For `/kits claim`, Tab suggests only the kits that the player sees in `/kits list`

### v4.0.0 (2026-12-23)

- Requires UltiTools 7.8.0 or later. Kit files, claim records and settings need no migration
- `price`, `cooldown` and `levelRequired` written as `.inf` or `.nan` count as `0`, with a warning. **A kit with `price: .inf` becomes free**
- If the price of a kit changes while a player has the browser open, a click no longer charges the new price; the player is asked to reopen `/kits`
- While the editor is open, clicking outside the window no longer drops the item on the cursor
- SQLite, the default storage, no longer writes every change to disk at once, so a power loss can lose the last few claim records; `sqlite.synchronous: FULL` restores that
- An extremely large `cooldown` no longer counts as already over
- After a kit reload, a refusal in a browser that is already open shows the current level requirement and cooldown; a cooldown that ends at that moment shows zero seconds

### v3.0.0 (2026-12-06)

- Requires UltiTools 7.1.0 or later, Paper 26.3 and Java 25; PlaceholderAPI, if installed, must be 2.12.3 or later
- Custom texts in the old `lang/` files are no longer read; they now go into the `messages/` folder, see "Custom messages" above
- An older server may not be able to load kit items saved on Paper 26.3, so going back needs the backup from before the upgrade
- When two admins edit the same kit, the first save wins and the later one writes nothing
- In the editor, items the kit already had can no longer be dropped or cloned after moving them to your own inventory
- The editor no longer supports collecting with a double-click, swapping with the off-hand, swapping different items with a right-click, or dragging across the kit slots and your own inventory
- On Linux, saving a kit needs a writable file that belongs to the account running the server; creating and saving never leave a half-written file
- Player-only subcommands run from the console get the unknown-command reply followed by the help

### v2.1.0 (2026-11-09)

- On Minecraft below 1.21 with UltiTools older than 6.4.0, the module refuses to load and asks you to update UltiTools
- When the editor refuses to save, the reply says that the kit was not saved and that neither the file nor the kit changed; the log tells an unreadable file apart from one that is not UTF-8

### v2.0.0 (2026-10-21)

#### Changed

- This version requires UltiTools 6.3.0 or later and declares `api-version: 630` in `plugin.yml`
  (the last release, 1.0.0, declared `620`). UltiTools 6.2.0 to 6.2.5 accepted the 1.0.0
  declaration; they now refuse the module at load, with a warning that the UltiTools version is
  outdated that names the module by its `plugin.yml` `name:`, `UltiTools-Kits`. Frameworks before
  6.2.0 already refused 1.0.0 (UltiKits/UltiTools-Reborn#544).

- `plugin.yml` now declares `identify-string: ultikits.kits`, the key of this module's entry in the
  UltiCloud catalogue. The framework's update check and `/upm update` skip a module that does not
  declare it, so this module now takes part in both: a later published version carrying the same key
  is reported at startup and can be installed with `/upm update` (UltiKits/UltiTools-Reborn#474).

- The example kit created on first start now follows the server's `language`: an English server gets
  a `Starter Kit` with English lore, a Chinese one `新手礼包`, and a language the module has no
  example for gets the English one. Before, the one shipped example was Chinese under every language.
  Existing installs are not affected: the example is copied only when the kits folder does not exist
  yet (UltiKits/UltiKits#33).

- (The `lang/` steps below apply to UltiTools 6.x only; for 7.x see [Custom Language](/en/guide/essentials/language).) Language keys were renamed from Chinese sentences to ASCII keys (for example `kits.claim.success`).
  This module's official language files (`lang/en.json` and `lang/zh.json` under
  `plugins/UltiTools/pluginConfig/UltiTools-Kits/`) belong to UltiTools: from UltiTools-API 6.3.0 an edited
  official file is restored to the shipped text at every start, its edited copy kept as a backup and
  named in the server log, so edits made there are not kept. To customise messages, copy the official
  file under a new name that starts with its language code and a hyphen and holds only ASCII letters, digits,
  `_` and `-` (`en.json` to `en-myserver.json`), edit the copy against the new keys, and set
  `language: en-myserver` in `plugins/UltiTools/config.yml` (one setting for the framework and every module).
  Messages the copy lacks come from the official file its name starts with (`en` here), and a module with no
  file under that name uses the official language matching the prefix when it ships it, otherwise its official `en`.
  A server whose language files were never edited needs no action.

#### Removed

- The "Error claiming kit" message and the claim outcome behind it were removed: no claim ever
  produced that outcome, so the message could not be shown. Every claim outcome keeps its own reply.
  An operator who translated the `kits.claim.error` entry can drop it (UltiKits/UltiKits#27).

#### Fixed

- Saving in the kit editor (`/kits edit <kit>`, then Save) now writes only the kit's `items` into its file.
  Before, it rebuilt the whole file from the loaded kit: every comment and every key the module does not
  know was dropped, values the loader had replaced were written back (an invalid `icon` as `CHEST`, a
  negative or non-numeric `price`, `levelRequired` or `cooldown` as `0`, a mistyped `reBuyable` as
  `false`), and a hand edit made after the kit was loaded was reverted. Now every other line stays byte for
  byte. If the kit's file changed on disk since it was loaded, nothing is saved and the editor says so and
  asks for `/kits reload` first; if writing the items would change anything else in the file (YAML anchors,
  for example) or the file is not UTF-8 text, nothing is saved and the editor says the kit was not saved,
  with the reason in the server log. `/kits create` still only ever creates a new file
  (UltiKits/UltiKits#43).

- A kit's player reward commands (`playerCommands`) now run one tick after the claim, like its console
  commands, instead of inside the claim. Claiming from the kit browser ran them inside the inventory
  click, where a reward command that opens another GUI could not open it, or had it closed again at once
  by the browser's own close after a successful claim. The commands still run in list order and before the
  console commands; a command that does not run is still reported to the player and logged, now one tick
  later, and a player who has disconnected by then has no command run, with each logged as not run
  (UltiKits/UltiKits#41).

- A negative or non-numeric `price`, `cooldown` or `levelRequired` in a kit file is no longer read as
  "none" without a word. Before, `price: -5` made the kit free, `levelRequired: -1` removed the level
  requirement, a negative `cooldown` removed the cooldown, and a quoted `price: "250"` was read as `0`,
  none of them logged. Now loading the kit logs one warning naming the kit, the key and the value, and
  uses that key's default (`0`) instead; `0`, positive values and absent keys are unchanged
  (UltiKits/UltiKits#40).

- A kit claim is no longer refused with "Inventory full" on Paper 1.21.1 and earlier when an
  over-sized stack would fit. Those versions fill an empty slot up to the inventory's maximum (99), not
  the item's (64); the module now probes which behaviour the server has once at start and counts empty
  slots accordingly. Nothing was lost before: the claim was refused before any charge
  (UltiKits/UltiKits#38).

- A kit reward command that does not run is now reported instead of being ignored. A player command
  that is unknown, refused or throws tells the player which reward did not run; every failed reward
  command, player or console, logs a warning naming the kit, the command and the player. The claim
  still stands and is not refunded, so an operator can make the reward good by hand. Before, both
  results were discarded and the claim reported plain success (UltiKits/UltiKits#25).

- A console reward command whose scheduling itself fails (`UltiTools` registered but disabled between
  the lookup and the scheduling call, or the scheduler otherwise refuses the task) is now logged the
  same way an unschedulable one already was, and every console command after it in the kit's list is
  still attempted. Before, that failure escaped the claim after payment, recording and item delivery
  had already run, produced no warning for that command, and silently skipped every console command
  after it in the list ([UltiKits/UltiKits#25](https://github.com/UltiKits/UltiKits/issues/25)).

- `/kits list` and the "Insufficient balance, requires …" reply now write a kit's price in the server
  economy's own format, as the kit browser already did. Before, they printed a hard-coded `$` and the
  raw number (`($100.0)`), so a server whose currency is not dollars showed one price two ways
  (UltiKits/UltiKits#34).

- A paid kit claimed on a server with no economy plugin now says so ("This kit has a price, but the
  server has no economy plugin to pay it with"), and the kit browser shows "No economy on this server"
  for it. Before, both said "Insufficient balance", which no balance could fix and which hid the missing
  economy (UltiKits/UltiKits#32).

- The kit editor (`/kits edit`) now saves moves and additions: items can be moved within its grid and
  added from the player's own inventory, and Save writes them into the kit. Before, the GUI library
  cancelled every click in the grid, so Save re-saved the items the editor opened with. The bottom row
  of buttons stays fixed. When the editor closes without a successful save, the items the player put
  into the grid go back to the player instead of being thrown away (UltiKits/UltiKits#16).

- Taking a pre-filled kit item out of the editor's grid and then cancelling (or closing the window
  any other way that is not a successful Save) no longer leaves the player holding a free duplicate.
  Cancelling never writes the kit file, so the kit still has the item; whatever the grid opened with
  that the grid no longer accounts for at close time is now reclaimed the same way an item they added
  is given back to them, from wherever it could be: the player's own inventory (the common case), or
  still on the cursor if Esc closed the window mid-drag, before it was placed anywhere -- reclaimed
  there too, before the server would otherwise hand it back to the player once the window finishes
  closing. A cancelled edit now costs nothing in either direction (UltiKits/UltiKits#39).

- Pressing Q (or Ctrl+Q), or Creative-mode middle-clicking (clone), over a pre-filled item in the
  editor's grid no longer does anything. The first drops the item into the world, a place the
  reconciliation above cannot see or reach; the second leaves the original in place and puts a free
  copy on the cursor, so reconciliation never even sees anything missing to reclaim. Either way,
  cancelling afterward left the kit file unchanged and a free duplicate of its item, on the ground or
  in the player's inventory. In this version both are refused only
  inside the grid; since 3.0.0 also in the player's own inventory
  (UltiKits/UltiKits#39).

- Cancelling the editor with a full inventory now reclaims the kit's own copy before handing back an
  item the player added, so the returned item lands in the slot the reclaim just freed instead of
  being dropped at the player's feet for want of room. Before, the order was reversed: a personal item
  swapped into the grid for a pre-filled one could be dropped on the ground -- exposed to despawning or
  another player picking it up -- even though the exact slot it needed was about to be freed one step
  later (UltiKits/UltiKits#39).

- When a kit claim cannot be recorded, the claim is refused and any payment refunded, so a one-time
  kit can no longer be claimed twice after a storage failure. A claim is now charged, then recorded,
  then handed over; if the record cannot be written, nothing is given, no reward command runs and
  the player is told to try again. If the refund fails as well, the player is told so and the console
  logs an error naming the player, the kit and the amount (UltiKits/UltiKits#26).

- A kit containing a stack larger than its item's maximum stack size is refused before payment when
  it will not fit — the claim now works out the fit the way the inventory fills, topping up matching
  partial stacks first and splitting each stack at its own maximum — and anything that still does not fit is dropped at the player's feet with a message
  instead of being destroyed (UltiKits/UltiKits#24).

- `/kits delete` no longer reports a kit as deleted when its file could not be removed (or the kits
  folder could not be read). The kit now stays loaded, the sender is told it was not deleted, and the
  console names the file or folder, so a kit an
  admin was told is gone can no longer come back on the next `/kits reload` or restart. Deleting and
  saving a kit now use the file the kit was loaded from, so a hand-placed kit file whose name has
  capital letters (`VIP.yml`) is deleted, and saved from the editor, like any other. A save from the
  editor that fails no longer changes the loaded kit, so a claim still hands out what the file holds.
  When more than one file defines the same kit (`VIP.yml` and `vip.yml` on a case-sensitive file
  system), `/kits edit`, the editor's Save button, `/kits create` and `/kits delete` change nothing
  and name the files; one of them still loads, so the kit can be claimed, and `/kits reload` names
  them on the console (UltiKits/UltiKits#23). `/kits create` now refuses a name holding `/`, `\` or
  `..`, which used to write the kit file outside the kits folder, and refuses a name that a file in
  the kits folder already loads as (placed by hand without a reload, or unreadable), naming the file
  instead of overwriting it (UltiKits/UltiKits#37). A new kit's file (`/kits create`) is still written the
  way earlier versions wrote it, so a crash during the create can leave it cut off; crash-safe writes for
  modules are tracked in UltiKits/UltiTools-Reborn#545. The editor's save replaces the file atomically since
  UltiKits/UltiKits#43.

- `language: zh` now applies to the text that was fixed English: the kit editor's save-button lore
  (`Click to save kit contents`), the `/kits help` lines for `edit`, `create`, `delete` and `reload`,
  and eight console lines (a refused kit payment, a kit file that fails to load or has an invalid
  icon, failures to save a kit file, copy the example kit, serialize or deserialize kit items, and
  update a claim record). The fallback display name of a kit file with no `displayName` is now
  `Kit` / `礼包` by language instead of always `Kit`. The `/kits` command description, which showed a
  Chinese sentence in every language because it was missing from both language files, is now
  `Kit management command` under `language: en`. English wording is unchanged except where it was wrong:
  the `/kits help` line for `claim` said `Available` (the GUI status label) and now says `Claim a kit`;
  a failed `/kits create` and a failed save in the kit editor said `Error claiming kit` and now say
  `Error creating kit` and `Error saving kit` (UltiKits/UltiKits#31).

- Saving a kit from the kit editor is now refused while the kit system is switched off. An admin
  who had `/kits edit` open when an operator set `enabled: false` could still press Save and change
  the kit's contents; the Save button now answers `The kit system is currently disabled on this
  server` and writes nothing (UltiKits/UltiKits#13).

- The kit browser no longer shows an empty page titled with a page number that cannot exist. If the
  kit list shrinks while a browser is open — `/kits reload` removing kits, or `kits_per_page` being
  raised so there are fewer pages — the page the browser was on can stop existing; it now shows the
  last real page instead, with working navigation arrows (UltiKits/UltiKits#13).

- `config/config.yml: kits_per_page` now decides how many kits one page of the kit browser shows.
  Previously the browser paged on a hardcoded 28 regardless of what the key said; it now follows
  `kits_per_page`, whose default is still 28, so a server that never edited the key sees no change.
  The page count in the browser's `Page x/y` indicator follows the same value
  (UltiKits/UltiKits#13).

- `config/config.yml: click_cooldown_ms` now decides the kit browser's click-debounce window.
  Previously the browser used a hardcoded 200 milliseconds regardless of what the key said; it now
  follows `click_cooldown_ms`, whose default is still 200, so a server that never edited the key
  sees no change (UltiKits/UltiKits#13).

- `config/config.yml: enabled` now really switches the kit system off. Previously nothing read it
  and the kit system was active whatever it said. With `enabled: false`, every `/kits` (`/kit`)
  sub-command — including the bare `/kits` browser, `claim`, `list`, `edit`, `create`, `delete` and
  `reload` — now replies `The kit system is currently disabled on this server` and does nothing
  else. The default is still `true`, so a server that never edited the key sees no change. The
  switch is read when a command runs, not when the module loads, so `/ul reload UltiTools-Kits`
  applies a change without a server restart. `/kits help`, and any unrecognised `/kits` argument,
  are refused too rather than printing a usage list for sub-commands that all refuse. A kit browser
  that was already open when the switch was flipped is not force-closed, but clicking a kit in it
  gets the same refusal instead of a claim and its page arrows refuse to open a further page, so
  while the switch is off no kit can be taken and no new page of the catalogue is shown. Claiming
  is refused inside the kit service itself rather than at each command, so the guarantee holds for
  any future way of claiming as well (UltiKits/UltiKits#13).

- A paid kit whose price could not actually be withdrawn is no longer delivered. Previously, when
  the balance check passed but the withdrawal itself did not go through — the balance was spent
  elsewhere in between, or the economy plugin rejected the transaction — `/kits claim <name>` and
  the kit browser still gave the player the items, ran the kit's configured player and console
  commands, recorded a one-time kit as claimed, and the browser told the player the price had been
  deducted. Both paths now reply `Payment failed - the kit was not claimed`, deliver nothing and
  record nothing, and the server console gets a `WARNING` naming the kit, the player and the
  amount — written for the first refusal of each kit in each server session, so an economy
  outage cannot bury the log; `/kits reload` re-arms it (UltiKits/UltiKits#20).

- A successful claim now records the claim before running the kit's configured player and
  console commands, instead of after. A reward command that fails used to leave the player
  charged and holding the items with no claim recorded, which silently made a one-time kit
  claimable again (UltiKits/UltiKits#20).

- After `/upm uninstall UltiTools-Kits`, this module's `/kits` (`/kit`) command is now really removed.
  Previously the command stayed registered until the server restarted, because this module replaced
  the framework's unload method with an empty one (UltiKits/UltiKits#18).

### v1.0.0 (2026-02-15)

Added: Kit system core features
- Added: Paginated GUI browser for viewing all available kits
- Added: GUI editor for admins to drag-and-drop edit kit contents
- Added: `/kits create` command to quickly create kits from current inventory
- Added: `/kits claim` command and GUI click-to-claim
- Added: `/kits list` command to list all kits
- Added: `/kits edit` command to open the visual editor
- Added: `/kits delete` command to remove kits
- Added: `/kits reload` command to reload configurations
- Added: Vault economy integration for kit pricing
- Added: Per-kit cooldown timers
- Added: One-time kits (non-repeatable)
- Added: Player level requirements
- Added: Per-kit permission nodes
- Added: Player and console commands on claim (with `{player}` placeholder)
- Added: YAML configuration with one file per kit
- Added: Base64 item serialization for storage
- Added: Chinese and English language support
