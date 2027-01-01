---
layout: home
tagline: Add the features your Minecraft server needs
featured:
  - key: ultimail
    tab: Mail
    title: In-game mail
    image: 1
    text: Players can send a letter with items to a friend who’s offline. Their friend can collect the items when they log in.
  - key: ultitrade
    tab: Trade
    title: Player trading
    image: 1
    text: Both players can review the items in the trade window. The exchange only goes through once both players confirm.
  - key: ultikits
    tab: Kits
    title: Item kits
    image: 1
    text: Bundle items into kits. Players can check prices, see which kits they’ve claimed and find out when they can claim again.
  - key: ultilogin
    tab: Login
    title: Player login
    image: 2
    text: On an offline-mode server, players can register and log in with commands or a sign-in form.
steps:
  - title: Download the plugin
    text: Under Assets, download `UltiTools-API-<version>.jar`.
    link: Go to releases
  - title: Put it in the plugins folder
    text: Stop the server, put the JAR in `plugins/` and start the server again. The first start requires internet access.
    link: See the directory structure
  - title: Install a module and restart
    text: As an operator, run the install command above. Restart the server and use `/ul list` to check that the module loaded.
    link: Manage modules
panel: Link your server to view its status and logs and manage files in your browser. Running commands and editing files are disabled by default. You can enable them in the configuration.
help: [Upgrade guide, Troubleshooting, Join the community]
---

<script setup>
import ManualHome from '../../.vitepress/theme/components/home/ManualHome.vue'
</script>

<ManualHome />
