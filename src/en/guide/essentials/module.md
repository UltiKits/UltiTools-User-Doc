# Module Management

Use UPM (UltiTools Plugin Manager) to install, update and uninstall modules.

Installs, updates and uninstalls do not happen at once. They are added to a queue and **take effect at the next server restart**.

## Which name a command expects {#names}

You’ll see two names when managing a module.

- **Install name**: the module's identifier in the UltiCloud catalogue. It is the module name, except for UltiKits, which is `ultikits.kits`.
- **Runtime name**: the name shown by `/ul list` and `/upm check`. UltiChat, UltiEconomy, UltiKits and UltiMenu are `UltiTools-Chat`, `UltiTools-Economy`, `UltiTools-Kits` and `UltiTools-Menu`. For the other modules it is the module name.

| Command | Which name | Upper and lower case |
|---------|------------|----------------------|
| `/upm install`, `/upm versions` | Install name | Does not matter |
| `/upm update`, `/upm uninstall` | Runtime name, install name or name declared in the JAR | Since 7.10.1, exact matches come first, then case is ignored |
| `/upm revoke` | Install name or the name in `/upm pending` | Since 7.12.1, exact matches come first, then case is ignored |
| `/ul reload` | Runtime name | Does not matter |

See the [module overview](/en/module/) for both names. If a command lists several matches, follow the prompt to choose a name that identifies just one module.

## UPM Commands

All UPM commands require OP permission. Command prefix: `/upm`.

| Command | Description |
|---------|-------------|
| `/upm`, `/upm list` | Open the in-game market on 7.18.0 or later. In the console or on older versions, use `/upm list` for a text list |
| `/upm list <page>` | Show a text list of 10 modules per page. Use `/upm list 1` for the first page in chat |
| `/upm install <install name>` | Install the newest version that your UltiTools can run |
| `/upm install <install name> <version>` | Install a specific version |
| `/upm versions <install name>` | List the versions that your UltiTools can run; others are not shown |
| `/upm uninstall <name>` | Queue removal without asking for confirmation |
| `/upm check` | Show the result of the update check made at this start; it does not check again |
| `/upm update <name>` | Update one module |
| `/upm update all` | Update all modules |
| `/upm pending` | List waiting changes and the results of the last start as text, in chat for players |
| `/upm revoke <name>` | Cancel a waiting change |

## Installing Modules

### Install from the in-game market (7.18.0 and later)

1. As an operator, run `/upm`. Search for UltiMail and open it. The panel resource pack is optional.
2. Click the button with the version number, for example Install 5.1.1. To pick a specific release, click Other versions, choose one and then click Install.
3. Once the change is queued, restart the server. Open the market again and click Pending changes. Look under Results of the last start, then run `/ul list` to check the loaded version.

Buttons that make changes ignore clicks during the first second after a page opens. Wait a second before installing, updating, undoing a change or confirming removal.

- [Back up and keep players out](/en/guide/upgrade#backup) before updating. Click Updates or Module updates to see what the startup check found. Click Update beside a module. If several are available, Update all asks for confirmation.
- To cancel a change before restarting, click Pending changes and then Undo beside the change.
- To remove a running module, open it, click Uninstall and confirm. If it didn’t load or isn’t in the market, use the uninstall command below.

### Method 1: Install with a UPM command (console or older versions) {#method-1-using-upm-recommended}

In the console or on older versions of UltiTools, use the install command. This example installs UltiEssentials.

```
/upm install UltiEssentials
```

Once the installation is queued, **restart the server** to load the module.

### Method 2: Manual Installation

1. Download the module JAR file from the link in the [module overview](/en/module/)
2. Place it in `plugins/UltiTools/plugins/`
3. Restart the server

Minimum UltiTools versions vary by module. Check each module’s page before installing. The highest minimum is currently 7.15.0. A module that needs a newer UltiTools than the one you installed is refused; update UltiTools first.

## When players get the panel resource pack {#dialog-panel}

In the default `auto` mode, UltiTools records the first time anyone on the server opens a component page or a non-form dialog. Standalone forms alone do not trigger this. Eligible players can receive the pack offer on subsequent joins. If you see a plain dialog on first use, rejoin and accept the pack. Declining keeps the same actions in a plain dialog.

Since 7.17.0, startup fills in missing `dialog-panel` settings in `plugins/UltiTools/config.yml` without changing existing values. If the log says settings could not be added, write your settings as an indented `dialog-panel` section like the one below, keeping your current values. Set `mode` to `"off"` only to disable panels. Do not add a second section.

```yaml
dialog-panel:
  mode: "off"
```

Run `/ul reload`. Players who rejoin will get plain dialogs without a panel pack prompt.

If the server requires its own resource pack, UltiTools skips the separate panel pack offer. To show panels, merge the files into your server pack.

1. From 7.16.0, use [ultitools-dialog-panel-3.zip](https://github.com/UltiKits/UltiTools-Reborn/releases/download/v7.18.0/ultitools-dialog-panel-3.zip). For earlier releases, get the matching pack from the corresponding UltiTools release.
2. Extract the ZIP and replace the entire `assets/ultitools` directory in your server pack with the one from the ZIP. Update the checksum and distribute the new pack.
3. Set `mode: merged` under `dialog-panel` in `config.yml` and run `/ul reload`. Changing the mode alone or keeping old assets can leave panels blank.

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
- For both market and command updates, **[keep players out](/en/guide/upgrade#keep-players-out) from backup until the checks after restart pass**.
- **If several servers share one database, do not run `/upm update all` or click Update all on one server after another.** Stop all servers, replace UltiTools and the modules on all of them, then start them one at a time. See [Servers that share a database](/en/guide/upgrade#shared-database).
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

- Since 7.10.1, “No updates available” means the check found no newer version. An unknown name gets a separate message. On earlier versions, copy the runtime name exactly from `/upm check`.
- `/upm check` only shows what was found at this start. To check again, restart the server.
- `/upm update` does not downgrade modules. Since 7.7.2 it skips the same or older versions even if the catalogue changed after the check. To downgrade, read [Going back to an older version](/en/guide/upgrade#rollback) first. Then choose Other versions or run `/upm install <install name> <version>`.
- If the version is wrong after a restart, check `/upm pending` and the startup log. If the new version fails to load, **the old version needs another restart to load**. Until then the module is inactive, including login protection if it was UltiLogin. Stop the server immediately and follow the log instructions.
- Since 7.17.0, if a UPM update fails after it starts converting SQLite or JSON data, the next start restores the matching pre-update data before putting back the old JAR. For MySQL only the JAR is restored. [Restore converted data](/en/guide/upgrade#rollback) yourself. Keep players out until `/ul list` shows the expected version.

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

Removal takes effect at the next restart. Until then the module keeps running. Its settings and data stay on the server. Since 7.18.0, clicking Uninstall in the market or a chat list such as `/upm list 1` asks for confirmation. Typing the command above does not.

::: warning Modules with custom enchantments or data packs
Back up the world first. Typing the command gives a warning without asking for confirmation.

- Custom enchantments: after removal, an item **loses the enchantment for good** once its chunk loads and is saved. Installing the module again does not bring it back.
- Data packs: the recipes and advancements they add disappear.

If you still need this content, cancel the uninstall with `/upm revoke` before you restart.
:::

::: warning Important
`/ul reload` only reloads configuration files. It **does not load or unload modules**. All module JAR operations require a server restart.
:::

## Module List

View all official modules: [Module Overview](/en/module/)
