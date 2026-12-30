# Compatibility

## Minecraft Version

| UltiTools | Paper | Java |
|---|---|---|
| [Latest release (7.x)](https://github.com/UltiKits/UltiTools-Reborn/releases/latest) | 26.3 build 258 (exact target) | 25 |
| [6.5.0 (last 6.x release)](https://github.com/UltiKits/UltiTools-Reborn/releases/tag/v6.5.0) | 1.19.2 build 163 or later | 17 for Paper 1.19.2–1.20.4, 21 from Paper 1.20.5 |

When you download a release, check the Paper build and Java version in its release notes. The release notes take precedence.

If you run Paper 1.21 with Java 21, use 6.5.0 and check your modules' own requirements: the minimum varies by module and is currently as high as 7.15.0. Check each module’s page. 6.x can only run the older module releases made for it (mostly 2.x; 3.x for UltiEconomy). 6.x gets no more updates. Do not stay on 6.3.0: the download addresses its `/upm` commands use are gone, and only 6.3.1 and later still work. Read the [upgrade guide](/en/guide/upgrade) before moving to 7.x.

## Server Software

### Paper (Recommended)

Use the Paper build listed for your UltiTools release.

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
| Vault | Required for UltiEconomy, otherwise optional | Economy API. UltiEconomy does not load without Vault; UltiKits needs it only for paid kits |
| PlaceholderAPI | Optional | Placeholder variables. If you install it, use 2.12.3 or later; older versions do not load on Paper 26.3. UltiSideBar still runs without it but does not resolve its placeholders |
| LuckPerms | Optional | Permission management, recommended |

With PlaceholderAPI installed, UltiTools downloads any missing Player, Server, Math, Vault and LocalTime expansions after a player joins. Each one works as soon as it has been downloaded, and PlaceholderAPI is not reloaded (as of UltiTools 7.13.1). An expansion file that you put into the `expansions` folder yourself is not loaded automatically: run `/papi reload` or restart the server.

## Compatibility with Other Plugins

### Economy Plugins

UltiTools integrates with the economy system through the Vault API. Any economy plugin that supports Vault will work. If you install UltiEconomy, it automatically registers as a Vault economy provider.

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

Geyser has not been officially tested. Users have reported that inventory-based GUIs may have display issues on Bedrock clients.
