---
wide: true
title: Browse modules
description: Choose modules by task and check minimum UltiTools versions, plugin requirements and install names.
---

<script setup>
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# Browse modules {#module-documentation}

Choose from 15 modules after [installing UltiTools](/en/guide/quick-start). Each card lists the minimum version for the current release. Where no extra plugin is listed, the basic features only need UltiTools.

<ManualDiagram kind="choice" title="Which module helps me manage player items?" :items="[
  ['Inspect an inventory or ender chest', 'UltiEssentials'],
  ['Restore an earlier inventory', 'UltiBackup'],
  ['Give players extra storage', 'UltiRemoteBag']
]" />

With UltiEssentials, admins can inspect and edit another online player’s inventory or ender chest in game with `/invsee PlayerName` or `/endersee PlayerName`. To charge players, check [how Vault and economy plugins work together](/en/guide/compatibility#economy-plugins). For extra placeholders, use PlaceholderAPI 2.12.3 or later.

## Module List

| Module | Description | Install name | Download |
|--------|-------------|--------------|----------|
| [UltiEssentials](./ultiessentials) | Set homes, request teleports, fly, heal or set death penalties. Deducting money on death requires Vault and an economy plugin. Use PlaceholderAPI for extra placeholders. Requires UltiTools 7.15.0+. | `UltiEssentials` | [Latest](https://github.com/UltiKits/UltiEssentials/releases/latest) |
| [UltiWorlds](./ultiworlds) | Create worlds, travel between them and give each its own rules. Requires UltiTools 7.15.0+. | `UltiWorlds` | [Latest](https://github.com/UltiKits/UltiWorlds/releases/latest) |
| [UltiLogin](./ultilogin) | Offer registration and login by command or on screen. Set up framework email for password recovery. Avoid running two login plugins. Requires UltiTools 7.15.0+. | `UltiLogin` | [Latest](https://github.com/UltiKits/UltiLogin/releases/latest) |
| [UltiChat](./ultichat) | Format chat, set up channels and auto-replies, and limit spam. Use PlaceholderAPI for extra placeholders and DiscordSRV for Discord forwarding. Follow the module guide to avoid forwarding blocked messages. Requires UltiTools 7.8.0+. | `UltiChat` | [Latest](https://github.com/UltiKits/UltiChat/releases/latest) |
| [UltiMenu](./ultimenu) | Build menus, bind items and link submenus. Paid buttons need Vault and an economy plugin. Use PlaceholderAPI for extra placeholders. Requires UltiTools 7.15.0+. | `UltiMenu` | [Latest](https://github.com/UltiKits/UltiMenu/releases/latest) |
| [UltiKits](./ultikits) | Let players claim kits in a menu with cooldowns and permissions. Only paid kits need Vault and an economy plugin. Requires UltiTools 7.15.0+. | `ultikits.kits` | [Latest](https://github.com/UltiKits/UltiKits/releases/latest) |
| [UltiMail](./ultimail) | Send messages and item attachments in game without setting up external email. Requires UltiTools 7.15.0+. | `UltiMail` | [Latest](https://github.com/UltiKits/UltiMail/releases/latest) |
| [UltiBackup](./ultibackup) | Back up inventories automatically or by hand and restore an earlier copy on the same server. Requires UltiTools 7.15.0+. | `UltiBackup` | [Latest](https://github.com/UltiKits/UltiBackup/releases/latest) |
| [UltiRemoteBag](./ultiremotebag) | Give players extra storage pages that admins can inspect and edit. Paid pages need Vault and an economy plugin. Without a working economy, players can add pages for free. Requires UltiTools 7.15.0+. | `UltiRemoteBag` | [Latest](https://github.com/UltiKits/UltiRemoteBag/releases/latest) |
| [UltiSideBar](./ultisidebar) | Show server information in a sidebar. The default layout needs PlaceholderAPI and its Player, Server and Vault expansions. The balance line also needs the Vault plugin and an economy plugin. You can skip these dependencies for a text-only sidebar. Requires UltiTools 7.8.0+. | `UltiSideBar` | [Latest](https://github.com/UltiKits/UltiSideBar/releases/latest) |
| [UltiSocial](./ultisocial) | Let players add or remove friends and teleport to them. Requires UltiTools 7.15.0+. | `UltiSocial` | [Latest](https://github.com/UltiKits/UltiSocial/releases/latest) |
| [UltiTrade](./ultitrade) | Let two players confirm a trade on screen. Money trades need Vault and an economy plugin. Use PlaceholderAPI for trade statistics. Requires UltiTools 7.15.0+. | `UltiTrade` | [Latest](https://github.com/UltiKits/UltiTrade/releases/latest) |
| [UltiCleaner](./ulticleaner) | Clear dropped items on a schedule or adjust cleanup to server performance. Requires UltiTools 7.8.0+. | `UltiCleaner` | [Latest](https://github.com/UltiKits/UltiCleaner/releases/latest) |
| [UltiRecipe](./ultirecipe) | Define your own crafting recipes in YAML files. Requires UltiTools 7.8.0+. | `UltiRecipe` | [Latest](https://github.com/UltiKits/UltiRecipe/releases/latest) |
| [UltiEconomy](./ultieconomy) | Offer cash, deposits, interest and a wealth ranking. Requires Vault. Add PlaceholderAPI for balance placeholders. Requires UltiTools 7.8.0+. | `UltiEconomy` | [Latest](https://github.com/UltiKits/UltiEconomy/releases/latest) |

UltiBot is no longer maintained or distributed. See the [removal instructions](./ultibot) for older servers.

## Installation

### Install by command

1. As an operator (OP), run `/upm install InstallName` in game. For kits, use `/upm install ultikits.kits`. This selects the latest version compatible with your framework.
2. Wait for the reply and run `/upm pending`. Once the install request appears, restart the server. `/ul reload` only refreshes settings and messages.
3. Run `/ul list` to check the runtime name and version. For kits, look for `UltiTools-Kits`. If players can’t use the module, check its guide and [grant the permissions](/en/guide/essentials/permission) they need.

<div class="module-gallery">

![One UltiTools-Menu installation is waiting for a restart](/images/modules/gallery/quick-start-queue-en.webp "For example, after /upm install UltiMenu, look for UltiTools-Menu in /upm pending.")

![The queue is empty and the last line shows UltiTools-Menu 5.1.0](/images/modules/gallery/quick-loaded-en.webp "After restarting, run /upm pending for the result and /ul list for the loaded version. Yours may be newer.")

</div>

If a card doesn’t list a separate runtime name, use the install name for both. `/upm install` and `/upm versions` take the install name and ignore case. Use the runtime name for `/ul reload`, the configuration folder and the module’s SQLite file. Since 7.10.1, `/upm update` also accepts the install name. See [module management](/en/guide/essentials/module#names) for updates, removal and case matching.

### Install by hand

Check that there’s no pending install for this module. Open the card’s download link, check the release requirements and download the module JAR from Assets. Stop the server, put the file in `plugins/UltiTools/plugins/` and start the server again. Verify the result with `/ul list`.

If the module requires a newer UltiTools, it won’t load. Read the reason in the console and follow the [upgrade guide](/en/guide/upgrade) to back up and update the framework.
