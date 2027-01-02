---
footer: false
---

<script setup>
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# Quick Start

Setting up your first server? Install UltiTools, then add a module for the feature you want. We'll use UltiMenu so you can try a four-button menu in game.

<ManualDiagram kind="steps" title="From an empty folder to a working menu" :items="[
  ['Set up Paper', 'Start it, then stop it'],
  ['Add UltiTools', 'Copy the JAR and start Paper'],
  ['Add UltiMenu', 'Queue it and restart'],
  ['Try it', 'Join and open the sample']
]" />

## Prerequisites

- Starting with an empty folder? Follow [Set up a Paper server](/en/guide/paper-server) to install Java 25 and **Paper 26.3 build 258**. Read the license on first start and continue only if you agree. Once you see `Done`, type `stop` in the console and wait for the server to shut down.
- Already have a server? Check both versions. UltiTools 7.18.0 supports this combination. The Paper download page may offer a newer build. Plain Spigot is unsupported. For an older UltiTools installation, see [Upgrading](/en/guide/upgrade).
- The first plugin start needs internet access. Join with Minecraft Java Edition 26.3. Run the commands that start with `/` in chat as a server operator (OP). Omit the slash in the server console.

## Installation

### 1. Download UltiTools

Under **Assets** on the [UltiTools 7.18.0 release page](https://github.com/UltiKits/UltiTools-Reborn/releases/tag/v7.18.0), download `UltiTools-API-7.18.0.jar`. Skip the developer files marked `sources`, `javadoc` or `testkit`.

### 2. Install the Plugin

1. With the server stopped, put the JAR in the server's `plugins/` folder. Keep its name and leave it packed.
2. Start the server. Paper downloads the libraries it needs. If you see `Error resolving libraries`, check the server's internet connection and restart after fixing it.
3. Type `version UltiTools` in the console. Look for `UltiTools version 7.18.0`, then check for `plugins/UltiTools/config.yml` and an empty `plugins/UltiTools/plugins/` folder.

Want English sample menus? **Before UltiMenu first loads**, set `fallback-language` to `"en"` in that file. The default, `"auto"`, can select Chinese on servers set to a Chinese time zone. Changing languages later leaves existing menus untouched.

### 3. Install Modules

1. Join and run `/upm install UltiMenu`. Wait for a reply, then run `/upm pending`. Look for an install request under the name **UltiTools-Menu**.
2. **Restart the entire server**. Rejoin and run `/upm pending` for the result. Run `/ul list` to confirm that `UltiTools-Menu` loaded with a version number.
3. In game, run `/menu example`. Hover over the book on the left and look for your player name in the greeting.

<div class="module-gallery">

![One install request for UltiTools-Menu awaits a restart](/images/modules/gallery/quick-start-queue-en.webp "Before the restart, /upm pending shows the queued installation.")

![The last start installed UltiTools-Menu, the queue is empty and the last line shows the module version](/images/modules/gallery/quick-loaded-en.webp "After the restart, /ul list shows the loaded module. Your version may be newer.")

![A chest menu titled with the player name has a book, a knowledge book, sugar and a book and quill in the middle row](/images/modules/gallery/quick-first-en.webp "If you see four buttons in the sample menu, you're ready to go.")

</div>

**No request in the queue?** Check the command's reply. You can also browse the module market with `/upm` in game. To [install UltiMenu manually](/en/module/ultimenu#method-2-manual-installation), first check that no installation is pending. Use just one method.

**Only operators can open the sample?** [Grant menu access to players](/en/module/ultimenu#letting-ordinary-players-open-menus).

### 4. Basic Configuration

For one server, start with the defaults. To change them, edit the existing keys in `plugins/UltiTools/config.yml`.

| Setting | Default | How to change it |
|---|---|---|
| `language` | `auto` follows each player's client | Set `zh` or `en` for everyone, then run `/ul reload` |
| `fallback-language` | `auto` chooses the console language and fills translation gaps | Set `zh` or `en`, then run `/ul reload` |
| `datasource.type` | `sqlite` stores data locally | Back up before switching and restart afterwards |

::: danger Switching stores does not move your data
For MySQL, read [Database setup and migration](/en/guide/essentials/database) first. Select `mysql`, turn on `mysql.enable` and configure the connection. After restarting, check the console for `Data Storage Method: mysql` or `数据存储方式：mysql`.

If the connection fails, UltiTools refuses to start by default. **The server can stay online without login protection.** Older versions or servers with fallback enabled may start writing to local JSON files. Keep players out and follow [the recovery steps](/en/guide/essentials/database#store-unusable) before reopening.
:::

## Common Commands

| Operator command | What it does |
|---|---|
| `/upm list 1` | Show the first page of the catalog in chat or the console |
| `/upm pending` | Check pending changes and the result of the last start |
| `/ul list` | Check loaded module names and versions |
| `/ul reload` | Reload settings and messages. Restart after replacing JARs |
| `/ul reload UltiTools-Menu` | Reload module settings by the loaded name. Use `/menu reload` for menu files |

## Next Steps

- [Build your first menu](/en/module/ultimenu#quick-start)
- [Find modules, installation names and update instructions](/en/guide/essentials/module)
- [Explore the folders](/en/guide/essentials/directory-structure) and [configuration options](/en/guide/essentials/config)
