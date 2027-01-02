<script setup>
import ManualDiagram from '../../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# Player Settings Page

Players can use `/settings` to change features such as a scoreboard or automatic selling. Since 7.14.0, UltiTools offers this command **only when a module or connected plugin supplies a switch**.

## How Players Use It

1. Run `/settings` in the game.
2. Tick or untick the toggles. The brackets in front of each one show its module or plugin.
3. Press `Save`. Closing the page without saving changes nothing.
4. Open the page again and check your choice. If saving failed, reopen it to see what was stored before you try again.

![Personal settings with Fell trees checked for the example module TreeFeller](/images/modules/guide-settings-en.webp "The name in brackets tells you which module provides the switch. Your list depends on the modules installed and your permissions.")

<ManualDiagram kind="choice" title="Why can’t I change a setting?" :items="[
  ['No permission', 'Switch hidden'],
  ['Set by the server', 'Text only'],
  ['Free to choose', 'Tick or untick, then save']
]" />

## Fixing a Toggle {#fixed}

You can fix a toggle for all players who may use it, so that they cannot change it:

1. Find the ID of the toggle in the startup log. It starts with `module:` or `plugin:`, for example `module:TreeFeller/fell-tree`.
2. Open `plugins/UltiTools/config.yml`. On the line directly below `fixed:`, write four spaces, the ID and `on` or `off`. Use one line for each toggle, all with the same indentation:

```yaml
player-settings:
  fixed:
    module:TreeFeller/fell-tree: off
```

Use the ID from your own log in place of `module:TreeFeller/fell-tree`. You can start with the commented line in the file: remove the `#` in front of it and one space after the `#`. If your file has `fixed: {}`, remove the `{}` first.

3. Run `/ul reload` as an operator. Have a player with access reopen the page. The setting should read `set by the server` and show its state.

![Fell trees is off and marked as set by the server](/images/modules/guide-fixed-en.webp "With the switch fixed to off as shown above, text replaces the checkbox.")

- If you delete the line and reload, the earlier choices of the players apply again.
- With `on`, the toggle is still off for players without its permission. Give them the permission if they should have it.
- If the value is wrong, the console and the reply of `/ul reload` say so, and players cannot choose until it is corrected. A wrong ID has no effect, and the log says so too.

## Renaming or Turning It Off {#rename-or-disable}

```yaml
player-settings:
  enabled: true
  command: settings
```

- `command`: the command that opens the page. The name cannot contain spaces, colons or slashes. UltiTools ignores a single leading `/`. Put words like `on`, `off`, `yes` and `no` in quotes. If the name is invalid, UltiTools logs a warning and uses `/settings`.
- `enabled`: `false` removes the page. Earlier choices of players and the entries in `fixed` stay in effect. Everyone else gets the default of the module or plugin.

Restart the server after changing one of these. Edit the existing `player-settings` section. Since 7.18.0, startup fills in missing settings. On older versions that support the page, add the section if it is missing.

## Common Questions

**`/settings` opens the page of another plugin.** That plugin already uses the command name. UltiTools leaves it to that plugin and names it in the log. Set `command` to another name and restart.

**A module is installed, but there is no `/settings` command.** If the log says that the first toggle was registered after the server had started, restart once and the command appears. Otherwise check `enabled`, the command name, and the list of switch IDs in the startup log. Installing a module alone does not guarantee a settings page.

**Where are the choices stored?** With the other data of UltiTools; see [Database & Sync](/en/guide/essentials/database). Sub-servers that share one MySQL database share the choices.
