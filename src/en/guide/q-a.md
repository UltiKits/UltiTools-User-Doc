# FAQ

Setting up your first server? Start with the [quick start](/en/guide/quick-start). Run the management commands below as an operator (OP) in game. In the console, leave out the initial `/`.

## Installation & Configuration

### How do I install modules?

Find the install name in the [module overview](/en/module/). For kits, run `/upm install ultikits.kits`. Wait for a reply, then look for `UltiTools-Kits` in `/upm pending`. Restart the server and check the name and version with `/ul list`.

The other 14 install names match their project names. Case doesn’t matter. For updates, copy the name from `/upm check`. Since 7.10.1, `/upm update` also accepts install names. See [which name to use](/en/guide/essentials/module#names).

### Why didn’t `/ul reload` load my new module? {#new-modules-aren-t-loading-after-ul-reload}

`/ul reload` only refreshes settings and messages. Check `/upm pending`.

- Still waiting for a restart? Enter `stop` in the console and start the server again.
- Already restarted? Read the results of the last start, then check `/ul list`. An empty queue alone doesn’t confirm the module loaded. If it’s missing, [check the startup log](/en/guide/problem).

### Where are the configuration files?

- Main settings live in `plugins/UltiTools/config.yml`.
- Look under `plugins/UltiTools/pluginConfig/` for the name from `/ul list`. For example, UltiMenu uses `UltiTools-Menu`. See the [module overview](/en/module/) for other names.

Keep a copy before editing. See [configuration](/en/guide/essentials/config) for changes that need a restart.

### How do I switch storage backends?

::: danger Stop and back up first. Changing settings won’t move data
Follow the [database migration steps](/en/guide/essentials/database) to back up and move your data. Keep players out so they don’t create records in an empty database.
:::

Set `datasource.type` in the main configuration to `sqlite` (default), `json` or `mysql`. For MySQL, also set `mysql.enable: true` and configure the connection. Restart after switching.

::: warning Paper can keep running without login protection
Since 7.10.0, UltiTools won’t start by default if its storage is unavailable. All modules stop working, including login protection. Keep players out, [fix the connection](/en/guide/essentials/troubleshoot#database-connection-failed), **restart the server and verify the modules and original data** before reopening.
:::

Versions up to 7.9.0 may keep running on local JSON storage. The same can happen on 7.18.0 if you enable `datasource.allow-json-fallback`. Records written to JSON won’t merge back into MySQL automatically. Stop the server and preserve both copies before making repairs.

### How do I connect my server to the web panel?

Installing modules with `/upm` doesn’t require linking. To use the panel, first read [how linking works and what data is sent](/en/guide/essentials/account-bind). Register at the [panel](https://panel.ultikits.com). Run `ulticloud login` in the server console. Use the address and device code or the direct link to sign in and approve within 10 minutes.

Check with `ulticloud status` and unlink with `ulticloud logout`. Keep the code and direct link private. Never edit or share `.ultikits/credentials.json` in the server root.

## Usage

### Module commands conflict with other plugins?

Try specifying the plugin name. For example, with EssentialsX installed, `/essentials:heal` calls its healing command. Turning off a feature in a module can leave the command registered. If the prefix doesn’t help, make a backup before considering [removing the conflicting module](/en/guide/essentials/module).

### Why do some modules require Vault?

Vault connects modules to an economy plugin. UltiEconomy needs Vault to load. UltiKits can offer free kits without Vault, but paid kits need both Vault and an economy plugin. See [economy plugins](/en/guide/compatibility#economy-plugins).

## General

### Is UltiTools free?

The framework and the 15 active modules in this guide are free and open source. The free web panel plan allows up to three active servers. The paid Pro plan allows more.

### How do I report bugs or suggest features?

See [known issues and the reporting checklist](/en/guide/problem). Suggest framework changes on [GitHub Issues](https://github.com/UltiKits/UltiTools-Reborn/issues) or discuss them with the [community](/en/community).

### How can I support UltiKits?

[Improve the docs, contribute code or sponsor the project](/en/guide/sponsor).
