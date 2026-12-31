# Module Management

All UltiTools features are provided as independent modules. Use the UPM (UltiTools Plugin Manager) to install, update, and uninstall modules.

Installs, updates and uninstalls do not happen at once. They are added to a queue and **take effect at the next server restart**.

## Which name a command expects {#names}

A module has two names, and different commands expect different ones:

- **Install name**: the module's identifier in the UltiCloud catalogue. It is the module name, except for UltiKits, which is `ultikits.kits`.
- **Runtime name**: the name shown by `/ul list` and `/upm check`. UltiChat, UltiEconomy, UltiKits and UltiMenu are `UltiTools-Chat`, `UltiTools-Economy`, `UltiTools-Kits` and `UltiTools-Menu`. For the other modules it is the module name.

| Command | Which name | Upper and lower case |
|---------|------------|----------------------|
| `/upm install`, `/upm versions` | Install name | Does not matter |
| `/upm update` | Runtime name | Must match |
| `/upm uninstall` | Runtime name or install name | Must match for the runtime name, does not matter for the install name |
| `/upm revoke` | The name shown by `/upm pending` | Copy it as shown |
| `/ul reload` | Runtime name | Does not matter |

The [module overview](/en/module/) lists both names of every module.

## UPM Commands

All UPM commands require OP permission. Command prefix: `/upm`.

| Command | Description |
|---------|-------------|
| `/upm list [page]` | List available modules, 10 per page |
| `/upm install <install name>` | Install the newest version that your UltiTools can run |
| `/upm install <install name> <version>` | Install a specific version |
| `/upm versions <install name>` | List the versions that your UltiTools can run; others are not shown |
| `/upm uninstall <name>` | Uninstall a module |
| `/upm check` | Show the result of the update check made at this start; it does not check again |
| `/upm update <runtime name>` | Update a specific module |
| `/upm update all` | Update all modules |
| `/upm pending` | Show changes waiting for a restart and what happened at the last start |
| `/upm revoke <name>` | Cancel a waiting change |

## Installing Modules

### Method 1: Using UPM (Recommended)

```
/upm install UltiEssentials
```

**Restart the server** after installation to load the new module.

### Method 2: Manual Installation

1. Download the module JAR file from the link in the [module overview](/en/module/)
2. Place it in `plugins/UltiTools/plugins/`
3. Restart the server

Minimum UltiTools versions vary by module. Check each module’s page before installing. The highest minimum is currently 7.15.0. A module that needs a newer UltiTools than the one you installed is refused; update UltiTools first.

## When players get the panel resource pack {#dialog-panel}

In the default `auto` mode, UltiTools records the first time anyone on the server opens a component page or a non-form dialog. Standalone forms alone do not trigger this. Eligible players can receive the pack offer on subsequent joins. If you see a plain dialog on first use, rejoin and accept the pack. Declining keeps the same actions in a plain dialog.

Upgrading UltiTools does not add `dialog-panel` to an existing configuration. If it is missing, add this top-level section to `plugins/UltiTools/config.yml` to disable panels.

```yaml
dialog-panel:
  mode: "off"
```

If the section already exists, change its `mode` to `"off"`. Run `/ul reload`. Players who rejoin will get plain dialogs without a panel pack prompt.

If your server requires its own resource pack, UltiTools skips the separate panel pack offer. Download and extract [ultitools-dialog-panel-2.zip](https://github.com/UltiKits/UltiTools-Reborn/releases/download/v7.15.2/ultitools-dialog-panel-2.zip). Copy the entire `assets/ultitools` directory from the extracted pack into your server pack and distribute the updated pack. Then set `mode: merged` under the top-level `dialog-panel` section in `plugins/UltiTools/config.yml` and run `/ul reload`. Setting the mode alone can leave parts of the panel blank.

## Listing Installed Modules

```
/ul list
```

This shows all currently loaded modules and their versions. A module that you installed but that is missing here did not load; the startup log says why.

## Reloading Configuration

| Command | Description |
|---------|-------------|
| `/ul reload` | Reload the configuration of UltiTools and all modules |
| `/ul reload <runtime name>` | Reload the configuration of one module, for example `/ul reload UltiTools-Chat` |
| `/ul owed list` | List deliveries of owed items with an unknown result (from 7.10.0); see [Troubleshooting](/en/guide/essentials/troubleshoot#owed-items) |
| `/ul help` | List the `/ul` commands |

## Updating Modules

::: danger Back up before you update
- Read the [upgrade guide](/en/guide/upgrade) and the upgrade notes of every version in between. We recommend following its steps: stop the server, back up, and replace all JARs by hand.
- If you update with the commands below, **[keep players out](/en/guide/upgrade#keep-players-out) the whole time, from the backup until the checks after the restart pass**.
- **If several servers share one database, do not run `/upm update all` on one server after another.** Stop all servers, replace UltiTools and the modules on all of them, then start them one at a time. See [Servers that share a database](/en/guide/upgrade#shared-database).
- Update UltiTools first, then the modules.
:::

See which updates are available:
```
/upm check
```

Update a single module, with the name exactly as `/upm check` shows it:
```
/upm update UltiTools-Chat
```

Update all modules:
```
/upm update all
```

Restart the server after updating. Then do the [startup checks](/en/guide/upgrade#check) before you let players in.

- If `/upm update` answers “No updates available”, the name may be wrong, as in `/upm update UltiChat`. Compare it with the list from `/upm check` and try again.
- `/upm check` only shows what was found at this start. To check again, restart the server.
- `/upm update` only installs a version newer than the current one and skips a module if the catalogue has the same or an older version. To go back to an older version, first read [Going back to an older version](/en/guide/upgrade#rollback), then name the version with `/upm install <install name> <version>`.
- If the version did not change after a restart, run `/upm pending`. When a new version fails to load, UltiTools puts the old JAR back and says so here, but **the old version only loads after one more restart**. The module does not work during this run; if it is UltiLogin, players are not asked to log in. Stop the server at once, fix the cause given in the startup log and start it again. Do not let players in until `/ul list` shows the module.

## Viewing and Cancelling Waiting Changes

```
/upm pending
/upm revoke UltiEssentials
```

Before you restart, check the queue with `/upm pending` and cancel an entry you do not want with `/upm revoke`. Changes that failed at the last start are also listed by `/upm pending`, but they cannot be cancelled; read the startup log as the message says.

## Uninstalling Modules

```
/upm uninstall UltiEssentials
```

The module is removed at the next restart and keeps running until then. Module configuration files (in `pluginConfig/`) are not automatically deleted — remove them manually if needed.

::: warning Modules with custom enchantments or data packs
When you uninstall such a module, the command warns you but does not ask again:

- Custom enchantments: after the restart, items **lose the enchantment for good**. Installing the module again does not bring it back.
- Data packs: the recipes and advancements they add disappear.

If you still need this content, cancel the uninstall with `/upm revoke` before you restart.
:::

::: warning Important
`/ul reload` only reloads configuration files. It **does not load or unload modules**. All module JAR operations require a server restart.
:::

## Module List

View all official modules: [Module Overview](/en/module/)
