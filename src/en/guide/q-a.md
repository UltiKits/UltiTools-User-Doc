# FAQ

## Installation & Configuration

### How do I install modules?

Use the UPM package manager:
```
/upm install ModuleName
```
Restart the server after installation. See [Module Management](/en/guide/essentials/module).

### Where are the configuration files?

- Core config: `plugins/UltiTools/config.yml`
- Module configs: `plugins/UltiTools/pluginConfig/ModuleName/`

See [Configuration](/en/guide/essentials/config).

### How do I switch storage backends?

Edit the `datasource.type` field in `plugins/UltiTools/config.yml`. Options are `json`, `sqlite`, or `mysql`. Restart the server to apply the storage change.

If you choose MySQL, also set `mysql.enable: true` and follow the [database guide](/en/guide/essentials/database) to configure a working connection.

::: warning
Switching storage backends does not automatically migrate data. Back up your data first.
:::

### How do I connect my server to the web panel?

1. Register at [panel.ultikits.com](https://panel.ultikits.com)
2. Run `ulticloud login` in the **server console**, then open its magic link in your browser, sign in and approve the server link
3. Check with `ulticloud status`; use `ulticloud logout` to remove the link

Credentials are saved in `.ultikits/credentials.json` under the server root, not in `config.yml`. Do not edit or share the credential file.

See [Account Binding](/en/guide/essentials/account-bind).

## Usage

### New modules aren't loading after `/ul reload`?

`/ul reload` only reloads configuration files. It does not load new modules. You must restart the server after installing new modules.

### Module commands conflict with other plugins?

You can disable conflicting features in the module's configuration file, or uninstall the conflicting module.

### Why do some modules require Vault?

Vault is a common economy and permissions API for Minecraft servers. Modules that involve economy features (like UltiEconomy and UltiKits) need Vault to provide the economy interface.

## General

### Is UltiTools free?

Yes, UltiTools and all official modules are free and open-source.

### How do I report bugs or suggest features?

- GitHub Issues: [github.com/UltiKits/UltiTools-Reborn/issues](https://github.com/UltiKits/UltiTools-Reborn/issues)
- [Community support](/en/community)

### How can I support UltiKits?

See [Support UltiKits](/en/guide/sponsor).
