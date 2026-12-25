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

Current modules need UltiTools 7.8.0 or later. A module that needs a newer UltiTools than the one you installed is refused; update UltiTools first.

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
| `/ul help` | List the `/ul` commands |

## Updating Modules

::: danger Back up before you update
- Read the [upgrade guide](/en/guide/upgrade) and the upgrade notes of every version in between. Stop the server, back up the server files and the database, then start it again and run the update commands.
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

Restart the server after updating.

- If `/upm update` answers “No updates available”, the name may be wrong, as in `/upm update UltiChat`. Compare it with the list from `/upm check` and try again.
- `/upm check` only shows what was found at this start. To check again, restart the server.
- If the version did not change after a restart, run `/upm pending`. When a new version fails to load, UltiTools puts the previous version back and says so here.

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
