# UltiMenu - Custom GUI Menus

UltiMenu is a custom GUI menu module for the UltiTools framework, allowing server administrators to create any number of graphical menus through simple YAML configuration files. Each menu supports button command execution, economy costs, sub-menu navigation, item binding, and PlaceholderAPI variables -- no Java coding required.

<div class="module-gallery">

![Six buttons in two columns below a harbor banner](/images/modules/gallery/ultimenu-1-main-en.webp "The main menu puts six common actions within reach.")

![Worlds, Spawn, Wilderness and Go back under a cherry blossom banner](/images/modules/gallery/ultimenu-2-sub-en.webp "Select Explore to open a cherry blossom submenu with a back button.")

![Menu YAML on the left and the resulting in-game menu on the right](/images/modules/gallery/ultimenu-3-yaml-en.webp "Compare the full YAML configuration with the title, banner and six buttons in game.")

</div>

::: warning Upgrading from an older version?
Read [Upgrading](#upgrading) first. Stop the server and make a backup before you upgrade.
:::

## Feature Overview

UltiMenu uses a "one menu, one file" design, with all menu definition files stored in the `menus/` directory. The default chest menu can be configured with 1-6 rows (9-54 slots), a custom title, permission controls, and item binding. Buttons offer rich functionality: you can set item icons (Material), display names, lore text, player commands and console commands, Vault economy costs, sub-menu navigation, independent permissions, and custom model data (CustomModelData for resource packs). All text content supports `&` color codes and PlaceholderAPI variables. Players can open a menu with `/menu <name>`, with the menu's own command such as `/shop`, by right-clicking a bound item, or through a button in another menu.

## Installation

### Method 1: Install via UPM (Recommended)

Run in the server console or in-game:

```
/upm install UltiMenu
```

### Method 2: Manual Installation

1. Install the [latest UltiTools](https://github.com/UltiKits/UltiTools-Reborn/releases/latest) first. UltiMenu needs UltiTools-API 7.15.0 or later; see the [version requirements](/en/guide/compatibility)
2. Download the latest JAR file from the [UltiMenu releases page](https://github.com/UltiKits/UltiMenu/releases/latest) and place it in the `plugins/UltiTools/plugins/` directory
3. Restart the server
4. On first launch, the sample menus `example.yml` and `quick.yml` are generated in `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/`

> Note: New module installations require a full server restart. `/ul reload` only reloads configuration files. `/upm install` picks a version that your UltiTools can load and needs a restart as well.

The sample menu is only created when the `menus` folder does not exist; an existing folder is not changed. Its buttons work without any other plugin or menu file.

The language of the sample follows `fallback-language` in UltiTools: Chinese, including forms such as `zh-CN` and `zh_TW`, gives the Chinese sample, and any other language gives the English one. If it is `auto`, it follows `language`. If both are `auto`, the server's time zone decides; many cloud servers use UTC, which gives English. To choose, set `fallback-language` before the first start.

The module has two names: installation and `/upm update` use `ultimenu`; reload and uninstall use `UltiTools-Menu`. `/upm uninstall UltiTools-Menu` takes effect at the next restart; until then `/menu` and bound items keep working.

## Quick Start

Here is a complete walkthrough of creating your own menu:

**1. Create a menu file**

Create a new file in `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/`, for example `shop.yml`:

```yaml
# Menu title, supports color codes and PlaceholderAPI
title: "&6&lShop Menu"
# Menu size, must be a multiple of 9 (9/18/27/36/45/54)
size: 27

buttons:
  diamond:
    item: DIAMOND
    position: 13
    name: "&b&lBuy Diamond"
    lore:
      - "&7Click to buy one diamond"
      - "&7Price: &e$500"
    price: 500
    console-commands:
      - "give {player} diamond 1"
```

**2. Load the menu**

Reload menus with the command:

```
/menu reload
```

**3. Open the menu**

Run in-game:

```
/menu shop
```

Now you can see a menu with a diamond purchase button. Clicking the diamond button will deduct 500 coins and give the player one diamond. The price needs Vault and an economy plugin.

### Letting ordinary players open menus

Opening any menu needs `ultikits.menu.use`, which only operators have by default. With LuckPerms, grant it to the default group:

```
/lp group default permission set ultikits.menu.use true
```

The `permission` of a menu is an extra requirement; without it, `ultikits.menu.use` is still needed. "You don't have permission to open this menu: you need ultikits.menu.use." means the base permission is missing; "You don't have permission to open this menu!" means the permission of the menu itself is missing.

## Open a menu as a dialog

Save this as `quick.yml` in `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/`. If the sample already exists, use it as is. Omit `style: modern` for a chest menu.

Panels use a consistent title color. Plain dialogs and chest menus keep your custom title colors. New classic examples use the default chest title color. Existing menus stay as configured.

```yaml
style: modern
title: Pocket guide
buttons:
  help: {item: BOOK, name: Help, player-commands: help}
  list: {item: PAPER, name: Online players, player-commands: list}
  menus: {item: MAP, name: More menus, player-commands: menu list}
```

Run `/menu reload` with both `ultikits.menu.admin` and `ultikits.menu.use`. Players with `ultikits.menu.use` can open `/menu quick` and choose **Help** to run `/help` with their own permissions. Without the [server resource pack](/en/guide/essentials/module#dialog-panel), players get the same actions in a plain dialog.

Each page holds up to eight buttons. **Paid buttons charge immediately, without a confirmation screen.** If a command opens another dialog, keep the default `close-on-click: true` and omit `open-menu` so the menu cannot redraw over it.

## Commands

Base command: `/menu`. Requires permission `ultikits.menu.use`. List and reload commands work from both players and console; opening menus is player-only.

| Command | Description | Who Can Use |
|---------|-------------|-------------|
| `/menu <name>` | Quick-open a menu | Player only |
| `/menu open <name>` | Explicitly open a menu | Player only |
| `/<open-command>` | Open the menu that sets this `open-command`; takes no arguments | Player only |
| `/menu list` | List all loaded menus | Player / Console |
| `/menu reload` | Reload all menu configs (requires use and `ultikits.menu.admin`) | Player / Console |

For example: `/menu shop`, `/menu open shop`. When the menu has `open-command: shop`, `/shop` works too.

> The menu name is the YAML filename without the `.yml` extension, case-insensitive. For example, `Shop.yml` has the menu name `shop`. A menu named `list`, `open`, `reload` or `help` can only be opened with `/menu open <name>`.

## Configuration

### Global Config - config/config.yml

Located at `plugins/UltiTools/pluginConfig/UltiTools-Menu/config/config.yml`:

```yaml
# Global click debounce in milliseconds (range: 50-5000)
# Prevents rapid clicks from causing duplicate execution
click_cooldown_ms: 200
```

All buttons in a menu share this cooldown. When a button opens another menu, the cooldown continues there; if you set it to several seconds, players also have to wait it out in the new menu before they can click. A menu that players open themselves, by command or bound item, starts without a cooldown.

After a change, run `/ul reload UltiTools-Menu` and reopen the menu.

### Menu Files - menus/*.yml

All menu files are located in `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/`. Each `.yml` file represents one menu. Only `.yml` files directly in this folder are loaded, not subfolders or `.yaml` files. After a change, run `/menu reload`.

Below is a complete menu file structure reference:

```yaml
# Menu title, supports & color codes and PlaceholderAPI variables
# {player} is replaced with the player's name
title: "&6&lServer Menu &r&7- {player}"

# Menu size, must be a multiple of 9: 9 / 18 / 27 / 36 / 45 / 54
size: 27

# Permission required to open the menu (optional, null or empty = no extra menu node; ultikits.menu.use still required)
permission: null

# Own command (optional): players can open this menu with /servermenu
open-command: servermenu

# Item binding (optional) -- right-click matching item to auto-open this menu
bind-item: COMPASS  # Bound item type (Material name)
bind-name: "&6Server Menu"  # Optional: also require item display name match
bind-lore: "&eRight-click to open"  # Optional: require lore contains this text

# Button definitions
buttons:
  info:  # Button unique identifier
    item: BOOK  # Item type (Material name, required)
    position: 10  # Position in menu, whole number from 0 to size-1 without quotes, left-to-right top-to-bottom starting from top-left
    name: "&b&lServer Info"  # Button display name, supports color codes and PlaceholderAPI
    lore:  # Button description text (list), supports color codes and PlaceholderAPI
      - "&7Welcome to the server!"
      - "&7Online: &a%server_online%"
    player-commands: []  # Commands executed as the player
    console-commands: []  # Commands executed as console
    price: 0  # Click cost, a plain number (requires Vault, 0 = free)
    close-on-click: false  # Close menu after click (default: true)

  spawn:
    item: ENDER_PEARL
    position: 12
    name: "&d&lSpawn"
    lore:
      - "&7Teleport to spawn"
      - "&7Cost: &aFree"
    player-commands:  # Player commands without a leading /, {player} is replaced with the player's name
      - "spawn"  # Provided by UltiEssentials
    console-commands: []
    price: 0

  kit-starter:
    item: IRON_SWORD
    position: 14
    name: "&e&lStarter Kit"
    lore:
      - "&7Get starter items"
      - "&7Cost: &c$100"
    player-commands: []
    console-commands:  # Console commands without a leading /, {player} is replaced with the player's name
      - "give {player} iron_sword 1"
      - "give {player} iron_pickaxe 1"
      - "give {player} bread 16"
    price: 100  # Deducts 100 coins

  rules:
    item: WRITABLE_BOOK
    position: 16
    name: "&c&lServer Rules"
    lore:
      - "&7Click to view rules"
    open-menu: rules  # Opens another menu on click (name corresponds to menus/rules.yml, which you have to create)
    price: 0

  vip-item:
    item: GOLD_INGOT
    position: 22
    name: "&6&lVIP Item"
    lore:
      - "&7Only VIP players can use"
    permission: "server.vip"  # Button-level permission, players without it see a no-permission message
    console-commands:
      - "give {player} diamond 5"
    custom-model-data: 1001  # Custom model data for resource packs (default 0 = not set)
```

### Button Properties Reference

| Property | Type | Required | Default | Description |
|----------|------|----------|---------|-------------|
| `item` | Material name | Yes | - | Button icon item type |
| `position` | Integer (0 to `size`-1) | No | 0 | Button position in the menu. Must be a whole number without quotes; a value outside the range, `"11"` or `11.0` skips the button with a warning |
| `name` | String | No | empty | Button display name |
| `lore` | String list | No | empty | Button description text. Put quotes around a line that starts with `&` or contains a colon followed by a space; otherwise the line can be missing or incomplete |
| `player-commands` | String list, or one line of text | No | empty | Commands executed as the player, without a leading `/`. A single command can be written as one line of text; any other type skips the button with a warning |
| `console-commands` | String list, or one line of text | No | empty | Commands executed as console, written the same way as `player-commands` |
| `price` | Decimal | No | 0 | Click cost amount. Must be a plain number; `"500"`, `$500` and `1,000` all skip the button with a warning. Without a price the button is free |
| `open-menu` | String | No | null | Sub-menu to open on click |
| `close-on-click` | Boolean | No | true | Close menu after click. Has no effect on a button with `open-menu`: the current menu always closes when the next one opens |
| `permission` | String | No | null | Permission required to use button |
| `custom-model-data` | Integer | No | 0 | Custom model data value |

> `{player}` in commands is replaced with the name of the player who clicked the button. PlaceholderAPI variables (e.g., `%player_name%`) also work in commands. Write `give …`, not `/give …`: with the slash the server does not find the command. Capital letters must match the real command. If a command contains a colon followed by a space, put quotes around the whole command, for example `- "say Rules: be nice"`.

Do not put quotes around the values of `size`, `close-on-click` and `custom-model-data` either. With a value of the wrong type the menu still loads, but that setting uses its default (27 for `size`), and the console names the file, the key and the value.

The `title`, `permission`, `bind-name` and `bind-lore` of a menu and the `name`, `permission` and `open-menu` of a button must each be one line of text; if in doubt, put it in quotes. For a list, an indented block or a date without quotes, the console logs a warning with the file, the key and the value, and for a button also the button. The value is still used as text, so a menu or button with such a `permission` stays closed to players. Correct the file, then run `/menu reload`.

### A command for a menu

Write `open-command: shop` at the top level of the menu file and run `/menu reload`; players can then open the menu with `/shop`. `/ultimenu:shop` does the same.

- The name has no slash, starts with a letter and has up to 32 characters: letters, digits, `_` and `-`. `menu` is not allowed
- The command is for players only and takes no arguments; it needs `ultikits.menu.use` and the menu's own `permission` as well
- If another plugin or another menu already uses the name, the command is not registered and the console gives the reason; the menu can still be opened in the other ways

### What happens on a click

A click checks the cooldown, the button permission and the target sub-menu, in that order. If the sub-menu does not exist or the player may not enter it, nothing is charged, no command runs and the current menu stays open.

For a paid button, the module also checks that the server has each of its commands. If one is missing, the click is refused: nothing is charged, no command runs, the sub-menu does not open and the current menu stays open. The player sees "This button is not available right now. You were not charged.", and the console names the missing command. Free buttons are not checked, and their other commands still run.

Only then is the price taken, the menu closed (unless the button sets `close-on-click: false`), the commands run and the sub-menu opened.

Whether a command that did not work is refunded depends on the case:

- The command throws an error: the price is refunded once; the remaining commands and the sub-menu are skipped, and commands that already ran are not undone
- The player leaves before the commands run: refunded, and the commands do not run
- The command exists, but its sender may not use it or it reports a failure: **no refund**. Test every paid button with an ordinary player account first

When a command does not succeed, the console usually logs a warning with the menu, the button, the player and the command. If the command itself refuses its sender, such as a player-only command run from the console, there is no warning, so no warning does not mean that the command worked.

If money cannot be returned safely while the module is unloaded or the server stops, the console logs `Manual refund required for <player> (<uuid>), menu <menu>, amount <price>. No deposit attempted.` Look for this line in the log after a shutdown and pay the player back by hand.

If the refund itself does not succeed, the console logs other messages. Search the log for these as well:

| Search for | Chinese console | Meaning |
|---|---|---|
| `was not attempted` | `未尝试向` | No economy was available, so no refund was attempted |
| `Could not refund` | `无法向` | The economy refused the deposit or failed; it is not retried |
| `Could not confirm refund` | `无法确认退款` | A command threw an error and the refund could not be confirmed |

When the economy fails with an error, the money may still have arrived, so check the player's balance before you pay by hand.

### Two kinds of reload

| Command | What it reads again |
|---|---|
| `/menu reload` | The menu files in `menus/` and their own commands |
| `/ul reload UltiTools-Menu` | `config.yml` and custom messages |

After `/menu reload`, a menu that a player already had open no longer runs its buttons, even if its file did not change. A click charges nothing and runs no command; the menu closes and the player sees "The menus were reloaded. Please open the menu again." Opening it again is enough.

If the menus are reloaded after a click was accepted, for example by one of the button's own commands, the commands still run and the price is kept, but the button's sub-menu does not open. The player sees the same message.

### Custom messages

Put the entries you want to change into `plugins/UltiTools/pluginConfig/UltiTools-Menu/messages/en.yml` (`zh.yml` for Chinese), in MiniMessage format, then run `/ul reload UltiTools-Menu`. See [Custom Language](/en/guide/essentials/language). To move texts from 6.x, look up the new keys in the [key table](https://github.com/UltiKits/UltiMenu/blob/master/docs/migration-6x-to-7x.md). Titles and lore you write in menu files are not translated automatically.

## Usage Tutorials

### Scenario 1: Create a Shop Menu

Create file `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/shop.yml`:

```yaml
title: "&6&lShop"
size: 27

buttons:
  bread:
    item: BREAD
    position: 10
    name: "&eBread x16"
    lore:
      - "&7Buy 16 bread"
      - "&7Price: &e$50"
    price: 50
    console-commands:
      - "give {player} bread 16"

  iron-set:
    item: IRON_CHESTPLATE
    position: 12
    name: "&fIron Armor Set"
    lore:
      - "&7Buy a full iron armor set"
      - "&7Price: &e$500"
    price: 500
    console-commands:
      - "give {player} iron_helmet 1"
      - "give {player} iron_chestplate 1"
      - "give {player} iron_leggings 1"
      - "give {player} iron_boots 1"

  diamond-sword:
    item: DIAMOND_SWORD
    position: 14
    name: "&b&lDiamond Sword"
    lore:
      - "&7Buy a diamond sword"
      - "&7Price: &e$1000"
      - ""
      - "&cRequires VIP"
    price: 1000
    permission: "server.vip"
    console-commands:
      - "give {player} diamond_sword 1"
```

### Scenario 2: Create Multi-Level Sub-Menus

First, create the main menu `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/main.yml`:

```yaml
title: "&6&lServer Main Menu"
size: 27

buttons:
  shop:
    item: EMERALD
    position: 11
    name: "&a&lShop"
    lore:
      - "&7Open the shop menu"
    open-menu: shop

  teleport:
    item: ENDER_PEARL
    position: 13
    name: "&d&lTeleport"
    lore:
      - "&7Open the teleport menu"
    open-menu: teleport

  info:
    item: BOOK
    position: 15
    name: "&b&lServer Info"
    lore:
      - "&7Server address: play.example.com"
      - "&7Online: &a%server_online%"
    close-on-click: false
```

Then create the sub-menu `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/teleport.yml`:

```yaml
title: "&d&lTeleport Menu"
size: 27

buttons:
  spawn:
    item: RED_BED
    position: 11
    name: "&c&lSpawn"
    lore:
      - "&7Teleport to spawn"
    player-commands:
      - "spawn"

  home:
    item: OAK_DOOR
    position: 13
    name: "&6&lMy Home"
    lore:
      - "&7Teleport home"
    player-commands:
      - "home"

  back:
    item: ARROW
    position: 22
    name: "&7Back to Main Menu"
    open-menu: main
```

Now run `/menu main` to see the main menu, and click "Teleport" to open the teleport sub-menu.

The `spawn` and `home` commands come from UltiEssentials, which you install separately. Players need the permissions `ultiessentials.spawn.teleport` and `ultiessentials.home`; an admin first sets the spawn with `/setspawn`, and players set their home with `/sethome` (permission `ultiessentials.sethome`).

### Scenario 3: Item-Bound Menu

If you want players to open a menu by right-clicking a specific item, add binding configuration:

```yaml
title: "&6&lNavigation Menu"
size: 27
bind-item: COMPASS  # Bind to compass
bind-name: "&6Navigator"  # Optional: also require item name match

buttons:
  # ... your button configuration
```

Give a player a compass named "Navigator" (with `&6` color code), and right-clicking it opens this menu.

> Binding match logic: first matches item type (`bind-item`), then if `bind-name` is set it also requires display name match (color codes are stripped for comparison), and if `bind-lore` is set it checks that the item's lore contains the specified text.

The main hand is checked first, then the off hand, so a bound item in the off hand opens the menu on a right-click too. Do not give two menus the same binding: which one opens is then undefined. If `bind-item` is misspelled or not an item, the console reports it and the binding is ignored; the menu can still be opened in the other ways.

### Scenario 4: VIP Features Menu with Costs

This example uses only the vanilla `effect` command and needs no other plugin. To use a command from another plugin instead, try it in the console first: many commands are for players only and do nothing when the console runs them, and a paid button does not refund that.

```yaml
title: "&6&lVIP Privileges"
size: 45
permission: "server.vip"

buttons:
  fly:
    item: ELYTRA
    position: 20
    name: "&b&lSlow Falling (10 min)"
    lore:
      - "&7Get slow falling for 10 minutes"
      - "&7Cost: &e$2000"
    price: 2000
    console-commands:
      - "effect give {player} slow_falling 600 0"

  heal:
    item: GOLDEN_APPLE
    position: 22
    name: "&c&lFull Heal"
    lore:
      - "&7Fully restore health"
      - "&7Cost: &e$100"
    price: 100
    console-commands:
      - "effect give {player} instant_health 1 10"

  night-vision:
    item: ENDER_EYE
    position: 24
    name: "&9&lNight Vision (5 min)"
    lore:
      - "&7Get night vision for 5 minutes"
      - "&7Cost: &e$500"
    price: 500
    console-commands:
      - "effect give {player} night_vision 300 1"
```

## Permissions

| Permission | Description | Default |
|------------|-------------|---------|
| `ultikits.menu.use` | All menu-open paths and `/menu` commands | OP (grant explicitly to players) |
| `ultikits.menu.admin` | Use `/menu reload` to reload menu configs | OP |

Additionally, each menu and button can have custom permissions set via the `permission` field.

## Soft Dependencies

| Plugin | Purpose |
|--------|---------|
| [PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/) | Use `%xxx%` variables in menu titles, button names, lore, and commands; version 2.12.3 or later |
| [Vault](https://www.spigotmc.org/resources/vault.34315/) | Button click cost feature (`price` field) |

Without PlaceholderAPI, `%xxx%` variables display as-is, but the `{player}` placeholder always works. Without Vault, buttons with `price` set will show an "Economy system is not available" message on click.

## FAQ

### What if the plugin doesn't work after installation?

Follow these troubleshooting steps:
1. Confirm UltiTools is recent enough: UltiMenu needs 7.15.0 or later
2. Confirm the JAR file is in `plugins/UltiTools/plugins/` (not the root `plugins/` directory)
3. Restart the server completely (not `/ul reload` -- new module installations require a full restart)
4. Check the console log for any UltiMenu-related error messages
5. Confirm there are `.yml` files in the `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/` directory

### Config changes not taking effect?

Run `/menu reload` to reload all menu files. If changes still don't apply, check your YAML formatting -- indentation must use spaces (not tabs), and there must be a space after colons. The console will show which menus failed to load and why.

### A button disappeared from the menu?

Search the console log for `Skipping button` (`跳过` if the console is in Chinese); the line names the file, the button and the reason. Common causes are quotes around `price` or `position`, and a command that contains a colon and a space but has no quotes. The fixes are listed in [Checking menu files before an upgrade](#checking-menu-files-before-an-upgrade). Then run `/menu reload`.

### A paid button says it is not available?

The server does not have one of the button's commands. The console names it: check the spelling and capital letters, that the plugin is installed, and that there is no extra `/` in front.

### How to set up permissions?

UltiMenu permissions are managed through your permission plugin. For example, with LuckPerms:

```
/lp group default permission set ultikits.menu.use true
/lp group admin permission set ultikits.menu.admin true
/lp group vip permission set server.vip true
```

### Menu size error?

The menu size (`size`) must be a multiple of 9, in the range 9-54:
- `9` = 1 row
- `18` = 2 rows
- `27` = 3 rows (default)
- `36` = 4 rows
- `45` = 5 rows
- `54` = 6 rows

Other values will cause the menu to fail loading, and the console will show `Invalid menu size`.

### What Material names should I use for buttons?

Material names use Minecraft's Material enum names, all uppercase with underscores. For example:
- `DIAMOND_SWORD` (Diamond Sword)
- `IRON_CHESTPLATE` (Iron Chestplate)
- `ENDER_PEARL` (Ender Pearl)
- `OAK_PLANKS` (Oak Planks)
- `GOLDEN_APPLE` (Golden Apple)

See the full list at [Paper Material Documentation](https://jd.papermc.io/paper/26.3/org/bukkit/Material.html). For a misspelled name the console shows `has invalid material`; for a name that exists but is not an item it shows `uses a material that is not an item`.

### Economy costs not working?

Ensure the following conditions are met:
1. Vault plugin is installed
2. A Vault-compatible economy plugin is installed (e.g., EssentialsX, UltiEconomy, etc.)
3. The button's `price` is a plain number greater than 0, without quotes, currency sign or thousands separator

### Sub-menu not opening?

Check that the `open-menu` value matches the target menu filename. For example, `open-menu: rules` requires a `menus/rules.yml` file to exist; the sample menu created by 4.0.0 and earlier has this button but the file is not included, so create it yourself. Menu names are case-insensitive.

## Upgrading

1. Stop the server and back up the whole `plugins/UltiTools/` directory
2. Remove the old UltiTools and UltiMenu JARs, then install the new ones
3. Start the server and look for menu warnings in the console

::: warning Upgrading from 4.0.1 or earlier: check every .yml file in menus/ first
- **Commands that never ran will start to run.** 4.0.1 and earlier ignored `player-commands` or `console-commands` written as one line of text instead of a list. Now that command runs as soon as a player clicks the button, and `console-commands` run from the console. Delete the ones you do not want before you upgrade.
- **Some buttons will disappear from the menu, free ones included.** If `price` is not a plain number, or the commands are written in a form that cannot be read, the whole button is skipped.
- **A paid button may refuse clicks.** If the server does not have one of its commands, the click is refused: nothing is charged and no command runs.

How to check: [Checking menu files before an upgrade](#checking-menu-files-before-an-upgrade).
:::

Coming from 6.x, read [Upgrading to 7.x](/en/guide/upgrade) first. Existing configuration and menu files are not changed. After the upgrade, check the points for your previous version:

- **From 3.0.0 or earlier**: the `position` of a button must be a whole number without quotes. Before, `11.0` was rounded down and `"11"` put the button in slot 0; now both skip the button with a warning
- **From 2.x or earlier**: custom texts in the old `lang/` files are no longer read, see [Custom messages](#custom-messages)
- **From 1.0.0**: every way of opening a menu requires `ultikits.menu.use`, including bound items. For players without it, right-clicking a bound item is blocked; see [Letting ordinary players open menus](#letting-ordinary-players-open-menus)
- **If a menu file still has a top-level `command: servermenu`**: it never had an effect and causes a warning at every load. Just delete it. To give a menu its own command, use `open-command`

### Checking menu files before an upgrade

In every `.yml` file in `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/`, search for `price:`, `player-commands:` and `console-commands:` and compare with this table:

| In the file | After the upgrade | What to do |
|---|---|---|
| `price: "500"`, `price: $500`, `price: 1,000` | The button disappears | Write a plain number: `price: 500`, `price: 1000` |
| `console-commands: "give {player} diamond 1"` | A click runs this command | Make sure you want it to run; if not, delete the line |
| The command on the line below `console-commands:`, without a `-` in front | A click runs this command | Make sure you want it to run; if not, delete the key and the command |
| `- say Rules: be nice` (a command in the list with a colon and a space, without quotes) | The button disappears | Put quotes around the whole command: `- "say Rules: be nice"` |
| `- say Rules:` (a command in the list that ends with a colon, without quotes) | The button disappears | Put quotes around the whole command: `- "say Rules:"` |
| `- /give {player} diamond 1`, a misspelled command, wrong capital letters, or a plugin that is not installed | A paid button refuses clicks | Remove the `/` and write the command as it really is |

On Linux and macOS you can run these two commands in the server folder. The first lists all prices and the commands written on the same line as the key; `[]` is an empty list and needs no change. The second lists the list entries without quotes that contain a colon and a space or end with a colon; it also finds `lore` lines, which need quotes too:

```bash
grep -nE '^ *(price|player-commands|console-commands): *[^[:space:]]' plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/*.yml
grep -nE "^ *- *[^ \"'#].*:([[:space:]]|$)" plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/*.yml
```

Neither command finds a command written on the line below the key without a `-`, and there is no warning after the upgrade. In every file, look at the line below each `player-commands:` and `console-commands:`.

After the upgrade and the first start, search the console log for `Skipping button` (`跳过` if the console is in Chinese). Every button that disappeared has a line with the file, the button and the reason. Correct the file and run `/menu reload`; when the warning no longer appears, the file is right. Finally, click every paid button once: if a command does not exist, the console names it.

## Changelog

This list covers what server owners notice. The full notes are on the [UltiMenu releases page](https://github.com/UltiKits/UltiMenu/releases).

### v5.1.0 (2027-01-01)

New classic examples use the default chest title color and shorter titles (`Menu - {player}` or `菜单 - {player}`) to leave more room for player names. Existing menus and custom colors stay unchanged. Requires UltiTools-API 7.15.0 or later. [Full release notes](https://github.com/UltiKits/UltiMenu/blob/v5.1.0/CHANGELOG.md#510---2027-01-01).

### v5.0.0 (2026-12-31)

Requires UltiTools-API 7.15.0 or later. Set `style: modern` per menu for paginated dialogs. Existing chest menus keep their slots. Paid buttons charge immediately on click. [Full release notes](https://github.com/UltiKits/UltiMenu/blob/v5.0.0/CHANGELOG.md#500---2026-12-31).

### v4.0.3 (2026-12-25)

- After `/menu reload`, a menu that a player already had open no longer runs its buttons: a click charges nothing, closes the menu and asks the player to open it again
- If the menus are reloaded after a click was accepted, the commands still run and the price is kept, but the sub-menu does not open, see [Two kinds of reload](#two-kinds-of-reload)
- When a setting that takes one line of text, such as `title`, `permission`, `name` or `open-menu`, is a list, an indented block or a date without quotes, the console logs a warning; the value is still used as text, as before
- A value in one menu file that contains itself through a YAML alias no longer stops all menus from loading. If the file cannot be read because of it, only that file is skipped, with a warning

Full notes: [4.0.3 release](https://github.com/UltiKits/UltiMenu/releases/tag/v4.0.3).

### v4.0.2 (2026-12-25)

[Check your menu files](#checking-menu-files-before-an-upgrade) before you upgrade.

- A paid button checks that its commands exist before it takes the money. If one does not, the click is refused: nothing is charged, no command runs, and the console names the missing command
- `player-commands` and `console-commands` can be one line of text, used as a single command. Such a line used to be ignored and starts to run after the upgrade
- If the commands are written in a form that cannot be read, the whole button is skipped with a warning, free buttons included; before, only that command was dropped, without a message
- Blank entries in a command list are ignored
- When `size`, `close-on-click`, `custom-model-data`, `lore` and similar settings have a value of the wrong type, the console names the file, the key and the value; the defaults used are unchanged

Full notes: [4.0.2 release](https://github.com/UltiKits/UltiMenu/releases/tag/v4.0.2).

### v4.0.1 (2026-12-25)

- A `price` that is not a plain number, such as `"500"`, `$500` or `1,000`, skips the button with a warning; before, the button became free
- The console logs a warning when a command does not exist, its sender may not use it, or it reports a failure
- The warning about an invalid `position` keeps the quotes of the value, so you can see that they are the problem
- With a console language such as `zh-CN` or `zh_TW`, the first start creates the Chinese sample menu
- The new sample menu needs no other plugin or menu file; existing menu files are not changed

Full notes: [4.0.1 release](https://github.com/UltiKits/UltiMenu/releases/tag/v4.0.1).

### v4.0.0 (2026-12-23)

- Requires UltiTools 7.8.0 or later
- A `position` that is not a whole number or lies outside the menu skips only that button, with a warning; before, `11.0` was rounded down, `"11"` put the button in slot 0, and a value outside the range kept the whole menu from opening
- When a command of a paid button throws an error, the price is refunded once and the player is told whether that worked
- Money that cannot be returned safely while the module is unloaded or the server stops is reported in the console as `Manual refund required`
- Paid buttons also work when the economy plugin cannot format an amount
- The click cooldown is measured between the actual clicks and continues in a menu opened by a button

### v3.0.0 (2026-12-06)

- Requires UltiTools 7.1.0 or later, Paper 26.3 and Java 25; PlaceholderAPI, if installed, must be 2.12.3 or later
- New `open-command` gives a menu its own command, for example `/shop`
- Custom texts in the old `lang/` files are no longer read; they now go into the `messages/` folder
- A second left click on the same button within 250 ms is ignored, and a double-click no longer triggers a button; players can arrange their own inventory while a menu is open
- If a player closes the menu before the button takes effect, nothing is charged and no command runs; if they leave the server after paying but before the commands run, they are refunded
- A misspelled material and a material that is not an item are now reported separately

### v2.0.0 (2026-10-21)

#### Changed

- This version requires UltiTools 6.3.0 or later and declares `api-version: 630` in `plugin.yml`
  (the released 1.0.0 declared `620`). An older framework now refuses the module before its start-up runs, with a warning
  that the UltiTools version is outdated; the refusal names the module by its `plugin.yml` `name:`,
  `UltiTools-Menu`. The README states the framework minimum as UltiTools 6.3.0 or later
  (UltiKits/UltiTools-Reborn#544).

- `plugin.yml` now declares `identify-string: ultimenu`, the key of this module's entry in the
  UltiCloud catalogue. The framework's update check and `/upm update` skip a module that does not
  declare it, so this module now takes part in both: a later published version carrying the same key
  is reported at startup and can be installed with `/upm update` (UltiKits/UltiTools-Reborn#474).

- A menu button's `player-commands` now run on the next server tick, after the click and any menu
  close performed by the button, like its `console-commands` and `open-menu` already did. UltiTools 6.3.0 runs a
  module command's body at the moment it is dispatched, so a command run inside the click would have
  opened its menu inside the click event and the button's own close would then have shut it: a button
  whose command opens another module's menu (for example `player-commands: ["kits"]`) would have failed
  to open it or lost it straight away.
  The commands keep their order and their `{player}`/PlaceholderAPI replacement; the only difference
  is that the effects of the command now come one tick after the click (UltiKits/UltiMenu#28).

- A player refused a menu because he lacks `ultikits.menu.use` is now told so by name: "You don't have
  permission to open this menu: you need ultikits.menu.use." A menu's own `permission` key still gives
  "You don't have permission to open this menu!". Both refusals used the second line, so neither the
  player nor an operator could tell which node to grant (UltiKits/UltiMenu#21).

- The example menu copied into a new `menus/` folder at first start now follows the server's
  `language`: the jar ships `menus/en/example.yml` and `menus/zh/example.yml`, and a language without
  its own example gets the English one. It was English whatever `language` said. An existing `menus/`
  folder is never touched, so existing installs keep the menus they have (UltiKits/UltiMenu#26).

- (The `lang/` steps below apply to UltiTools 6.x only; for 7.x see [Custom Language](/en/guide/essentials/language).) Language keys were renamed from Chinese sentences to ASCII keys (for example `menu.list.header`).
  If you customised this module's messages in your own language file -- a copy of an official file
  whose name starts with that file's language code and a hyphen (for example `lang/en-myserver.json`),
  selected with `language: en-myserver` in `plugins/UltiTools/config.yml` -- re-apply those edits to the new
  keys; until then each renamed message shows the text of the official language the name starts with. A copy
  whose name does not start with an official language code and a hyphen is still read, but every message
  it lacks then shows in English, with one warning. An edit made directly in an official
  language file (`lang/en.json`, `lang/zh.json`) is not kept: the framework restores the official files at
  every start and on every module reload and keeps the edited file as `.bak` (UltiKits/UltiTools-Reborn#616). A server that never
  customised messages needs no action.

#### Removed

- The per-menu `command` key never took effect and has been removed; it can be deleted from existing
  menu files. A menu definition file could set a top-level `command` key, and the shipped
  `menus/example.yml` set `command: servermenu`, but no command was ever registered from it, so
  `/servermenu` never existed. Menus open exactly as before: `/menu <name>`, `/menu open <name>`, a
  matching bound item, or another menu's `open-menu` button. The shipped example no longer sets the
  key. Removing the setting is not a rejection of the feature: a menu's own slash command is
  requested as UltiKits/UltiMenu#23 and available since 3.0.0 as `open-command` (UltiKits/UltiMenu#12).

- A menu file that still sets `command` now logs one warning each time it is loaded — at every start
  and every `/menu reload` — naming the module, the file and the key. Removing a key from the code does
  not remove it from anybody's file, so without this an operator who had set it would see no trace of
  the removal. A server first started on an earlier version still has the old example's
  `command: servermenu` line in `menus/example.yml` and will see this warning for that file until the
  line is deleted (UltiKits/UltiMenu#12).

#### Fixed

- `language: en` now applies to the `/menu` command description and to the refusal a console sender
  gets from `/menu <name>`, which showed a Chinese sentence in every language because neither had an
  English entry (UltiKits/UltiMenu#11); and to the five `/menu help` lines and the menu service's
  display name, which were fixed Chinese text. `language: zh` now also applies to the title a menu
  file without `title` gets (`Menu`) and to the console lines written while menu files load, which
  were fixed English text: an invalid menu size, a button with no item or an unknown material, a
  failed copy of the example menu, and the warning about a leftover `command` key. Their English wording is
  unchanged; under `language: zh` they are Chinese, except the file name, path and offending value,
  which are printed as written.

- Uninstalling this module with `/upm uninstall UltiTools-Menu` now really removes its commands
  (`/menu`) and stops its bound-item listener from firing; this module has no unload work of its
  own. Previously this module's empty unload method replaced the framework's, so both stayed active
  until the server restarted (UltiKits/UltiMenu#16).

- A button carrying both a `price` and an `open-menu` key no longer charges the player when the
  navigation is then refused. The sub-menu is now resolved and checked before the charge and before
  the button's player and console commands, so a button leading to a menu that does not exist — or
  that the player may not enter — costs nothing and runs nothing. Previously the charge, the
  `Deducted …` confirmation and the commands all happened first and the refusal came afterwards, with
  no refund, repeatable on every click (UltiKits/UltiMenu#20).

#### Security

- Opening a menu now requires `ultikits.menu.use` on every path, and a menu's own `permission`
  key is honoured on every path. Two paths did not enforce this: a bound item opened a menu that
  set no `permission` key for any player holding a matching item, including one denied
  `ultikits.menu.use` (UltiKits/UltiMenu#14), and a button's `open-menu` key opened the menu it
  named with no check of any kind, so a menu's own `permission` key did not restrict who could
  reach it from a parent menu (UltiKits/UltiMenu#15). **Operators who relied on permission-free
  bound items must now grant `ultikits.menu.use` to the players who use them.** Until it is granted,
  a matching bound item is swallowed on right-click — it performs no ordinary use — and its holder is
  told he lacks permission every time, which is the form this arrives in as a support question. The
  node is not declared in `plugin.yml`, so it defaults to operators only.

### v1.0.0 (2026-02-18)

- Added: Multi-file YAML menu system with one config file per menu
- Added: Configurable menu sizes (9/18/27/36/45/54 slots)
- Added: Button support for item icons, display names, and lore text
- Added: Button support for player commands and console commands
- Added: Vault economy integration for button click costs
- Added: Sub-menu navigation feature (open-menu)
- Added: Item binding to open menus, with item type, name, and lore matching
- Added: PlaceholderAPI variable support in titles, button names, lore, and commands
- Added: Independent permission controls for menus and buttons
- Added: Custom model data (custom-model-data) support for resource packs
- Added: Configurable global click debounce
- Added: Auto-generated example menu on first launch
