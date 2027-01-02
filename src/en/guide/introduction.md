---
footer: false
---

<script setup>
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# Introduction

Want menus, chat channels or a currency for shops on your Minecraft Java Edition server? Install UltiTools, then choose the modules that provide those features.

## What is UltiTools?

<ManualDiagram kind="steps" title="What to install for an in-game menu, in order" :items="[
  ['Paper', 'Runs the server that players join'],
  ['UltiTools', 'Runs as a Paper plugin and manages modules, settings and data'],
  ['Module', 'UltiMenu lets players with permission open menus']
]" />

UltiTools alone won’t add a menu. Follow the [quick start](/en/guide/quick-start) to install UltiMenu. As an operator, run `/menu example` in game to open the sample menu.

![The sample menu shows four buttons under the player’s name](/images/modules/gallery/quick-first-en.webp "Run /menu example after installing UltiMenu to open this menu.")

## Choose what you need {#features}

- [Browse modules](/en/module/) by task. Operators can open the market with `/upm` in game. Restart the server after installing or updating a module.
- For one server, start with the default SQLite database. Read about [backups and migration](/en/guide/essentials/database) before switching to JSON or MySQL. Messages follow each player’s language by default. You can [customize the English and Chinese text](/en/guide/essentials/language).
- To see server status and logs in the [web panel](https://panel.ultikits.com), [link your server](/en/guide/essentials/account-bind). Remote commands and file changes are off by default.

## System requirements

UltiTools 7.18.0 requires Paper 26.3 build 258 and Java 25. Players join with Minecraft Java Edition 26.3. Plain Spigot is unsupported. See [compatibility](/en/guide/compatibility) for older releases and plugins such as Vault.

## Quick links

- New server? [Set up Paper](/en/guide/paper-server).
- Already running an older release? Read the [upgrade guide](/en/guide/upgrade).
- Check [what’s free](/en/guide/q-a#is-ultitools-free) or browse [source code and issues](https://github.com/UltiKits).
