# UltiBot (Discontinued)

:::warning
UltiBot is discontinued. Its [repository](https://github.com/UltiKits/UltiBot) is archived, it gets no more updates and it is no longer distributed. Do not install it on a server. If a server still runs it, we recommend disabling and removing it.
:::

## Current state

- There is no JAR to download on GitHub, and it is not in the module catalogue, so `/upm` cannot install it.
- The last version is 1.0.0. It was only adapted to Minecraft 1.21 and 1.21.1.
- 1.0.0 does not load on UltiTools-API 7.x: it uses a class that was removed in 6.3.0.

## If your server still has it

We recommend removing it:

1. Stop the server.
2. Delete the UltiBot JAR file from the `plugins/UltiTools/plugins/` directory.
3. If you do not need the old settings, also delete the `plugins/UltiTools/pluginConfig/UltiBot/` folder.
4. Start the server.

Until you remove it, do not grant the `ultibot.use` permission to ordinary players. Only operators have it by default; if you granted it to a player group before, take it back.
