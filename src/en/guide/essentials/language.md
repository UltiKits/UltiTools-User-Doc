<script setup>
import ManualDiagram from '../../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# Localization

UltiTools 7.x includes English and Chinese. To change just the console language, set `fallback-language: en` in `plugins/UltiTools/config.yml`, leave `language: auto` and run `ul reload` in the console. Check the fallback language in the log. Players still see messages in their client language where available.

## Setting the Language

Set the language in `plugins/UltiTools/config.yml`. For example, use English for players and the server fallback:

```yaml
language: en
fallback-language: en
```

Use `language: auto` to follow each player's client language. The fallback is used for server logs and when a requested translation is missing. If `fallback-language` is automatic, it follows an explicit `language` or uses the server's time zone when both are automatic: the time zones of mainland China, Hong Kong and Macau select Chinese, and all others select English, including UTC, which is common on cloud hosts and in containers. If the console language is not the one you want, set `fallback-language` to `en` or `zh`. Run `/ul reload` after changing these settings.

## Customizing Messages (7.x)

<ManualDiagram kind="steps" title="Change one message" :items="[
  ['Look up the key', 'Read reference/en.yml'],
  ['Override it', 'Edit messages/en.yml'],
  ['Check the result', 'Reload and try the command']
]" />

A key identifies one message. For example, the nested entries `ul`, `reload` and `not_found` form the key `ul.reload.not_found`. Replace `<locale>` in the paths below with `en` or `zh`.

| Messages | Override file |
|---|---|
| Framework | `plugins/UltiTools/messages/<locale>.yml` |
| Module | `plugins/UltiTools/pluginConfig/<module>/messages/<locale>.yml` |

`<module>` is the name `/ul list` shows. For four modules it differs from the page title: `UltiTools-Chat` for UltiChat, `UltiTools-Economy` for UltiEconomy, `UltiTools-Kits` for UltiKits and `UltiTools-Menu` for UltiMenu. An override in the wrong folder is ignored without a message.

1. Find the key of the message you want to change. Framework messages are in `plugins/UltiTools/messages/reference/<locale>.yml`, and those of a loaded module are in `plugins/UltiTools/pluginConfig/<module>/messages/reference/`. These reference files are rewritten at every start, so edits to them have no effect. Put your edits in the override file above, one level up from `reference/`.
2. Create a UTF-8 `.yml` file for the locale you want to change, such as `en.yml`. Include only the keys you want to override. Copy any placeholders from the original value and use MiniMessage tags for formatting. For example, in the framework's `messages/en.yml`:

   ```yaml
   ul.reload.not_found: "<red>No loaded module or connected plugin named <module>.</red>"
   ```

3. After editing framework messages or changing the language settings, run `/ul reload`. For a specific module's override, run `/ul reload <module>`. Unchanged entries still use the bundled translations.

To check the example, run `/ul reload` and then `/ul reload MissingModule` as an operator whose message language is English. Choose a different name if `MissingModule` is already in use. The reply should show the new wording with the name you entered.

If your console also uses English, run `ul reload MissingModule` there to compare the reply with the one in game. This is the original message.

```text
MissingModule is not a loaded UltiTools module or a connected external plugin. Use /ul list to see loaded modules
```

![The original message includes MissingModule and /ul list](/images/modules/guide-language-before-en.webp "Before the change, the message suggests using /ul list.")

After editing and reloading, the same command gives a shorter reply.

```text
No loaded module or connected plugin named MissingModule.
```

![The shorter message still names MissingModule](/images/modules/guide-language-after-en.webp "After reloading, try the same command. Check that the new message still includes the name you entered.")

Here `<red>` sets the color and `<module>` stands for the name you enter. To restore the original message, remove only your override and reload again. If the text stays the same, check the active language and the location of the file.

## Migrating from 6.x

Keep a copy of your old `lang/` files. UltiTools 7.x no longer reads them. Legacy names such as `en-myserver` can still select the base language (`en` in this example). Set `language` to the base locale explicitly and recreate each edit in its new override file. Look up the current dotted key and adapt the value to MiniMessage, including its named placeholders. Renaming the old file alone leaves its old keys and syntax unchanged.

## Legacy instructions (6.x only, from 6.3.0)

::: warning Do not edit the official language files
The official language files belong to UltiTools, and an official file edited in place is restored to the bundled version at every start.
To customise messages, copy an official file, rename it, and select the new name in the main config.
:::

### Where the official language files are

| Messages of | Folder | Official files |
|---|---|---|
| UltiTools itself | `plugins/UltiTools/lang/` | `zh.json`, `en.json` |
| Each module | `plugins/UltiTools/pluginConfig/<module>/lang/` | `zh.json`/`en.json` or `zh.yml`/`en.yml`, depending on the module |

### Three steps

1. **Copy**: in the folder whose messages you want to change, copy an official file under a new name that starts with its language code and a hyphen, keeping the extension. The name before the extension must start with an ASCII letter or digit and contain only ASCII letters, digits, `-` and `_`; a name such as `en.myserver` is rejected and no custom file is read. For example, copy `en.json` to `en-myserver.json`.
2. **Edit**: edit the copy. It may keep only the entries you change.
3. **Select**: set this in `plugins/UltiTools/config.yml`:

   ```yaml
   language: "en-myserver"
   ```

   Then restart the server or run `/ul reload`.

That one setting applies to UltiTools and to every module. Put a copy with the same name in the `lang/` folder of each module whose messages you want to change; a module without one keeps using its official English.

### Messages your copy does not contain

Every entry your copy lacks comes from the official language its name starts with: `en-myserver` uses the official `en`, `zh-myserver` the official `zh`. So a copy may contain only the few lines you change, and every other message still shows.

A name that starts with no shipped language code (for example `myserver`) uses English for the missing messages, and the console shows warnings suggesting a better name: one from UltiTools and one from each module that uses this fallback.

After an upgrade, if an entry in your copy has a different number of `%s`/`%d` placeholders than the new official text, changes a placeholder type at the same argument position (for example `%s` to `%d` or the reverse, even with the same count), or lacks a placeholder such as `{PLAYER}` that the official text has (placeholders you added yourself are kept), that entry uses the official text and the console shows one warning naming the file and the entry. Your file is not changed; update that entry from the new official file.

Give your copy a name no module ships, such as `en-myserver`. A plain language code other than `en` and `zh` (such as `fr`) may match a language file a later release ships; your file would then be treated as an official file and restored (your version kept as `.bak`).

### Your file is never overwritten

A custom file such as `en-myserver.json` is yours: no start, `/ul reload`, upgrade or module update ever writes, replaces or backs it up. The explanatory comments written into module configuration files also use your custom wording. Before deleting or renaming a custom file, switch `language` back to an official code and restart or run `/ul reload` while the custom file still exists; otherwise those comments can keep the custom wording.

### If you edited an official file directly

At every start, an official file that differs from the bundled version is restored to it, and your edited file is kept in the same folder as `<file>.bak` (then `.1.bak`, `.2.bak`, and so on, never overwriting an existing file). The console shows one line saying the file was restored, where the backup is, and how to customise instead. `/ul reload` does the same for UltiTools' official files and for each module's official file of the language in use.

To get your edits back, **copy** the `.bak` file to a custom file (for example `en-myserver.json`) and select it in the main config. Do not rename the `.bak` back: it would be restored again at the next start.

An official file that is read-only, or a symbolic link, is not restored; the console shows a line saying so.

::: tip Before 6.3.0
Before 6.3.0, UltiTools' own messages were never read from a file on disk and modules did not support custom names; a module's official language file you edited directly was kept. On the first start after upgrading from 6.2.x, edited official files of every shipped language in each module are restored, not just the selected language. Look for `.bak` files in each module's `lang/` folder and copy them to custom files as described above.
:::
