# NPCs

<Shot name="npcs-editor" caption="The NPCs editor (Entities > NPCs)." />

An **NPC** is every living thing that is not controlled by a player: enemies, townspeople, animals, bosses, merchants, [quest](/basic/events-and-quests/quests) givers, summoned pets. The NPC editor makes the **definition**, the kind of creature: a Wolf, a Guard, a Dragon. You then **place** it in a world, or spawn it with an event, an encounter or an effect.

## Definition and placed NPC

| | The definition (this editor) | The placed NPC |
|---|---|---|
| What | The kind of creature | One of them, in one place |
| Made in | Entities > NPCs | The [Uniques](/basic/world/uniques) tool in the 3D viewport |
| Holds | Level, faction, stats, abilities, scripts, loot, model | A position, a facing, and **overrides** of the definition |

A placed NPC can override the level, the model scale, the faction, the experience it is worth, its behavior and combat script, its loot table and inventory, and its stats. It can also **be given an interaction** (a conversation, a shop, a quest to give), have a spawn delay, a respawn timer, and decide whether it vanishes on death. Everything not overridden comes from the definition.

## Template

An NPC can **follow a [template](/basic/entities/templates)**: the stats, pools, immunities, growth and abilities that many NPCs share. The **Template** section at the top of the editor chooses it, lists what this NPC changed on top of it, and makes new templates. A template is edited in this same editor, with the model, animations, audio and loot hidden.

## Basic properties

| Field | What it does | Default |
|---|---|---|
| **Entity name**, **Description**, **Icon**, **Color** | The name that shows over the creature and in the editor lists | |
| **Default level** | The level an NPC of this kind has when it spawns | `1` |
| **Faction** | The [faction](/basic/behaviors/factions) of the NPC. It decides who attacks whom. **None** is a neutral creature that fights back only when it is attacked | none |
| **Entity type** | The [type](/basic/types-and-groups/entity-types) of the creature (Beast, Undead). One type: picking another replaces it. The effects of the type are put on the NPC | none |
| **Speaks** | The [language](/basic/game-settings/chat#languages) of the NPC's lines (a proficiency that is a language). A listener who does not understand it fully reads the lines garbled | none |
| **Entity tags** | The [entity tags](/basic/types-and-groups/entity-tags) of the NPC (Boss, Elite, Rare): no effect on the NPC, only for the interface to read | none |

## Visual properties

| Field | What it does | Default |
|---|---|---|
| **Entity skeleton** | The [skeleton](/basic/entity-assets/skeletons). **Select Skeleton** opens the catalog; the chosen skeleton is shown in a **3D preview** under the button (drag to turn it) | none |
| **Look** | What makes this NPC different from others with the same skeleton: skin, hair and eye color, its height in metres, another head (when the skeleton's tag has meshes in `body_head`), another hair mesh or none, the build and the shapes of the face (**Figure and face**), and for each garment it wears its colors and its metal. **x** goes back to what the skeleton has. The section is shown for skeletons of the type CustomSkeleton; garments are listed when their material names its colors | As the skeleton |
| **Skeleton scale** | Size of the model, with **Uniform scale** to keep the axes together | `1, 1, 1` |
| **Collision shape** | The body size for physics and targeting: tiny, small, normal, large or huge | Normal |
| **Navigation domain** | Where the NPC can go: **Amphibious** (walks and swims, never enters lava), **Land** (walks only: goes round deep water and lava) or **Water** (lives in the water and cannot walk: a fish; it is left stuck on land). The party is always amphibious. A Land or Water NPC needs the [navigation](/basic/world/terrain-navigation#water-lava-and-where-npcs-can-go) baked again | Amphibious |

## Animations

| Field | What it does |
|---|---|
| **Animation type** | The animation set from the [animation library](/basic/entity-assets/animations) |
| **Weapon Profile** | How the NPC fights: the attack, stance, block, aim and reload clips of a [Weapon Profile](/basic/entity-assets/weapon-profiles). An NPC that carries no weapon item says here which profile it uses (a bow for an archer, *Unarmed* for a wolf). Without a profile it uses the old tags below |
| **Is ranged**, **Attack tag**, **Stance tag**, **Aim tag**, **Reload tag** | The old tags, only shown when the NPC has *no profile*. They work like the old tags of a [weapon class](/basic/equipment-definitions/weapon-class#animations): an NPC that carries no weapon item says here how it fights |

## Audio

| Field | What it does |
|---|---|
| **Voice audio** | The voice type and variant from the [audio library](/basic/audio/sound-library) |
| **Motion audio** | The footstep set |
| **Footprint** | The picture of one footprint of this kind of entity (a sole, a paw, a hoof): a white shape on a transparent background, toes up. The ground tints it and decides how long it stays. **Empty = it leaves no footprints** ([marks on the ground](/basic/world/ground-weather#footprints)) |

**Movement VFX**, under the audio, holds a footprint effect, a trail and the effects of a jump and a landing: see [How a character moves](/basic/assets/vfx#how-a-character-moves). An NPC made from a [template](/basic/entities/templates) starts with a copy of the template's.

**Quest giver VFX** holds loops over this NPC for the state of its quests, its own in place of the ones in the Gameplay Config: see [Loops over quest givers](/basic/events-and-quests/quests#loops-over-quest-givers).

## Stats

The **Stats** section is the same *stats data* a [player class](/basic/entities/player-classes#stats) has: the pools, the core stat overrides (an NPC's **weapon damage** and **weapon speed** are how hard and how fast its bite hits, while it wears no weapon that deals damage), the base value of each stat, permanent [immunities](/basic/abilities-and-effects/immunities) and level growth overrides.

The Stats page has, from the top: a line saying what the NPC **follows** (a template) and a **Preview at level** tick box; the **Resources** (a card for each pool, with its maximum); the **Stats** table; and three folds, **Combat basics** (the core stats: weapon damage, speeds, carry capacity, sight), **Immunities** and **Level growth (advanced)**.

The table has a **Stat group** menu, which starts on **All stats**; the other choices are **Stats with a value** (the stats that are not left at their default, 0 for most: the ones this entity really uses, so that an NPC with six stats shows six rows), one [stat group](/basic/entity-stats/stat-groups) or *In no group*. **+ Add stat** shows a hidden stat so that you can set it. Each row has the base value and, when the NPC follows a template, the value of the template (a value that differs is amber, with a reset arrow). Tick **Preview at level** and choose a level: the table gets the **Growth** and **At level** columns and the pool cards say what they are at that level.

The table lists the stats that are **set** (not at their default); the **Show** menu lists all stats, or one [stat group](/basic/entity-stats/stat-groups), and **+ Add stat** shows one that is at its default. Each row has the base value, what the template says (when it follows one), the growth at the preview level and the value at that level; a value that differs from the template is amber with a reset arrow.

An NPC levels with its **level**: its stats grow with it by their *level growth*, so a level 20 wolf is a stronger wolf than a level 5 one without a second definition.

| Field | What it does | Default |
|---|---|---|
| **Growth profile** (in the **Level growth** fold) | The [growth profile](/basic/entities/growth-profiles) of this NPC (Heavy, Caster, Elite...): which stats and pools grow, and how fast. *Default* is the profile the [template](/basic/entities/templates) suggests, else the one the Gameplay Config names for every NPC. An NPC that follows a template still chooses its own | Default |
| **Level growth overrides** (*Add Override*) | A growth for one stat or pool of this NPC only. It wins over the profile | none |

A pool and the stats that feed it all grow with the level, and the **weapon damage** of an NPC that has some can grow too (a profile entry for *Weapon Damage*). When the level changes (a respawn, level scaling) the NPC keeps its share of health. See [Growth Profiles](/basic/entities/growth-profiles#what-happens-when-an-npc-changes-level).

## Abilities

The same three lists as a class: the **auto attack ability**, the **active** abilities it uses and the **passive** abilities that apply to it. An NPC with no abilities of its own and a weapon-less definition attacks with its basic attack.

## AI scripts

| Field | What it does |
|---|---|
| **Behavior script** | What it does when nothing is happening: wander, patrol, follow a daily schedule. See [Behavior Scripts](/basic/behaviors/behavior-scripts) |
| **Combat script** | How it fights: what it does when it sees an enemy and in the fight. See [Combat Scripts](/basic/behaviors/combat-scripts). With none, it fights simply: it uses its abilities in turn |

## Loot

The loot rules, the bag and the ranks of the abilities are in the **Inventory & Loot** section of the editor.

What the NPC hands out is a list of [loot rules](/basic/items/loot-rules): each is a [loot table](/basic/items/loot-tables), a **trigger** (**On Initialize**: it carries it from the start, **On Death**: it is on the body, **On First Access**: the first time its pockets are opened, by a pickpocket or when the body is looted) and where the **item level** of generated items comes from (the NPC's own level by default). Add a rule with a shared table, or with a table of its own that you edit right there ("this guard carries the key"). A fixed starting inventory is just a rule on Initialize with a table of guaranteed entries.

| Field | What it does |
|---|---|
| **Rules** | **Add a rule (shared table)** or **(its own table)**. Each rule has *When*, the table, *Item level* and *The receiver changes it* |
| **Move the older settings into loot rules** | Shown when the NPC still has the older **Loot table** / **logic** and fixed **Inventory**. They keep working, and this turns them into rules you can edit |

When an NPC dies it becomes a **corpse** that can be looted, if it has anything (or a rule still waits for the first time it is looted). After the last item the corpse has nothing to loot. A placed NPC with a respawn timer comes back; one with *despawn on death* vanishes when its time is over, but never while it still has something to loot (it vanishes once it is empty), and not if it was brought back to life in the meantime. An NPC spawned while the game runs (a boss's adds, a spawner's, an event's) leaves its body for 5 minutes, then the body fades out and is gone for good; never while it still has something to loot, so a body looted after that time goes once it is empty. A [placed NPC](/basic/world/uniques) can replace the rules of its definition.

## Bag

The bag of an NPC has **no limit and no weight**: it holds as many things as it is given, so there is nothing to set (the inventory styles of the Gameplay Config are for characters and containers). See [Inventories](/basic/shared-systems/inventories#inventory-styles).

## Ability ranks

An NPC can use [abilities that have ranks](/basic/abilities-and-effects/ability-ranks). The **Ability ranks** section of the NPC editor lists its abilities that have ranks:

| Field | What it does |
|---|---|
| **A number for each ability** | The rank that ability has (`1` to its highest). `0` = not set |
| **Rank by level** | A [formula](/basic/shared-systems/formulas) for the abilities that have no number: the levels above the first go in (level 11 gives 10), the ranks above the first come out, rounded down. Linear `0.1`: rank 2 at level 11, rank 3 at level 21, rank 4 at level 31 |

An ability that has neither is rank 1. The ranks follow the NPC's level whenever it changes (a rescale, a respawn).

## Experience

An NPC gives the party **experience** when it dies. How much is decided by the [Kill Experience](/basic/game-settings/leveling-and-experience#kill-experience) settings of the project: a fixed amount, a table by the NPC's level, or a [formula](/basic/shared-systems/formulas) of its level.

| Field | What it does | Default |
|---|---|---|
| **Experience worth** | With *Fixed* kill experience, the amount the NPC gives. With a table or a formula, a worth above `0` replaces the amount of the NPC's level | `0` |
| **Experience multiplier** | Multiplies the result: `2` is double, `0` is none | `1` |

A [placed NPC](/basic/world/uniques) can override the worth, and has a multiplier of its own that multiplies on top. The entity types of the NPC multiply too (an *Elite* type that is worth 3 times as much). The experience goes to the party, and the reserve gets its [share](/basic/game-settings/gameplay-party).

## Level

The **Default level** is the level the NPC has when it is made. If the project uses [NPC level scaling](/basic/game-settings/leveling-and-experience#npc-level-scaling) the level is then moved toward the level of the party, and the stats grow with the level it ends up with. A placed NPC can override the level. The scaled level is not fixed for ever: with the [rescale options](/basic/game-settings/leveling-and-experience#npc-level-scaling) on, an NPC takes a new level when it respawns and when the party levels up. An NPC with the entity type *Boss* or *Elite* can follow its own [scaling rule](/basic/abilities-and-effects/scaling-and-trigger-rules).

## Movement

| Field | What it does | Default |
|---|---|---|
| **Never Moves** | A turret, a totem, a plant that bites: it turns, casts and fights from where it stands | off |
| **Can Be Pushed** | With **Never Moves**: pushes, pulls, swaps, water and wind move it all the same | off |
| **Opens Doors** | It opens the [doors](/basic/entities/interaction-types#door) its way leads through and shuts them again. Off for animals and the like: a closed door stops them | on |
| **Climbs Ladders** | It climbs the [ladders](/basic/entities/interaction-types#ladder) its way leads over, up and down. Off for animals and the like: a ladder is no way for them. A Huge NPC never climbs | on |
| **Uses Paths** | Going about its day it walks along the [paths](/basic/assets/paths#who-walks-on-them) of the world. Off for animals and the like | on |

With **Never Moves**:

- Its own leap, teleport or dash still moves it, and so does an event that places it.
- It starts a fight only when an enemy is within its reach (the longest of its basic attack and its abilities against enemies) and in sight. A target out of reach is changed for one in reach; with nobody in reach for 5 seconds it leaves the fight and heals, unless a friend of its fight fights on. It needs no leash.
- Combat actions that walk are passed over. In its schedules, patrol, wander and follow stand still, **Perform Animation** plays where it stands and a move to a point fails, so the schedule goes on.
- A new NPC made from a [template](/basic/entities/templates) takes the setting with it; an NPC that already follows one keeps its own.

## How an NPC behaves in a fight

**Healing after a fight.** An NPC that had an opponent (somebody of another side who hit it, or whom it had as its target) is healthy again once the fight is over. One hurt with no opponent, by a trap, a fall or a lava pool, keeps its wound and what was put on it (a trap's poison runs its time), and regains health only as it does outside a fight.

1. It is **hostile** to the factions its own faction says, so it pulls (starts a fight) when one of them comes into its sight range. A **neutral** creature never pulls; it fights only once it was attacked, and is neutral again when the fight ends.
2. Its **threat table** decides whom it attacks, unless the project turned the [threat system](/basic/game-settings/gameplay-combat#threat) off (it then attacks the nearest).
3. It follows its [combat script](/basic/behaviors/combat-scripts): search, chase, attack, flee.
4. When it is far from the player the game lowers how often it thinks (the **level of detail** settings in the [Gameplay Config](/basic/game-settings/gameplay-config)), so a world full of NPCs stays fast.

## See also

- [Factions](/basic/behaviors/factions), [Behavior Scripts](/basic/behaviors/behavior-scripts), [Combat Scripts](/basic/behaviors/combat-scripts), [Loot Tables](/basic/items/loot-tables), [Uniques](/basic/world/uniques)
- [Entities: how they are built](/advanced/entities/) (Advanced)
