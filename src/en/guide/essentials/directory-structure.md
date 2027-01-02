<script setup>
import ManualDiagram from '../../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# Directory Structure

Start in the folder that contains `server.properties`. Open `plugins/` to find the UltiTools JAR, then open `UltiTools/` to find its settings and modules. Run `ul list` in the server console to check which modules loaded.

<ManualDiagram kind="choice" title="What can I change under plugins/UltiTools/?" :items="[
  ['config.yml, pluginConfig/', 'Back up, then edit settings'],
  ['plugins/', 'Stop before swapping JARs'],
  ['sqliteDB/, data/', 'Stop and back up in full'],
  ['messages/reference/', 'Read only']
]" />

**Before an upgrade, [back up the server](/en/guide/upgrade#backup).** Include the worlds and hidden `.ultikits/` folder. Export MySQL separately during the same shutdown. A snapshot of local data covers only part of the server.

On a clean first start without modules, UltiTools creates the following:

```text
plugins/UltiTools/
├── config.yml             Core configuration file
├── messages/
│   └── reference/         Reference copies of the framework messages (en.yml, zh.yml)
├── plugins/               Module JAR directory (empty without modules)
└── security/
    └── action.log.0       Panel action log
```

Other directories appear when they are needed; see below.

`<module-name>` below is the name `/ul list` shows. For four modules it differs from the page title: `UltiTools-Chat` for UltiChat, `UltiTools-Economy` for UltiEconomy, `UltiTools-Kits` for UltiKits and `UltiTools-Menu` for UltiMenu.

## Details

### plugins/

This is the inner folder, `plugins/UltiTools/plugins/`. Keep the UltiTools JAR in the outer `plugins/` folder. Modules installed via `/upm install` are placed here at the next restart. You can also manually place module JARs in this directory.

### pluginConfig/

When a module loads, UltiTools creates `pluginConfig/<module-name>/` as needed to write the module's configuration or bundled resources. For example, UltiEssentials uses `pluginConfig/UltiEssentials/`. A module with bundled message catalogues can also get a `messages/reference/` directory under its own module directory after it activates.

### messages/

- `messages/reference/`: every built-in framework message, only for looking up keys. It is rewritten at each start, so edits have no effect.
- `messages/<locale>.yml` (for example `messages/en.yml`): your own override file. Create it when you need it.

See the [language guide](/en/guide/essentials/language) for the format.

### security/

`action.log.0` records what the panel did on this server. When the file is full it becomes `action.log.1`, then `action.log.2`, and so on. Five files are kept by default.

### data/

With JSON storage, each module's data is in `data/<module-name>/`. It is also used when the configured store cannot be used and UltiTools uses JSON storage instead: 7.9.0 and earlier do so on their own, 7.10.0 and later only with `datasource.allow-json-fallback` turned on. See the [database guide](/en/guide/essentials/database#store-unusable).

### bootstrap/

Appears only when a module adds content such as data packs or enchantments to the game. UltiTools maintains it. Do not edit it.

### sqliteDB/

With SQLite selected, UltiTools creates `sqliteDB/` when a module first requests SQLite storage. Opening the module's database creates `sqliteDB/<module-name>.db` under `plugins/UltiTools/`. Each module uses its own database file. There is no shared `ultitools.db`. The `-wal` and `-shm` files next to a database are part of it, so stop the server and back up the whole directory.

### snapshots/

From 7.14.0, copies of the data that UltiTools saves by itself, in one folder each, with the restore steps in `RESTORE.txt`. UltiTools removes old copies. See [Data Snapshots](/en/guide/essentials/database#data-snapshots).

### step-backups/

Since 7.17.0, UltiTools saves local data here before a module or connected plugin converts it, even when automatic snapshots are off. Leave these copies in place. [Recovery after a failed update](/en/guide/upgrade#check) depends on how you updated.

### config.yml

The core configuration file. Contains settings for:

- **Storage backend** (`datasource.type`): json, sqlite, or mysql
- **Language** (`language`): `auto` follows each player's client language. Set `zh` or `en` to choose a fixed language. See the [language guide](/en/guide/essentials/language) for 7.x overrides and the legacy 6.x `lang/` layout.
- **Email** (`email`): Optional SMTP service
- **Panel** (`ultipanel`): Remote capabilities and logging; link with `ulticloud login` in the server console
- **MySQL connection** (`mysql`): Database configuration when using MySQL

See [Configuration](/en/guide/essentials/config).

### .ultikits/credentials.json (server root, from 6.3.0)

Server credentials are stored in `.ultikits/credentials.json` under the server root, outside `plugins/UltiTools/`. An existing `plugins/UltiTools/data.json` is migrated there. **Do not edit the credential file manually or share it.** Use `ulticloud login` in the server console to link the panel.

### .ultikits/history/ (server root)

Appears after you link the server to the panel. It holds recent history: up to 5,000 console lines, and seven days of player joins and quits and performance data. It is deleted when you unlink the server or its credential is revoked. Keep this in mind when you hand over or back up the server folder.
