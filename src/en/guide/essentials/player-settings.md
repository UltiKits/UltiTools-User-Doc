# Player Settings Page

From 7.14.0, players can open a page with `/settings` and decide for themselves whether some features are on or off, for example a scoreboard or automatic selling. The modules and plugins you install decide which toggles are on it.

## How Players Use It

1. Run `/settings` in the game.
2. Tick or untick the toggles. The brackets in front of each one show its module or plugin.
3. Press `Save`. Closing the page without saving changes nothing.

Toggles a player has no permission for are not shown. Toggles that you fixed are shown as text with the note `set by the server`.

If no module or plugin uses this feature, there is no `/settings` command.

## Fixing a Toggle {#fixed}

You can fix a toggle for all players who may use it, so that they cannot change it:

1. Find the ID of the toggle in the startup log. It starts with `module:` or `plugin:`, for example `module:MyTree/fell-tree`.
2. Open `plugins/UltiTools/config.yml`. On the line directly below `fixed:`, write four spaces, the ID and `on` or `off`. Use one line for each toggle, all with the same indentation:

```yaml
player-settings:
  fixed:
    module:MyTree/fell-tree: off
```

You can also use the example in the file: remove the `#` in front of it and one space after the `#`. If your file has `fixed: {}`, remove the `{}` first.

3. Run `/ul reload`.

- If you delete the line and reload, the earlier choices of the players apply again.
- With `on`, the toggle is still off for players without its permission. Give them the permission if they should have it.
- If the value is wrong, the console and the reply of `/ul reload` say so, and players cannot choose until it is corrected. A wrong ID has no effect, and the log says so too.

## Renaming or Turning It Off {#rename-or-disable}

```yaml
player-settings:
  enabled: true
  command: settings
```

- `command`: the command that opens the page. It cannot contain spaces or colons. Put words like `on`, `off`, `yes` and `no` in quotes.
- `enabled`: `false` removes the page. Earlier choices of players and the entries in `fixed` stay in effect. Everyone else gets the default of the module or plugin.

Restart the server after changing one of these. An older `config.yml` has no `player-settings`; add it yourself if you want to change something.

## Common Questions

**`/settings` opens the page of another plugin.** That plugin already uses the command name. UltiTools leaves it to that plugin and names it in the log. Set `command` to another name and restart.

**A module is installed, but there is no `/settings` command.** If the log says that the first toggle was registered after the server had started, restart once and the command appears. If it does not, the module does not use this feature.

**Where are the choices stored?** With the other data of UltiTools; see [Database & Sync](/en/guide/essentials/database). Sub-servers that share one MySQL database share the choices.
