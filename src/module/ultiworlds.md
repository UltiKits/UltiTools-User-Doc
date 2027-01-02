<script setup>
import ManualDiagram from '../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# UltiWorlds

想在生存服旁边开一张独立地图？用 UltiWorlds 创建或导入世界，再决定谁能进入、能改哪些方块、能否把物品带过去。

::: danger 先分清卸载和移除
在 5.3.0，`/world unload` 保存并关闭世界，设置还在。`/world delete` 确认后还会删除管理设置（包括保护），并从启动列表移除，磁盘上的存档仍在。**2.0.0 会永久删除存档。** 先备份整服，核对版本和世界名，再看[移除世界](#移除世界)。
:::

<div class="module-gallery">

![五个世界中有一个标着金色锁图标](/images/modules/gallery/ultiworlds-1-list-zh.webp "世界列表在同一页显示 5 个世界的类型、在线人数和锁定状态。")

![樱花林中的传送成功消息和手持的粉红色花簇](/images/modules/gallery/ultiworlds-2-teleport-zh.webp "传送到樱花山谷后，落脚点就在樱花林中。")

![并排的两个背包分别装有矿物和花木](/images/modules/gallery/ultiworlds-3-inventory-zh.webp "开启背包隔离后，同一玩家在主服世界保留采矿装备，在樱花林使用另一套采集工具。")

</div>

升级时先停服，备份配置和数据，移走旧的 UltiTools 和 UltiWorlds JAR，放入新的 JAR，再启动服务器。`/ul reload` 不会加载新 JAR。

::: warning 从旧版本升级？
先看[升级提醒](#升级)，在停服前检查世界保护开关，再停服备份。
:::

## 功能概述

- **新地图**。按[快速入门](#快速入门)创建普通世界。要选下界、末地、地形或种子，用 `/world wizard`。
- **已有存档**。先看[加载已有地图](#加载已有地图)。导入会移动文件。
- **玩家背包**。默认跟着玩家走。想把创造服物品留在创造世界，先看[背包隔离](#教程四-配置背包隔离)。

## 安装

需要 [UltiTools](https://github.com/UltiKits/UltiTools-Reborn/releases/latest) 7.15.0 或更高版本。选一种方式安装。

- **手动安装**。停服后从 [UltiWorlds 发布页](https://github.com/UltiKits/UltiWorlds/releases/tag/v5.3.0)下载 `UltiWorlds-5.3.0.jar`，放进 `plugins/UltiTools/plugins/`，再开服。
- **通过模块管理器安装**。管理员在游戏里输入 `/upm install UltiWorlds`，用 `/upm pending` 确认有兼容版本加入安装清单，再完整重启。控制台输入时去掉开头的 `/`。

输入 `/ul list`，确认能看到 `UltiWorlds` 和版本号。本文以 5.3.0 为例。

![模块清单中有 UltiWorlds 5.3.0](/images/modules/ultiworlds-loaded-530-zh.webp "检查 /ul list 返回的版本。")

::: warning 服务器目录不能是符号链接
如果服务器所在路径中含有符号链接，创建和加载世界会被拒绝。请使用真实路径。
:::

## 快速入门

用管理员账号在游戏里试一次。例子假设默认世界叫 `world`，新世界叫 `myworld`。先用 `/world list` 查名称，确认没有同名存档。

1. 输入 `/world create myworld`，等聊天栏提示创建成功。
2. 输入 `/world tp myworld`，再用 `/world info` 确认你在 `myworld`。
3. 找到安全的落脚处，朝向玩家到达时应看到的方向，输入 `/world setspawn`。
4. 距上次传送超过 10 秒后，用 `/world tp world` 回去。再打开 `/world`，点新世界，检查落点。普通玩家需要[使用权限](#权限节点)。

![聊天栏提示正在创建 garden，随后确认创建成功](/images/modules/ultiworlds-create-zh.webp "图中新世界叫 garden。等第二条消息确认创建成功后再传送。")

`/world` 每页最多列出 8 个世界，显示环境和在线人数。悬停查看详情，选中世界就会尝试传送。加载[服务器材质包](/guide/essentials/module#dialog-panel)后，玩家看到页首所示的面板。未加载时会打开普通对话框，操作相同。悬停时，「⛔ 已禁止」默认用亮红色显示。

客户端无法显示对话框时，用 `/world list` 查看可见世界。服务器开启传送命令后，可用 `/world tp <世界>` 传送。确认移出世界仍需对话框。

::: tip 让新世界在重启后自动加载
创建或加载的世界不会自动写入启动列表。请在 `config/worlds.yml` 中添加：

```yaml
load_worlds_on_start:
  - "myworld"
```

忘记添加时世界不会丢失，执行 `/world load myworld` 就能再次打开。
:::

## 使用教程

### 教程一：使用向导创建世界

向导模式提供交互式引导，适合不熟悉命令参数的管理员：

```
/world wizard
```

![向导在聊天栏询问世界名](/images/modules/ultiworlds-wizard-zh.webp "直接回复世界名，输入 cancel 可退出。")

向导会依次询问：
1. 世界名称（只能使用字母、数字、下划线和连字符）
2. 环境类型（1=主世界 / 2=下界 / 3=末地）
3. 地形类型（1=标准 / 2=超平坦 / 3=放大化 / 4=巨型生物群系）
4. 是否生成建筑物（村庄、神殿等）
5. 世界种子（输入 `random` 使用随机种子；客户端通常不能发送空消息）
6. 确认创建

每一步有 60 秒输入时限，超时自动取消。随时输入 `cancel` 可取消操作。

如果提示未能完成创建，原因写在控制台，例如「无法创建世界 …：…」。用 `/world create` 创建失败时也一样。

创建成功后，向导会把你传送到新世界。如果提示没有安全的落点，世界已经建好，处理方法见[传送落点](#arrival)。

创建后，把世界加入 `load_worlds_on_start`，这样重启后会自动加载。

### 教程二：配置世界规则

先关闭玩家互相攻击，再把难度调为和平。每行单独执行。

```text
/world set myworld pvp false
/world difficulty myworld PEACEFUL
```

![聊天栏确认 pvp 为 false，难度为 PEACEFUL](/images/modules/ultiworlds-rules-zh.webp "再用 /world info myworld 核对。")

其他设置按需选用。关闭天气变化不会让正在下的雨立刻停下。

```text
/world set myworld monsters false
/world set myworld weather false
/world set myworld displayname 我的世界
/world set myworld description 这是一个和平的世界
/world set myworld icon EMERALD
```

显示名称可以使用 `&a` 等颜色代码，在世界列表和聊天（传送提示、`/world list`）中都会显示为颜色。

用 `/world set myworld icon EMERALD` 设置图标。面板会按下表替换部分物品。从 UltiTools 7.15.2 起，面板图标没有对应图像时会显示替代纹理。在 7.15.0 和 7.15.1 上，这些图标可能留空。

| 配置的物品 | 面板图标 |
| --- | --- |
| `GRASS_BLOCK` | `OAK_SAPLING` |
| `CHEST`, `TRAPPED_CHEST`, `BARREL` | `BUNDLE` |
| `ENDER_CHEST` | `ENDER_PEARL` |
| `TNT` | `FIRE_CHARGE` |
| `COMPASS`, `CLOCK` | `MAP` |
| `SHIELD` | `IRON_HELMET` |
| `PLAYER_HEAD` | `LEATHER_HELMET` |

#### PVP 设置怎么生效 {#pvp-rule}

世界自身也有一条 PvP 规则，也就是 `/gamerule pvp` 看到的那一项。两边都为开时，玩家才能互相攻击。

- `/world set <世界> pvp <true/false>` 保存设置，并立即修改世界自身的规则。
- 设置为关时，每当有玩家从别的世界进入，规则都会被关掉。
- 用 `/gamerule` 或其他插件关掉的 PvP，玩家进入后仍保持关闭。要重新打开，请执行 `/world set <世界> pvp true`。
- `/world info` 和世界列表里的 PVP，只有设置和规则都为开时才显示“已启用”。
- 从 4.0.3 或更早版本升级、并且多台服务器共用数据库时：如果某个世界的 PVP 设置在别的服务器改回了开，而本服的规则没有跟着打开，请在本服执行一次 `/world set <世界> pvp true`。

### 教程三：配置世界保护

用 `/world protect myworld` 一次开启下面四项保护。把 `myworld` 换成你的世界名。测试时用没有 `ultiworlds.bypass.protection` 权限的普通玩家，这项权限能绕过前三项限制。

- **破坏保护**（`protectBreak`）禁止破坏方块、用桶舀取液体或捕捉水生生物、打掉展示框里的物品。玩家也不能用近战或弹射物破坏画、展示框、盔甲架、船和矿车，或伤害动物、村民等非怪物生物。玩家投出的滞留型伤害药水也伤不到这些生物。挤奶不受影响。玩家之间的伤害由 [PVP 设置](#pvp-rule)控制。
- **放置保护**（`protectPlace`）禁止放置方块、播种、铺红石粉和线，也禁止倒出桶里的东西、挂画和展示框、放置盔甲架、船、矿车和末影水晶。
- **交互保护**（`protectInteract`）禁止开门、按按钮、开箱、触发压力板、踩坏耕地、锄地、使用骨粉或打火石。左键点击也不能让龙蛋传送或让音符盒发声。玩家不能往展示框里放东西、转动物品或给盔甲架换装。仍可交易、骑乘和喂养。
- **爆炸保护**（`protectExplosion`）阻止苦力怕、TNT、床和重生锚等引起的爆炸破坏方块。玩家仍会受到爆炸伤害。

**能挖能放，但不能开箱**。从 5.3.0 起，三个开关各管各的。在游戏里依次执行下面三条命令，爆炸保护保持原样。

```
/world set myworld protectInteract true
/world set myworld protectBreak false
/world set myworld protectPlace false
```

![村庄世界已开启交互保护，关闭破坏和放置保护](/images/modules/ultiworlds-build-530-zh.webp "图里的世界名是 village。核对三个开关，只有 protectInteract 是 true。")

让普通玩家挖一块泥土，再手持木板右键点击箱子侧面。泥土能挖掉，木板能贴着箱子放下，箱子不会打开。空手右键也打不开箱子。

**能开箱，但不能挖也不能放**。先用 `/world protect myworld` 开启全部保护，再用 `/world set myworld protectInteract false`。这样玩家可以开门、开箱、操作展示框、给盔甲架换装，也能锄地、踩坏耕地和使用骨粉。破坏和放置保护仍开着，所以玩家不能舀水，也不能倒水或岩浆。

![启用完整保护后单独关闭交互保护](/images/modules/ultiworlds-protect-zh.webp "用普通玩家试开门，再对着石地倒水。门能打开，水应留在桶里。")

::: warning 保护范围与已知限制
- 着火的箭仍能引爆 TNT 矿车，爆炸可能伤到附近的生物。
- 开启全部保护后，玩家不能放置坐垫（`Cushion`），但仍能破坏已有的坐垫。只关掉交互保护后，玩家也能放置坐垫。
- 开着交互保护时，水桶对准栅栏，水可能倒在旁边，潜行也无法避免。
- 拿桶或船点击箱子、炼药锅时如果没有反应，按住潜行键，选有足够空间的位置再试。

**5.2.0 及更早版本**从完整保护开始，只关放置保护仍放不了方块，只关破坏保护时会提示禁止交互，但按住左键约 1 秒仍可能挖掉泥土。

**5.1.0 及更早版本**即使开了完整保护，玩家仍可能从深水舀水、打掉展示框和框里的物品、打碎盔甲架或打伤动物，单独关闭交互保护后还可能倒水和岩浆。暂时不能升级又要限制这些操作时，请另用专门的保护插件。
:::

要关闭全部保护，用 `/world unprotect myworld`。

### 教程四：配置背包隔离

默认关闭时，背包随玩家走。打开 `world_isolation.enabled` 并重启后，同组世界共用一套背包。跨组时，模块把离开组的物品存进数据库，再取出目标组的物品。第一次去没有记录的组，背包为空。

<ManualDiagram kind="steps" title="保留默认分组，只开启隔离后试一次" :items="[
  ['world', '带着 3 颗钻石出发'],
  ['第一次到 myworld', '背包为空，拿 2 个橡木原木'],
  ['回到 world', '看到 3 颗钻石'],
  ['再去 myworld', '看到 2 个橡木原木']
]" />

**关掉总开关不会把几套背包合在一起。** 重启后，玩家带着身上的物品跨世界，其他组已存的物品仍在数据库里。切换前先把各组要取出的物品放到对应世界的普通箱子，停服备份数据库、世界目录和配置。重新启用前在副本上核对各组物品。`separate_*` 只控制单项。

**第一次启用**

1. 停止服务器，备份数据库、主世界文件夹（玩家数据在里面）和 `config/worlds.yml`。
2. 编辑 `config/worlds.yml`。每组写成「标识=世界,世界」：

   ```yaml
   world_isolation:
     enabled: true
     separate_inventory: true
     separate_ender_chest: true
     separate_experience: true
     shared_worlds:
       - "group_0=world,world_nether,world_the_end"   # 主世界三维度共享背包
       - "group_1=creative_world"                      # 创造世界独立背包
   ```

3. 启动服务器，确认控制台没有关于 `shared_worlds` 的错误。

这样配置后：
- 主世界（world）、下界（world_nether）和末地（world_the_end）共享同一套背包
- creative_world 有独立的背包
- 其他未列出的世界各自拥有独立的背包

玩家在不同组的世界间切换时，背包和末影箱会自动保存和加载。

**分组的写法**

- 标识是 `group_` 加一个数字，例如 `group_0`、`group_12`，不能重复。
- 要么每一组都写标识，要么都不写。都不写时，第一次启用隔离启动会按顺序自动加上 `group_0=`、`group_1=`……
- 世界名用逗号分隔，不区分大小写。同一个世界写在两组里时，只算第一次出现的那组，控制台会警告。

**以后增加或修改分组**

物品按分组标识保存，没写进任何组的世界按世界名保存。改分组不会搬动已存的物品：如果改完后没有世界再用原来的标识或世界名，玩家会看到空背包，没有提示，旧物品留在数据库里。先看你的改动需要清空哪些世界：

| 改动 | 改之前要清空的世界 |
|------|------|
| 把新建的、还没有人进去过的世界加进组 | 不用清空 |
| 把已经在用、没写进任何组的世界加进新组或已有的组 | 这个世界 |
| 删除一个组，或给它换标识 | 这个组的所有世界 |
| 把世界移到另一组，或移出来单独使用 | 原来的组还有其他世界时不用清空，物品留在原来的组，去那些世界就能拿到；没有其他世界时，清空原来组的所有世界 |
| 合并两组 | 保留一组的标识，清空另一组的所有世界 |
| 把一组拆成两组 | 不用清空，物品留给保留原标识的那组，拆出去的世界从空背包开始 |

不用清空时，做第 1、4、5 步。需要清空时，按顺序做完全部步骤：

1. 停止所有共用这个数据库的服务器，备份数据库和每台服务器的整个文件夹，然后重新启动。
2. 让每个去过这些世界的玩家逐个进入要清空的世界（同一组进其中一个即可），把背包、盔甲、副手和末影箱里的东西全部放进**这个世界里的普通箱子**，再去一个分组不变的世界。不能把物品带走：身上的物品和末影箱都会随分组切换。普通箱子属于世界，不受分组影响。启用了隔离的经验、生命值、饥饿值和药水效果不能这样转移，改完后从初始状态开始。
3. 停止所有服务器，确认没有玩家的物品留在里面。两项检查都要做：

   在数据库中执行下面的查询。SQLite 的文件是 `plugins/UltiTools/sqliteDB/UltiWorlds.db`。把 `skyblock` 换成要清空的世界名；清空的是组时，`group/group_1` 和 `group_1` 两种写法都要查。

   ```sql
   SELECT player_uuid, world_group FROM ulti_world_inventory
   WHERE world_group IN ('skyblock', 'group/group_1', 'group_1')
     AND (REPLACE(REPLACE(SUBSTR(inventory_data, 9), 'A', ''), '=', '') <> ''
       OR REPLACE(REPLACE(SUBSTR(ender_chest_data, 9), 'A', ''), '=', '') <> '');
   ```

   在服务器文件夹中查找在这些世界里下线的玩家。把 `world` 换成主世界的文件夹名，把 `skyblock` 换成要清空的世界名，再用组标识（例如 `group_1`）查一次：

   ```bash
   zgrep -il 'skyblock' world/players/data/*.dat
   ```

   查询列出的玩家还有物品存在那里（6.x 留下的记录即使是空的也会列出）。文件名是玩家的 UUID，查到的玩家可能是在那里下线的，也可能只是在那里睡过床。只要有列出的玩家，就用原来的分组启动服务器，请他们上线做第 2 步，再停服检查。数据库查询要做到不再列出任何人；文件查找可能仍会列出睡过床的玩家，他们本人确认做过第 2 步即可。使用 JSON 存储或没有 `zgrep` 命令时，请按名单逐个确认。有人联系不上、无法确认时，先不要改分组。
4. 保持服务器停止，修改每台服务器的 `worlds.yml`。新增的组使用从未用过的数字：

   ```yaml
   shared_worlds:
     - "group_0=world,world_nether,world_the_end"
     - "group_1=creative_world"
     - "group_2=skyblock,skyblock_nether"      # 新建的世界，还没有人进去过
   ```

5. 启动服务器并查看控制台，然后请清空过的玩家回到原来的世界，从箱子里取回物品。

已有的组要保留原来的标识。组的先后顺序可以调整。删除的组不要再用它的标识，除非是按下面的步骤找回物品。不要修改 `shared_world_ids_migrated`。

多台服务器共用一个数据库时，物品只按玩家和标识区分，不区分服务器：两台服务器上的 `group_1` 是同一份背包，没写进组的同名世界也一样。请统一规划所有服务器的标识，「从未用过的数字」是指在每台服务器上都没用过。

**已经改了分组，物品看不到时**

旧物品还在数据库里，改回原来的分组就能再看到：

1. 让受影响的玩家把改分组之后得到的物品放进该世界的普通箱子，再去一个分组不变的世界。没来得及放的物品会留在新标识下。
2. 停止所有共用数据库的服务器，备份数据库和每台服务器的整个文件夹。
3. 把 `shared_worlds` 改回原来的样子，标识也要和原来相同。原来没写进组的世界，从组里删掉。
4. 启动服务器。玩家进入该世界时，旧物品会重新出现。
5. 仍要改分组时，按上面的步骤先清空再改，并给这些世界用同一个新标识，留在新标识下的物品才会再出现。

::: warning 新增的组没写标识，背包就不会切换
如果只写 `"creative_world"` 而其他组已有标识，进出这个世界时背包不会切换。玩家每次进入时会看到「背包切换失败，物品已保留。请返回原世界或联系管理员。」；直接在这个世界上线时没有提示。启动时控制台会报错，并说明应该怎么写。请补上标识后重启。重启后，进出过这个世界的玩家身上的物品可能会存成恢复副本，处理方法见下面的「使用恢复副本」。

两项之间单独一行的注释也会让首次自动转换失败。请把注释移到 `shared_worlds:` 的上方再重启。写在行尾的注释没有影响。
:::

**切换失败时**

- 玩家看到「背包切换失败，物品已保留。请返回原世界或联系管理员。」时，身上的物品还在。请让玩家返回原来的世界，再查看控制台中的原因。
- 数据库较慢时，可以在 `plugins/UltiTools/config.yml` 中调大 `mysql.socketTimeout`（单位毫秒，默认 30 秒，`0` 表示不限时），然后重启。
- 使用 SQLite 时，断电或系统崩溃可能丢失最近几次保存。要让每次保存都立即写入磁盘，把同一文件中的 `sqlite.synchronous` 设为 `FULL` 并重启。

**关闭再打开某个 `separate_*` 选项**

改动前先停止服务器，备份数据库、主世界文件夹和 `worlds.yml`。选项关闭期间，对应的内容跟着玩家走，不随世界切换。重新打开后，玩家先保留身上的内容，下次换组时存回关闭之前所属的组。如果那个组已经进不去（世界被移除或分组改了），内容会存成恢复副本。

**使用恢复副本**

恢复副本保存在数据表 `ulti_world_inventory` 中，键的形式是 `recovery/<UUID>`。玩家和控制台会收到「已将 … 携带的背包保存到 ulti_world_inventory，恢复键为 …」。归还之前：

1. 停止服务器并备份数据库。
2. 找出该玩家在这张表里的所有行，包括各个组和其他恢复副本。
3. 与恢复副本逐一比对，只归还其他行中都没有的物品，因为同一件物品可能也保存在别的行里。

### 教程五：使用传送后命令

这些命令以控制台身份执行。只在测试世界试用。下面给到达的玩家加速，再查看列表。

```text
/world postcmd myworld add effect give {player} speed 600 1
/world postcmd myworld list
```

![传送后命令列表中有一条加速命令](/images/modules/ultiworlds-post-zh.webp "检查玩家占位符和持续时间。")

也可以用 `/world postcmd myworld add gamemode survival {player}` 切到生存模式。`/world postcmd myworld clear` 会清空这个世界的**全部**传送后命令，先记录列表。

支持的占位符：
- `{player}` -- 玩家名
- `{world}` -- 目标世界名

只有通过 `/world tp` 和点击世界列表传送时才会执行。用传送门、其他插件或原版命令进入世界时不会执行。

::: danger 不要把 `world delete` 设为传送后命令
传送后命令以服务器控制台身份执行。30 秒内两次传送就等于在控制台确认了移除，传送的玩家不会收到任何提示。能添加传送后命令的 `ultiworlds.admin.settings` 权限只应交给可信的管理员。
:::

### 教程六：管理世界访问

用 `/world block myworld` 临时封禁并移出玩家，结束后用 `/world unblock myworld` 恢复进入。

![myworld 先禁止进入，再允许进入](/images/modules/ultiworlds-access-zh.webp "解封只取消封禁，其他限制仍然有效。")

用 `/world set myworld locked true` 锁定世界。`/world set myworld hidden true` 只从列表隐藏，知道名字的人仍能尝试传送。把 `true` 改为 `false` 可撤销。

- 只有 `/world block` 会把已经在里面的玩家移出。`/world set … blocked true` 和 `locked true` 只阻止之后的进入。
- `/world block`、`/world unload` 和 `/world delete` 移出玩家时，不检查玩家有没有默认世界的权限，默认世界被封禁或锁定时也能移过去。玩家到达默认世界的什么位置，见[传送落点](#arrival)。
- 如果有玩家没能移出，例如传送被其他插件取消，管理员会看到「有 … 名玩家未能移到默认世界，仍在世界 … 中。」。这时卸载和移除会失败，世界保持加载；`/world block` 的封禁照样生效。
- 要阻止玩家进入世界，请使用锁定、封禁或 `permission_per_world`。`tp_to_world.enabled: false` 只关闭 `/world tp` 命令，玩家仍可以点击世界列表传送。
- 开启 `permission_per_world: true` 后，玩家自己前往默认世界也需要权限。请给玩家授予默认世界的权限，否则他们回不去：

  ```
  /lp group default permission set ultiworlds.world.world true
  ```

### 移除世界

只想暂时关闭？先通知玩家，执行 `/world unload myworld`，需要时再用 `/world load myworld`。设置和存档都保留。

![myworld 卸载后重新加载成功](/images/modules/ultiworlds-reload-zh.webp "临时关闭不需要执行 delete。")

`/world delete` 会保存并卸载世界，把它从 `load_worlds_on_start` 中去掉，并删除它的 UltiWorlds 设置。存档保留在磁盘上，成功消息会写明目录。默认世界和 `protected_worlds` 中的世界会被拒绝，不区分大小写。

::: warning 2.0.0 会删除存档
如果还在使用 2.0.0，此命令会永久删除存档。确认前请检查已安装的版本，并先备份。
:::

**在游戏内**执行 `/world delete myworld`，核对世界名后，在 30 秒内点面板上的「确认移出」（普通对话框为「确认移出 myworld」）。取消或关闭窗口不会移出世界。

![移出 myworld 前的确认窗口，左侧可以取消](/images/modules/ultiworlds-remove-zh.webp "核对名字，不确定就取消。")

**在服务器控制台**：执行 `world delete myworld`，30 秒内再执行一次完全相同的命令（大小写也要相同）。

RCON、命令方块和 UltiCloud 不能移除世界，会收到「只有玩家或服务器控制台可以删除世界。」。UltiCloud 的 `data.output` 会显示这条回复。请改用游戏内命令或服务器控制台。定时任务、菜单和礼包等以控制台身份执行的命令与控制台共用同一次确认，请不要在其中配置 `world delete`。

等待确认的 30 秒内，不要用其他插件或手动方式替换同名世界，否则确认会作用到新的世界。

**找回已移除的世界**：执行 `/world load myworld`。地形和建筑都在，但之前的设置和保护不会恢复，也不会自动加入 `load_worlds_on_start`，需要重新设置。

**彻底删除存档**：停止服务器，核对成功消息中的目录和你的备份，再手动删除该目录。

### 加载已有地图

可以把下载的地图或 6.x 的旧存档导入为一个世界。先在服务器副本上试一次，再在正式服操作。

1. 停止服务器，备份整个服务器目录。
2. 把地图文件夹放在主世界文件夹旁边（与 `world` 同级）。文件夹名就是世界名，只能使用字母、数字、下划线和连字符。
3. 确认文件夹满足全部条件：
   - 有 `level.dat` 和有效的 `uid.dat`（正好 16 字节）。
   - 顶层的 `region`、`DIM-1`、`DIM1` 只能有一个，分别对应主世界、下界和末地。后两种里面必须有 `region` 目录。多出来的空维度目录也会导致拒绝。
   - 主世界的 `dimensions/` 下没有同名世界，同级目录也没有仅大小写不同的重名项。
   - 不含符号链接。
4. 启动服务器。假设地图文件夹叫 `harbor`，执行 `/world load harbor`，也可以事先把名称写进 `load_worlds_on_start`。

5. 进入世界检查地形，然后把名称加入 `load_worlds_on_start`。

![聊天栏提示世界 harbor 已加载](/images/modules/ultiworlds-import-zh.webp "看到加载提示后，进地图检查熟悉的建筑。")

Paper 会把文件夹移动到 `<主世界>/dimensions/minecraft/<名称>`，原来的位置不再保留，所以第 1 步的备份很重要。

不满足条件的地图会被拒绝，不会以默认环境加载，原因写在控制台。单人存档通常把三个维度放在一个文件夹里，需要先在副本中把不要的维度移出去。请移出而不是删除，里面可能有玩家的建筑。

`/world create` 不能导入地图。

## 命令列表

命令别名：`/worlds`（例如 `/worlds list` 等价于 `/world list`）。

### 基础命令

下面的命令都需要 `ultiworlds.use`。

| 命令 | 描述 | 使用者 |
|------|------|--------|
| `/world` | 打开世界列表 GUI 界面 | 仅玩家 |
| `/world list` | 以文字方式列出世界及玩家数，不含隐藏的世界 | 仅玩家 |
| `/world tp <世界>` | 传送到指定世界（见[传送冷却](#传送冷却)和[传送落点](#arrival)） | 仅玩家 |
| `/world info [世界]` | 查看当前所在世界或指定世界的详细信息，包括难度和全部开关 | 仅玩家 |
| `/world help` | 显示帮助信息；控制台仅显示删除用法 | 玩家/服务器控制台 |

### 创建与管理命令

非 OP 管理员也需要 `ultiworlds.use`。另外授予下表中对应的权限，仅有 `ultiworlds.admin` 不能执行这些操作。

| 命令 | 描述 | 权限 | 使用者 |
|------|------|------|--------|
| `/world wizard` | 启动交互式世界创建向导 | `ultiworlds.admin.create` | 仅玩家 |
| `/world create <名称>` | 创建主世界（NORMAL），或重新打开已核实、名称和环境均相同的存档 | `ultiworlds.admin.create` | 仅玩家 |
| `/world create <名称> <类型>` | 创建指定环境的世界（NORMAL / NETHER / THE_END），或重新打开已核实、名称和环境均相同的存档 | `ultiworlds.admin.create` | 仅玩家 |
| `/world load <名称>` | 加载一个未加载的世界，包括移除后保留的存档和[已有地图](#加载已有地图) | `ultiworlds.admin.load` | 仅玩家 |
| `/world unload <名称>` | 保存并卸载世界（玩家会被移到默认世界）。只拒绝默认世界，`protected_worlds` 中的其他世界也能手动卸载 | `ultiworlds.admin.unload` | 仅玩家 |
| `/world delete <名称>` | 确认后从管理中移除世界，存档保留在磁盘上，见[移除世界](#移除世界) | `ultiworlds.admin.delete` | 玩家/服务器控制台，非 RCON |
| `/world setspawn` | 把当前世界的传送落点设为你所在的位置和朝向 | `ultiworlds.admin.setspawn` | 仅玩家 |

世界名称最多 32 个字符，只能使用字母、数字、下划线和连字符。重新打开已有存档时，种子和世界类型不会改变，命令会提示这一点。

### 设置命令

下面的命令只能由玩家在游戏里执行，都需要 `ultiworlds.admin.settings`。

| 命令 | 描述 |
|------|------|
| `/world set <世界> pvp <true/false>` | 设置 PVP 开关 |
| `/world set <世界> monsters <true/false>` | 设置怪物生成。不影响由命令、插件、刷怪蛋生成的怪物 |
| `/world set <世界> animals <true/false>` | 设置动物生成。不影响由命令、插件、刷怪蛋和桶生成的动物 |
| `/world set <世界> weather <true/false>` | `false` 会阻止新的下雨和雷暴，正在下的雨不会停 |
| `/world set <世界> hidden <true/false>` | 设置是否从列表中隐藏 |
| `/world set <世界> locked <true/false>` | 锁定世界，没有 `ultiworlds.bypass.locked` 的玩家不能进入；不会移出已在里面的玩家 |
| `/world set <世界> blocked <true/false>` | 禁止进入世界；不会移出已在里面的玩家，要移出请用 `/world block` |
| `/world set <世界> displayname <名称>` | 设置世界显示名称，也可以写 `name` |
| `/world set <世界> description <描述>` | 设置世界描述文字（一行），也可以写 `desc` |
| `/world set <世界> icon <材料名>` | 设置 GUI 中的图标，必须是物品名称 |
| `/world set <世界> difficulty <难度>` | 设置世界难度（PEACEFUL / EASY / NORMAL / HARD） |
| `/world set <世界> autoUnload <true/false>` | 该世界空置时是否允许自动卸载，默认 `true` |
| `/world set <世界> protectBreak <true/false>` | 禁止破坏方块、用桶舀取、破坏装饰和载具，以及攻击非怪物生物 |
| `/world set <世界> protectPlace <true/false>` | 禁止放置方块（包括对着箱子放）、播种、铺红石粉和线、放置装饰、载具和末影水晶，以及倒出桶中内容物 |
| `/world set <世界> protectInteract <true/false>` | 禁止开箱、开门、触发压力板、踩坏耕地、锄地、使用骨粉或打火石、向展示框放入或转动物品，以及给盔甲架换装 |
| `/world set <世界> protectExplosion <true/false>` | 是否阻止爆炸破坏方块，包括苦力怕、TNT、床和重生锚。玩家受到的伤害不变 |

从 5.3.0 起，挖方块只看 `protectBreak`，放方块只看 `protectPlace`。即使开着 `protectInteract`，也可以[允许挖掘和放置，同时禁止开箱](#教程三-配置世界保护)。

`monsters` 和 `animals` 管哪些生物：

- `monsters` 管所有怪物，包括疣猪兽。有末影龙战斗的世界，末影龙仍会正常生成。
- `animals` 除了动物，还管鱼、鱿鱼等水生生物和蝙蝠。
- 设为 `false` 后，刷怪笼刷出、繁殖和扔鸡蛋孵出的对应生物也不会出现。

开关的值也可以写 `on` / `off` 或 `1` / `0`。带空格的名称和描述要加英文双引号，传送后命令不用加。

### 难度命令

这条命令只能由玩家在游戏里执行，需要 `ultiworlds.admin.settings`。

| 命令 | 描述 |
|------|------|
| `/world difficulty <世界> <难度>` | 直接设置世界难度 |

难度选项：`PEACEFUL`（和平）、`EASY`（简单）、`NORMAL`（普通）、`HARD`（困难）。

### 保护命令

下面的命令只能由玩家在游戏里执行，都需要 `ultiworlds.admin.protect`。

| 命令 | 描述 |
|------|------|
| `/world protect <世界>` | 开启[四项保护](#教程三-配置世界保护) |
| `/world unprotect <世界>` | 禁用所有保护 |

### 访问控制命令

下面的命令只能由玩家在游戏里执行，都需要 `ultiworlds.admin.block`。

| 命令 | 描述 |
|------|------|
| `/world block <世界>` | 禁止所有玩家进入世界（已在世界中的玩家会被移到默认世界） |
| `/world unblock <世界>` | 允许玩家进入世界 |

### 传送后命令

下面的命令只能由玩家在游戏里执行，都需要 `ultiworlds.admin.settings`。

| 命令 | 描述 |
|------|------|
| `/world postcmd <世界> add <命令>` | 添加传送后自动执行的命令 |
| `/world postcmd <世界> list` | 查看已配置的传送后命令 |
| `/world postcmd <世界> clear` | 清除所有传送后命令 |

传送后命令支持 `{player}` 和 `{world}` 占位符，以控制台身份执行。只有通过 `/world tp` 和点击世界列表传送时才会执行。

## 配置文件

所有配置文件位于 `plugins/UltiTools/pluginConfig/UltiWorlds/` 目录下。

### 主配置 config/worlds.yml

先确认默认世界的名字。以下是传送命令默认使用的设置。其他选项见下表。

```yaml
tp_to_world:
  enabled: true
  permission_per_world: false
  cooldown: 10
  show_description: true
```

::: danger 这些值会让模块无法启动
启动时遇到下面任何一种，整个模块都不会加载，控制台会写明是哪一项：

- `default_world` 写成空字符串 `""`
- `auto_unload.check_interval` 超出 1–107374182
- `auto_unload.unload_after` 超出 60–86400
- `tp_to_world.cooldown` 超出 0–300

改好文件后重启。如果是在运行中改错再重载：`auto_unload.check_interval` 写错时，只有检查间隔保持原值，其他修改照常生效，并提示重载只完成了一部分；另外三项写错时，这次的修改全部不生效，继续使用旧值。改好后再次重载即可。
:::

#### 配置项速查（本语言默认值）

| 键 | 类型 | 默认值 | 说明 / 范围 |
|---|---|---|---|
| `default_world` | text | `"world"` | 默认世界名称，不能为空。找不到该世界时会警告，并改用服务器的第一个世界 |
| `protected_worlds` | list | `["world", "world_nether", "world_the_end"]` | 不能自动卸载，也不能用 `/world delete` 移除的世界；仍可手动 `/world unload` |
| `load_worlds_on_start` | list | `[]` | 服务器启动时自动加载的世界；新建的世界要自己添加 |
| `auto_unload.enabled` | boolean | `false` | 启用空世界自动卸载，作用于默认世界和 `protected_worlds` 以外的所有世界 |
| `auto_unload.check_interval` | number | `60` | 检查间隔（单位：秒，1-107374182；建议至少 10） |
| `auto_unload.unload_after` | number | `300` | 世界空闲多久后卸载（单位：秒，60-86400） |

**传送**

| 键 | 类型 | 默认值 | 说明 / 范围 |
|---|---|---|---|
| `tp_to_world.enabled` | boolean | `true` | 是否允许使用 `/world tp`；点击世界列表传送不受影响 |
| `tp_to_world.permission_per_world` | boolean | `false` | 每个世界要求单独权限 |
| `tp_to_world.cooldown` | number | `10` | 传送冷却时间（单位：秒，0-300），同时作用于命令和世界列表 |
| `tp_to_world.show_description` | boolean | `true` | 传送时显示世界描述 |
| `world_spawn.use_spawn_location` | boolean | `true` | `true` 使用 `/world setspawn` 保存的精确位置，`false` 使用世界自身的出生点。见[传送落点](#arrival) |

**背包隔离**

| 键 | 类型 | 默认值 | 说明 / 范围 |
|---|---|---|---|
| `world_isolation.enabled` | boolean | `false` | 启用背包隔离（默认关闭） |
| `world_isolation.separate_inventory` | boolean | `true` | 隔离背包 |
| `world_isolation.separate_ender_chest` | boolean | `true` | 隔离末影箱 |
| `world_isolation.separate_experience` | boolean | `false` | 隔离经验等级 |
| `world_isolation.separate_health` | boolean | `false` | 隔离生命值 |
| `world_isolation.separate_hunger` | boolean | `false` | 隔离饥饿值 |
| `world_isolation.separate_effects` | boolean | `false` | 隔离药水效果 |
| `world_isolation.shared_world_ids_migrated` | boolean | `false` | 分配组标识后由模块设为 `true`，不要修改 |
| `world_isolation.shared_worlds` | 字符串列表 | `["world,world_nether,world_the_end"]` | 每个字符串是一组，写法见[教程四](#教程四-配置背包隔离) |

修改后执行 `/ul reload UltiWorlds`。`world_isolation` 下的 `enabled` 和 `shared_worlds` 只在启动时读取，修改后需要重启。

#### 传送冷却

有两个冷却同时起作用：

- `/world tp` 命令固定 5 秒，不能修改。
- `tp_to_world.cooldown` 默认 10 秒，同时作用于命令和点击世界列表。设为 `0` 后，命令仍有固定的 5 秒。

从 5.2.0 起，因 `tp_to_world.cooldown` 无法传送时，剩余秒数向上取整，至少显示 1 秒。

如果传送被其他插件取消，玩家会看到「未能将你传送到世界 …。」。这时不进入 `tp_to_world.cooldown` 的冷却，也不执行传送后命令；`/world tp` 固定的 5 秒仍然有效。

#### 传送落点 {#arrival}

用 `/world tp` 或点击世界列表传送时，落点这样决定：

- 用 `/world setspawn` 保存过出生点，并且 `use_spawn_location` 为 `true`：直接到保存的位置和朝向，不检查是否安全。
- 其他情况：到世界自身的出生点。创造和旁观模式的玩家直接到达，不检查。这个点不伤人时照常使用。生存和冒险模式的玩家在那里会受伤时（例如岩浆、火、卡在实心方块里、会摔伤的高处或虚空），改到最近的安全位置：水平 16 格以内，高度不限。

这在下界世界很常见。创建向导送玩家进入新世界时，同样按世界自身的出生点处理。

**找不到安全位置时不会传送**，玩家会看到「世界 … 的出生点附近没有安全的落点，因此没有传送。管理员可以用创造或旁观模式进入该世界，再运行 /world setspawn。」。这时不进入 `tp_to_world.cooldown` 的冷却，也不执行传送后命令。创建向导遇到这种情况时，世界已经建好，只是玩家留在原地。

解决办法：管理员切换到创造或旁观模式，用 `/world tp` 进入该世界，走到合适的位置执行 `/world setspawn`。

`/world block`、`/world unload` 和 `/world delete` 把玩家移到默认世界时，也按默认世界自身的出生点处理，不使用 `/world setspawn` 保存的精确位置和朝向。这些玩家必须离开，所以**找不到安全位置时，仍会被送到默认世界的出生点**，可能受伤。请确认默认世界的出生点是安全的。

::: warning 已知限制
- 安全位置可能在封闭的小洞里。模块只选最近的安全位置，不检查能不能走出去，玩家可能要挖开方块或再传送一次。管理员可以用 `/world setspawn` 指定更合适的位置。
- 需要查找安全位置、而周围的区块还没有生成过时，传送会多卡一下。
:::

#### 自动卸载空世界

`auto_unload.enabled` 设为 `true` 后，除默认世界和 `protected_worlds` 外，**所有**世界都可能被自动卸载，因为每个世界的 `autoUnload` 默认都是 `true`。

- 世界空置满 `unload_after` 秒后，在下一次检查时保存并卸载。有人进入过就重新计时。
- 卸载后玩家无法进入，直到管理员执行 `/world load <世界>`。
- 要让某个世界一直保持加载：

  ```
  /world set lobby autoUnload false
  ```

#### 自定义消息

世界列表标题和所有消息都可以修改。把要改的键写进 `plugins/UltiTools/pluginConfig/UltiWorlds/messages/zh.yml`（英文写 `en.yml`），格式用 MiniMessage，然后执行 `/ul reload UltiWorlds`。步骤见[自定义语言](/guide/essentials/language)，6.x 的旧键名见 [UltiWorlds 键名对照表](https://github.com/UltiKits/UltiWorlds/blob/master/docs/migration-6x-to-7x.md)。

配置文件中残留的 `gui_title`、`messages.world_teleport`、`messages.world_not_found`、`messages.no_permission`、`messages.world_created`、`messages.world_deleted`、`unload_empty_worlds` 和 `unload_delay` 不起作用，每次启动和重载都会警告，可以删除。

## 权限节点

这些权限节点未声明默认授权，默认仅 OP 拥有；普通玩家需显式授权。要使用下表的基础功能，请按需授予 `ultiworlds.use`。例如用 LuckPerms 给默认玩家组授权：

```text
/lp group default permission set ultiworlds.use true
```

| 权限 | 描述 | 默认 |
|------|------|------|
| `ultiworlds.use` | 基础使用权限（打开 GUI、传送、查看信息） | OP（需显式授权普通玩家） |
| `ultiworlds.admin` | 控制帮助中列出的管理命令；各项 `ultiworlds.admin.*` 权限需单独授予（也可使用权限插件提供的通配符） | OP |
| `ultiworlds.admin.create` | 创建世界 | OP |
| `ultiworlds.admin.delete` | 从管理中移除世界 | OP |
| `ultiworlds.admin.load` | 加载世界 | OP |
| `ultiworlds.admin.unload` | 卸载世界 | OP |
| `ultiworlds.admin.setspawn` | 设置世界出生点 | OP |
| `ultiworlds.admin.settings` | 修改世界设置 | OP |
| `ultiworlds.admin.protect` | 管理世界保护 | OP |
| `ultiworlds.admin.block` | 管理世界访问控制 | OP |
| `ultiworlds.bypass.locked` | 绕过世界锁定限制 | OP |
| `ultiworlds.bypass.blocked` | 绕过世界封禁限制 | OP |
| `ultiworlds.bypass.protection` | 绕过世界保护限制 | OP |
| `ultiworlds.world.*` | 访问所有世界（启用 `permission_per_world` 时） | OP |
| `ultiworlds.world.<世界名>` | 访问指定世界（启用 `permission_per_world` 时），默认世界也需要 | OP |

## 常见问题

**Q: 安装后不生效怎么办？**

A: 请确认以下几点：(1) UltiTools-API 版本为 7.15.0 或更高；(2) JAR 文件放在 `plugins/UltiTools/plugins/` 目录下，不是 `plugins/` 目录下；(3) 完整重启了服务器。查看控制台是否有「UltiWorlds 已启用！」字样（控制台语言为英文时是 `UltiWorlds has been enabled!`）。如果控制台报告配置值无效，见[配置文件](#配置文件)。

**Q: 改了配置文件没效果？**

A: 修改 `config/worlds.yml` 后执行 `/ul reload UltiWorlds` 即可热加载大部分配置，并查看控制台有没有报告无效的值。`world_isolation.enabled` 和 `shared_worlds` 需要重启服务器才能生效。

**Q: 权限怎么设置？**

A: 使用标准 Bukkit 权限系统，推荐 LuckPerms。基础使用权限 `ultiworlds.use` 建议给所有玩家。管理员命令默认需要 OP。如果你想控制每个世界的访问权限，在配置中设置 `tp_to_world.permission_per_world: true`，然后通过 `ultiworlds.world.世界名` 来分配。默认世界也要分配，例如 `ultiworlds.world.world`。

**Q: 重启后我创建的世界不见了？**

A: 世界还在磁盘上，只是没有加载。执行 `/world load <名称>` 打开它，并把名称加入 `load_worlds_on_start`。

**Q: 移除世界后，存档会怎样？**

A: 存档会保留在磁盘上，可以用 `/world load <名称>` 再次打开。步骤见[移除世界](#移除世界)。

**Q: 背包隔离开启后已有的物品怎么办？**

A: 首次启用背包隔离时，玩家身上的物品归当前所在世界的组。第一次进入其他组时，背包是空的。建议在没有玩家在线时启用，并先备份。步骤见[教程四](#教程四-配置背包隔离)。

**Q: 创建向导输入超时了怎么办？**

A: 向导每一步有 60 秒输入时限。超时后创建流程自动取消，不会有副作用。可以重新输入 `/world wizard` 开始新的创建流程。

**Q: 世界描述支持什么格式？**

A: 世界描述支持颜色代码（使用 `&` 前缀，如 `&a` 为绿色）和两个占位符：`{player}` 替换为玩家名，`{world}` 替换为世界的显示名称。不支持其他占位符。目前用命令只能设置一行，`\n` 不会换行。

**Q: 多台服务器共用一个数据库时，设置什么时候同步？**

A: 在另一台服务器改的设置，要等本服务器下次修改该世界的任一设置，或重启后才生效。世界自身的 PvP 规则要等有玩家进入该世界才会跟上（用 `/gamerule` 或其他插件关掉的不会自动打开，见[PVP 设置怎么生效](#pvp-rule)），难度要等重启。如果控制台提示更新世界设置失败，这次修改只在本服务器内存中有效，请重新执行命令。多台服务器共用设置时请使用 MySQL，不要让它们写同一个 SQLite 文件。

不要在服务器运行时手动修改数据库。

## 升级

::: danger 升级前检查开了交互保护的世界
开着 `protectInteract` 的世界升级到 5.3.0 后，**关了 `protectBreak` 就能挖，关了 `protectPlace` 就能放**，两项都关就能挖也能放。要防止破坏，请在升级前把 `protectBreak` 和 `protectPlace` 都设为 `true`。用 `/world protect` 开启并保留全部保护的世界不受影响。
:::

从 5.2.0 升级时，按下面对应的步骤停服、备份配置和数据，换上 `UltiWorlds-5.3.0.jar` 后重启。更早的版本先看 [5.2.0 升级说明](https://github.com/UltiKits/UltiWorlds/blob/v5.2.0/CHANGELOG.md#520---2027-01-02)。如果自定义过保护提示，请按[教程三](#教程三-配置世界保护)核对措辞。

对话框不再使用 `worlds.gui.click_to_tp`、`worlds.gui.first` 和 `worlds.gui.last`。详见[翻译变更](https://github.com/UltiKits/UltiWorlds/blob/v5.0.0/CHANGELOG.md#500---2026-12-31)。

### 没有启用背包隔离

1. 停止服务器，按升级指南的[备份步骤](/guide/upgrade#backup)做一份完整备份。
2. 移走旧的 UltiTools 和 UltiWorlds JAR，放入新的 JAR，然后启动服务器。UltiTools 7.x 会拒绝加载 2.0.0 及更早的模块 JAR。
3. 从 UltiTools 6.x 升级时，旧 `lang/` 文件里的自定义文字不再读取，请按[自定义消息](#自定义消息)重新填写。旧的世界存档见[加载已有地图](#加载已有地图)。
4. 从 4.0.0 或更早版本升级时，请看[在 X=0 处保存过出生点](#spawn-x0)。如果自定义过 `messages/` 中的 `worlds.wizard.error`，请删掉其中的 `<error>`，否则玩家会看到这几个字。创建失败的原因写在控制台。
5. 从 4.0.2 或更早版本升级时，如果某个世界自身的出生点会伤人，玩家的落点会和以前不同，见[传送落点](#arrival)。
6. 从 4.0.3 或更早版本升级、并且多台服务器共用一个数据库时，请看[PVP 设置怎么生效](#pvp-rule)的最后一条。

已有的配置值和你自己写的注释不会被替换。

### 已经启用背包隔离

1. 停止**所有**共用同一个数据库的服务器。
2. 按升级指南的[备份步骤](/guide/upgrade#backup)做一份完整备份。其中三样东西必须来自同一次停服：数据库、主世界文件夹（例如 `world`，玩家数据在里面）、每台服务器的 `plugins/UltiTools/pluginConfig/UltiWorlds/` 目录（包括 `config/worlds.yml`）。检查 `world/players/data` 和旧存档的 `world/playerdata`。两个目录都在时，都要备份。
3. 从 3.0.0 或更早版本升级时，检查 `worlds.yml` 的 `shared_worlds`。不要调整各组的顺序，也不要自己加标识：第一次启动会按当前顺序分配标识。如果两项之间有单独一行的注释，先把它移到 `shared_worlds:` 的上方。
4. 从 3.0.0 或更早版本升级，或者以前这样升级过、之后还有玩家没进过服时，要做下面的[老玩家第一次进服前](#first-join)。其中的设置必须在**启动服务器之前**改好。
5. 在所有服务器上移走旧的 UltiTools 和 UltiWorlds JAR，放入新的 JAR。启动后先不要让玩家进来，例如开启白名单。
6. 启动后打开 `worlds.yml`，确认每组前面都有 `group_0=` 这样的标识，并查看控制台有没有报错。所有服务器都更新并检查完，再开放给玩家。
7. 从 4.0.2 或更早版本升级时，还要看上面[没有启用背包隔离](#没有启用背包隔离)的第 4、5 步；从 4.0.3 或更早版本升级时，看第 6 步。
8. 从 4.0.3 或更早版本升级、并且开启了 `separate_health` 时，请看[最大生命偏高](#max-health)。

转换前后的例子：

```yaml
# 3.0.0 及更早版本
shared_worlds:
  - "world,world_nether,world_the_end"
  - "creative_world"
```

```yaml
# 4.0.0 首次启动后
shared_world_ids_migrated: true
shared_worlds:
  - "group_0=world,world_nether,world_the_end"
  - "group_1=creative_world"
```

::: danger 退回旧版本要还原全部三份备份
4.0.0 或更新版本启动过之后，只换回旧 JAR 是不够的：旧版读不懂新的分组写法，每组的第一个世界会被排除在组外；开启 `separate_effects` 后保存的背包，旧版也无法切换。数据库、玩家数据和 `worlds.yml` 必须用同一次的备份一起还原，步骤见升级指南的[整体还原](/guide/upgrade#restore-all)，备份之后的变化会丢失。玩家数据要随整个主世界文件夹一起还原，因为服务端不会读取单独放回去的 `playerdata`。另外，UltiTools 7.x 写入的物品数据，6.x 无法读取。
:::

#### 老玩家第一次进服前 {#first-join}

3.0.0 及更早版本没有记下玩家身上的背包属于哪一组。所以玩家第一次用新版进服时，他下线的那个世界必须已经加载，否则主世界组保存的背包之后可能被替换。和主世界同组的世界不受影响。

1. 第一次启动新版之前，按上面的步骤做好备份。
2. 同样在启动之前，把玩家可能下线的世界都写进 `worlds.yml` 的 `load_worlds_on_start`。由别的插件在玩家进服前加载好的世界不用写。
3. 同时把 `auto_unload.enabled` 设为 `false`，否则空的世界会再次被卸载。
4. 启动后先不要让玩家进来（例如开启白名单），确认控制台没有提到 `load_worlds_on_start` 的加载失败警告，再开放。
5. 一直保持这些设置，直到升级前的老玩家都用新版进过一次服，而不只是第一次启动时。

#### 最大生命偏高 {#max-health}

开启 `separate_health` 时，4.0.3 及更早版本可能留下偏高的最大生命，升级后不会自动变回。让玩家在线，用 `/attribute <玩家> minecraft:max_health base get` 查看当前的基础值；要改回来，请让这名玩家依次进入每个受影响的组的任意一个世界，在每个组里各执行一次：

```
/attribute <玩家> minecraft:max_health base set 20
```

20 是原版默认值，服务器用别的数值就填那个。每个组各存一份。

### 在 X=0 处保存过出生点 {#spawn-x0}

::: warning 从 4.0.0 或更早版本升级时，这个出生点会直接生效
如果以前用 `/world setspawn` 在 X 坐标正好为 0 的位置保存过出生点，它一直没有起作用，传送时用的是世界自身的出生点。升级后不用重新设置，它就会生效：`/world tp` 和世界列表会把玩家送到当时保存的位置和朝向。

升级后请用 `/world tp` 检查各个世界的落点。想换位置，在新位置再执行一次 `/world setspawn`。`world_spawn.use_spawn_location` 设为 `false` 时不受影响。
:::

## 更新日志

完整记录见 [UltiWorlds 发布页](https://github.com/UltiKits/UltiWorlds/releases)。

### v5.3.0 (2027-01-02)

破坏、放置和交互保护各自生效。开了交互保护的世界升级前请先看[升级提醒](#升级)。需要 UltiTools-API 7.15.0 或更高版本。详见 [5.3.0 发布说明](https://github.com/UltiKits/UltiWorlds/releases/tag/v5.3.0)。

### v5.2.0 (2027-01-02)

世界保护新增对桶、装饰、载具和非怪物生物的限制。传送冷却提示至少显示 1 秒。需要 UltiTools-API 7.15.0 或更高版本。详见 [5.2.0 发布说明](https://github.com/UltiKits/UltiWorlds/releases/tag/v5.2.0)。

### v5.1.0 (2027-01-01)

在 `/world` 列表中悬停查看已封禁的世界时，「⛔ 已禁止」默认改用亮红色，有无材质包都生效。自定义文字和颜色不变。需要 UltiTools-API 7.15.0 或更高版本。详见[完整更新说明](https://github.com/UltiKits/UltiWorlds/blob/v5.1.0/CHANGELOG.md#510---2027-01-01)。

### v5.0.0 (2026-12-31)

需要 UltiTools-API 7.15.0 或更高版本。世界列表每页显示最多 8 个世界，点选即可尝试传送。详见[完整更新说明](https://github.com/UltiKits/UltiWorlds/blob/v5.0.0/CHANGELOG.md#500---2026-12-31)。

### v4.0.4 (2026-12-26)

需要 UltiTools 7.8.0 或更高版本。从 4.0.1、4.0.2 或 4.0.3 升级时，替换 JAR 并重启即可；多台服务器共用数据库，或开启了背包隔离时，请先看[升级](#升级)。从更早的版本升级，也见[升级](#升级)。完整说明见[发布页](https://github.com/UltiKits/UltiWorlds/releases/tag/v4.0.4)。

#### 修复

- 用 `/gamerule` 或其他插件关掉的 PvP，现在在玩家进入该世界后仍然保持关闭。`/world set <世界> pvp <true/false>` 仍然立即修改规则。
- `/world info` 和世界列表里的 PVP，现在只有设置和世界自身的规则都为开时才显示“已启用”。详见[PVP 设置怎么生效](#pvp-rule)。
- 开启 `world_isolation.separate_health`（默认关闭）时，每个组现在保存和恢复的是最大生命的基础值，药水、装备和其他插件的加成另外计算；高于基础值的当前生命会保留。

### v4.0.3 (2026-12-25)

需要 UltiTools 7.8.0 或更高版本。从 4.0.1 或 4.0.2 升级时，替换 JAR 并重启即可，不用改配置和数据；从更早的版本升级，见[升级](#升级)。完整说明见[发布页](https://github.com/UltiKits/UltiWorlds/releases/tag/v4.0.3)。

#### 修复

- 世界自身的出生点会伤人（岩浆、火、实心方块里、高处等）时，生存和冒险模式的玩家现在到达水平 16 格内最近的安全位置，不再被直接送过去受伤。`/world tp`、世界列表、创建向导，以及 `/world block`、`/world unload`、`/world delete` 把玩家移到默认世界时都是如此。
- 附近找不到安全位置时不传送，并提示管理员用 `/world setspawn` 设置出生点；不进入 `tp_to_world.cooldown` 的冷却，也不执行传送后命令。因封禁、卸载或移除世界而必须离开的玩家，仍会送到默认世界的出生点。
- 不会伤人的出生点、用 `/world setspawn` 保存的出生点，以及创造和旁观模式的玩家，都和以前一样。

规则和已知限制见[传送落点](#arrival)。

### v4.0.2 (2026-12-25)

需要 UltiTools 7.8.0 或更高版本。从 4.0.1 升级时，替换 JAR 并重启即可。完整说明见[发布页](https://github.com/UltiKits/UltiWorlds/releases/tag/v4.0.2)。

#### 修复

- 有玩家没能移出时，`/world unload` 和 `/world delete` 失败后现在会说明还有几名玩家留在该世界。`/world block` 也会给出人数，世界照样封禁。仍在里面的玩家不再收到已被移出的提示。
- 开启 `tp_to_world.permission_per_world`（默认关闭）时，这三个命令现在能把没有默认世界权限的玩家移出去。玩家自己前往默认世界，仍然需要该世界的权限。
- 默认世界自身被封禁或锁定时，这三个命令现在也能把玩家移过去。

### v4.0.1 (2026-12-25)

需要 UltiTools 7.8.0 或更高版本。升级步骤见[升级](#升级)，完整说明见[发布页](https://github.com/UltiKits/UltiWorlds/releases/tag/v4.0.1)。

#### 变更

- 以前用 `/world setspawn` 在 X=0 处保存、一直被忽略的出生点，升级后会直接生效，见[说明](#spawn-x0)。
- 消息 `worlds.wizard.error` 不再提供 `<error>` 参数。自定义过这条文字的，请删掉其中的 `<error>`。
- 开启背包隔离时，玩家进入已停用背包切换的世界，现在会看到提示。
- `config/worlds.yml` 中 `tp_to_world.enabled` 和 `world_spawn.use_spawn_location` 的注释改为说明实际作用，下次启动时自动更新。你自己写的注释不变。

#### 修复

- 传送被其他插件取消时不再提示成功，不进入 `tp_to_world.cooldown` 的冷却，也不执行传送后命令。
- 爆炸保护现在也覆盖床和重生锚。
- 没有权限使用管理命令时，提示改为说明不能使用该命令，并列出缺少的权限。
- `/world create` 或创建向导失败时，控制台会记录原因。
- 世界显示名称中的颜色代码，现在在聊天中也会显示为颜色。
- `shared_worlds` 条目缺少有效标识时，控制台的错误信息现在也说明新增的组应该怎么写。
- 创建向导的种子提示不再建议留空。

### v4.0.0 (2026-12-23)

升级步骤见上文「升级」。启用了背包隔离的服务器，请先停服并备份三样东西。

#### 变更

- 需要 UltiTools 7.8.0 或更高版本，更早的框架会拒绝加载。
- 背包分组改为带标识的写法，例如 `group_0=world,world_nether`。首次启用隔离启动时自动转换。之后调整各组的顺序，不会再让玩家拿到另一组的背包。
- 名字与组标识相同的世界（例如 `group_0`）现在有独立的背包，从空背包开始。
- 怪物和动物开关现在覆盖所有对应生物，例如尸壳、洞穴蜘蛛、驴和哞菇。由命令、插件、刷怪蛋和桶生成的不受影响。
- 列表项之间有单独一行的注释时，首次启用隔离无法转换分组，`/world delete` 也可能无法去掉 `load_worlds_on_start` 中的条目。请把注释移到列表键的上方，再重启。
- SQLite 默认不再每次保存都立即写入磁盘，断电时可能丢失最近几次保存；设置 `sqlite.synchronous: FULL` 可恢复。MySQL 读取默认 30 秒超时，可用 `mysql.socketTimeout` 调整。

#### 修复

- 切换世界时背包无法保存或读取，玩家会保留身上的物品并收到提示。
- 默认世界不再被自动卸载。空世界在达到 `unload_after` 后的第一次检查时卸载，有人来过就重新计时。把 `auto_unload.enabled` 关满一个检查间隔再打开，也会重新计时。
- 新的下界和末地世界在世界列表中显示各自的图标，已记录的世界保持原图标。
- 重新打开某个 `separate_*` 选项后，玩家身上的内容会存回它原来所属的组；那个组进不去时，存成恢复副本并告知恢复键。
- 开启 `separate_effects` 时，换组后药水效果保留图标设置。

### v3.0.0 (2026-12-06)

#### 变更

- 需要 UltiTools 7.1.0 或更高版本、Paper 26.3 和 Java 25。
- `/world delete` 改为保存并移出管理，不再删除存档。之后可以用 `/world load` 再次打开。
- `/world create` 遇到已核实的同名存档会重新打开它，并提示种子和世界类型没有生效。
- `/world load` 和 `load_worlds_on_start` 可以导入符合条件的 6.x 存档，条件见上文「加载已有地图」。
- 不再读取 `lang/` 文件，自定义文案改写到 `messages/<语言>.yml`。
- 控制台执行 `world list` 等仅限玩家的子命令时，会提示未知命令并显示控制台可用的帮助。
- 在世界列表和确认窗口中，250 毫秒内再次点击同一图标会被忽略。
- 7.x 写入的物品数据，6.x 无法读取，升级前请备份隔离背包数据。

### v2.0.0 (2026-10-21)

#### 新增

- 本模块现在会在启动时、以及每次 `/ul reload` 时检查你自己的 `config/worlds.yml` 中是否仍存在本版本不再读取的
  八个配置键（见下方「移除」中的条目），并为每个残留键各记一条警告，点明模块、文件与键名，并说明文本来自哪里。
  从模块中删除一个键，只会让**新生成**的文件里不再有它，对你已有的文件没有任何影响，因此若没有这条警告，被改过的值
  会继续悄无声息地不起作用。把这些键从文件中删除即可不再提示（UltiKits/UltiWorlds#38 的一部分）。

#### 变更

- **需要 UltiTools 6.3.0。** `plugin.yml` 的 `api-version` 从已发布的 1.0.0 中的 `620` 提升到 `630`。
  UltiTools 6.2.x 会因该 `api-version` 拒绝加载本模块。

- 空世界检查现在由框架自身的配置绑定调度执行，绑定到 `auto_unload.check_interval`（UltiTools 6.3.0，
  UltiKits/UltiTools-Reborn#531），不再使用模块内部的每秒计数。首次检查在模块加载一个间隔之后进行。`/ul reload`
  会应用修改后的值，并保持检查在其周期中的位置；超出 1 到 107374182 秒的值会在启动时令模块被拒绝加载，在 `/ul reload`
  时不会生效：保留正在运行的间隔，一条警告点明该键，且重载被报告为部分完成。**最小值从 10 秒降为 1 秒**；建议至少 10 秒。
  不会改写你的 `config/worlds.yml`；只有新生成的文件、或由框架新插入的键，才带有新的注释。

- `plugin.yml` 现声明 `identify-string: ultiworlds`，即 UltiKits 模块目录中本模块的标识。有了它，框架启动时的更新检查与
  `/upm update` 会包含本模块；此前会跳过它。此前发布、不带该标识的模块 jar 不能作为本版本的更新来源。

- `/world delete <名称>` 现在会在删除前先询问。它在原有检查（权限、该名称的世界存在、不是默认世界、
  不在 `protected_worlds` 中）之后，不再立即删除，而是打开标题为"确认删除: &lt;名称&gt;"的确认窗口；
  只有点击窗口中绿色的 `OK` 按钮才会删除世界。点击红色的 `取消` 按钮，或以其他任何方式关闭窗口，都
  不会删除任何内容。点击 `OK` 时会再次检查权限、默认世界与 `protected_worlds`，因为窗口打开期间它们可能
  发生变化；并且一个窗口最多只执行一次删除，关闭后不再执行，且只响应窗口自身 `OK` 按钮的点击（不会响应在
  自己背包同一格位的点击）。窗口有效期为 30 秒，与控制台确认使用相同的时限和时钟：超过后点击 `OK` 不会删除
  任何内容，并提示重新执行命令。若窗口打开期间本模块因另一个请求删除了该世界（或开始删除但中途失败），你的 `OK` 同样不会删除任何内容。
  聊天提示也随之改变：原来的"正在删除世界……"、"世界已删除"、
  "删除世界失败"三行（`world.delete.deleting`、`world.delete.success`、`world.delete.failed`）不再发送给玩家；
  改由窗口发送"世界 &lt;名称&gt; 已删除"或"删除世界 &lt;名称&gt; 失败"（`command.delete.success`、
  `command.delete.failed`），点击 `取消` 时发送"已取消删除操作"（`command.delete.cancelled`）。如果你为玩家
  自定义过旧的三行文本（以下方法只适用于 UltiTools 6.x，7.x 见上文「自定义消息」），请把文本迁移到自定义语言文件的新键上，而不是官方的 `lang/*.yml`：在同一 `lang/` 目录中把
  官方文件复制为以其语言代码加连字符开头的文件（例如 `lang/zh-myserver.yml`），并在 `plugins/UltiTools/config.yml`
  中设置 `language: zh-myserver`。在官方文件中做过的修改不会保留：升级后的首次启动会恢复该文件，并把原文件保留为
  `.bak`，你原来的文本就在其中（UltiKits/UltiTools-Reborn#616）。旧的三行现在由控制台使用（见下一条）
  （UltiKits/UltiWorlds#19）。

- **服务器控制台现在可以删除世界，但需要打字确认。** 此前整个 `/world` 命令仅限玩家使用，控制台完全无法
  执行 `/world delete`。现在可以执行，但第一次请求绝不会删除：控制台执行 `/world delete <名称>` 时会做与
  玩家相同的检查（存在该名称的世界、不是默认世界、不在 `protected_worlds` 中），不删除任何内容，并提示在
  30 秒内再次执行同一条命令。只有这次重复——世界名称的拼写和大小写完全相同、且在 30 秒内——才会删除，并且
  删除前会再次完成全部检查；随后输出"正在删除世界……"，再输出"世界已删除"或"删除世界失败"。超过 30 秒的
  重复不会删除任何内容，而是重新开始 30 秒等待；若在请求之后本模块因另一个请求删除（或开始删除）了该名称的世界，重复不会删除
  任何内容，会给出提示，并视为新的请求；请求或重复被任一检查拒绝时，待确认的请求随之取消；每个
  请求只允许一次删除。待确认的请求只保存在内存中，重启后即失效；这 30 秒按不受系统时间调整影响的时钟计算。命令方块等既非玩家也非控制台的发送者会被
  拒绝，RCON（`mcrcon` 及许多聊天桥接工具使用的远程控制台协议）同样被拒绝：它不能删除世界。其余所有 `/world` 子命令与以前一样仅限玩家；控制台执行 `/world help` 时现在只列出
  `/world delete`（UltiKits/UltiWorlds#19）。

- **所有以服务器控制台身份执行的命令都算作控制台**，并且它们共用同一个身份：都报告名称 `CONSOLE`，因此对每个
  世界名称，它们合起来只有一个待确认请求，其中任何一个都能确认由另一个发起的请求。这包括 UltiPanel 远程命令、
  用 `/world postcmd add` 添加的传送后命令，以及其他模块或插件以控制台身份执行的命令（例如定时命令、菜单
  动作、礼包命令、邮件命令）。
  - **UltiPanel**（仅适用于 UltiTools 6.x；7.1.0 起面板命令不再算控制台，会被拒绝）**。** 面板用户在 30 秒内发送两次 `world delete <名称>` 即可删除世界。服务器接受命令分派时，
    `command_result` 的 `data.output` 为
    "Command dispatched to the server console. Its output appears in the server log stream."
    这只确认命令已分派，不代表删除成功：命令以服务器控制台身份执行，确认提示、执行结果与拒绝原因写入服务器日志，
    不会写入 `data.output`。请查看服务器日志中的这些行（若开启了日志流，也可在面板的日志视图中查看）。
  - **传送后命令。** 作为传送后命令保存的 `world delete <名称>`，会在任何玩家通过 `/world tp` 或世界列表传送
    进该世界时执行。30 秒内任意两次这样的传送（同一玩家或不同玩家）都会删除该世界；30 秒内一次这样的传送加上
    来自控制台、面板或任何其他控制台命令的同一条命令，同样会删除。若保存为 `world delete {world}`，它会作用于
    被传送进入的那个世界。确认提示发给控制台，传送的玩家不会得到任何提示。请不要添加这样的命令。添加传送后
    命令需要 `ultiworlds.admin.settings` 权限，因此该权限实际上足以删除任何未受保护的世界
    （UltiKits/UltiWorlds#19）。

- **已知限制。** 删除确认（无论来自玩家还是控制台）不会尝试识别"是否还是同一个世界"：它只受 30 秒时限和本模块
  自身删除操作的约束。若某个世界在这 30 秒内被其他插件或手工删除、又以同名重新创建，为原世界给出的确认会删除
  新创建的世界（UltiKits/UltiWorlds#19）。

#### 修复

- **共享同一数据库的多台服务器上的世界设置。** 在一台服务器上修改的世界设置，不会再被共享该数据库的另一台服务器的下一条设置命令撤销。
  此前每台服务器从首次读取起就把每个世界的设置记录保存在内存里，每次修改都把整份副本写回，因此期间在别处做的修改——
  `/world set`、`protect`、`unprotect`、`block`、`unblock`、`difficulty`、`postcmd add`/`clear` 或 `setspawn`，
  涉及该世界的任一设置——都会被还原。现在每次修改都会从数据库重新读取该世界的记录，只改动命令所设置的内容，并且仅当记录仍是读取时的
  内容时才写入；若另一台服务器在此期间写过该记录，则重新读取并重新应用这次修改，最多三次，之后控制台记录“更新世界设置失败”，
  这次修改只保留在本服务器内存中，与任何写入失败时相同，直到本服务器下次成功修改该世界或重启为止。另一台服务器做的修改，会在本服务器下次修改该世界的任一设置时、或重启后，
  进入本服务器自身的检查（模块的 PvP 伤害检查、保护、进入权限、世界列表）；世界本身的 PvP 开关要等玩家切换进该世界时才跟上，
  难度修改要到重启后才作用到本服务器的世界（UltiKits/UltiWorlds#55）。

- 以与世界名不同的大小写输入的 `/world delete` 现在会删除该世界自己的文件夹。此前世界按不区分大小写找到并被卸载，
  文件夹却按输入的文字去找；在区分大小写的文件系统（Linux）上该文件夹并不存在，所以什么也没删除，却报告已删除，
  世界仍留在磁盘上（UltiKits/UltiWorlds#52）。

- 世界设置的改动若发现其对应的已存记录已不存在，现在会在控制台记录为失败（“更新世界设置失败”）；此前它会不留痕迹地被当作已保存。
  两台服务器共用一个数据库、其中一台删除了某世界的记录而另一台内存里仍有它时，或有人手动删除该记录时都会这样：命令回复成功，
  下次重启后设置却没了。命令本身的回复不变，只多了这条控制台输出。需要 UltiTools-API 6.3.0
  （UltiKits/UltiWorlds#51，UltiKits/UltiTools-Reborn#558）。

- 在世界列表中点击一个世界后，现在会在点击的下一个 tick 传送，而不是在点击事件之内。传送会运行该世界的传送后命令，
  而自 UltiTools 6.3.0 起，UltiTools 模块的命令在被分派的那一刻就运行；若某条命令会打开另一个模块的界面（例如菜单），
  就会在点击事件之内尝试打开，而 Paper 不允许这样做。在那一个 tick 内离线的玩家不会被传送。作为命令输入的 `/world tp` 不变
  （UltiKits/UltiWorlds#50）。

- 世界背包的保存若发现其对应的已存记录已不存在，现在在所有存储类型上都会报告失败，沿用保存失败时一贯的那一行控制台输出
  （“保存 &lt;玩家&gt; 的背包失败”）。此前只有 JSON 存储会报告；SQLite 和 MySQL 上这次保存什么也没写，却被当作已保存。
  需要 UltiTools-API 6.3.0（UltiKits/UltiWorlds#49，UltiKits/UltiTools-Reborn#558）。

- `/world list` 不再列出被你标记为隐藏的世界（`/world set <世界> hidden true`）。世界列表界面本来就不显示它，
  文字列表却照样列出并计入总数（UltiKits/UltiWorlds#48）。

- 现在每条 `/world` 命令都按世界自己的名字读写该世界的设置，不论你怎么输入。此前 `/world set MYWORLD pvp false`
  能找到 `myworld`（服务器不区分大小写），却把改动存进一行名为 `MYWORLD`、无人读取的新设置里，于是改动只生效一次，
  下次有玩家进入该世界时就被撤销，而命令却报告成功。`set`、`protect`、`unprotect`、`block`、`unblock`、`difficulty`、
  `postcmd`、`tp`（以及世界列表中的点击）和 `delete` 现在都使用世界自己的名字；`/world tp` 也不再让以其他大小写输入的
  被封锁或被锁定的世界放行。已按其他写法保存的旧行不会被合并：启动时，只有忽略大小写才与某个已加载世界同名的每一行，
  会各用一条警告列出，点明该行与该世界，其余保持原样；警告中说明，在默认排序规则忽略大小写的 MySQL 上，查找仍可能读到这样的行
  （UltiKits/UltiWorlds#46）。

- UltiWorlds 无法使用的值现在会被点名，而不是被悄悄忽略：不是已加载世界的 `default_world` 会在启动和 `/ul reload` 时提示，
  并说明玩家实际会被送往的世界（服务器的第一个世界）；无法加载的 `load_worlds_on_start` 条目会在启动时提示；
  `/world set <世界> icon <物品>` 会拒绝不是物品的名字，此前它会被保存并显示为默认图标。

- `auto_unload.check_interval` 现在决定检查无人世界的间隔（秒）；用 `/ul reload` 修改后在该次重载时生效（见上方 UltiTools 6.3.0
  条目）。此前无论该键为何值，都每 60 秒检查一次（UltiKits/UltiWorlds#38）。

- `world_isolation.shared_worlds` 现在与服务器一样按不区分大小写的方式匹配世界名。此前大小写与世界名不同的条目（例如用
  `MyWorld` 指 `myworld`）匹配不到任何世界，于是每个世界各自成组，玩家在它们之间穿过传送门时背包会被清空。
  同一个世界（不论大小写）被列出两次时，会在启动时提示，并保留在第一次出现的组中（UltiKits/UltiWorlds#34）。

- 控制台与聊天中的行现在按原样显示路径、世界名或你输入的文字。此前若值中含有该行随后的占位符（例如配置文件路径中的
  `{KEY}`，或用 `/world set` 设置的描述中的 `{WORLD}`），会被其改写。涉及已移除配置键的警告、世界环境与无效难度的警告、
  `/world list` 的各行以及 `/world set` 的确认消息（UltiKits/UltiWorlds#43）。

- `/world info` 现在显示世界保存的全部设置：难度，以及按名称列出的全部十二个开关（PvP、怪物、动物、天气、四项保护、隐藏、
  锁定、禁止进入和自动卸载）。此前只显示四项，其中一项是把四种保护合并成的一行。`/world info <世界>` 可查看指定世界。
  `/world set` 现在还接受 `autoUnload`、`protectBreak`、`protectPlace`、`protectInteract` 与 `protectExplosion`，
  此前没有任何命令能修改它们（UltiKits/UltiWorlds#17）。

- 多行的世界描述现在会在世界列表图标中显示每一行。此前整段描述是一行 lore，而客户端不显示一行 lore 中换行之后的内容，
  因此只显示了第一行。Windows 换行（`\r\n`）现在在列表和传送时显示的描述中按同样方式拆分（UltiKits/UltiWorlds#26）。

- 在关闭 PvP 的世界中攻击其他玩家时，攻击者现在会收到“此世界已禁用 PVP”的提示。此前攻击会被阻止，但提示从未送达：
  服务器会在模块的伤害处理之前拦下这次攻击，因此提示现在改为在攻击发起时发送（UltiKits/UltiWorlds#23）。

- 关闭天气的世界（`/world set <世界> weather false`）现在也会阻止雷暴开始。此前只阻止了下雨，而雷暴是独立的状态，
  因此世界仍可能进入雷暴（UltiKits/UltiWorlds#24）。

- `language: zh` 现在也对本模块原先写死为英文的控制台日志生效：加载世界时关于其环境的日志、拒绝删除受保护世界的日志、
  `/world delete` 遇到符号链接与未能完整删除时的日志、空世界自动卸载日志、已存储的无效难度，以及保存世界设置或玩家背包
  失败的日志。它们的英文措辞不变。`/world` 命令的描述（由 `/help` 显示）现在也跟随 `language`；原先是写死的中文。

- `/world help` 现在会向管理员显示 `/world unprotect` 与 `/world unblock` 两行。这两个命令本来就能用，语言文件里
  也有它们的帮助文本，但帮助从未打印过。

- `/world load` 现在会把下界或末地世界按其原本维度载入，而不再变为主世界。此前重新载入这类世界会提示成功，
  却把世界改绑到 `NORMAL` 维度，导致主世界地形覆盖原有世界。维度读取自服务器写入世界文件夹中的维度目录，
  且每次执行该命令时都会重新读取——因此重启后同样有效，并且反映文件夹当前的状态，而不是本次会话中较早时
  的状态（UltiKits/UltiWorlds#22）。

- `/world load` 在需要时推断世界维度；当世界文件夹自相矛盾时则拒绝推断，并在控制台说明发生了哪一种
  情况、以及它看到了什么。只有一种情况会应用维度：文件夹中有一个真实的维度目录（`DIM-1` 或 `DIM1`），并且顶层没有
  `region`。维度目录是链接、两个维度目录都在、或维度目录与 `region` 并存时，都不推断，沿用服务器默认值。
  这些规则只适用于 2.0.0，当前的规则见上文「加载已有地图」（UltiKits/UltiWorlds#22）。

- `/world unload` 与 `/world delete` 现在在与 `default_world` 比对时忽略字母大小写。此前在
  `default_world: lobby` 下，`/world unload LOBBY` 不会触发"无法卸载默认世界！"的拒绝，仍会把
  lobby 卸载，随后从其他世界被移出的玩家会落到别处；`/world delete WORLD` 也可能被告知它"已列入
  protected_worlds"，而那份列表其实是空的（UltiKits/UltiWorlds#20）。

- `/world delete` 现在会拒绝删除列入 `protected_worlds` 的世界，兑现该配置项自身注释
  （"Worlds that cannot be auto-unloaded or deleted"）一直以来的承诺。执行者会收到
  "World `<名称>` is listed in protected_worlds and cannot be deleted!"，并且不会移除任何内容——
  世界文件夹和已保存的设置都会保留。按出厂默认配置，这意味着 `/world delete world_nether` 与
  `/world delete world_the_end` 不再永久删除这两个世界。该拒绝逻辑位于服务层而非命令层，因此今后
  新增的调用方也会自动受到同一保护（UltiKits/UltiWorlds#20）。

- `/world delete` 不再沿符号链接删除。当世界文件夹本身就是一个链接时，该链接此前会被跟随：链接指向的
  目录下的全部内容都会被删除，而被移除的只有链接本身，于是命令为一份存放在别处的数据报告了成功。本模块
  一向认为链接目录不属于世界文件夹、只移除链接条目——此前该规则只覆盖世界文件夹内部的链接，不覆盖处于
  世界文件夹自身位置的链接，现在两者都覆盖。因此，名称本身不在 `protected_worlds` 中的链接，也不再是
  通往受保护世界数据的通路。当目标是链接时，控制台会说明这一点，并且以「本命令能触及什么」而非
  「已经做了什么」的方式陈述，因此即使链接删除失败，该行依然成立；删除失败时报告的是「链接仍留在世界
  容器中」，而不是「文件夹中还有文件残留」（UltiKits/UltiWorlds#20）。

- `protected_worlds` 现在在两处读取时都忽略字母大小写：拒绝删除时，以及空世界自动卸载任务跳过世界时。
  若配置写作 `MyWorld` 而服务器中的世界名为 `myworld`，现在两处都会生效；此前只有完全一致的拼写才匹配
  （UltiKits/UltiWorlds#20）。

- 执行 `/upm uninstall UltiWorlds` 后，本模块的命令现在会被真正移除，其监听器也不再触发。此前本模块的卸载
  方法替换了框架的卸载方法且只输出一行日志，因此两者都会一直保持生效，直到服务器重启
  （UltiKits/UltiWorlds#27）。

#### 移除

- 移除 `/world` 的别名 `/w`。`w` 是原版命令标签（`/msg` 的别名，与 `/tell` 相同），因此 `/w <玩家> <消息>`
  可能被本模块接收，而不是发送私聊。请使用 `/world` 或 `/worlds`（UltiKits/UltiWorlds#45）。

- 移除 `config/worlds.yml` 中两个从未被任何代码读取的已弃用键：`unload_empty_worlds`（起作用的是 `auto_unload.enabled`）
  与 `unload_delay`（起作用的是 `auto_unload.unload_after`）。它们已从出厂文件中删除，已有文件中残留的这两个键会像上面六个键一样被提示
  （UltiKits/UltiWorlds#38）。

- 移除 `config/worlds.yml` 中从未被任何代码读取的六个键：`gui_title` 以及 `messages.world_teleport`、
  `messages.world_not_found`、`messages.no_permission`、`messages.world_created`、`messages.world_deleted`。
  修改其中任何一个都从未改变任何东西：世界列表的标题和所有世界相关消息都来自语言文件（`lang/en.yml`、`lang/zh.yml`），
  要自定义（以下方法只适用于 UltiTools 6.x，7.x 见上文「自定义消息」），请把官方语言文件复制为以其语言代码加连字符开头的文件（例如 `lang/zh-myserver.yml`），在副本中修改，并在
  `plugins/UltiTools/config.yml` 中设置 `language: zh-myserver`（直接修改官方文件的改动会在下次启动或模块重载时被恢复，
  UltiKits/UltiTools-Reborn#616）。随插件分发的 `config/worlds.yml` 中也已删除它们，新服务器的文件不再包含这些键。已有文件中残留的键会在启动和
  重载时报告（见「新增」）（UltiKits/UltiWorlds#38 的一部分）。

- 从 `lang/en.yml` 与 `lang/zh.yml` 中移除 38 条从未被任何代码显示的条目：旧的 `command.help.*` 帮助行（`unprotect`、
  `unblock`、`difficulty`、`postcmd` 除外，`/world help` 会显示它们）、`command.usage`、`command.set_options`、
  `common` 中未使用的「开」「关」、其消息改由其他条目提供的 `error.*` 与 `success.*` 行、`gui.delete.confirm`、
  `gui.delete.cancel`、`gui.delete.warning`（确认窗口的按钮由 UltiTools 自身提供），以及四条 `inventory.*`。

- 移除本模块在卸载时输出的"UltiWorlds 已禁用！"控制台行（及 `lang/en.yml`、`lang/zh.yml` 中的
  `worlds_disabled` 语言键），以及在 `/ul reload UltiWorlds` 时输出的"UltiWorlds configuration
  reloaded!"控制台行（无论 `language` 设置如何均以英文输出）。UltiTools 6.3.0 会为每个模块输出一行重载日志；
  重载仍会重新读取 `config/worlds.yml`，需要重启才能生效的开关有改动时也仍会提示
  （UltiKits/UltiWorlds#27）。

### v1.0.0 (2026-02-15)

首次发布的 UltiWorlds 模块。
