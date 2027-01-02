# UltiMenu - Custom GUI Menus

Turn commands into buttons with UltiMenu. Players can check who’s online, open another menu or spend in-game currency. You build each menu in a text file.

<div class="module-gallery">

![Six buttons in two columns below a harbor banner](/images/modules/gallery/ultimenu-1-main-en.webp "The main menu puts six common actions within reach.")

![Worlds, Spawn, Wilderness and Go back under a cherry blossom banner](/images/modules/gallery/ultimenu-2-sub-en.webp "Select Explore to open a cherry blossom submenu with a back button.")

</div>

::: warning Upgrading from an older version?
Read [Upgrading](#upgrading) first. Stop the server and make a backup before you upgrade.
:::

## Feature Overview

The gallery shows custom menus. When UltiMenu creates the menu folder, it adds two samples. Try `/menu example` for a chest and `/menu quick` for a dialog. Let's make a button that works without an economy plugin.

## Installation

UltiMenu requires UltiTools 7.15.0 or later. Starting from scratch? Follow [Quick Start](/en/guide/quick-start), then skip to [your first menu](#quick-start).

### Method 1: Install via UPM (Recommended)

As a server operator (OP), run `/upm install UltiMenu`. Check the queue with `/upm pending` and restart the server. Omit the leading `/` in the server console.

### Method 2: Manual Installation

Stop the server. Download `UltiMenu-5.1.0.jar` from the [UltiMenu release page](https://github.com/UltiKits/UltiMenu/releases/tag/v5.1.0), put it in `plugins/UltiTools/plugins/` and start the server.

Use one method. Check that `/ul list` shows `UltiTools-Menu` and its version. Use `UltiMenu` to install or update, and `UltiTools-Menu` to reload settings. Restart whenever you change a JAR.

## Quick Start

1. As an operator, run `/menu example` in game. When you see four buttons, press Esc to close the menu. If you have no sample, start at step 2.
2. Open `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/`. Save all the menus on this page directly in that folder, one file per menu. Create `welcome.yml` and paste in the following.

`welcome.yml`

```yaml
title: "Welcome, {player}"
size: 9
open-command: handbook
buttons:
  online:
    item: PAPER
    position: 4
    name: "&bWho's online?"
    player-commands: list
```

3. Run `/menu reload`, then `/menu welcome` or `/handbook`. Look for your name in the title.
4. Click the paper in the middle. The menu closes and chat lists the players online.

![Paper in the middle of the welcome menu with a Who’s online? tooltip](/images/modules/ultimenu-book-en.webp "Slots start at 0, so position: 4 puts the button in the fifth slot.")

### Letting ordinary players open menus

Only operators can open menus by default. To give regular players access, install a permissions plugin such as [LuckPerms](/en/guide/essentials/permission). Check any buttons that run console commands first. The following LuckPerms command gives the default group access to every menu without extra restrictions. Run it in the server console.

```text
lp group default permission set ultikits.menu.use true
```

**Players need permission for each command in `player-commands`.** The paper buttons in `welcome.yml` and `desk.yml` run `/list`. To let everyone in the default group see who's online, including by typing `/list` directly, run this in the console.

```text
lp group default permission set minecraft.command.list true
```

Test with a non-operator account. If clicking the paper closes the menu without showing any names, try `/list` in chat with that account.

## Usage Tutorials

Each example stands on its own. Save it under the filename shown. Back up any file with the same name first. Indent each level with two spaces. Run `/menu reload` after saving, then open the menu. For the submenu example, save both files before reloading.

### Open a menu as a dialog

Run `/menu pocket` and click **List menus** to see the loaded menus in chat.

`pocket.yml`

```yaml
style: modern
title: "Pocket guide"
scene: harbor
theme: mint
buttons:
  menus:
    item: MAP
    name: "List menus"
    player-commands: menu list
```

![A List menus button below the harbor banner in Pocket guide](/images/modules/ultimenu-panel-en.webp "This player accepted the panel resource pack. Without it, the button appears in a plain dialog.")

After the first dialog opens, players may see an [optional resource pack prompt](/en/guide/essentials/module#dialog-panel) on later joins. If a command opens another dialog, keep `close-on-click: true` and omit `open-menu`.

### Scenario 1: Create a Shop Menu

::: danger A click charges the player immediately, without confirmation
The shop and VIP examples require Vault and a compatible economy plugin. Check balances, free inventory space and delivery on a test server first. A command can exist but fail, leaving the player without the item or a refund.

Test each command in the console before adding it to `console-commands`. If a player-only command rejects the console, UltiMenu does not refund the charge. See [charges and refunds](#what-happens-on-a-click).
:::

Run `/menu shop` to open the bakery. Click the bread and check that you have 16 more loaves and your balance has dropped by 50.

`shop.yml`

```yaml
title: "Village bakery"
size: 9
buttons:
  bread:
    item: BREAD
    position: 4
    name: "&616 loaves"
    lore:
      - "&eClick to buy for 50"
    price: 50
    console-commands:
      - "minecraft:give {player} bread 16"
```

![The bakery button shows 16 loaves for 50](/images/modules/ultimenu-shop-en.webp "The tooltip advertises the price. The price field sets the charge. Update both together.")

### Scenario 2: Create Multi-Level Sub-Menus

Run `/menu main`. Click the door to reach the help desk, then choose the paper to see who's online or the arrow to return to the square. The paper uses the same [permission for `/list`](#letting-ordinary-players-open-menus) as the welcome menu.

`main.yml`

```yaml
title: "Village square"
size: 9
buttons:
  visit:
    item: OAK_DOOR
    position: 4
    name: "&aOpen the help desk"
    open-menu: desk
```

![The oak door in Village square opens the help desk](/images/modules/ultimenu-main-en.webp "Set open-menu to the destination filename without .yml.")

`desk.yml`

```yaml
title: "Help desk"
size: 9
buttons:
  online:
    item: PAPER
    position: 2
    name: "&bOnline players"
    player-commands: list
  back:
    item: ARROW
    position: 6
    name: "&aBack to the square"
    open-menu: main
```

![The help desk has paper on the left and a return arrow on the right](/images/modules/ultimenu-desk-en.webp "The arrow points back to main, so players can go both ways.")

### Scenario 3: Item-Bound Menu

Hold a regular clock and right-click the air. Click the sunflower to list the menus.

`clock.yml`

```yaml
title: "Pocket watch"
size: 9
bind-item: CLOCK
buttons:
  time:
    item: SUNFLOWER
    position: 4
    name: "&eList menus"
    player-commands: menu list
```

![A sunflower labeled List menus in Pocket watch](/images/modules/ultimenu-clock-en.webp "Binding the clock lets players open the menu without a command.")

UltiMenu checks the main hand before the off hand. Avoid overlapping bindings. To match a particular clock, set `bind-name` for an exact name or `bind-lore` for text that must occur in one description line. Colors are ignored.

### Scenario 4: VIP Features Menu with Costs

Give the test player `ultikits.menu.use`, `server.vip` and at least 100 in spending money. Open `/menu vip`. **Clicking charges immediately.** Click the eye of ender. Check that the balance dropped by 100 and that night vision lasts about five minutes.

`vip.yml`

```yaml
title: "VIP expedition supplies"
size: 9
permission: server.vip
buttons:
  vision:
    item: ENDER_EYE
    position: 4
    name: "&bNight vision for 5 minutes"
    lore:
      - "&eClick to use for 100"
    price: 100
    console-commands:
      - "minecraft:effect give {player} night_vision 300"
```

![The eye of ender offers five minutes of night vision for 100](/images/modules/ultimenu-vip-en.webp "The top-level permission restricts access to the entire menu.")

## Commands

| Command | Action | Who can use it |
|---|---|---|
| `/menu <name>` | Open by filename without `.yml` | Players |
| `/menu open <name>` | Specify the menu name explicitly | Players |
| `/handbook` | Shortcut defined by `open-command` in the example | Players |
| `/menu list` | List loaded menus | Players and console |
| `/menu reload` | Reload menu files and shortcuts | Administrators and console |

Menu names are case-insensitive. For menus named `list`, `open`, `reload` or `help`, use the full `/menu open <name>` form. To uninstall, run `/upm uninstall UltiTools-Menu` and restart.

## Permissions

| Permission | Description | Default |
|------------|-------------|---------|
| `ultikits.menu.use` | All menu-open paths and `/menu` commands | OP (grant explicitly to players) |
| `ultikits.menu.admin` | Use `/menu reload` to reload menu configs | OP |

A menu or button can require an additional `permission`. Reloading menus requires both permissions above.

## Soft Dependencies

Free buttons work without extra plugins. To charge a player, install [Vault](https://github.com/MilkBowl/Vault/releases/tag/1.7.3) and a compatible economy plugin such as [UltiEconomy](/en/module/ultieconomy). Vault alone cannot process payments.

`{player}` works on its own. For `%server_online%`, install [PlaceholderAPI](https://github.com/PlaceholderAPI/PlaceholderAPI/releases/tag/2.12.3) version 2.12.3 or later and its Server expansion. Placeholders work in menu titles, button names, descriptions and commands. Without PlaceholderAPI, variables between percent signs appear as written.

## Configuration

### Global Config - config/config.yml

In `plugins/UltiTools/pluginConfig/UltiTools-Menu/config/config.yml`, `click_cooldown_ms` sets the minimum time between clicks by one player. The default is 200 milliseconds. Choose a value from 50 to 5000. Buttons share this timer, even when one opens a submenu. Opening a menu directly with a command or item starts a fresh timer.

Run `/ul reload UltiTools-Menu` after editing, then reopen the menu.

### Menu Files - menus/*.yml

Only `.yml` files directly inside `menus/` are read. Indent with spaces and follow each key with a colon and a space. Give each entry under `buttons` a unique name such as `bread`.

| Setting | How to use it |
|---|---|
| `title` | Window title. You can include `{player}`. Chest and plain dialog titles accept `&` colors. Panel titles have a fixed color |
| `size` | Number of chest slots. Defaults to 27. Each row has 9 slots, up to 6 rows |
| `style` | Omit for a chest. Use `modern` for a dialog. It follows file order and ignores `size` and `position` |
| `permission` | Leave blank to require only the base permission |
| `bind-item` | Item that opens the menu on right-click. Optionally narrow the match with `bind-name` and `bind-lore` |
| `open-command` | Shortcut command for this menu |

A dialog page holds up to eight buttons. Groups and featured buttons take more space. Panel banners (`scene`) include `lift` (default), `grove`, `harbor` and `none`. For `theme`, choose `snow` (default), `apricot`, `blossom`, `mint` or a quoted six-digit color such as `"#286954"`.

### Button Properties Reference

| Setting | Default | How to use it |
|---|---|---|
| `item` | Required | Icon material such as `PAPER` |
| `position` | 0 | Count chest slots from the top left, across each row. Use an integer from 0 to the slot count minus 1 |
| `name`, `lore` | Empty | One line for the name, a list for the description. Dialogs can use the material name when the name is blank. Quote text starting with `&` or containing a colon followed by a space |
| `player-commands` | Empty | Run as the player. Use one line for a single command or a list for several |
| `console-commands` | Empty | Same format, with console privileges. Keep command text under administrator control |
| `price` | 0 | Positive amounts charge the player. Use a number without quotes, currency symbols or thousands separators |
| `open-menu` | Empty | Name of the submenu to open |
| `close-on-click` | `true` | Close after a click. Setting this to `false` still lets a submenu open |
| `permission` | Empty | Extra permission to click this button |
| `custom-model-data` | 0 | Custom model number for chest icons. Panels show the base icon |

Omit the leading `/` in commands and match their spelling and case. Use integers for `size`, `position` and `custom-model-data`. Use `true` or `false` for `close-on-click`. Leave these values unquoted. Use one line of text for names, permissions and item matching. Check warnings for the file, key and button name.

### A command for a menu

Set `open-command: handbook` at the top level and reload. Players can now use `/handbook` or `/ultimenu:handbook` with no arguments. Menu permissions still apply.

Start the name with an English letter. Use up to 32 letters, digits, underscores or hyphens. The name `menu` is reserved. A name conflict logs a warning and leaves the regular command, such as `/menu welcome`, available.

### What happens on a click

1. UltiMenu checks the time since the last click, permissions and the destination menu. A missing or forbidden submenu stops the action before payment or commands.
2. Paid buttons also check that every command exists. One missing command stops the entire click without a charge. The console names the missing command. Free buttons skip this check.
3. After these checks, UltiMenu charges the player, runs player commands followed by console commands, then opens the requested submenu.

**An existing command that denies access or reports failure does not trigger a refund.** If a command throws an exception, UltiMenu attempts one refund and skips remaining commands and the submenu. Earlier actions still stand. Leaving before commands run also triggers refund handling.

After shutdown or unload, check the logs below. An economy plugin may have credited the money even if it reported an error. **Check the balance before issuing a manual refund.**

| English log | Chinese log | Meaning |
|---|---|---|
| `Manual refund required` | `需手动退款给` | Unsafe to refund automatically. No deposit attempted |
| `was not attempted` | `未尝试向` | No economy available |
| `Could not refund` | `无法向` | The economy refused or failed. No retry |
| `Could not confirm refund` | `无法确认退款` | Refund unconfirmed after a command error |

### Two kinds of reload

| Command | What it reads again |
|---|---|
| `/menu reload` | The menu files in `menus/` and their own commands |
| `/ul reload UltiTools-Menu` | `config.yml` and custom messages |

After `/menu reload`, a menu that a player already had open no longer runs its buttons, even if its file did not change. A click charges nothing and runs no command; the menu closes and the player sees "The menus were reloaded. Please open the menu again." Opening it again is enough.

If the menus are reloaded after a click was accepted, for example by one of the button's own commands, the reload itself does not refund the charge or undo commands. The submenu will not open. The player sees the same message.

### Custom messages

Put the entries you want to change into `plugins/UltiTools/pluginConfig/UltiTools-Menu/messages/en.yml` (`zh.yml` for Chinese), in MiniMessage format, then run `/ul reload UltiTools-Menu`. See [Custom Language](/en/guide/essentials/language). To move texts from 6.x, look up the new keys in the [key table](https://github.com/UltiKits/UltiMenu/blob/v5.1.0/docs/migration-6x-to-7x.md). Titles and lore you write in menu files are not translated automatically.

## FAQ

### What if the plugin doesn't work after installation?

Check `/ul list`. If `UltiTools-Menu` is missing, check the [installation folder and version](#installation) and read the startup log. If it loaded, check `/menu list`.

UltiMenu writes `example.yml` and `quick.yml` only when it creates `menus/`. If the folder already exists, skip the sample and start with step 2 of [Quick Start](#quick-start). The samples use the framework's fallback language. Set `fallback-language: en` before the first load for English. With both language settings on `auto`, the server time zone decides.

### Config changes not taking effect?

Check [which reload command to use](#two-kinds-of-reload), then close and reopen the menu. Check the `.yml` extension, look for tabs in the indentation and make sure the file is outside any subfolder. To undo an edit, move the new file out of `menus/` or restore the original, then run `/menu reload`.

### A button disappeared from the menu?

Search the log for the file and button names. Look for `Skipping button` or `跳过`. Check the item, price and position. Give each chest button a different slot. See [examples of common mistakes](#checking-menu-files-before-an-upgrade).

### A paid button says it is not available?

If you see “This button is not available right now. You were not charged.”, check the command named in the console. Verify that its plugin loaded, the spelling and case match and there's no leading `/`.

### How to set up permissions?

Grant [base access](#letting-ordinary-players-open-menus), then any permissions required by the menu and button. The VIP example uses a custom `server.vip` permission. Grant it only to the intended players or groups. Reserve reload access for administrators.

### Menu size error?

Use 9, 18, 27, 36, 45 or 54 for the chest `size`. A nine-slot chest takes positions 0 through 8. A size of 10 prevents loading. A quoted `"9"` falls back to 27 slots.

### What Material names should I use for buttons?

Find the item in the [full Paper Material list](https://jd.papermc.io/paper/26.3/org/bukkit/Material.html). Use names such as `BREAD`, `OAK_DOOR` and `ENDER_EYE`. Misspellings and blocks that cannot go in an inventory cause UltiMenu to skip the button.

### Economy costs not working?

Check [Vault and the economy plugin](#soft-dependencies), the player's balance and that `price` is a positive number without quotes. A price in `lore` only changes the description.

### Sub-menu not opening?

Check that the target of `open-menu` appears in `/menu list`, then check access to that menu. For example, `open-menu: desk` needs `desk.yml`.

## Upgrading

::: warning Upgrading from 4.0.1 or earlier: check every .yml file in menus/ first
- **Commands that never ran will start to run.** 4.0.1 and earlier ignored `player-commands` or `console-commands` written as one line of text instead of a list. Now that command runs as soon as a player clicks the button, and `console-commands` run from the console. Delete the ones you do not want before you upgrade.
- **Some buttons will disappear from the menu, free ones included.** If `price` is not a plain number, or the commands are written in a form that cannot be read, the whole button is skipped.
- **A paid button may refuse clicks.** If the server does not have one of its commands, the click is refused: nothing is charged and no command runs.

How to check: [Checking menu files before an upgrade](#checking-menu-files-before-an-upgrade).
:::

Coming from UltiTools 6.x, read [Upgrading to 7.x](/en/guide/upgrade) first. Keep a backup of your existing settings and menus. Before upgrading, check the points for your previous version:

- **From 3.0.0 or earlier**: the `position` of a button must be a whole number without quotes. Before, `11.0` was rounded down and `"11"` put the button in slot 0; now both skip the button with a warning
- **From 2.x or earlier**: custom texts in the old `lang/` files are no longer read, see [Custom messages](#custom-messages)
- **From 1.0.0**: every way of opening a menu requires `ultikits.menu.use`, including bound items. For players without it, right-clicking a bound item is blocked; see [Letting ordinary players open menus](#letting-ordinary-players-open-menus)
- **If a menu file still has a top-level `command: servermenu`**: it never had an effect and causes a warning at every load. Just delete it. To give a menu its own command, use `open-command`

1. Stop the server and back up the whole `plugins/UltiTools/` directory
2. Move the JARs you are replacing out of the plugin folders. Keep them and put the new JARs in the corresponding folders
3. Start the server and look for menu warnings in the console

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

On Linux and macOS, run these searches from the server folder. The first finds prices and commands on the same line as their key. The second flags possible quoting problems in lists, including descriptions. Review the matches by hand. Neither search validates YAML.

```bash
grep -nE '^ *(price|player-commands|console-commands): *[^[:space:]]' plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/*.yml
grep -nE "^ *- *[^ \"'#].*:([[:space:]]|$)" plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/*.yml
```

Neither command finds a command written on the line below the key without a `-`, and there is no warning after the upgrade. In every file, look at the line below each `player-commands:` and `console-commands:`.

After starting, check the log for the filenames and `Skipping button`. Fix any errors, run `/menu reload` and reopen each menu. On a test server, try each paid button as an ordinary player. Check permissions, the result and the change in balance. A clean log alone cannot confirm delivery.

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
