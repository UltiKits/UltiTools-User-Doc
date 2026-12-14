# Directory Structure

On a clean first start with UltiTools 7.7.1 and no modules, UltiTools creates its core configuration and the directory for module JARs:

```
plugins/UltiTools/
├── config.yml         Core configuration file
└── plugins/           Module JAR directory (empty without modules)
```

Create the framework's `messages/` directory when adding [message overrides](/en/guide/essentials/language).

## Details

### plugins/

Stores all module JAR files. Modules installed via `/upm install` are automatically downloaded here. You can also manually place module JARs in this directory.

### pluginConfig/

When a module loads, UltiTools creates `pluginConfig/<module-name>/` as needed to write the module's configuration or bundled resources. For example, UltiEssentials uses `pluginConfig/UltiEssentials/`. A module with bundled message catalogues can also get a `messages/reference/` directory under its own module directory after it activates.

### sqliteDB/

With SQLite selected, UltiTools creates `sqliteDB/` when a module first requests SQLite storage. Opening the module's database creates `sqliteDB/<module-name>.db` under `plugins/UltiTools/`. Each module uses its own database file. There is no shared `ultitools.db`.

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
