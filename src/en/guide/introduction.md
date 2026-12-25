---
footer: false
---

# Introduction

UltiTools is a modular plugin framework for Minecraft Paper servers.

## What is UltiTools?

First released in 2020 and now in its 7.x series, UltiTools uses a **core + modules** architecture: the core framework handles module loading, data storage, and configuration, while all features (essentials, chat, menus, economy, etc.) are provided as independent modules that you install on demand.

## Features

- **Modular**: 15 official modules, install only what you need
- **UPM Package Manager**: Install and update modules with `/upm install`
- **Multiple Storage Backends**: JSON, SQLite, and MySQL
- **Cloud Panel**: First [link the server](/en/guide/essentials/account-bind) with `ulticloud login` in the console, then view its status and logs at [panel.ultikits.com](https://panel.ultikits.com). Actions such as running commands and changing files are off by default; turn them on under `ultipanel.capabilities` in `config.yml`
- **Multi-Language**: Built-in Chinese and English support with customizable language files
- **Free and Open Source**: The UltiTools framework and all official modules are free and open source. The web panel can be used for free and also has a paid Pro plan

## System Requirements

| Requirement | Details |
|-------------|---------|
| Minecraft Version | 26.3 |
| Server Software | Paper 26.3 build 258 (exact target of the latest UltiTools release) |
| Java Version | Java 25 |
| Optional Dependencies | Vault, PlaceholderAPI, LuckPerms |

Plain Spigot is unsupported. For older releases, see [Compatibility](/en/guide/compatibility).

## Quick Links

- [Quick Start](/en/guide/quick-start) — Install and run in 5 minutes
- [Module List](/en/module/) — Browse all official modules
- [GitHub](https://github.com/UltiKits) — Source code and issue tracking
