---
wide: true
title: Module Documentation
description: UltiTools uses a modular architecture where all features are provided as independent modules. Install only what you need.
---

# Browse modules {#module-documentation}

Choose from 15 modules. Check the minimum UltiTools version on each module page before installing. The highest minimum is currently 7.15.0.

## Module List

| Module | Description | Install name | Download |
|--------|-------------|--------------|----------|
| [UltiEssentials](./ultiessentials) | Essentials (home, TPA, fly, heal, death penalty, etc.) | `UltiEssentials` | [Latest](https://github.com/UltiKits/UltiEssentials/releases/latest) |
| [UltiWorlds](./ultiworlds) | Multi-world management (create, teleport, settings, rules) | `UltiWorlds` | [Latest](https://github.com/UltiKits/UltiWorlds/releases/latest) |
| [UltiLogin](./ultilogin) | Authentication (command/GUI login, email password recovery) | `UltiLogin` | [Latest](https://github.com/UltiKits/UltiLogin/releases/latest) |
| [UltiChat](./ultichat) | Smart chat (auto-reply, formatting, channels, anti-spam) | `UltiChat` | [Latest](https://github.com/UltiKits/UltiChat/releases/latest) |
| [UltiMenu](./ultimenu) | Custom menus (YAML GUI config, item binding, sub-menus) | `UltiMenu` | [Latest](https://github.com/UltiKits/UltiMenu/releases/latest) |
| [UltiKits](./ultikits) | Kit system (GUI claim, economy, cooldowns, permissions) | `ultikits.kits` | [Latest](https://github.com/UltiKits/UltiKits/releases/latest) |
| [UltiMail](./ultimail) | In-game mail (send items/messages, GUI interface) | `UltiMail` | [Latest](https://github.com/UltiKits/UltiMail/releases/latest) |
| [UltiBackup](./ultibackup) | Inventory backup (auto/manual backup, one-click restore) | `UltiBackup` | [Latest](https://github.com/UltiKits/UltiBackup/releases/latest) |
| [UltiRemoteBag](./ultiremotebag) | Remote storage (each player has their own storage pages that open anywhere; admins can view and edit them) | `UltiRemoteBag` | [Latest](https://github.com/UltiKits/UltiRemoteBag/releases/latest) |
| [UltiSideBar](./ultisidebar) | Sidebar (scoreboard display, PlaceholderAPI support) | `UltiSideBar` | [Latest](https://github.com/UltiKits/UltiSideBar/releases/latest) |
| [UltiSocial](./ultisocial) | Friends system (add/remove friends, teleport to friends) | `UltiSocial` | [Latest](https://github.com/UltiKits/UltiSocial/releases/latest) |
| [UltiTrade](./ultitrade) | Player trade (GUI trade interface, confirmation system) | `UltiTrade` | [Latest](https://github.com/UltiKits/UltiTrade/releases/latest) |
| [UltiCleaner](./ulticleaner) | Auto cleaner (timed/smart cleanup, TPS adaptive) | `UltiCleaner` | [Latest](https://github.com/UltiKits/UltiCleaner/releases/latest) |
| [UltiRecipe](./ultirecipe) | Custom recipes (YAML-configured crafting recipes) | `UltiRecipe` | [Latest](https://github.com/UltiKits/UltiRecipe/releases/latest) |
| [UltiEconomy](./ultieconomy) | Economy system (Vault dual-wallet, bank interest, wealth leaderboard) | `UltiEconomy` | [Latest](https://github.com/UltiKits/UltiEconomy/releases/latest) |

- The **install name** is for `/upm install` and `/upm versions`. Upper and lower case do not matter.
- The **runtime name** is the one shown by `/ul list`. It is used by `/ul reload`, `/upm update`, the configuration folder and the SQLite database file. Since 7.10.1, `/upm update` also accepts the install name and ignores case if there’s no exact match.

Four modules have a runtime name that differs from the install name: UltiChat is `UltiTools-Chat`, UltiEconomy is `UltiTools-Economy`, UltiKits is `UltiTools-Kits`, and UltiMenu is `UltiTools-Menu`. For the other modules the two names are the same.

To view or edit the inventory and ender chest a player carries, use `/invsee` and `/endersee` from UltiEssentials, not UltiRemoteBag.

UltiBackup puts a player's inventory back to an earlier state. UltiRemoteBag gives players extra storage that they can open anywhere.

UltiBot is discontinued. It gets no more updates and is no longer offered for download. If your server still has it, see the [discontinuation notice](./ultibot).

## Installation

**Method 1: Install via UPM (Recommended)**

```
/upm install install-name
```

For UltiKits, for example, run `/upm install ultikits.kits`. UPM picks the newest version that your UltiTools can run.

**Method 2: Manual Installation**

1. Download the module JAR file using the download link under the module name
2. Place it in the `plugins/UltiTools/plugins/` directory
3. Restart the server

A module that needs a newer UltiTools than the one you installed is refused, and the console says why. Update UltiTools first; see the [upgrade guide](/en/guide/upgrade).

:::tip
Newly installed modules require a server restart to take effect. `/ul reload` only reloads configuration files. See [Module Management](/en/guide/essentials/module) for the install, update and uninstall commands.
:::
