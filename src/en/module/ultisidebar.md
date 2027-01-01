# UltiSideBar - Customizable Sidebar Scoreboard

UltiSideBar is an UltiTools module that displays a customizable dynamic information panel on the right side of the player's screen.

<div class="module-gallery">

![The Starlight Survival sidebar shows Global chat, $650 in cash, 350 in the bank and 1,000 in total](/images/modules/gallery/ultisidebar-1-wallet-en.webp "The sidebar uses PlaceholderAPI to show the current channel and wallet balances.")

</div>

::: warning Upgrading from an older version?
Read [Upgrading](#upgrading) first. Stop the server and make a backup before you upgrade.
:::

## Feature Overview

UltiSideBar provides a fully configurable scoreboard sidebar. You can customize the title and every line of content, with support for Minecraft color codes and PlaceholderAPI placeholders for real-time dynamic data. The sidebar refreshes automatically at your configured interval, displaying live information such as online player count, player balance, server time, and more.

Players with permission can toggle their own sidebar on or off (only OPs have it by default, see [Permissions](#permissions)), and their choice is automatically saved to the database so it persists across sessions. You can also blacklist specific worlds (such as minigame worlds) where the sidebar will automatically hide and reappear when the player leaves.

Configuration changes can be applied instantly with `/sidebar reload` -- no server restart required.

## Installation

### Prerequisites

- **UltiTools** 7.8.0 or later; download the latest version from the [UltiTools releases page](https://github.com/UltiKits/UltiTools-Reborn/releases/latest). See [Compatibility](/en/guide/compatibility) for the server and Java requirements
- **PlaceholderAPI** 2.12.3 or later (optional but strongly recommended; placeholders will not work without it). 2.11.6 does not load on Paper 26.3

### Method 1: Install via UPM

Run this command in the server console or in-game:

```
/upm install UltiSideBar
```

The installation completes at the next restart.

### Method 2: Manual Installation

1. Download the latest JAR from the [UltiSideBar releases page](https://github.com/UltiKits/UltiSideBar/releases/latest)
2. Place the JAR file in the `plugins/UltiTools/plugins/` directory
3. Restart the server
4. Edit the configuration file at `plugins/UltiTools/pluginConfig/UltiSideBar/config/sidebar.yml`
5. Run `/sidebar reload` to apply changes

### Install the placeholder expansions

The built-in rows use three PlaceholderAPI expansions. After installing PlaceholderAPI and restarting, run in the console:

```
/papi ecloud download Player
/papi ecloud download Server
/papi ecloud download Vault
/papi reload
```

The balance row also needs Vault and an economy plugin.

## Quick Start

After installation, the sidebar appears automatically for all online players with its built-in content, and each player sees the title and rows in their own language. To customize it, open `plugins/UltiTools/pluginConfig/UltiSideBar/config/sidebar.yml` and fill in the title and content lines:

```yaml
# Enable the sidebar
enabled: true

# Sidebar title (supports color codes and PlaceholderAPI placeholders)
title: "&6&lStar Survival"

# Refresh interval (unit: ticks, 20 ticks = 1 second)
update-interval: 20

# Sidebar content lines (supports PlaceholderAPI placeholders)
lines:
  - "&7Welcome, &f%player_name%"
  - ""
  - "&eOnline: &f%server_online%/%server_max_players%"
  - "&eWorld: &f%player_world%"
  - ""
  - "&eBalance: &f%vault_eco_balance_formatted%"
  - "&ePing: &f%player_ping%ms"
  - ""
  - "&7Time now"
  - "&f%server_time_HH:mm:ss%"
  - ""
  - "&6play.starsurv.com"

# Worlds where the sidebar is disabled
world-blacklist:
  - "world_event"

# Whether the sidebar is enabled by default for new players
default-enabled: true
```

Save the file and run `/sidebar reload`. All online players' sidebars will update immediately. The title and lines you enter are shown to every player as written and no longer follow the player's language.

## Commands

| Command | Description | Permission | Executor |
|---------|-------------|------------|----------|
| `/sidebar` | Show help information | `ultisidebar.toggle` | Player / Console |
| `/sidebar help` | Same as `/sidebar` | `ultisidebar.toggle` | Player / Console |
| `/sidebar toggle` | Toggle sidebar display | `ultisidebar.toggle` | Player only |
| `/sidebar on` | Enable sidebar | `ultisidebar.toggle` | Player only |
| `/sidebar off` | Disable sidebar | `ultisidebar.toggle` | Player only |
| `/sidebar reload` | Reload configuration | `ultisidebar.toggle` and `ultisidebar.admin` | Player / Console |

Command alias: `/sb` (e.g., `/sb toggle` is equivalent to `/sidebar toggle`). The reload line in the help is shown only to those with `ultisidebar.admin`. The console cannot run toggle, on or off and gets an unknown command reply.

- While the sidebar is switched off globally (`enabled: false`), on replies `Sidebars are disabled server-wide.` and the choice is not saved.
- While it is switched off globally, the result of toggle depends on the player's current choice. If that is on (also when the player never chose and `default-enabled` is `true`), it is saved as off, and the player will not see the sidebar after you switch it on globally again. If it is off, toggle does the same as on.
- In a blacklisted world, on replies `Your sidebar is enabled but hidden in this world.` and the choice is saved.

### Permissions

| Permission | Description | Default |
|------------|-------------|---------|
| `ultisidebar.toggle` | Use the `/sidebar` command and toggle your own sidebar | OP (grant to players) |
| `ultisidebar.admin` | Reload the configuration; `ultisidebar.toggle` is needed as well | OP |

The automatic display checks no permission. Players without `ultisidebar.toggle` also see the sidebar, but they cannot turn it off themselves.

## Configuration

Configuration file location: `plugins/UltiTools/pluginConfig/UltiSideBar/config/sidebar.yml`

A newly generated file looks like this:

```yaml
enabled: true
title: null
update-interval: 20
lines: null
world-blacklist:
  - "world_event"
default-enabled: true
```

| Key | Default | Accepted values | Description |
|---|---|---|---|
| `enabled` | `true` | `true` / `false` | `false` hides the sidebar from all players |
| `title` | `null` | Up to 32 characters | Title with `&` color codes and placeholders; `null`, `''` or nothing after the colon means the built-in title |
| `update-interval` | `20` | 1–1200 | Refresh interval in ticks, 20 ticks = 1 second |
| `lines` | `null` | 1–15 lines | Rows with `&` color codes and placeholders, `""` is a blank row; `null` means the built-in rows |
| `world-blacklist` | `world_event` | List of world names | Hides the sidebar in these worlds and shows it again afterwards. Must match the server's world name exactly, including case |
| `default-enabled` | `true` | `true` / `false` | Whether players who have not made a choice see the sidebar |

::: danger These values stop the module from starting
With any of the following at startup, the whole module is not loaded and the console names the setting:

- `title` is only spaces, or longer than 32 characters
- `lines` has more than 15 rows
- `update-interval` is below 1 or above 1200

Fix the file and restart. If you introduce the mistake while the server is running and reload, the module keeps the old values and `/sidebar reload` shows the reason; fix it and reload again, no restart needed.
:::

### Language of the title and rows

- `title` or `lines` is `null`, missing, or identical to a factory text, or `title` is an empty string `''`: the built-in text is shown. With `language: auto` in UltiTools, each player sees it in their own language.
- `lines: []` or a value that is not a list also shows the built-in rows, with a console warning. Do not use an empty list to switch the sidebar off; use `enabled: false`.
- You entered your own content: all players see the same text.

A complete custom configuration:

```yaml
# Whether the sidebar feature is enabled
# Set to false to completely disable the sidebar for all players
enabled: true

# Sidebar title
# Supports & color codes and PlaceholderAPI placeholders
# Length limit: up to 32 characters; empty means the built-in title
title: "&6&lStar Survival"

# Content refresh interval (unit: ticks, 20 ticks = 1 second)
# Range: 1-1200 (minimum 0.05 seconds, maximum 60 seconds)
# Recommended: 20 (refresh once per second)
# Increase this value to reduce performance overhead if content does not need frequent updates
update-interval: 20

# Sidebar content lines
# Each line supports & color codes and PlaceholderAPI placeholders
# An empty string "" creates a blank line
# Line limit: 1-15 lines
lines:
  - "&7Welcome, &f%player_name%"        # Greeting with the player name
  - ""                                  # Blank row
  - "&eOnline: &f%server_online%/%server_max_players%"  # Online / maximum players
  - "&eWorld: &f%player_world%"         # Current world name
  - ""                                  # Blank row
  - "&eBalance: &f%vault_eco_balance_formatted%"  # Vault economy balance
  - "&ePing: &f%player_ping%ms"         # Player latency
  - ""                                  # Blank row
  - "&7Time now"                        # Static text
  - "&f%server_time_HH:mm:ss%"          # Current server time
  - ""                                  # Blank row
  - "&6play.starsurv.com"              # Server address

# Worlds where the sidebar is disabled
# When a player enters a blacklisted world, the sidebar automatically hides
# When they leave, it automatically reappears
world-blacklist:
  - "world_event"

# Whether players who have not made a choice see the sidebar
# true: they see the sidebar automatically
# false: they must run /sidebar on to see it (needs the ultisidebar.toggle permission)
default-enabled: true
```

### Customizing the built-in text

To change the built-in title, rows or command replies and still keep one version per language, leave `sidebar.yml` alone and use the message files:

1. Edit `plugins/UltiTools/pluginConfig/UltiSideBar/messages/en.yml` (`zh.yml` for Chinese) and write only the keys you change:

   ```yaml
   sidebar.layout.title: "<gold><bold>Star Survival"
   sidebar.layout.address: "<gold>play.starsurv.com"
   ```

2. Run `/ul reload UltiSideBar`.

The keys of the built-in content are `sidebar.layout.` followed by `title`, `welcome`, `online`, `world`, `balance`, `ping`, `time_label`, `time` or `address`. Colors here are MiniMessage tags, not `&` codes. The detailed steps are in [Custom language](/en/guide/essentials/language).

### Length of a row

A row holds at most 40 characters including color codes, and each `&#RRGGBB` color takes 14 of them. Anything beyond that is not shown.

### Color Code Reference

Use `&` followed by a color character to set colors:

| Code | Color | Code | Color | Code | Style |
|------|-------|------|-------|------|-------|
| `&0` | Black | `&8` | Dark Gray | `&l` | Bold |
| `&1` | Dark Blue | `&9` | Blue | `&m` | Strikethrough |
| `&2` | Dark Green | `&a` | Green | `&n` | Underline |
| `&3` | Dark Aqua | `&b` | Aqua | `&o` | Italic |
| `&4` | Dark Red | `&c` | Red | `&k` | Obfuscated (keeps changing) |
| `&5` | Purple | `&d` | Pink | `&r` | Reset |
| `&6` | Gold | `&e` | Yellow | | |
| `&7` | Gray | `&f` | White | | |

You can also write any color as `&#RRGGBB`, for example `&#FF8800`. Put the color before the style: `&6&l` is bold gold, while `&l&6` loses the bold.

### Common PlaceholderAPI Placeholders

| Placeholder | Description |
|-------------|-------------|
| `%player_name%` | Player name |
| `%player_ping%` | Player latency (ms) |
| `%player_health%` | Player health |
| `%player_food_level%` | Player hunger level |
| `%server_online%` | Online player count |
| `%server_max_players%` | Maximum player count |
| `%server_tps%` | Server TPS, three numbers at once (1, 5 and 15 minutes) |
| `%server_tps_1%` | TPS of the last minute, a single number |
| `%player_world%` | Current world name |
| `%vault_eco_balance%` | Player balance, exact number |
| `%vault_eco_balance_formatted%` | Shortened balance (e.g. 1.2k) without a currency symbol or the full decimals |
| `%server_time_HH:mm:ss%` | Server time |

For more placeholders, see the [PlaceholderAPI Wiki](https://github.com/PlaceholderAPI/PlaceholderAPI/wiki/Placeholders). Placeholders need PlaceholderAPI and the matching expansion, see [Install the placeholder expansions](#install-the-placeholder-expansions).

## Usage Tutorials

### Scenario 1: Setting Up a Clean Information Bar

If you want a simple sidebar showing the server name, online count, and server IP:

```yaml
enabled: true
title: "&b&lStar Survival"
update-interval: 40
lines:
  - "&fWelcome to Star Survival!"
  - ""
  - "&eOnline: &a%server_online% &7/ &f%server_max_players%"
  - ""
  - "&dplay.starsurv.com"
default-enabled: true
world-blacklist: []
```

`update-interval: 40` means refresh every 2 seconds -- no need to refresh more often for simple content.

### Scenario 2: Hiding the Sidebar in Minigame Worlds

If your server has minigame worlds (such as `minigames`, `bedwars`) that have their own scoreboards, this sidebar yields to their private boards. To avoid showing it there altogether, blacklist those worlds:

```yaml
world-blacklist:
  - "minigames"
  - "bedwars"
  - "world_event"
```

When players return to normal worlds, the sidebar automatically reappears.

### Scenario 3: Letting Players Toggle the Sidebar

Some players prefer not to have the sidebar on screen. Give players the toggle permission first, because only OPs have it by default:

```
/lp group default permission set ultisidebar.toggle true
```

Players can then run `/sidebar off` at any time to disable it, and the setting persists across sessions. To re-enable it, they can run `/sidebar on`.

If you want players to start without the sidebar (opt-in instead of opt-out), set `default-enabled` to `false`, and give players the same permission:

```yaml
default-enabled: false
```

It only affects players without a saved choice. If your server was upgraded from 3.0.0 or earlier, see [Upgrading](#upgrading).

### Scenario 4: Displaying Multiple Economy Stats

If your server has Vault and an economy plugin installed, you can display detailed financial information:

```yaml
lines:
  - "&6&lEconomy"
  - "&eBalance: &f%vault_eco_balance_formatted%"
  - "&ePoints: &f%playerpoints_points%"
  - ""
  - "&6&lPlayer Info"
  - "&ePing: &f%player_ping%ms"
  - "&ePlay Time: &f%statistic_hours_played%h"
```

Note: `%playerpoints_points%` requires the PlayerPoints plugin and its corresponding PAPI expansion.

## FAQ

### 1. What if the plugin doesn't work after installation?

Check the following:
- Is your UltiTools version 7.8.0 or later?
- Is the JAR file placed in `plugins/UltiTools/plugins/` (not the `plugins/` root directory)?
- Did you restart the server? (First installation requires a restart; `/ul reload` cannot load new JARs.)
- Check the server console for error messages. A title that is too long or only spaces, too many rows or an interval out of range stops the module from loading, see [Configuration](#configuration).

### 2. Config changes not taking effect?

After saving the configuration file, you must run `/sidebar reload` for changes to apply. If the reply gives an error reason, the new value was not accepted and the old one is still in use. Also ensure the YAML format is correct -- indentation must use spaces, not tabs.

### 3. How to set up permissions?

UltiSideBar uses two permission nodes:
- `ultisidebar.toggle` -- needed for `/sidebar` and all its subcommands. OP only by default; grant it explicitly to players.
- `ultisidebar.admin` -- needed in addition to run `/sidebar reload`. OP only by default.

Use a permissions plugin like LuckPerms to manage these. For example, to grant toggle access to a VIP group:
```
/lp group vip permission set ultisidebar.toggle true
```

### 4. PlaceholderAPI placeholders show raw text (not replaced)?

- Confirm PlaceholderAPI 2.12.3 or later is installed
- Confirm the matching expansion is installed: `%player_…%` needs `Player`, `%server_…%` needs `Server`, `%vault_…%` needs `Vault`. For example, run `/papi ecloud download Vault` and then `/papi reload`
- If the placeholder comes from a third-party plugin (e.g., PlayerPoints), you need that plugin's PAPI expansion installed
- If the console shows `PlaceholderAPI not found! Variables will not work.` (`未找到 PlaceholderAPI！变量将无法使用。` when the console language is Chinese), PAPI is not installed or failed to load

### 5. The sidebar conflicts with another plugin's scoreboard?

Minecraft allows only one sidebar per player at a time. While another plugin (such as a minigame plugin) shows the player a private scoreboard, this module steps back and appears again once that one is closed; a sidebar on the main scoreboard (including one set with vanilla commands) is replaced by this module. Options:
- Add conflicting worlds to `world-blacklist`
- With UltiEssentials, keep only one sidebar: set `features.scoreboard.enabled` to `false` in UltiEssentials' `config/essentials.yml`, or set `enabled` to `false` in this module
- Have players with the `ultisidebar.toggle` permission run `/sidebar off`. It applies in all worlds, not only the current one

While the sidebar is on, name prefixes, team colors, the health below names and the scores in the player list stay visible. Other plugins should not write objectives or teams to this module's scoreboard, because they may be overwritten.

### 6. The sidebar is causing lag?

- Increase the `update-interval` value, e.g., `40` (2-second refresh) or `100` (5-second refresh)
- Reduce the number of `lines`
- Avoid computationally expensive PlaceholderAPI placeholders

## Data Storage

Player sidebar toggle preferences are automatically saved to the data source configured in UltiTools (JSON / SQLite / MySQL). No additional configuration is needed.

- Table name: `sidebar_preferences`
- Fields: `player_uuid` (player UUID), `enabled` (boolean)
- Only choices made by players are saved; the automatic display is not
- Each player's choice is read once when they join. After editing the database directly, the player has to rejoin, or run `/sidebar reload`
- With SQLite, a power cut or system crash can lose the last few choices. To write every save to disk at once, set `sqlite.synchronous` in `plugins/UltiTools/config.yml` to `FULL` and restart

## Upgrading

1. Stop the server and back up the server files and the database.
2. Update UltiTools first, then replace the old UltiSideBar JAR with the latest one and start the server. UltiTools 7.x refuses module JARs of version 2.0.0 and earlier.
3. Open `sidebar.yml` and check the points below.

- **Title and lines**: a title or complete line list that is identical to an old factory text now counts as built-in text and is shown in each player's language. Edited text is kept as it is and is the same for everyone.
- **Outdated placeholders**: if your edited lines still contain `%world_name%` or `%server_time_hh:mm:ss%` (from 1.0.0), change them by hand to `%player_world%` and `%server_time_HH:mm:ss%`. The module no longer changes your lines.
- **Custom language files**: when you come from UltiTools 6.x, texts in the old `lang/` files are no longer read. Enter them again as described in [Customizing the built-in text](#customizing-the-built-in-text). For the old 6.x key names see the [UltiSideBar key table](https://github.com/UltiKits/UltiSideBar/blob/master/docs/migration-6x-to-7x.md).
- **`default-enabled: false`**: 3.0.0 and earlier also stored the automatic display as the player's choice. After you change this setting to `false`, those players still see the sidebar until they turn it off. Since 4.0.0 the automatic display is not stored.

When you update through UPM, `/upm update` finds this module by its catalogue identity `ultisidebar`; reloading and uninstalling use the module name `UltiSideBar`. `/upm uninstall UltiSideBar` takes effect at the next restart, and the sidebar keeps working until then.

## Changelog

The full history is on the [UltiSideBar releases page](https://github.com/UltiKits/UltiSideBar/releases).

### v4.0.1 (2026-12-25)

- `title: ''` shows the built-in title, the same as `null` or nothing after the colon, and no longer stops the module from loading. The title can still have at most 32 characters, and a title of only spaces is still refused.
- The generated comment above `title` names all three forms; an old comment you have not edited is updated automatically.

Full notes: [4.0.1 release](https://github.com/UltiKits/UltiSideBar/releases/tag/v4.0.1).

### v4.0.0 (2026-12-23)

#### Changed

- Requires UltiTools 7.8.0 or later; an older framework refuses to load it. `sidebar.yml` needs no changes.
- The automatic display is no longer stored as the player's choice, so changing `default-enabled` works for players who never made one. Choices stored by earlier versions still count.
- A player's choice is read once when they join. After editing the database directly, rejoin or run `/sidebar reload`.
- When switching the sidebar on, `/sidebar on` and `/sidebar toggle` say when the sidebar is switched off server-wide or hidden in the current world.
- The sidebar appears about half a second after joining.
- SQLite uses the `NORMAL` write mode by default, so a power cut can lose the last few choices, see "Data Storage" above.

#### Fixed

- The health below names and the scores in the player list stay visible while the sidebar is on.
- After `/sidebar off` within half a second of joining, the sidebar no longer appears.
- A failed read of a player's choice logs a warning and is retried automatically, first after 5 seconds and later at intervals of up to 60 seconds.

### v3.0.0 (2026-12-06)

#### Changed

- Requires UltiTools 7.1.0 or later, Paper 26.3 and Java 25. Placeholders need PlaceholderAPI 2.12.3 or later.
- `title` and `lines` default to `null`. With `language: auto`, each player sees the built-in title and rows in their own language; a value you enter is the same for everyone.
- The module no longer rewrites the title and rows in `sidebar.yml` and no longer repairs old placeholders.
- `lang/` files are no longer read. Custom texts go into `messages/<locale>.yml`.
- `/sidebar toggle`, `on` and `off` from the console reply with unknown command.

### v2.0.0 (2026-10-21)

#### Changed

- This version requires UltiTools-API 6.3.0 or later and raises `api-version` in `plugin.yml` from
  `620` in the last release, 1.0.0, to `630`. Older frameworks refuse to load this module before its
  start-up logic runs. Restart the server to load a new module JAR; `/ul reload` does not load it
  (UltiKits/UltiTools-Reborn#544).

- `plugin.yml` now declares `identify-string: ultisidebar`, the key of this module's entry in the
  UltiCloud catalogue. The framework's update check and `/upm update` skip a module that does not
  declare it, so this module now takes part in both: a later published version carrying the same key
  is reported at startup and can be installed with `/upm update` (UltiKits/UltiTools-Reborn#474).

- `lines: []` (or `lines: ~`) in `config/sidebar.yml`, and a `lines` value that is not a list (`''`, a word, a map), now runs the
  shipped 12 lines. The
  sidebar runs on the shipped lines and the framework logs one WARNING naming `lines`, the value as written and that default.
  The file is left exactly as you wrote it. Earlier versions (UltiTools 6.2.x, UltiSideBar 1.0.0) reset `[]` to the default
  with a warning and, for `~`, wrote the default into the file. The sidebar shows the shipped lines in the server's language,
  like any built-in text, and the module adds no second WARNING ("the module's changes to 'lines' were not written") at
  start or `/ul reload`, and no report of unsaved changes when the server stops (UltiKits/UltiSideBar#36).

- A `lines` list of more than 15 entries now refuses the module at load, naming the field, the count and the bounds
  (`field 'lines' size 16 is out of bounds [1, 15]`), and the file is left as written. Earlier versions (UltiTools 6.2.x)
  reset an over-long list to the default with a warning (UltiKits/UltiSideBar#31).

- (Applies to 2.0.0 only; since 3.0.0 the file is no longer rewritten.) The sidebar's title and lines settings in `config/sidebar.yml` are written in the server's
  language when the module starts, and the file is what the sidebar shows (`title: '&6&lMy Server'`
  and English lines under `language: en`). A setting that is still built-in text — in any language,
  or a default an earlier version shipped — follows `language`: it is rewritten when the module starts
  or after `/ul reload`. An edited title and custom lines are kept, with one exception: even in an
  edited `lines` list, entries matching the complete old default `&e世界: &f%world_name%` or
  `&f%server_time_hh:mm:ss%` are still migrated to `&e世界: &f%player_world%` or
  `&f%server_time_HH:mm:ss%`, respectively, and the result is saved. Other lines are left unchanged
  by this migration. To keep a built-in text but stop it following
  `language`, change at least one character (UltiKits/UltiSideBar#24). The text written is this module's built-in text: edit these settings in `config/sidebar.yml`; an edit of
  the extracted language file does not change them (earlier versions never read them from the
  language file either).

- The console warnings for a missing PlaceholderAPI and for a `sidebar.yml` that cannot be saved now
  follow the `language` setting.

#### Fixed

- The comments above the keys of `config/sidebar.yml` now come from the module's language files: a
  server set to `language: en` writes English comments on a fresh install (earlier versions wrote
  Chinese-only comments in every language). The comments the framework wrote on these six keys, the Chinese
  ones earlier versions wrote included, switch to the server's language at the next start, and after you
  change `language` and run a bare `/ul reload`; values are untouched, and a comment you wrote yourself is kept as
  you wrote it (UltiKits/UltiTools-Reborn#611) (UltiKits/UltiSideBar#32).

- The sidebar now recovers when another plugin changes the scoreboard it shows: if another plugin
  unregisters the sidebar's objective, clears or takes its display slot, or resets its scores, the next
  refresh registers the objective again, puts it back in the slot and draws every line again. When the
  lines change, only the lines this module wrote earlier are reset; before, every entry of the board was
  reset on every objective, which also erased another plugin's below-name, player-list or sidebar scores
  on the same board (UltiKits/UltiSideBar#30).

- The sidebar now yields to another plugin's private scoreboard (such as UltiEssentials' scoreboard):
  that board stays on screen, and this sidebar appears once the player returns to the main scoreboard.
  A sidebar on the main scoreboard (including one set with vanilla commands) is still replaced, as in
  earlier versions. `/sidebar on`
  and `/sidebar toggle` now say when another scoreboard keeps the slot (the choice is still saved), and
  `/sidebar off` no longer removes another plugin's sidebar. When UltiEssentials' sidebar is also
  enabled, one console line says so after start-up (UltiKits/UltiSideBar#26).

- Name prefixes and other main-scoreboard teams (UltiEssentials name prefixes, vanilla `/team` teams,
  other plugins' teams) now show while the sidebar is on. The sidebar's own scoreboard now carries the
  server's main-scoreboard teams and follows their changes on every refresh; previously every player
  with the sidebar on saw no team prefix on anybody. A sidebar line that reads exactly like a team
  member's name keeps its own look rather than taking that team's prefix (UltiKits/UltiSideBar#27).

- Two sidebar lines that differ only after their 40th character now both show; previously the second
  one replaced the first (UltiKits/UltiSideBar#17).

- With `default-enabled: false`, reloading (`/sidebar reload`, `/ul reload UltiSideBar`) now keeps the
  sidebar of an online player who turned it on themselves; previously the reload removed it and did not
  bring it back. `default-enabled` now applies only to a player with no stored choice
  (UltiKits/UltiSideBar#20).

- Reloading this module (`/ul reload UltiSideBar` or `/sidebar reload`) now also refreshes its
  language catalogue, which the module's own reload override skipped; configuration is still
  reloaded exactly once, now by the framework instead of by the module. Unloading it with
  `/upm uninstall UltiSideBar` still runs the module's own sidebar shutdown first; afterwards the
  module's commands are now really removed and its listeners stop firing, where previously both
  stayed active until the server restarted (UltiKits/UltiSideBar#16).

### v1.0.0 (2026-02-18)

Initial release.

Added:
- Customizable sidebar title and multi-line content with color code support
- PlaceholderAPI placeholder support for real-time dynamic data
- Persistent player preferences (toggle state saved to database)
- Content caching for performance optimization (scoreboard only updated when content changes)
- World blacklist to automatically hide the sidebar in specific worlds
- Configurable refresh interval (1-1200 ticks)
- `/sidebar toggle/on/off` for player self-service control
- `/sidebar reload` for hot configuration reloading
- Automatic sidebar management on player join, quit, and world change events
- Bilingual support (Chinese and English)
