<script setup>
import ManualDiagram from '../../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# Configuration

Edit `plugins/UltiTools/config.yml` for server-wide settings. To try a reversible change, save a copy, change `fallback-language` to `en` and run `ul reload` in the console. Check the fallback language in the log. Restore the original value and reload to undo.

![Log showing en as the configured fallback language](/images/modules/guide-config-en.webp "Check this line after reloading to confirm that the console uses English.")

<ManualDiagram kind="choice" title="Which file should I edit?" :items="[
  ['Storage, language or panel', 'config.yml'],
  ['One module', 'pluginConfig/'],
  ['Message wording', 'messages/']
]" />

- [Change storage or move data](./database#move-data). **Changing the type alone does not move any records.** Stop all servers that write to the same store and back up first.
- [Choose a language or edit a message](./language), [fix a player setting](./player-settings#fixed) or [change a module setting](#module-configuration).
- [Limit panel access](./restful-api#features-and-switches) or [hide command arguments in logs](#redact-sensitive-commands).

Edit the existing key, keeping its indentation. Use spaces, and put quotes around text such as `"yes"` or `"12:00"`. Check [when to restart](#reloading-configuration) before applying a change.

## Core Configuration (config.yml)

### Defaults for a new 7.18.0 server {#full-configuration-example-7-10-0-shipped-defaults}

Compare the values below with your own file. **Do not paste over your settings.** The sample database password and mail host are placeholders. Keep passwords private.

::: warning Compare your file after an upgrade
UltiTools never replaces a key that is already in your file with a new default. If you upgraded, or once pasted an older example, compare your file with the defaults below. Check these two first:

- `ultipanel.commands.blocklist` now also contains `execute`, `return` and `function`. Add them if your file does not have them.
- `mysql.connectionTimeout` is now `3000`. An older file may still say `30000`.

From 7.18.0, startup adds missing settings such as `datasource.allow-json-fallback` and `logging.redact-sensitive-commands` with their defaults and comments. Earlier versions use the defaults for these two settings until you add them.

`ultipanel.logging.batch` in an older file no longer does anything and can be deleted.
:::

::: details Show all settings in config.yml

```yaml
datasource:
  type: "sqlite"
  allow-json-fallback: false
  flushRate: 10
language: "auto"
fallback-language: "auto"
sqlite:
  synchronous: NORMAL
mysql:
  enable: false
  host: localhost
  port: 3306
  username: root
  password: password
  database: ultitools
  connectionTimeout: 3000
  connectTimeout: 3000
  socketTimeout: 30000
  failFastMillis: 5000
  keepaliveTime: 60000
  maxLifetime: 1800000
  connectionTestQuery: "select 1"
  maximumPoolSize: 8
  cachePrepStmts: true
  prepStmtCacheSize: 250
  prepStmtCacheSqlLimit: 2048
player-settings:
  enabled: true
  command: settings
  fixed:
email:
  enable: false
  smtp:
    host: "smtp.example.com"
    port: 587
    username: ""
    password: ""
    ssl: false
    starttls: true
    connectionTimeout: 10000
    readTimeout: 10000
  from:
    address: ""
    name: ""
  debug: false
logging:
  redact-sensitive-commands: true
snapshots:
  enabled: true
ultipanel:
  logging:
    error-reporting:
      enabled: true
      dedup-window-seconds: 300
      max-errors-per-batch: 10
      sample-after-count: 10
      sample-rate: 0.1
    action-log:
      max-size-bytes: 1048576
      max-files: 5
  commands:
    blocklist:
      - op
      - deop
      - stop
      - restart
      - reload
      - ban-ip
      - pardon-ip
      - whitelist
      - save-off
      - save-all
      - execute
      - return
      - function
  files:
    editable-roots:
      - plugins
      - logs
  capabilities:
    monitoring: true
    logs: true
    player-events: true
    file-read: true
    file-write: false
    file-delete: false
    commands: false
    server-properties: false
    power-actions: false
    player-actions: false
    player-bans: false
    world-settings: false
    schedule: false
item-names:
  enabled: true
dialog-panel:
  self-host: true
  mode: "auto"
  url: ""
  controls: "auto"
  controls-url: ""
  animations: true
  images:
    disabled: []
    merged: []
  colors: {}
```

:::

### Configuration Reference

| Setting | Description | Default |
|---------|-------------|---------|
| `datasource.type` | Storage backend: `json`, `sqlite` or `mysql`, in lower case | `sqlite` |
| `datasource.allow-json-fallback` | What to do when the configured store cannot be used (from 7.10.0). With `false`, UltiTools refuses to start; with `true`, it starts on JSON storage, and the data from that time is not merged back later. See the [database guide](/en/guide/essentials/database#store-unusable) | `false` |
| `datasource.flushRate` | JSON auto-save interval (seconds). `0` means 10 seconds; a negative value turns the timed save off with a console warning | `10` |
| `language` | Interface language. `auto` follows each player's client; `zh` or `en` applies to everyone | `auto` |
| `fallback-language` | Console language, also used when a player's language has no translation; see the [language guide](/en/guide/essentials/language) | `auto` |
| `sqlite.synchronous` | How SQLite writes to disk; see the [database guide](/en/guide/essentials/database#sqlite-setting) | `NORMAL` |
| `mysql.enable` | Enable the MySQL connection | `false` |
| Other `mysql` keys | Connection, timeouts and pool; see the [database guide](/en/guide/essentials/database#mysql-setup) | See example above |
| `email.enable` | Enable the optional SMTP email service | `false` |
| `email.smtp` / `email.from` | SMTP and sender settings | From 7.18.0, new files leave both sender fields empty. Mail then uses `email.smtp.username` and the name `UltiTools` |
| `logging.redact-sensitive-commands` | Hide what follows a sensitive command in the server log (from 7.10.0); see [below](#redact-sensitive-commands) | `true` |
| `snapshots.enabled` | Save copies of the data automatically (from 7.14.0); see [Data Snapshots](/en/guide/essentials/database#data-snapshots) | `true` |
| `player-settings.enabled` | Offer players a page for their personal settings (from 7.14.0); see [Player Settings Page](/en/guide/essentials/player-settings) | `true` |
| `player-settings.command` | The command that opens this page (from 7.14.0) | `settings` |
| `player-settings.fixed` | Toggles set for all players who may use them (from 7.14.0); see [Fixing a Toggle](/en/guide/essentials/player-settings#fixed) | Empty (none) |
| `ultipanel.logging` | Error reports and the panel action log; see [Logging Settings](#logging-settings) | See example above |
| `ultipanel.commands.blocklist` | Commands the panel cannot run | See example above |
| `ultipanel.files.editable-roots` | Directories the panel can access, relative to the server root | `plugins`, `logs` |
| `ultipanel.capabilities` | Switches for the panel features; see [Web Panel](/en/guide/essentials/restful-api#features-and-switches) | See example above |
| `item-names.enabled` | Download Minecraft item names from Mojang when a page first needs a language. Set to `false` for English without downloads | `true` |
| `dialog-panel.mode` / `controls` | [Panel resource pack](./module#dialog-panel) and controls pack. Use `"off"` to disable each offer | Both `auto` |
| `dialog-panel.self-host` | Serve packs over HTTP on the game port. Set to `false` if a proxy blocks HTTP | `true` |
| `dialog-panel.animations` | Fades and loading animations | `true` |
| `dialog-panel.images` / `colors` | Image pack exceptions and color overrides | Empty |

**Resource pack URLs are visible to players.** Keep secrets out of `dialog-panel.url` and `controls-url`. Custom mirrors must serve the unmodified ZIP. Image packs can connect players directly to the author’s host.

From 7.14.0 through 7.17.0, add `snapshots` and `player-settings` yourself to change the defaults if these sections are missing. From 7.18.0, startup adds the missing sections.

Link the panel by running `ulticloud login` in the server console; there are no `account.username` or `account.password` settings in the shipped config.

For the data that leaves a linked server and the switch for each kind, see [What a Linked Server Sends](/en/guide/essentials/account-bind#what-a-linked-server-sends). The server also keeps recent history on its own disk in `.ultikits/history`: up to 5,000 console lines and seven days of player joins and quits. It follows the same switches and is deleted when you unlink the server or its credential is revoked.

### Logging Settings

These two keys are not in the shipped file. Add them under `ultipanel.logging` when you need them:

```yaml
ultipanel:
  logging:
    levels:
      - info
      - warning
      - error
    excluded-loggers:
      - "SomePlugin"
```

- `levels`: the log levels sent to the panel, from `debug`, `info`, `warning` and `error`. Without this key: `info`, `warning` and `error`.
- `excluded-loggers`: log sources whose name starts with one of these texts are not sent to the panel and create no error reports. Without this key, nothing is excluded.

Allowed values of the other settings:

| Setting | Description | Allowed values |
|---------|-------------|----------------|
| `error-reporting.dedup-window-seconds` | The same error is reported once within this time (seconds) | Whole number, 1 or more |
| `error-reporting.max-errors-per-batch` | Most errors reported in one batch | Whole number, 1 or more |
| `error-reporting.sample-after-count` | Sampling starts after the same error occurred this many times | Whole number, 0 or more |
| `error-reporting.sample-rate` | Share of errors sampled; `0.1` is 10% | 0 to 1 |
| `action-log.max-size-bytes` | Size of one panel action log file (bytes) | Whole number, 0 or more |
| `action-log.max-files` | Number of action log files to keep | Whole number, 1 or more |

A value outside its range is ignored: the previous value stays in use and the console says so. If `dedup-window-seconds` is outside its range, none of the other changes under `error-reporting` take effect either.

### Hiding Sensitive Commands in the Log {#redact-sensitive-commands}

From 7.10.0, when a player runs a sensitive command, the `issued server command` line in the server log keeps only the command name and shows `***` for the rest, for example `Steve issued server command: /logadmin ***` with UltiLogin installed. UltiLogin masks commands with a password, such as `/login`, once more, so they show as `/login ******`. This applies to the console and to `logs/latest.log`. Modules and plugins register which commands are sensitive; you do not have to set anything.

To log these commands as typed, set the switch in `config.yml` to `false` and run `/ul reload`:

```yaml
logging:
  redact-sensitive-commands: false
```

- This `logging` is at the top level. It is not `ultipanel.logging`.
- What is sent to UltiCloud always stays hidden, whatever this switch says. UltiLogin also masks passwords in the log on its own, and the switch does not change that.
- Only this line is covered. Errors the server logs when a command fails, and lines from other plugins, can still contain the text.

## Module Configuration

Each module's configuration files are in `plugins/UltiTools/pluginConfig/ModuleName/`. `ModuleName` is the name `/ul list` shows. For four modules it differs from the page title: `UltiTools-Chat` for UltiChat, `UltiTools-Economy` for UltiEconomy, `UltiTools-Kits` for UltiKits and `UltiTools-Menu` for UltiMenu. See individual module documentation for details.

### Resetting and blanking a setting (from 6.3.0)

The following instructions apply to module files. UltiTools creates the core file `plugins/UltiTools/config.yml` if it is missing. From 7.18.0, startup also restores deleted settings. To leave a section empty, keep just its name and colon, such as `email:`. The exception is `ultipanel:`, which is filled in again.

- **Back to the default**: delete the setting and restart the server: its key line, every line of its value below it (for a list, each `- ...` line), and the comment lines directly above it. At start the framework puts the missing setting back with its default and its explanatory comment, and changes no other byte of the file when it can safely write the change.

  With layouts such as hand-aligned trailing comments, trailing spaces or YAML anchors, or when a missing setting would be inserted right after another setting left with nothing after its colon (unlike an emptied section, described below), it may refuse the write: the file stays untouched and defaults are used in memory. If the console shows `Configuration file <path> was not written: <reason>. Keys this write would have changed: <keys>. The values in memory are used; the file is unchanged.`, change the line named in the reason, or check the listed keys if no line is named, then restart (for anchors, follow its file-level warning).

  Deleting only the key line of a list leaves its `- ...` lines behind. Usually the file can then no longer be read: the console shows `Cannot load <file>: ...; file will not be overwritten`, and every setting in that file runs on its default until you remove those lines. Otherwise the setting above takes them as part of its value.
- **Leave a text setting blank**: write an empty string, for example UltiChat's join title subtitle in `chat.yml`, `sub: ''` under `join-quit.title`. **Do not delete the line**: a deleted setting comes back with its default at the next start, which resets it rather than blanking it. An empty string is never rewritten by a start, a reload or a save.

  A number or true/false setting cannot be blank: with `''` the console shows a warning and the default is used, and the file is not changed.

  Some text settings must not be empty, for example `prefix` under `announcements.chat` in UltiChat's `announcements.yml`. With `''` there, the console says the module `refused to load` and names the field (for example `field 'chatPrefix' must not be empty`; this is the field name in the code, not the key in the file): the module does not load (a `/ul reload` is refused and keeps the running values). Give such a setting other text instead.
- **Every setting of a section deleted**: for example, you delete the only line under `messages:` and leave `messages:` with nothing after the colon. At the next start the framework puts the missing settings back below that line. The line keeps its key and its comment; only extra spaces on it may be tidied (`messages :   # note  ` becomes `messages: # note`). Lines you commented out under it stay where they are, as long as they follow the line directly, with no blank line, at the file's usual indentation.

  Otherwise (a blank line before them, a blank line between two commented blocks, or a deeper indentation) the settings are not put back and the console names the line: remove the blank line or fix the indentation and restart.
- **A section written as an empty value**: `messages: {}`, `messages: ~` or `messages: null` is a value you wrote. The framework does not change it and does not add the missing settings to it. The console names the line: delete the value after the colon (leaving just `messages:`) and the settings come back at the next start, or add them by hand.

## Reloading Configuration

After modifying configuration files:

```
/ul reload          # Reload the core config and all module configs
/ul reload ModuleName   # Reload a specific module's config
```

Use the module name that `/ul list` shows, in upper or lower case, for example `/ul reload UltiTools-Chat`.

Only `/ul reload` without a module name reads the core `plugins/UltiTools/config.yml` again, and some of its settings need a restart:

| Core setting | How to apply a change |
|--------------|-----------------------|
| `datasource`, `sqlite`, `mysql` | Restart the server |
| `email.smtp`, `email.debug` | Restart the server |
| `ultipanel.commands.blocklist` | Restart the server |
| `ultipanel.files.editable-roots` | Restart the server |
| `player-settings.enabled`, `player-settings.command` | Restart the server |
| `item-names`, `dialog-panel` | `/ul reload` or restart. Rejoin to check pack offers |
| `player-settings.fixed`, `snapshots.enabled` | `/ul reload` or restart |
| `language`, `fallback-language` | `/ul reload` or restart |
| `email.enable`, `email.from` | `/ul reload` or restart |
| `logging.redact-sensitive-commands` | `/ul reload` or restart |
| `ultipanel.logging`, `ultipanel.capabilities` | `/ul reload` or restart |

From 7.10.0, if a setting in a file cannot be used and is replaced by its default or skipped, `/ul reload ModuleName` replies `reloaded partially; not reloaded:`, followed by the file, the key and the reason. Earlier versions said that the reload had succeeded. See [Troubleshooting](/en/guide/essentials/troubleshoot#partial-reload).

::: tip
`/ul reload` reloads configuration and messages only. It does not reload module JARs. If you modified a module's JAR file, restart the server.
:::
