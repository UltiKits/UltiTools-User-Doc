# Compatibility

For a new UltiTools 7.18.0 server, use **Paper 26.3 build 258 and Java 25**. Players join with Minecraft Java Edition 26.3. [Download and start this build](/en/guide/paper-server).

## Minecraft Version

### Can I run Paper 26.4.1?

UltiTools 7.18.0 [supports only Paper 26.3 build 258](https://github.com/UltiKits/UltiTools-Reborn/blob/v7.18.0/README.md?plain=1#L198). Later builds of 26.3 and Paper 26.4.1 are unsupported.

In a fresh server folder with Java 25, Paper 26.4.1 build 103 and UltiTools 7.18.0, the console showed both `Done` and `UltiTools-API enabled`. Running `version UltiTools` returned `UltiTools version 7.18.0`. A version number alone doesn’t confirm that the plugin started. Check the startup log for `UltiTools-API enabled`. We didn’t install modules or test player connections on that build. This startup check doesn’t establish that you can upgrade an existing server safely.

::: warning Never open a newer world in an older Paper version
Already started the newer version? Keep that folder intact and restore a full backup from before the upgrade in a separate folder. Without a backup, try the installation in a new folder with a fresh world.
:::

### Which release fits an older server?

| UltiTools | Paper | Java |
|---|---|---|
| [7.18.0](https://github.com/UltiKits/UltiTools-Reborn/releases/tag/v7.18.0) | 26.3 build 258 | 25 |
| [6.5.0 (last 6.x release)](https://github.com/UltiKits/UltiTools-Reborn/releases/tag/v6.5.0) | 1.19.2 build 163 through 1.21.x | 17 through 1.20.4, 21 from 1.20.5 |

- Still on Paper 1.21.x and Java 21? You can use 6.5.0. The 6.x series gets no more updates and requires older modules built for it. Avoid 6.3.0. Its `/upm` download addresses have expired. The new addresses are used from 6.3.1 onwards.
- Before moving to 7.x, read the [upgrade guide](/en/guide/upgrade) and check each module’s minimum version in the [module overview](/en/module/). For other releases, follow the requirements in the [release notes](https://github.com/UltiKits/UltiTools-Reborn/releases/latest) for the version you download.

## Server Software

### Paper (Recommended)

Run `version` in the console to check the Paper build and `version UltiTools` to check the plugin version.

### Paper Forks (Purpur, Folia, etc.)

UltiTools targets only the Paper build listed in the table.

- **Folia**: unsupported.
- **Purpur**: untested, with no guarantee that it works.

### Spigot

Plain Spigot is unsupported.

### Unsupported

- CraftBukkit
- Sponge/SpongeForge
- BDS (Bedrock Dedicated Server)

### Modded Servers (Mohist/Arclight, etc.)

Not officially supported. May work, but issues won't be investigated.

## Optional Dependencies

| Plugin | Required? | Purpose |
|--------|-----------|---------|
| Vault | Required for UltiEconomy, optional for specific features elsewhere | Economy API. UltiEconomy does not load without Vault; UltiKits needs it only for paid kits |
| PlaceholderAPI | Depends on the feature | The default UltiSideBar layout needs PlaceholderAPI and its Player, Server and Vault expansions. Otherwise, players may see text like `%player_name%`. The balance line also needs the Vault plugin and an economy plugin. A text-only sidebar needs none of these. Use PlaceholderAPI 2.12.3 or later. Older versions may fail to load on Paper 26.3. |
| LuckPerms | Optional | Permission management, recommended |

With PlaceholderAPI installed, UltiTools tries to download missing Player, Server, Math, Vault and LocalTime expansions after a player joins. Each download is registered individually, and PlaceholderAPI is not reloaded (as of UltiTools 7.13.1). An expansion file that you put into the `expansions` folder yourself is not loaded automatically: run `/papi reload` or restart the server.

## Compatibility with Other Plugins

### Economy Plugins

Vault connects modules to an economy plugin. To charge players, you also need a provider such as [UltiEconomy](/en/module/ultieconomy) to manage balances and payments. Paid menu buttons, paid kits, money trades, paid storage pages and deductions on death need both.

### Login Plugins (AuthMe, etc.)

If you use another login plugin, do not enable the UltiLogin module to avoid command conflicts.

### LuckPerms

Modules use standard Bukkit permissions, so LuckPerms and any other permission plugin can manage them. See [Permissions](/en/guide/essentials/permission).

### BungeeCord/Velocity Proxy Networks

UltiTools does not have a BungeeCord/Velocity plugin. Install UltiTools on each sub-server and connect them all to the same MySQL database. Modules that support it, such as [UltiEconomy](/en/module/ultieconomy), [UltiMail](/en/module/ultimail) and [UltiRemoteBag](/en/module/ultiremotebag), then share their data. Each module page says what is shared.

The following is not shared:

- Configuration, menu and kit files, which stay on each server.
- [UltiBackup](/en/module/ultibackup) backups. Each server lists and restores only its own.

Servers that share a database must be upgraded in a certain order. See the [upgrade guide](/en/guide/upgrade#shared-database).

See [Database & Sync](/en/guide/essentials/database).

## Geyser Compatibility

Geyser is untested. Before inviting Bedrock players, use a Bedrock client to check how chest menus line up and what each slot does when tapped, especially on paid buttons.
