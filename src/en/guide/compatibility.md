# Compatibility

## Minecraft Version

| UltiTools | Paper | Java |
|---|---|---|
| [7.7.1](https://github.com/UltiKits/UltiTools-Reborn/releases/tag/v7.7.1) | 26.3 build 258 (exact target) | 25 |
| [6.3.0 (historical)](https://github.com/UltiKits/UltiTools-Reborn/blob/v6.3.0/README.md#requirements) | 1.19.2 build 163 or later per the 6.3.0 requirements | 17 for Paper 1.19.2–1.20.4, 21 from Paper 1.20.5 in the 6.3.0 release requirements |

If you run Paper 1.21 with Java 21, consult the 6.3.0 requirements and check your modules' own requirements. See [Upgrading to 7.x](/en/guide/upgrade) before switching release lines.

## Server Software

### Paper (Recommended)

Use the Paper build listed for your UltiTools release.

### Paper Forks (Purpur, Folia, etc.)

Only the listed Paper build is the target for 7.7.1.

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
| Vault | Optional | Economy API, required by UltiEconomy, UltiKits, etc. |
| PlaceholderAPI | Optional | Placeholder variables, required by UltiSideBar, etc. |
| LuckPerms | Optional | Permission management, recommended |

## Compatibility with Other Plugins

### Economy Plugins

UltiTools integrates with the economy system through the Vault API. Any economy plugin that supports Vault will work. If you install UltiEconomy, it automatically registers as a Vault economy provider.

### Login Plugins (AuthMe, etc.)

If you use another login plugin, do not enable the UltiLogin module to avoid command conflicts.

### LuckPerms

UltiTools has official LuckPerms support. See [Permissions](/en/guide/essentials/permission).

### BungeeCord/Velocity Proxy Networks

UltiTools does not have a BungeeCord/Velocity plugin. Install UltiTools on each sub-server and configure a shared MySQL database for data synchronization.

See [Database & Sync](/en/guide/essentials/database).

## Geyser Compatibility

Geyser has not been officially tested. Users have reported that inventory-based GUIs may have display issues on Bedrock clients.
