<script setup>
import ManualDiagram from '../../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# Module Management

Modules add features such as mail and homes. Use the built-in module manager (UPM) without linking a panel account. In the server console, omit the leading `/`. In game, use an operator account.

**Installing, updating or removing a module takes effect on restart.** Before changing an existing installation, read [Updating modules](#updating-modules).

<ManualDiagram kind="steps" title="Install UltiMail from the console" :items="[
  ['Request it', 'upm install UltiMail'],
  ['Check the queue', 'upm pending'],
  ['Restart the server', 'Wait for Done'],
  ['Check the version', 'ul list']
]" />

Look for `UltiMail` and its version in the loaded list. If it is missing, check `upm pending` again and follow [Modules won’t load](./troubleshoot#modules-won-t-load). To cancel before restarting, run `upm revoke UltiMail`.

This example shows a queued installation. Check the loaded version after restarting.

```text
Module changes waiting for the next restart:
1. Install UltiMail 5.1.1
```

## Installing Modules

### Install from the in-game market (7.18.0 and later)

1. As an operator, run `/upm`. Search for UltiMail and open it. The panel resource pack is optional.
2. Click the button with the version number, for example Install 5.1.1. To pick a specific release, click Other versions, choose one and then click Install.
3. Once the change is queued, restart the server. Open the market again and click Pending changes. Look under Results of the last start, then run `/ul list` to check the loaded version.

![The market lists 15 modules and shows UltiMail 5.1.1 as installed](/images/modules/guide-market-en.webp "Use Search at the top right to find a module. After restarting, open Pending changes at the bottom left to check the result.")

Buttons that make changes ignore clicks during the first second after a page opens. Wait a second before installing, updating, undoing a change or confirming removal.

- [Back up and keep players out](/en/guide/upgrade#backup) before updating. Click Updates or Module updates to see what the startup check found. Click Update beside a module. If several are available, Update all asks for confirmation.
- To cancel a change before restarting, click Pending changes and then Undo beside the change.
- To remove a running module, open it, click Uninstall and confirm. If it didn’t load or isn’t in the market, use the uninstall command below.

### Method 1: Install with a UPM command (console or older versions) {#method-1-using-upm-recommended}

Look up the [install name](#names) in the [module overview](/en/module/). For example, to install UltiEssentials from the console, run the following command.

```text
upm install UltiEssentials
```

Once the installation is queued, **restart the server** to load the module.

### Method 2: Manual Installation

1. Stop the server. Download the module JAR file from the link in the [module overview](/en/module/)
2. Place it in `plugins/UltiTools/plugins/`
3. Start the server and check the name and version with `/ul list`.

Minimum UltiTools versions vary by module. Check each module’s page before installing. The highest minimum is currently 7.15.0. A module that needs a newer UltiTools than the one you installed is refused; update UltiTools first.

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
3. Set `mode: merged` under `dialog-panel` in `config.yml` and run `/ul reload`. Changing the mode alone does not update the assets. From 7.16.0, if your merged pack still uses v2 assets, all text in confirmations and notices appears as empty boxes, including button labels.

## Listing Installed Modules

```text
/ul list
```

Check the names and versions of loaded modules and connected external plugins. If a module is missing, look for its name in the startup problems below the list and in the startup log.

## Server status in game (7.18.0 and later) {#server-status}

As an operator, run `/ul` in game. Server status, [Scheduled tasks](#schedule) and [Owed items](./troubleshoot#owed-items) all work without the [panel pack](#dialog-panel). On each new screen, wait one second before clicking a button that changes anything. An earlier click has no effect.

![Server status shows one problem and four running modules](/images/modules/guide-ul-en.webp "Select UltiTools-Chat in the first row to see why it failed to start and how to fix it.")

- Problems come first. Select a module that did not start or an external plugin that did not connect to see the reason and what to do. For a change that did not take effect, select **Pending changes** to check the last startup and what still needs a restart. **Module market** opens the same page as `/upm`.
- Select a running module or connected plugin and click **Reload**. This immediately reads the settings and messages for that module or plugin. If the reload failed or was partial, fix the problem and click **Reload again**. Neither button asks for confirmation.
- **Reload all** asks first. The server pauses while UltiTools reloads its own settings and those of all loaded modules and connected plugins. Go back to cancel. Once started, a reload has no undo button. To revert, restore the previous settings and reload again. A restart reads the files on disk. New JARs need a restart.
- **UltiCloud** shows the link and connection status. On a linked server, **Reconnect** requests a connection without asking again. Allow 10 seconds between attempts. It leaves the link in place. Click **Refresh** to check the result. To link or unlink, use `ulticloud login` or `ulticloud logout` in the server console.

Use the page arrows to read longer lists and **Back** to return from details. If the page cannot load, click **Try again**. If the running modules or plugins changed, refresh and check the list again. Closing the page does not cancel a reload or a connection request. Check chat for the result.

## Scheduled tasks in game (7.18.0 and later) {#schedule}

As an operator, run `/ul schedule` to see this server’s tasks and how many are enabled. Select a task for its next run, last result and any error message. Create, edit and enable tasks in the web panel. If the task file could not be read at startup, no tasks run. Check the startup log.

![Village market, Fishing contest and Fireworks are enabled, with the next run time on the right](/images/modules/guide-schedule-en.webp "Select Village market for details. Disable all at the bottom left affects every task on this server.")

Disabling all tasks stops all scheduled commands, announcements and restarts set up for this server in the web panel. It cancels restart countdowns, even one started manually from a disabled task. It cannot undo commands or announcements already sent.

1. When at least one task is enabled, click **Disable all**. Check the count across all pages. Go back to cancel, or wait one second and confirm. If the tasks changed, the list reopens without disabling them. Check it again.
2. Check the result on screen or in chat. Once saved, tasks stay disabled across restarts. To resume, enable them one by one in the web panel. If saving failed, they have stopped for now but may run again after a restart. Check disk space and file permissions, then click **Try again**. This repeats the stop and save without another question.

## Reloading Configuration

For text output in game, in the console, over RCON or on older versions, use the commands below. Only players with OP can open pages. In the console and over RCON, `/ul` shows help and `/ul schedule` and `/ul owed` show usage.

| Command | Description |
|---------|-------------|
| `/ul` | Open [Server status](#server-status) in game from 7.18.0 |
| `/ul list` | List running modules, connected plugins and startup problems |
| `/ul reload` | Reload UltiTools, loaded modules and connected plugins without confirmation |
| `/ul reload <name>` | Reload one module by runtime name or one connected plugin, for example `/ul reload UltiTools-Chat` |
| `/ul schedule` | Open [Scheduled tasks](#schedule) in game from 7.18.0 |
| `/ul schedule list` | List this server’s tasks in text from 7.12.0 |
| `/ul schedule disable all` | From 7.12.0, disable all tasks and cancel restart countdowns immediately, without confirmation. For RCON, read the result in the server console |
| `/ul owed` | Open [Owed items](./troubleshoot#owed-items) in game from 7.18.0 |
| `/ul owed list` | List deliveries with an unknown result from 7.10.0. See [how to deliver again or write off](./troubleshoot#owed-items) |
| `/ul owed redeliver <id>`, `/ul owed void <id>` | From 7.10.0, request a confirmation code to deliver again or write off. [Check the record first](./troubleshoot#owed-items) |
| `/ul help` | List the `/ul` commands |

## Updating Modules

::: danger Back up before you update
- Read the [upgrade guide](/en/guide/upgrade) and the upgrade notes of every version in between. We recommend following its steps: stop the server, back up, and replace all JARs by hand.
- For both market and command updates, **[keep players out](/en/guide/upgrade#keep-players-out) from backup until the checks after restart pass**.
- **If several servers share one database, do not run `/upm update all` or click Update all on one server after another.** Stop all servers, replace UltiTools and the modules on all of them, then start them one at a time. See [Servers that share a database](/en/guide/upgrade#shared-database).
- Update UltiTools first, then the modules.
:::

See which updates are available:
```text
/upm check
```

Update a single module, with the name exactly as `/upm check` shows it:
```text
/upm update UltiTools-Chat
```

Update all modules:
```text
/upm update all
```

Restart the server after updating. Then do the [startup checks](/en/guide/upgrade#check) before you let players in.

- Since 7.10.1, “No updates available” means the check found no newer version. An unknown name gets a separate message. On earlier versions, copy the runtime name exactly from `/upm check`.
- `/upm check` only shows what was found at this start. To check again, restart the server.
- `/upm update` does not downgrade modules. Since 7.7.2 it skips the same or older versions even if the catalogue changed after the check. To downgrade, read [Going back to an older version](/en/guide/upgrade#rollback) first. Then choose Other versions or run `/upm install <install name> <version>`.
- If the version is wrong after a restart, check `/upm pending` and the startup log. If the new version fails to load, **the old version needs another restart to load**. Until then the module is inactive, including login protection if it was UltiLogin. Stop the server immediately and follow the log instructions.
- Since 7.17.0, if a UPM update fails after it starts converting SQLite or JSON data, the next start restores the matching pre-update data before putting back the old JAR. For MySQL only the JAR is restored. [Restore converted data](/en/guide/upgrade#rollback) yourself. Keep players out until `/ul list` shows the expected version.

## Viewing and Cancelling Waiting Changes

```text
/upm pending
/upm revoke UltiEssentials
```

Before you restart, check the queue with `/upm pending` and cancel an entry you do not want with `/upm revoke`. Changes that failed at the last start are also listed by `/upm pending`, but they cannot be cancelled; read the startup log as the message says.

## Uninstalling Modules

```text
/upm uninstall UltiEssentials
```

Removal takes effect at the next restart. Until then the module keeps running. Its settings and data stay on the server. Since 7.18.0, clicking Uninstall in the market or a chat list such as `/upm list 1` asks for confirmation. Typing the command above does not.

![Confirmation for UltiEssentials 5.1.1 with Back on the left and Uninstall on the right](/images/modules/guide-uninstall-en.webp "Check the module name and version. Select Back to cancel. If you confirm, the server removes the JAR on the next restart.")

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

Find install names and instructions in the [Module Overview](/en/module/)
