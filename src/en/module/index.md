# Module Documentation

UltiTools uses a modular architecture where all features are provided as independent modules. Install only what you need.

## Module List

There are 15 official modules. All of them need UltiTools 7.8.0 or later.

- The **install name** is for `/upm install` and `/upm versions`. Upper and lower case do not matter.
- The **runtime name** is the one shown by `/ul list`. It is used by `/ul reload`, `/upm update`, the configuration folder and the SQLite database file. For `/upm update`, upper and lower case must match.

| Module | Description | Install name | Runtime name | Download |
|--------|-------------|--------------|--------------|----------|
| [UltiEssentials](./ultiessentials) | Essentials (home, TPA, fly, heal, death penalty, etc.) | `UltiEssentials` | `UltiEssentials` | [Latest](https://github.com/UltiKits/UltiEssentials/releases/latest) |
| [UltiWorlds](./ultiworlds) | Multi-world management (create, teleport, settings, rules) | `UltiWorlds` | `UltiWorlds` | [Latest](https://github.com/UltiKits/UltiWorlds/releases/latest) |
| [UltiLogin](./ultilogin) | Authentication (command/GUI login, email password recovery) | `UltiLogin` | `UltiLogin` | [Latest](https://github.com/UltiKits/UltiLogin/releases/latest) |
| [UltiChat](./ultichat) | Smart chat (auto-reply, formatting, channels, anti-spam) | `UltiChat` | `UltiTools-Chat` | [Latest](https://github.com/UltiKits/UltiChat/releases/latest) |
| [UltiMenu](./ultimenu) | Custom menus (YAML GUI config, item binding, sub-menus) | `UltiMenu` | `UltiTools-Menu` | [Latest](https://github.com/UltiKits/UltiMenu/releases/latest) |
| [UltiKits](./ultikits) | Kit system (GUI claim, economy, cooldowns, permissions) | `ultikits.kits` | `UltiTools-Kits` | [Latest](https://github.com/UltiKits/UltiKits/releases/latest) |
| [UltiMail](./ultimail) | In-game mail (send items/messages, GUI interface) | `UltiMail` | `UltiMail` | [Latest](https://github.com/UltiKits/UltiMail/releases/latest) |
| [UltiBackup](./ultibackup) | Inventory backup (auto/manual backup, one-click restore) | `UltiBackup` | `UltiBackup` | [Latest](https://github.com/UltiKits/UltiBackup/releases/latest) |
| [UltiRemoteBag](./ultiremotebag) | Remote storage (each player has their own storage pages that open anywhere; admins can view and edit them) | `UltiRemoteBag` | `UltiRemoteBag` | [Latest](https://github.com/UltiKits/UltiRemoteBag/releases/latest) |
| [UltiSideBar](./ultisidebar) | Sidebar (scoreboard display, PlaceholderAPI support) | `UltiSideBar` | `UltiSideBar` | [Latest](https://github.com/UltiKits/UltiSideBar/releases/latest) |
| [UltiSocial](./ultisocial) | Friends system (add/remove friends, teleport to friends) | `UltiSocial` | `UltiSocial` | [Latest](https://github.com/UltiKits/UltiSocial/releases/latest) |
| [UltiTrade](./ultitrade) | Player trade (GUI trade interface, confirmation system) | `UltiTrade` | `UltiTrade` | [Latest](https://github.com/UltiKits/UltiTrade/releases/latest) |
| [UltiCleaner](./ulticleaner) | Auto cleaner (timed/smart cleanup, TPS adaptive) | `UltiCleaner` | `UltiCleaner` | [Latest](https://github.com/UltiKits/UltiCleaner/releases/latest) |
| [UltiRecipe](./ultirecipe) | Custom recipes (YAML-configured crafting recipes) | `UltiRecipe` | `UltiRecipe` | [Latest](https://github.com/UltiKits/UltiRecipe/releases/latest) |
| [UltiEconomy](./ultieconomy) | Economy system (Vault dual-wallet, bank interest, wealth leaderboard) | `UltiEconomy` | `UltiTools-Economy` | [Latest](https://github.com/UltiKits/UltiEconomy/releases/latest) |

To view or edit the inventory and ender chest a player carries, use `/invsee` and `/endersee` from UltiEssentials, not UltiRemoteBag.

UltiBot is discontinued. It gets no more updates and is no longer offered for download. If your server still has it, see the [discontinuation notice](./ultibot).

## Installation

**Method 1: Install via UPM (Recommended)**

```
/upm install install-name
```

For UltiKits, for example, run `/upm install ultikits.kits`. UPM picks the newest version that your UltiTools can run.

**Method 2: Manual Installation**

1. Download the module JAR file from the link in the table above
2. Place it in the `plugins/UltiTools/plugins/` directory
3. Restart the server

A module that needs a newer UltiTools than the one you installed is refused, and the console says why. Update UltiTools first; see the [upgrade guide](/en/guide/upgrade).

:::tip
Newly installed modules require a server restart to take effect. `/ul reload` only reloads configuration files. See [Module Management](/en/guide/essentials/module) for the install, update and uninstall commands.
:::
