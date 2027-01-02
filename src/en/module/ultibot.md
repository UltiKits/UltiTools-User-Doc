# UltiBot (Discontinued)

::: warning Do not install UltiBot
The [repository](https://github.com/UltiKits/UltiBot) is archived and distribution and updates have ended. Remove UltiBot from existing servers. Until then, keep `ultibot.use` restricted to operators, its default, and revoke any grants to ordinary players or groups.
:::

## Current state

The last release, 1.0.0, targeted only Minecraft 1.21 and 1.21.1. It requires an older framework and won’t load on UltiTools 7.x. The GitHub release has no JAR and `/upm` can’t find the module.

## If your server still has it

1. Stop the server and back up `plugins/UltiTools/`.
2. Move the UltiBot JAR from `plugins/UltiTools/plugins/` to a location outside the server folder.
3. Start the server and check that `ul list` in the console no longer shows UltiBot. Delete `plugins/UltiTools/pluginConfig/UltiBot/` only when you’re sure you no longer need those settings.
