# Web Panel

UltiTools provides a web panel (UltiCloud) for remotely managing your Minecraft server through a browser.

<script setup>
import HomeShot from '../../../../.vitepress/theme/components/home/HomeShot.vue'
</script>

<HomeShot name="panel-1-overview" alt="UltiCloud overview showing live logs, online players and server performance" />

## Accessing the Panel

Panel URL: [panel.ultikits.com](https://panel.ultikits.com)

## Connecting Your Server

::: warning
A linked server sends some data to the panel. Error reports and hourly statistics are sent even when nobody is viewing the panel. Before you link the server, read [What a Linked Server Sends](./account-bind#what-a-linked-server-sends) and turn off the switches you do not need.

**Check file access before linking.** With `file-read` on, the panel may still read `logs/latest.log` when `logs` is off. Other plugins’ configuration files can contain secrets. Turn off file access if you don’t need it.
:::

To connect your Minecraft server to the panel, run this in the **server console** (not in game):

```text
ulticloud login
```

The console shows an address with a code, and a link you can open directly. The code expires after 10 minutes. Open one of them in your browser, sign in with your UltiKits account and approve the link. If you did not start the request, cancel it.

For unlinking, reconnecting and leaked credentials, see [Account Binding](/en/guide/essentials/account-bind).

Run `ulticloud status` in the console. Once connected, open the server in the panel and compare the online player count in Overview with the result of `list` in the console. Check that `monitoring` is on if you can’t see the count.

## Features and Switches

Find the switches below under `ultipanel.capabilities` in `plugins/UltiTools/config.yml`. The switches for remote commands, edits and deletions start off. **Cancelling a queued module change has no separate server switch** and is still possible with `commands` off.

| Feature | Switch | Default |
|---------|--------|---------|
| View the console log | `logs` | On |
| View server status and charts, online players, plugin and world lists | `monitoring` | On |
| View player joins and quits | `player-events` | On |
| View files and module configuration | `file-read` | On |
| Change files and module configuration | `file-write` | **Off** |
| Delete files (directories cannot be deleted remotely) | `file-delete` | **Off** |
| Run server commands | `commands` | **Off** |
| View and change the permitted settings in `server.properties` | `server-properties` | **Off** |
| Stop and restart the server | `power-actions` | **Off** |
| Kick players, change their game mode, teleport them | `player-actions` | **Off** |
| Ban or unban players. Viewing the ban list requires `monitoring`. | `player-bans` | **Off** |
| Change a world's game rules, difficulty, PvP, time and weather, or save the world | `world-settings` | **Off** |
| Create, edit, delete and manually run scheduled tasks. Existing tasks still run on schedule when this switch is off. | `schedule` | **Off** |

To turn a feature on, set its switch to `true`, then run `/ul reload` without a module name or restart the server. For example, to allow edits, change the existing `file-write` line as shown. Keep the other settings in place.

```yaml
ultipanel:
  capabilities:
    file-write: true
```

Please note:

- Even with `commands` on, commands listed in `ultipanel.commands.blocklist` cannot be run from the panel. Restart the server after changing that list.
- The panel cannot install, update or remove modules. It lists installed plugins and can cancel module changes that are waiting for a restart. Use the [`/upm` commands](/en/guide/essentials/module) to install and update.
- Status, logs, charts and player joins and quits need UltiTools 7.9.0 or later on the server.

In Scheduled tasks, check the last result and next run time. To stop all tasks in game, see [Scheduled tasks](./module#schedule).

<HomeShot name="panel-5-schedule" alt="The daily Village market announcement with its last result and next run time" />

## Changing Module Configuration

1. Back up the file and check that `file-read` is enabled. Set `ultipanel.capabilities.file-write` to `true` in `config.yml` and run `/ul reload`. Skip this step if you only want to look.
2. Open your server and select "Settings & files" under its name in the sidebar, then choose "Structured config". If the panel list is hidden, tap the "Server name · Panel name" button at the top to open it.
3. Choose the module and the configuration file, make your changes and save.
4. Reopen the file and verify the saved value. Follow the [reload instructions](./config#reloading-configuration) for that setting, then test the feature. To undo a change, restore the backup and apply it the same way. If you enabled writing just for this edit, switch it off again and run `/ul reload`.

<HomeShot name="panel-4-files" alt="UltiMail attachment limit and login reminders in the configuration form under Settings and files" />

The server must be online. For settings the form does not list, try “Files” on the same page. If a file is protected or outside the allowed folders, edit it locally.

## Network Requirements

Your server needs outbound internet access. The panel uses WebSocket connections — no additional ports need to be opened. If your firewall restricts outbound connections, allow port 443 to `api.ultikits.com`.
