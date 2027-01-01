---
footer: false
---

# Quick Start

This guide will help you install and configure UltiTools in 5 minutes.

## Prerequisites

- [Paper 26.3 build 258](https://fill-data.papermc.io/v1/objects/c5df5fb9f6155e48380c67c6e2b2dc2581b7db1a4b665d2c3818057b7efb6692/paper-26.3-258.jar) and Java 25. The latest UltiTools release targets this exact combination; check it against the release notes when you download. The main Paper download page offers newer builds; do not use those instead.
- Internet access for the first start: Paper downloads five libraries that UltiTools uses.
- Plain Spigot is unsupported. For older Paper and Java versions, see [Compatibility](/en/guide/compatibility).

Need a server? Follow the [Paper setup guide](/en/guide/paper-server).

::: tip Optional Dependencies
- [Vault](https://www.spigotmc.org/resources/vault.34315/) — Economy API. UltiEconomy does not load without it; UltiKits needs it only for paid kits
- [PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/) — Placeholder variables. Use 2.12.3 or later; older versions do not load on Paper 26.3. UltiSideBar still runs without it but does not resolve its placeholders
- [LuckPerms](https://luckperms.net/) — Permission management (recommended)
:::

## Installation

### 1. Download UltiTools

Open the [latest release](https://github.com/UltiKits/UltiTools-Reborn/releases/latest) and download `UltiTools-API-<version>.jar` from its Assets.

The same page has JARs with `-sources` or `-javadoc` in the name, or a name that starts with `ultitools-testkit-`. Those are for developers and are not plugins. Do not download them.

If you already have an older version installed, follow the [upgrade guide](/en/guide/upgrade) instead.

### 2. Install the Plugin

1. Stop your server
2. Place `UltiTools-API-<version>.jar` in the server's `plugins/` folder
3. Start the server

If the console only shows `Error resolving libraries`, the libraries were not downloaded. Check your network and start the server again.

On a clean first start with no modules, look for `plugins/UltiTools/config.yml` and the empty `plugins/UltiTools/plugins/` directory. With SQLite selected, a module that uses SQLite stores its data in `plugins/UltiTools/sqliteDB/<module-name>.db` once it opens the database. The module name here is the one shown by `/ul list`, for example `UltiTools-Chat` for UltiChat. See [Directory Structure](/en/guide/essentials/directory-structure) for when other paths appear.

### 3. Install Modules

**Method 1: Using UPM (Recommended)**

On UltiTools 7.18.0 or later, run `/upm` in game as an operator to open the module market. Search for UltiEssentials, open its page and wait a second. Click Install with the version number. The panel resource pack is optional.

In the console or on older versions of UltiTools, use this command to install UltiEssentials.

```
/upm install UltiEssentials
```

Both methods select the latest compatible version by default. Run `/upm pending` in chat or the console to check that the installation is queued, then restart the server.

The install name of UltiKits is `ultikits.kits`. For every other module it is the module name; see the [module overview](/en/module/).

**Method 2: Manual Installation**

Download the latest JAR from the module's releases page, linked in the [module overview](/en/module/), place it in `plugins/UltiTools/plugins/`, and restart the server. Minimum UltiTools versions vary by module. Check each module’s page before installing. The highest minimum is currently 7.15.0. A module that needs a newer UltiTools than the one you installed is refused.

After the restart, run `/ul list` to check that the module loaded. When it did, you see its name and version. For example, with only UltiEssentials installed (your version may be newer):

```
UltiEssentials 4.0.2
```

### 4. Basic Configuration

Edit `plugins/UltiTools/config.yml`:

```yaml
# Storage backend: json, sqlite, mysql
datasource:
  type: "sqlite"

# Language: auto follows each player's client; zh or en sets one language for everyone
language: "auto"

# Language of the console, and of players whose language has no translation
fallback-language: "en"
```

Run `/ul reload` to apply a language change. After changing `datasource.type`, restart the server to apply the storage change. Switching storage backends does not automatically migrate existing data.

If you choose MySQL, also set `mysql.enable: true` and follow the [database guide](/en/guide/essentials/database) to configure a working connection.

::: warning After switching to MySQL, check before you open the server
After the restart, find the “Data Storage Method” line in the console and make sure that it says `mysql`.

If UltiTools cannot reach MySQL, or `mysql.enable: true` is missing, it refuses to start. The console then shows an “UltiTools did not start” error with the reason. The server is still running, but no module works, and that includes login protection. Do not let players in until you have followed the steps in [Troubleshooting](/en/guide/essentials/troubleshoot#database-connection-failed): fix the cause, restart the server and check the modules. 7.9.0 and earlier use local JSON storage and keep running instead; there, if the line does not say `mysql`, stop the server before you repair the connection.
:::

## Common Commands

| Command | Description |
|---------|-------------|
| `/ul list` | List loaded modules and their versions |
| `/ul reload` | Reload all configuration files |
| `/ul reload <name>` | Reload one module's config; use the name shown by `/ul list` |
| `/upm`, `/upm list` | Open the in-game market on 7.18.0 or later. In the console or on older versions, use `/upm list` for a text list |
| `/upm list 1` | Show the first page as text, 10 modules per page. Use `/upm list 2` for the second page |
| `/upm install <install name>` | Install a module at the next restart |
| `/upm pending` | Show changes waiting for a restart and the result of the last start |
| `/upm update all` | Update all modules at the next restart. Read the [upgrade guide](/en/guide/upgrade) first |

::: warning Note
`/ul list` shows UltiChat, UltiEconomy, UltiKits and UltiMenu as `UltiTools-Chat`, `UltiTools-Economy`, `UltiTools-Kits` and `UltiTools-Menu`. Use `/ul reload UltiTools-Chat`; `/ul reload UltiChat` finds no module.

All commands above require OP permission. `/ul reload` only reloads configuration files — installing new modules or updating JARs requires a server restart.
:::

## Next Steps

- [Directory Structure](/en/guide/essentials/directory-structure) — Understand UltiTools' file layout
- [Module Management](/en/guide/essentials/module) — Learn about the UPM package manager
- [Configuration](/en/guide/essentials/config) — Explore configuration options
- [Browse Modules](/en/module/) — View all available modules
