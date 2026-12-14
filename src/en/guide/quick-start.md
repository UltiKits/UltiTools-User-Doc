---
footer: false
---

# Quick Start

This guide will help you install and configure UltiTools in 5 minutes.

## Prerequisites

- [Paper 26.3 build 258](https://papermc.io/downloads/paper) and Java 25. UltiTools 7.7.1 targets this exact combination.
- Plain Spigot is unsupported. For older Paper and Java versions, see [Compatibility](/en/guide/compatibility).

Need a server? Follow the [Paper setup guide](/en/guide/paper-server).

::: tip Optional Dependencies
- [Vault](https://www.spigotmc.org/resources/vault.34315/) — Economy and permissions API (required by UltiEconomy, UltiKits, etc.)
- [PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/) — Placeholder variables (required by UltiSideBar, etc.)
- [LuckPerms](https://luckperms.net/) — Permission management (recommended)
:::

## Installation

### 1. Download UltiTools

Download the UltiTools JAR from the [7.7.1 release](https://github.com/UltiKits/UltiTools-Reborn/releases/tag/v7.7.1).

### 2. Install the Plugin

1. Stop your server
2. Place `UltiTools-x.x.x.jar` in the server's `plugins/` folder
3. Start the server

On a clean first start with UltiTools 7.7.1 and no modules, look for `plugins/UltiTools/config.yml` and the empty `plugins/UltiTools/plugins/` directory. With SQLite selected, a module that uses SQLite stores its data in `plugins/UltiTools/sqliteDB/<module-name>.db` once it opens the database. See [Directory Structure](/en/guide/essentials/directory-structure) for when other paths appear.

### 3. Install Modules

UltiTools core is just a framework — you need to install modules for actual features.

**Method 1: Using UPM (Recommended)**

Run in the server console or in-game (requires OP):

```
/upm install UltiEssentials
```

Restart the server after installation.

**Method 2: Manual Installation**

Download module JAR files from [UltiCloud](https://panel.ultikits.com), place them in `plugins/UltiTools/plugins/`, and restart the server.

### 4. Basic Configuration

Edit `plugins/UltiTools/config.yml`:

```yaml
# Storage backend: json, sqlite, mysql
datasource:
  type: "sqlite"

# Language: zh for Chinese, en for English
language: "en"
```

Run `/ul reload` to apply a language change. After changing `datasource.type`, restart the server to apply the storage change. Switching storage backends does not automatically migrate existing data.

If you choose MySQL, also set `mysql.enable: true` and follow the [database guide](/en/guide/essentials/database) to configure a working connection.

## Common Commands

| Command | Description |
|---------|-------------|
| `/ul list` | List installed modules |
| `/ul reload` | Reload all configuration files |
| `/ul reload <module>` | Reload a specific module's config |
| `/upm list` | List available modules |
| `/upm install <module>` | Install a module |
| `/upm update all` | Update all modules |

::: warning Note
All commands above require OP permission. `/ul reload` only reloads configuration files — installing new modules or updating JARs requires a server restart.
:::

## Next Steps

- [Directory Structure](/en/guide/essentials/directory-structure) — Understand UltiTools' file layout
- [Module Management](/en/guide/essentials/module) — Learn about the UPM package manager
- [Configuration](/en/guide/essentials/config) — Explore configuration options
- [Browse Modules](/en/module/) — View all available modules
