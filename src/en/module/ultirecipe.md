# UltiRecipe - Custom Crafting Recipes

UltiRecipe is the custom recipe module for the UltiTools ecosystem, allowing server administrators to create workbench crafting recipes through YAML configuration files without writing any code.

::: warning Upgrading from an older version?
Read [Upgrading](#upgrading) first. Stop the server and make a backup before you upgrade.
:::

## Feature Overview

UltiRecipe provides a simple and intuitive way to add custom crafting recipes to your server. All recipes are defined in a YAML configuration file, supporting standard 3x3 shaped recipes that use vanilla Minecraft items as ingredients and output; air and blocks without an item (such as `WATER`) cannot be used. Output items support custom display names and lore lines with `&` color codes for personalization. Recipes can be hot-reloaded after editing the config -- just run a single command instead of restarting the server. No recipe is enabled on first startup; add the examples below yourself.

## Installation

**Method 1: Install via UPM (Recommended)**

```
/upm install UltiRecipe
```

**Method 2: Manual Installation**

1. Install the latest [UltiTools](https://github.com/UltiKits/UltiTools-Reborn/releases/latest) first. This module needs UltiTools 7.8.0 or later; see [Compatibility](/en/guide/compatibility) for the server and Java requirements
2. Download the latest JAR from the [UltiRecipe releases page](https://github.com/UltiKits/UltiRecipe/releases/latest)
3. Place the JAR file in the `plugins/UltiTools/plugins/` directory
4. Restart the server
5. Edit `plugins/UltiTools/pluginConfig/UltiRecipe/config/recipes.yml` to add your recipes

> With either method, the new module loads only after a full restart. Recipe files can reload live, but changing `enabled` also requires a full restart.

## Quick Start

After installation, save the [complete worked example from Configuration](#configuration) to recipes.yml and run `/recipe reload`. Confirm golden_egg appears in `/recipe list` before testing at a crafting table:

**Testing the example recipe (Golden Egg):**

Arrange materials in the crafting table as follows:

```
Apple          Apple          Apple
Apple          Dark Oak Wood  Apple
Dark Oak Wood  (empty)        Dark Oak Wood
```

The result is an egg named "Golden Egg" with a custom lore description.

**Adding your own recipes:**

1. Open the config file `plugins/UltiTools/pluginConfig/UltiRecipe/config/recipes.yml`
2. If the file still says `recipes: {}`, change it to `recipes:`
3. Add your recipe definitions under this one `recipes:`
4. Run `/recipe reload` to apply changes

## Commands

These commands can be run by players and from the console.

| Command | Description |
|---------|-------------|
| `/recipe list` | List all registered custom recipes |
| `/recipe reload` | Reload recipe configuration (removes old recipes, registers new ones) |
| `/recipe count` | Show the number of currently registered recipes |
| `/recipe help` | Show the command help |

Command aliases: `/recipe` and `/ultirecipe` are equivalent.

Tab completion is supported for subcommands (`list`, `reload`, `count`).

### Permissions

| Permission | Description | Default |
|------------|-------------|---------|
| `ultirecipe.admin` | Use all UltiRecipe management commands | OP |

## Configuration

Configuration file path: `plugins/UltiTools/pluginConfig/UltiRecipe/config/recipes.yml`

```yaml
# Enable or disable custom recipes
# Set false and restart fully to disable the commands and service
enabled: true

# Custom recipe definitions
# Each recipe has a unique name as its identifier
recipes:

  # ===== Example Recipe: Golden Egg =====
  golden_egg:
    # Output item configuration
    output:
      material: EGG            # Output item material (vanilla Minecraft material name)
      amount: 1                # Output quantity (range: 1-64)
      name: "&e&lGolden Egg"   # Custom display name (supports & color codes, optional)
      lore:                    # Custom lore lines (supports & color codes, optional)
        - "&7A magical egg made from apples and wood"

    # Recipe shape
    # 3 rows of 1-3 characters each, all the same width (3 are used here)
    # Space means no item in that slot
    # Other characters map to materials defined in ingredients below
    shape:
      - "xxx"    # Row 1: Apple Apple Apple
      - "xyx"    # Row 2: Apple DarkOakWood Apple
      - "y y"    # Row 3: DarkOakWood (empty) DarkOakWood

    # Ingredient mappings
    # Maps characters used in shape to Minecraft materials
    # Each key must be a single character (not a space)
    ingredients:
      x: APPLE           # x = Apple
      y: DARK_OAK_WOOD   # y = Dark Oak Wood

  # ===== You can add more recipes below =====
  # custom_sword:
  #   output:
  #     material: DIAMOND_SWORD
  #     amount: 1
  #     name: "&b&lHoly Sword"
  #     lore:
  #       - "&7A legendary weapon"
  #       - "&7Attack +100"      # Only displayed text; it does not raise the attack damage
  #   shape:
  #     - "D  "
  #     - " D "
  #     - " S "
  #   ingredients:
  #     D: DIAMOND
  #     S: STICK
```

### The generated configuration file

```yaml
# Whether the custom recipe feature is enabled
enabled: true
# Custom recipe list
recipes: {}

# The bundled example is commented out and not active (the file has more notes)
# recipes:
#   example_egg:
#     output:
#       material: EGG
#       amount: 1
#     shape:
#       - "AAA"
#       - "AWA"
#       - "W W"
#     ingredients:
#       A: APPLE
#       W: DARK_OAK_WOOD
```

To try the bundled `example_egg`, delete the line `recipes: {}`, remove the leading `# ` from every line of the example block, save and run `/recipe reload`. Upgrading does not add this example to an existing file.

![A crafting table with five apples and three dark oak wood blocks laid out in the shape of example_egg; an egg appears in the result slot on the right.](/images/modules/ultirecipe-craft-en.webp "UltiRecipe 4.0.0: after a reload, the bundled example_egg recipe works in a crafting table.")

| Key | Type | Default | How it applies |
|---|---|---|---|
| `enabled` | Boolean | true | Creates commands and recipe service at startup; restart after changing |
| `recipes` | Map | {} | Run `/recipe reload` after editing, then check list/count |

::: warning The file may contain only one `recipes:`
- Before you add the first recipe, change `recipes: {}` to `recipes:` (remove the `{}`). Lines added below `recipes: {}` make the file invalid YAML, and the new recipes are not loaded.
- Do not paste a second `recipes:`. If the file has two, only the last one counts and all earlier recipes disappear without a warning.
:::

`/recipe` intentionally takes over the vanilla command; use `/minecraft:recipe` to grant/take vanilla recipes. `/ultirecipe` remains the module alias.

### Shape Rules

- Exactly 3 equal-width rows, each 1–3 characters; these examples use 3
- A space ` ` means no item is required in that slot
- Any other character is mapped to a material in `ingredients`
- The same character appearing in multiple positions means those slots use the same material

### Material Name Reference

Material names use the standard Minecraft names, preferably in uppercase (lowercase and the `minecraft:` prefix also work), for example:

| Common Material | Material Name |
|-----------------|---------------|
| Diamond | `DIAMOND` |
| Iron Ingot | `IRON_INGOT` |
| Gold Ingot | `GOLD_INGOT` |
| Stick | `STICK` |
| Stone | `STONE` |
| Cobblestone | `COBBLESTONE` |
| Oak Planks | `OAK_PLANKS` |
| Apple | `APPLE` |
| String | `STRING` |
| Leather | `LEATHER` |
| Redstone | `REDSTONE` |

For a complete list of material names, see the [Paper Material documentation](https://jd.papermc.io/paper/26.3/org/bukkit/Material.html). The air types and blocks without an item in that list cannot be used in recipes.

### Validation and reload failures

- `output.amount` must be an unquoted whole number from 1–64. 2.0 is accepted; 2.5, 0.5, 100 and the string "1" refuse that entry rather than being truncated or clamped.
- The output material must not be blank. An unknown material, air, a block without an item, an ingredient key longer than one character, or a shape letter with no ingredient keeps the whole recipe from being registered.
- Use three equal-width rows, 1–3 characters per row; the examples use 3×3.
- A malformed entry, a valueless `hollow:`, or a valueless ingredient `D:` is named in the console and skipped, while other valid recipes are still registered.

After a reload, check `/recipe list` and `/recipe count`, not just the success reply.

`/recipe reload` re-reads the file first. If the file is unreadable or has a YAML error, the recipes loaded before stay active and the reply is `Recipes reloaded only in part, N recipes total: reason`. On the same error `/ul reload UltiRecipe` replies that the module failed to reload, and the old recipes stay active. Fix the file, then reload again.

::: warning Do not restart while the file has an error
A restart does not keep the old recipes: the module starts without any custom recipe until you fix the file and restart again. The file itself is not overwritten.
:::

`enabled` is a startup switch: neither reload creates or removes the commands and the service, so restart fully. `/upm uninstall UltiRecipe` takes effect at the next restart; until then recipes and commands keep working, and `/upm revoke UltiRecipe` cancels the removal.

After the server reloads its data packs (for example with `/minecraft:reload`), custom recipes come back on their own. You do not need `/recipe reload`.

### Custom messages

Put the keys you want to change into `plugins/UltiTools/pluginConfig/UltiRecipe/messages/en.yml` (`zh.yml` for Chinese), then run `/ul reload UltiRecipe`. Only include the entries you change, in MiniMessage format. The steps are in [Custom language](/en/guide/essentials/language); for the old 6.x key names see the [UltiRecipe key table](https://github.com/UltiKits/UltiRecipe/blob/master/docs/migration-6x-to-7x.md).

Starting the server does not rewrite existing recipes, and comments you wrote are kept. A panel rewrite drops unknown extra keys inside an entry, so back up the file first.

## Usage Tutorials

### Tutorial 1: Creating a Custom Diamond Sword

Let's create a diamond sword named "Holy Sword" crafted from diamonds and a stick.

Add the following under `recipes:` in `recipes.yml` (if it still says `recipes: {}`, remove the `{}` first):

```yaml
  holy_sword:
    output:
      material: DIAMOND_SWORD
      amount: 1
      name: "&b&lHoly Sword"
      lore:
        - "&7A legendary weapon"
        - "&dHas a chance to trigger holy light on attack"   # Only displayed text; it triggers nothing
    shape:
      - "D  "
      - " D "
      - " S "
    ingredients:
      D: DIAMOND
      S: STICK
```

Save the file and run `/recipe reload`, then arrange in the crafting table:

```
Diamond  (empty)  (empty)
(empty)  Diamond  (empty)
(empty)  Stick    (empty)
```

This crafts the "Holy Sword". `lore` is only text on the item and adds no attributes or skills, so avoid promising effects that players will not get.

### Tutorial 2: Unpacking Two Iron Blocks

Place two iron blocks vertically to craft 18 iron ingots, the same total as unpacking each block separately.

```yaml
  unpack_iron_blocks:
    output:
      material: IRON_INGOT
      amount: 18
    shape:
      - " I "
      - " I "
      - "   "
    ingredients:
      I: IRON_BLOCK
```

On Paper, a custom recipe added at runtime takes precedence when the same crafting grid also matches a vanilla recipe. This two-block pattern keeps the vanilla one-block unpacking recipe available. If you copied the old example, remove the `compressed_iron` entry and run `/recipe reload`. Add this example only if you want the two-block recipe.

### Tutorial 3: Creating an Asymmetric Recipe

Recipes don't need to be symmetrical. Here is a zigzag recipe:

```yaml
  magic_stick:
    output:
      material: BLAZE_ROD
      amount: 1
      name: "&6Magic Wand"
    shape:
      - "G  "
      - "GG "
      - " G "
    ingredients:
      G: GOLD_INGOT
```

### Tutorial 4: Adding Multiple Recipes at Once

You can define any number of recipes in the same configuration file, each with a unique name. Add these entries under the `recipes:` that is already in the file; do not write another `recipes:`:

```yaml
  leather_from_flesh:
    output:
      material: LEATHER
      amount: 1
    shape:
      - "FFF"
      - "FFF"
      - "FFF"
    ingredients:
      F: ROTTEN_FLESH

  cobweb_from_string:
    output:
      material: COBWEB
      amount: 1
      name: "&fHandmade Cobweb"
    shape:
      - "S S"
      - " S "
      - "S S"
    ingredients:
      S: STRING
```

After adding, run `/recipe reload` and all new recipes take effect immediately.

When you design your own recipes, avoid patterns that vanilla already has, otherwise the vanilla result is replaced. The `recipe_two` example (Ender Pearl Pack) on earlier versions of this page used the ender chest pattern, so ender chests can no longer be crafted where it was copied. Delete that entry and run `/recipe reload`.

## FAQ

### Q: What if the plugin doesn't work after installation?

A: Check the following:
- Confirm the UltiTools version is 7.8.0 or later
- Confirm the JAR file is in `plugins/UltiTools/plugins/` (not the root `plugins/` directory)
- Restart fully after replacing the JAR; `/ul reload` alone cannot load it
- Check the enabled message and registered recipe count, not an enabled line alone
- Check that `enabled` is set to `true` in `recipes.yml`

### Q: Config changes not taking effect?

A: After modifying `plugins/UltiTools/pluginConfig/UltiRecipe/config/recipes.yml`, you need to run `/recipe reload` to reload recipes. The reply `Recipes reloaded only in part` means that the file could not be read and the old recipes are still in use; fix the reason it gives. The two most common causes are a leftover `{}` in `recipes: {}` and tabs in the indentation. You can also use `/ul reload UltiRecipe` to reload the whole module.

### Q: How to set up permissions?

A: UltiRecipe commands use a single permission node: `ultirecipe.admin`, which is granted to OPs by default. The custom recipes themselves do not require any permission -- all players can use registered recipes at any crafting table. If you need to restrict recipe usage, consider combining with another plugin.

### Q: What happens if a material name is wrong?

A: If the `output` material name is invalid, the entire recipe is skipped and a warning is printed to the console. An invalid ingredient, multi-character key or missing shape ingredient refuses the entire recipe, with warnings naming the problem. Use `/recipe list` to verify which recipes were successfully registered.

### Q: Can I create shapeless recipes?

A: The current version only supports shaped recipes. The ingredients must follow the relative arrangement defined by `shape`. On Paper, you can also mirror the pattern left to right or shift the whole pattern anywhere it fits in the crafting grid. Shapeless recipes are not supported at this time.

### Q: Are there restrictions on recipe names?

A: Recipe names are YAML keys that become part of the internal Minecraft NamespacedKey (prefixed with `ultirecipe_`). Allowed characters are lowercase letters, digits, `_`, `-`, `.` and `/`. Capitals are converted to lowercase, so two names must not differ only in case. Names with spaces or Chinese characters cannot be registered, and the console shows a warning. Each recipe name must be unique.

### Q: Can the output item have custom enchantments?

A: The current version's configuration supports custom names (`name`) and lore lines (`lore`) only. Enchantments and other NBT attributes are not supported. If you need enchanted output items, use another plugin that explicitly supports that feature; `lore` text alone grants no powers.

### Q: What happens when I set enabled to false?

A: After setting `false` and restarting fully, no custom recipe is loaded and the module's commands are not registered: `/ultirecipe` is unavailable, and `/recipe` is the vanilla command again.

## Upgrading

1. Stop the server and back up the server files and the database.
2. Update UltiTools first, then replace the old UltiRecipe JAR with the latest one and start the server. UltiTools 7.x refuses module JARs of version 2.0.0 and earlier.
3. `config/recipes.yml` needs no changes, and existing values are not replaced.
4. When you come from UltiTools 6.x, custom texts in the old `lang/` files are no longer read. Enter them again as described under "Custom messages" above.

When you update through UPM, `/upm update` finds this module by its catalogue identity `ultirecipe`; reloading and uninstalling use the module name `UltiRecipe`.

## Changelog

The full history is on the [UltiRecipe releases page](https://github.com/UltiKits/UltiRecipe/releases).

### v4.0.0 (2026-12-23)

#### Changed

- Requires UltiTools 7.8.0 or later; an older framework refuses to load it. `config/recipes.yml` and custom messages need no changes.

#### Fixed

- Custom recipes come back on their own after the server reloads its data packs, for example with `/minecraft:reload`. 3.0.0 needed `/recipe reload` or a restart.
- A recipe that the server refuses to register logs a warning and is no longer counted.

### v3.0.0 (2026-12-06)

#### Changed

- Requires UltiTools 7.1.0 or later, Paper 26.3 and Java 25.
- Ingredients and output must be items. Air and blocks without an item are refused.
- With `language: auto`, command replies follow each player's client language; logs and configuration comments use `fallback-language`.
- `lang/` files are no longer read. Custom texts go into `messages/<locale>.yml`.

### v2.0.0 (2026-10-21)

#### Changed

- This version requires UltiTools 6.3.0 or later; an older framework refuses to load it and warns that the UltiTools
  version is outdated. UltiTools 6.2.5 also prints a `NoClassDefFoundError` stack trace for `ConfigConverter` just
  before that warning; the warning names the cause (UltiKits/UltiRecipe#19).

- `plugin.yml` now declares `identify-string: ultirecipe`, the key of this module's entry in the
  UltiCloud catalogue. The framework's update check and `/upm update` skip a module that does not
  declare it, so this module now takes part in both: a later published version carrying the same key
  is reported at startup and can be installed with `/upm update` (UltiKits/UltiTools-Reborn#474).

- `/recipe` takes over the vanilla `/recipe` command of the same name. The vanilla command stays reachable as
  `minecraft:recipe` (UltiKits/UltiRecipe#27).

- (The customisation steps in this entry apply to UltiTools 6.x only; for 7.x see "Custom messages" above.) Language keys were renamed from Chinese sentences to ASCII keys (for example `recipe.help.header`).
  If you customised this module's messages in your own language file -- a copy of an official file
  whose name starts with that file's language code and a hyphen (for example `lang/en-myserver.json`),
  selected with `language: en-myserver` in `plugins/UltiTools/config.yml` -- re-apply those edits to the new
  keys; until then each renamed message shows the text of the official language the name starts with. A copy
  whose name does not start with an official language code and a hyphen is still read, but every message
  it lacks then shows in English, with one warning. An edit made directly in an official
  language file (`lang/en.json`, `lang/zh.json`) is not kept: the framework restores the official files at
  every start and on every module reload and keeps the edited file as `.bak` (UltiKits/UltiTools-Reborn#616). A server that never
  customised messages needs no action.

#### Fixed

- UltiRecipe loads on UltiTools-API 6.3.0. That framework refuses at module load a configuration value
  type it cannot store, and refused this module with `no config converter for
  ...RecipeConfig$RecipeDefinition` (file `config/recipes.yml`, key `recipes`); the module now registers a
  converter for its recipes. An existing `recipes.yml` loads with the same values and is not rewritten,
  and a recipe that cannot be read is skipped with the same warning as before. Two values Bukkit's parser
  used to drop without a word are now named: a recipe written with no value at all (`hollow:`) is skipped
  with `Skipped recipe 'hollow': expected a mapping, found nothing`, and an ingredient written with no
  material (`D:`) skips its recipe with `Skipped recipe '<name>': ingredients.D: has no value` (it used to
  disappear, which refused the recipe as an invalid definition or, beside other ingredients, left its
  shape letter empty) (UltiKits/UltiRecipe#32).

- The comments above the two keys of `config/recipes.yml` (`enabled`, `recipes`) now come from the
  module's language files: a server set to `language: en` writes English comments on a fresh install
  (they were Chinese in every language). The comments the framework wrote on these two keys, the Chinese
  ones earlier versions wrote included, switch to the server's language at the next start, and after you
  change `language` and run a bare `/ul reload`; values are untouched, and a comment you wrote yourself is kept as
  you wrote it (UltiKits/UltiTools-Reborn#611) (UltiKits/UltiRecipe#31).

- `/ul reload UltiRecipe` no longer replies a plain success when `config/recipes.yml` cannot be read again.
  An invalid or unreadable file is caught by the framework's own configuration reload, which runs before
  this module's reload code (UltiKits/UltiTools-Reborn#589): the reply is `Module UltiRecipe failed to
  reload: <cause>`, the cause naming `config/recipes.yml`, the console shows the framework's SEVERE line,
  and the recipes loaded before stay registered. If a later re-read by the module itself fails, the module
  records it in the framework's reload report, so the reply says the reload was partial and names the file
  and the error (UltiKits/UltiRecipe#30).

- `/recipe reload` no longer replies `Recipes reloaded!` when `config/recipes.yml` could not be read again
  (an unreadable file, invalid YAML): it replies `Recipes reloaded only in part, <n> recipes total: <reason>`,
  where the reason names the file and the error, and the recipes loaded before stay registered
  (UltiKits/UltiRecipe#33).

- A recipe in `config/recipes.yml` whose `shape` uses a letter with no entry under `ingredients` is no
  longer registered, and a console warning names the recipe and the letter as written, for example
  `Recipe 'sword' not registered: shape letter 'S' has no ingredient`; every such letter is named once.
  The server used to turn that letter into an empty slot, so the recipe crafted from a pattern nobody
  wrote (UltiKits/UltiRecipe#29).

- A fractional `output.amount` in `config/recipes.yml` (for example `2.5`) now refuses that recipe with a
  warning quoting the value as written: `Skipped recipe '<name>': output.amount: expected a whole number,
  found 2.5`. It used to be truncated without a word, so `2.5` registered a stack of 2, and `0.5` was
  reported as `value 0`, a number nobody wrote. `2.0` still means 2 (UltiKits/UltiRecipe#24).

- A recipe in `config/recipes.yml` with an ingredient the module cannot use — an unknown material, or
  an ingredient key longer than one character — is no longer registered. Each such ingredient is named
  as written in a console warning, for example
  `Recipe 'partial' not registered: ingredient 'S' names an unknown material 'NOT_A_MATERIAL'`.
  The ingredient used to be skipped and the rest of the recipe registered, which the server turned into
  a different recipe that could be crafted with fewer materials, or into an unexplained index error
  (UltiKits/UltiRecipe#21). The warnings for an unknown output material and for a shape without three
  rows now also quote the value as written.

- `/recipe reload` now reads `config/recipes.yml` again before it re-registers the recipes, so an
  edit made while the server is running takes effect without a restart. It used to re-register the
  recipes held in memory since start-up. If the file cannot be read, the recipes loaded before are
  registered again and a console warning names the error (UltiKits/UltiRecipe#12).

- `language: en` now applies to the `/recipe` command description, which showed the Chinese
  sentence in every language because it was missing from both language files, and to the eleven
  console lines written while recipes are loaded, registered and removed (`Registered recipe: …`,
  `Skipped recipe '…': …`, `Invalid output for recipe: …`, `Unknown material '…' in recipe: …` and
  the rest), which were fixed English text, including the reason after the colon in
  `Skipped recipe` and `Invalid output for recipe` (`expected a mapping, found …`,
  `value 100 is out of range [1, 64]`, …). Their English wording is unchanged; under
  `language: zh` they are now Chinese, except the YAML path and the offending value, which are
  printed as written.

- A recipe's `output.material` and `output.amount` are now checked against the constraints
  declared on them (`@NotEmpty`, and `@Range(min = 1, max = 64)` inclusive at both ends). Neither
  was checked by anything before: the framework validates only a configuration class's own
  top-level keys and never recurses into a recipe entry, and this module added no check of its
  own. **What changes for an operator:** an `output.amount` outside 1-64 used to register and
  craft as written — `amount: 100` produced a stack of 100 — and is now refused with
  `Invalid output for recipe: <name> - output.amount: value 100 is out of range [1, 64]`. It is
  refused, not clamped: a server that relies on an out-of-range stack size must change that entry,
  and will be told exactly which one. An empty or whitespace-only `output.material` was already
  refused, but through `Material.matchMaterial` failing, so it produced the same
  `Invalid output material for recipe: <name>` line a misspelled material produces; it now reports
  `Invalid output for recipe: <name> - output.material: must not be empty`, so a blank field and a
  typo are finally distinguishable in the log. In both cases only the offending entry is skipped —
  every other recipe in the file still registers (UltiKits/UltiRecipe#14).

- `/ul reload UltiRecipe` now reloads this module's configuration (`config/recipes.yml`) and
  refreshes its language files before the module re-registers its recipes. Previously this module
  replaced the framework's reload method, so neither step ran. UltiTools 6.3.0 also reports
  `@ConditionalOnConfig` drift and logs its own per-module reload line at this point
  (UltiKits/UltiRecipe#11).

- `/upm uninstall UltiRecipe` still removes this module's custom recipes first, and now also really
  removes its `/recipe` (`/ultirecipe`) command afterwards. Previously this module replaced the
  framework's unload method, so the command stayed active until the server restarted
  (UltiKits/UltiRecipe#11).

- Custom recipes in `config/recipes.yml` now load. In every released build of this module, a file
  whose `recipes` map held at least one entry aborted the module's load with a
  `ClassCastException`, so no custom recipe was registered and `/recipe list`, `/recipe count` and
  `/recipe reload` fell through to Minecraft's own unrelated `/recipe` command; only the shipped
  empty default (`recipes: {}`) loaded. There is no earlier version to roll back to - the defect
  is present in this module's first commit. An entry whose structure cannot be read - a value that
  is not a mapping, an `output` that is not a mapping, an `output.amount` that is not a number, a
  `shape` that is not a list - is now skipped on its own, with a warning naming that entry and the
  reason, and every other entry in the file still registers. An entry that leaves out `output`,
  `shape` or `ingredients` entirely, or supplies an `ingredients` block with nothing usable under
  it, is refused with `Invalid recipe definition for: <name>`, which names the entry
  (UltiKits/UltiRecipe#16).

### v1.0.0 (2026-02-15)

Added:
- YAML-driven shaped crafting recipes
- Support for all vanilla Minecraft materials
- Custom output item names and lore (with `&` color codes)
- Custom output quantities (1-64)
- Hot reload recipes (`/recipe reload`)
- Recipe listing (`/recipe list`)
- Recipe count display (`/recipe count`)
- Tab completion support
- `@ConditionalOnConfig` conditional registration, can be fully disabled via config
- Chinese and English language packs
