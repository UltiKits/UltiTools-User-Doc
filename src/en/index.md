---
layout: home
tagline: Add the features your Minecraft server needs
game:
  install: How to install
  modules: All modules
  note: The framework and the 15 active modules in this guide are free and open source.
  title: In-game panels
  intro: Players can browse lists, fill in forms and confirm choices in Minecraft.
  features:
    - { icon: layers, title: Consistent design, text: "Pages can share a color scheme and mix cards, buttons and tables." }
    - { icon: check, title: Keep what you typed, text: "Forms flag errors and keep the player’s entries so they can make corrections." }
    - { icon: dialog, title: Optional resource pack, text: "Players can skip the resource pack and use the same actions in standard dialogs." }
  slides:
    - { name: ultimenu-1-main, alt: "A sunset over the islands heads a travel menu with six buttons for exploring, going home and more." }
    - { name: ultiremotebag-1-list, alt: "Three bags with storage bars and an option to buy a fourth." }
    - { name: ultimail-1-inbox, alt: "An inbox lists senders, unread messages and attachments ready to claim." }
    - { name: ultiessentials-3-hud, alt: "A player list above a cherry grove, with level and health in the sidebar." }
    - { name: ultikits-1-list, alt: "A two-column list of kits shows item icons, prices and claim requirements." }
    - { name: ultisocial-1-list, alt: "Seven friends with avatars and online status, plus one pending friend request." }
    - { name: ultibackup-1-timeline, alt: "A timeline of inventory backups highlights a backup made on death in yellow." }
cloud:
  intro: Manage your server in a browser without opening extra ports.
  open: Open UltiCloud
  link: How to link a server
  tap: Tap to open the full-size image
  login: Run `ulticloud login` in the server console to link your server.
  access: View status, logs, players and files by default. To run commands, edit files or manage scheduled tasks,
  settings: enable those permissions
  schedule: . Existing tasks keep running even when management is off.
  slides:
    - { name: panel-1-overview, tab: "Overview", alt: "Overview with live logs, the player count and performance charts" }
    - { name: panel-2-logs, tab: "Logs", alt: "Console logs with filters for each message level" }
    - { name: panel-3-players, tab: "Players", alt: "Online players with recent joins and leaves" }
    - { name: panel-4-files, tab: "Settings & files", short: "Files", alt: "UltiMail configuration form under Settings and files" }
    - { name: panel-5-schedule, tab: "Scheduled tasks", short: "Tasks", alt: "Scheduled tasks with the next run and the previous result" }
safety:
  title: Protect your data
  intro: By default, UltiTools saves and checks a daily snapshot. It takes another before an updated module or plugin first opens its data.
  limit: Snapshots cover SQLite and JSON data up to 1 GB. Export MySQL data separately.
  restore: How to stop the server and restore a snapshot
  guide: UltiBackup guide
  slides:
    - { name: ultibackup-1-timeline, tab: "Inventory backups", icon: "restore", text: "Install UltiBackup to back up player inventories.", alt: "UltiBackup lists inventory backups by time, highlighting a death backup in gold." }
    - { name: ultibackup-3-preview, tab: "Item preview", icon: "preview", text: "Use UltiBackup to check items, durability and enchantments before restoring.", alt: "An UltiBackup preview shows the durability and enchantments of a diamond sword." }
language:
  title: Menus in each player’s language
  intro: 'Set `language: auto` to follow each player’s client language. Chinese and English are built in, and you can customize the messages.'
  guide: Customize language and messages
  captions: [The homes menu in Chinese, The homes menu in English]
shared:
  title: Share data across servers
  intro: Connect your servers to the same MySQL database to share the data that modules store there.
  limit: Items in inventory backups stay local and can’t be restored on another server.
  guide: Set up a shared database
  servers: [Survival, Creative]
  label: Survival and Creative servers connect to the same MySQL database
addons:
  title: Install only what you need
  intro: On 7.18.0 or later, run `/upm` in game as an operator to open the module market. Pick a module, click Install and restart the server. On older versions, use the command below.
  guide: Module management guide
  slides:
    - { name: install-2-install, tab: "Pick a module", note: "Open UltiMail, click Install 5.1.1 and wait for it to appear in pending changes.", alt: "The module market confirms that UltiMail 5.1.1 will be installed at the next restart." }
    - { name: install-3-loaded, tab: "After restart", note: "Open the market again with `/upm` and click Pending changes to see the results of the last start.", alt: "The last start installed UltiMail 5.1.1. No changes are waiting for a restart." }
steps:
  - title: Download the plugin
    text: Under Assets, download `UltiTools-API-<version>.jar`.
    link: Go to releases
  - title: Put it in the plugins folder
    text: Stop the server, put the JAR in `plugins/` and start the server again. The first start requires internet access.
    link: See the directory structure
  - title: Install a module and restart
    text: As an operator, run `/upm`, choose a module and click Install. Restart the server and check that the module appears in `/ul list`.
    link: Manage modules
help: [Upgrade from an earlier release, Troubleshoot startup and configuration, Community & support]
---

<script setup>
import ManualHome from '../../.vitepress/theme/components/home/ManualHome.vue'
</script>

<ManualHome />
