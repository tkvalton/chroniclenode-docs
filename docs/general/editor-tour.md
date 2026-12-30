# The editor at a glance

The **Database** tab is where you author the game. This page shows how it is laid out and how its editors work, so every chapter of the [Basic guide](/basic/) feels familiar.

## The top bar

<Shot name="general-top-bar" caption="The top bar: category drop-down, tabs, Docs and the version." />

Along the top of the tab you find, from left to right:

- the **category drop-down**, which switches between the groups of editors;
- the **tabs of the current category**, one button for each editor;
- **Docs**, which opens this documentation in your browser;
- the **version** of the toolkit;
- **F** pops the editor out into its own floating window, and **P** keeps that window on top of the others.

## The categories

<Shot name="general-category-dropdown" caption="The category drop-down." />

Each category holds the editors for one part of the game.

| Category | Its tabs | What it is for |
|---|---|---|
| **World** | [Worlds](/basic/world/worlds), [Time](/basic/world/time-config), [Sun](/basic/world/sun-config), [Sky](/basic/world/sky-config), [Environment](/basic/world/environment-config), [Weather](/basic/world/weather), [Weather Tables](/basic/world/weather-tables), [Uniques](/basic/world/uniques) | The places of the game, their time, sky and weather, and the one-of-a-kind characters and objects placed in them |
| **Events & Quests** | [Events](/basic/events-and-quests/events), [Quests](/basic/events-and-quests/quests), [Quest Lines](/basic/events-and-quests/quest-lines), [Letters](/basic/events-and-quests/mail), [Global Variables](/basic/events-and-quests/global-variables), [Popups](/basic/events-and-quests/popups) | What happens in the game: triggers and actions, quests and the chains they form, variables the game remembers, and message popups |
| **Entities** | [Playable Character](/basic/entities/playable-character), [Player Classes](/basic/entities/player-classes), [NPCs](/basic/entities/npcs), [Interactables](/basic/entities/interactables), [Mounts](/basic/entities/mounts), [Spawn Tables](/basic/entities/spawn-tables), [Growth Profiles](/basic/entities/growth-profiles) | The characters, creatures and objects of the game |
| **Abilities & Effects** | [Abilities](/basic/abilities-and-effects/abilities), [Effects](/basic/abilities-and-effects/effects), [Status Effects](/basic/abilities-and-effects/status-effects), [Immunities](/basic/abilities-and-effects/immunities), [Skill Trees](/basic/abilities-and-effects/skill-trees) | What entities can do, what that does to the world, and how players unlock it |
| **Behaviors** | [Factions](/basic/behaviors/factions), [Combat Scripts](/basic/behaviors/combat-scripts), [Behavior Scripts](/basic/behaviors/behavior-scripts), [Conversations](/basic/behaviors/conversations), [Trainers](/basic/behaviors/trainers), [Emotes](/basic/behaviors/emotes) | How non-player characters act, fight and talk |
| **Entity Stats** | [Stats](/basic/entity-stats/stats), [Pool](/basic/entity-stats/pool), [Calculations](/basic/entity-stats/calculations), [Proficiencies](/basic/entity-stats/proficiencies), [Trigger Tags](/basic/entity-stats/trigger-tags), [Stat Groups](/basic/entity-stats/stat-groups) | The numbers that describe an entity and how damage and healing are worked out |
| **Types & Groups** | [Damage Types](/basic/types-and-groups/damage-types), [School Types](/basic/types-and-groups/school-types), [Entity Types](/basic/types-and-groups/entity-types), [Entity Tags](/basic/types-and-groups/entity-tags), [Groups](/basic/types-and-groups/groups), [Sockets](/basic/types-and-groups/socket), [Random Styles](/basic/types-and-groups/random-styles), [Time Styles](/basic/types-and-groups/time-styles) | The labels that connect the other systems: what kind of damage, what an entity is, and what shares a [cooldown](/basic/keywords#cooldown) |
| **Items** | [Items](/basic/items/items), [Currency](/basic/items/currency), [Loot Tables](/basic/items/loot-tables), [Affixes](/basic/items/affixes), [Craft Recipes](/basic/items/craft-recipes), [Craft Schools](/basic/items/craft-schools), [Vendors](/basic/items/vendors) | Everything a player can own, find, make and trade |
| **Equipment Definitions** | [Armor Class](/basic/equipment-definitions/armor-class), [Weapon Class](/basic/equipment-definitions/weapon-class), [Equipment Type](/basic/equipment-definitions/equipment-type), [Equipment Slot](/basic/equipment-definitions/equipment-slot), [Quality](/basic/equipment-definitions/quality), [Set Bonus](/basic/equipment-definitions/set-bonus) | The rules that equipment is built from |
| **Entity Assets** | [Skeletons](/basic/entity-assets/skeletons), [Interactable Scenes](/basic/entity-assets/interactable-scenes), [Equipment Meshes](/basic/entity-assets/equipment-meshes), [Animations](/basic/entity-assets/animations), [Weapon Profiles](/basic/entity-assets/weapon-profiles), [VFX](/basic/assets/vfx) | What creatures and their equipment are made of |
| **World Builder** | [World Assets](/basic/assets/world-assets), [Fences & Walls](/basic/assets/fences-and-walls), [Cliffs](/basic/assets/cliffs), [Terrain Textures](/basic/assets/terrain-textures), [Foliage](/basic/assets/foliage), [Icons](/basic/assets/icons), [Build Size](/basic/assets/build-size) | What a world is built from, the icons, and what the project weighs |
| **Audio** | [Sound Library](/basic/audio/sound-library), [Music Albums](/basic/audio/music-albums), [Dynamic Music](/basic/audio/dynamic-music), [Entity Voices](/basic/audio/entity-voices) | The sound files of the game, and the albums, dynamic music, tracks and music of worlds, zones, weather, encounters and menus |
| **Game Settings** | [Game Settings](/basic/game-settings/settings), [Gameplay Config](/basic/game-settings/gameplay-config), [Character Creation](/basic/game-settings/character-creation), [Collision Layers](/basic/game-settings/collision-layers), [Terrain Settings](/basic/game-settings/terrain-settings), [Controller & Camera](/basic/game-settings/controller-and-camera), [UI Settings](/basic/game-settings/ui-settings), [Localization](/basic/game-settings/localization) | How the game plays, looks and is controlled |

## How an editor works

<Shot name="general-editor-layout" caption="The list on the left and the fields of the selected item on the right." />

Most editors share the same layout:

- On the **left** is a **list** of everything of that kind. A **Filter files** box narrows it down, the **New** button above it makes a new one, and a right click on an entry offers **Duplicate**, **Delete** and **Copy Path**.
- On the **right** are the **fields** of the one you selected. A change is there at once; the file is written when nobody has typed or dragged for a moment (0.6 s, 4 s at the most), and at once when you leave the field, open another record, start the game or save in Godot. **Ctrl+Z** and **Ctrl+Y** undo and redo it, also from a number field or a name you are typing; a search field has its own undo. A number box keeps a value from a file that lies below its lower end or is finer than its step, instead of rounding it away.

Some things you will see again and again:

- **Hover for help.** Fields have tooltips that say what they do. Fields that take text with special words (such as a player's name) list those words in the tooltip.
- **Pickers.** Wherever one thing refers to another (an ability that uses an effect, a quest that gives an item) you choose it from a catalog with a search box, not by typing an id.
- **Every item has an id.** The toolkit assigns it when you create the item, and it is how everything else refers to it. You never need to type one, and changing an item's name does not change its id.
- **Same names.** A page says under the name field when another record of the same kind has that name, and which one. Nothing is blocked.
- **Display Name and Description.** Almost everything has a name and a description that the player sees in the game.

## What the editor tells you

- **Validate** (conversations, factions, skill trees, worlds, character creation, animation packs, audio files) opens a window **Validate: (name)** with what there is to look at. When there is nothing, a quiet line at the lower edge says *(name) is fine: nothing found.*
- **Errors** open one window, with a line for each; they also stay in the Output.
- **The top of an editor page warns** about what will not work in the game: a vendor without a Preferred Currency or with nothing to sell or buy, a quest without an objective, a consumable without an effect, stacks that change nothing, a percentage of a stat that is 0, an effect to consume that nothing puts on, an ability with nothing in it, an interactable that lacks what its interaction needs.

## Choosing from a list: the tag picker

Where a field holds **several things of one kind** (the groups of an ability, the schools a skill is trained by, the effects of an entity type), it is a **tag picker**:

- What is picked shows as small **tags**. The **x** on a tag takes it away.
- **Add...** opens a list of everything that exists, with a **search** box. Click an entry to pick it (it is marked `[x]`); click it again to take it away. The list stays open so you can pick several.
- A field that holds **one thing** (the entity type of an NPC) is the same picker with **Change...**: picking another replaces the first.
- A tag in red with *(missing)* is something that has been deleted; take it away with its **x**.

It reads the same with three things or three hundred, which is why it replaces rows of tick boxes.

## Where your work is saved

Everything you create is a resource file under `res://src/data/`, in a folder for its kind (for example `src/data/abilities/`). The files are named after the item's id. They are normal Godot resources, so you can see them in the **FileSystem** dock, and they work with version control. The settings from **Game Settings** are saved in `src/data/config_data/`.

## Next

The [Basic guide](/basic/) has a chapter for each category.
