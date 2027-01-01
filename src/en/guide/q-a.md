# FAQ

## Installation & Configuration

### How do I install modules?

Use the UPM package manager:
```
/upm install ModuleName
```
Restart the server after installation. The module name is usually the page title, for example `/upm install UltiEssentials`, in upper or lower case. Only UltiKits is different: use `/upm install ultikits.kits`.

To update a module, copy its name from `/upm check`. Since 7.10.1, `/upm update` also accepts the install name and ignores case if there’s no exact match. See [Module Management](/en/guide/essentials/module#names).

### Where are the configuration files?

- Core config: `plugins/UltiTools/config.yml`
- Module configs: `plugins/UltiTools/pluginConfig/ModuleName/`

`ModuleName` is the name `/ul list` shows. The folders of UltiChat, UltiEconomy, UltiKits and UltiMenu are `UltiTools-Chat`, `UltiTools-Economy`, `UltiTools-Kits` and `UltiTools-Menu`. For the other modules it is the page title.

See [Configuration](/en/guide/essentials/config).

### How do I switch storage backends?

Edit the `datasource.type` field in `plugins/UltiTools/config.yml`. Options are `json`, `sqlite`, or `mysql`. Restart the server to apply the storage change.

If you choose MySQL, also set `mysql.enable: true` and follow the [database guide](/en/guide/essentials/database) to configure a working connection.

::: warning
Switching storage backends does not automatically migrate data. Back up your data first.

From 7.10.0, UltiTools refuses to start if the configured store cannot be used, for example when MySQL cannot be reached at startup. The server is running, but no module works, and that includes login protection. Do not let players in until you have followed the steps in [Troubleshooting](/en/guide/essentials/troubleshoot#database-connection-failed): fix the cause, **restart the server** and check the modules. 7.9.0 and earlier use local JSON storage and keep running instead. The data from that time is not merged back into MySQL later, so stop the server first and then repair.
:::

### How do I connect my server to the web panel?

1. Register at [panel.ultikits.com](https://panel.ultikits.com)
2. Run `ulticloud login` in the **server console**, then open the address it shows in your browser and enter the code, or open its direct link (valid for 10 minutes), sign in and approve the server link
3. Check with `ulticloud status`; use `ulticloud logout` to remove the link

Credentials are saved in `.ultikits/credentials.json` under the server root, not in `config.yml`. Do not edit or share the credential file.

See [Account Binding](/en/guide/essentials/account-bind).

## Usage

### New modules aren't loading after `/ul reload`?

`/ul reload` only reloads configuration files. It does not load new modules. You must restart the server after installing new modules.

### Module commands conflict with other plugins?

To use the other plugin's command, put its plugin name in front: `/plugin:command`, for example `/essentials:heal`.

Turning the feature off in the module's configuration usually does not solve the conflict: the module keeps the command and only answers that the feature is off. If the prefix is not enough, uninstalling the conflicting module is the last step.

### Why do some modules require Vault?

Vault is a common economy and permissions API for Minecraft servers. Only UltiEconomy requires Vault and does not load without it. UltiKits loads without Vault and needs it only for paid kits.

## General

### Is UltiTools free?

Yes, UltiTools and all official modules are free and open-source. The web panel is also free to use with up to three active servers. It has a paid Pro plan for more active servers.

### How do I report bugs or suggest features?

- GitHub Issues: [github.com/UltiKits/UltiTools-Reborn/issues](https://github.com/UltiKits/UltiTools-Reborn/issues)
- [Community support](/en/community)

### How can I support UltiKits?

See [Support UltiKits](/en/guide/sponsor).
