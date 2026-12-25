# Sound Library

The **audio library** is every sound file of the game: music, ambience, voices, footsteps, the sounds of abilities and objects. **Audio > Sound Library** lists them by category, plays them so you can listen, and helps you add and sort them.

Sounds are `.wav`, `.ogg` or `.mp3` files under `res://src/data/audio/`. The folder is the organization: a **category** folder, then (usually) a **type** folder inside it named for what the sound is. The game asks for "a sound of this category and type" and picks one of the files in that folder **at random**, so putting several files in a folder gives variety for free.

## Where the files go

**One rule: every sound of the game is a file in the library, `src/data/audio/`.** The editors only offer what the library holds (a track window, a sound selection), so a sound that lives somewhere else in the project cannot be chosen from a list.

There are three ways to put a file there, all with the same result:

- **Import** in this tab: pick files **from anywhere on your computer**; they are copied into the folder you chose.
- **Import files...** in the [track window](#choosing-a-track-in-the-editor), wherever you choose music or an ambient sound: it copies into the folder the window is showing, and the new files are selected, so you can add a track without leaving the album you are editing.
- Copy the files into the folder yourself (or drag them in the Godot FileSystem dock), then press **Refresh**.

An imported file is a normal Godot file: it needs a moment to be imported by Godot before you can listen to it. [Dynamic Music](/basic/audio/dynamic-music) needs **Ogg or MP3**; use those for music. The [guides](/basic/audio/guides/import-your-audio) walk through importing, and [Choosing file types](/basic/audio/guides/choosing-file-types) says which format suits which sound.

## Categories

| Category | Folder | Inside | Used by |
|---|---|---|---|
| **Music** | `music/` | `loop/` and `non_loop/` | [Music Albums](/basic/audio/music-albums), and the music of worlds, zones, weather, encounters, events and the menus |
| **Atmospheric ambience** | `atmospheric_ambience/` | `loop/` and `non_loop/` | The ambient sound of worlds, zones, weather and shelters. 2D background sounds: rain, wind, birds |
| **UI SFX** | `ui_sfx/` | One folder for each interface sound | Buttons, windows, item moves |
| **Entity voices** | `entity_voices/` | `<entity type>/<voice variant>/<call>/` | Grunts, yells and reactions in combat; the **voice** of an [NPC](/basic/entities/npcs) or character. Lined up with the calls of the game in [Entity Voices](/basic/audio/entity-voices) |
| **Voicelines** | `voicelines/` | One folder for each character; a folder of a language inside it for the recordings in that language | Spoken lines in [conversations](/basic/behaviors/conversations), speak interactions, quests and events. See [voice lines in other languages](/basic/game-settings/localization#voice-lines-in-other-languages) |
| **Motion** | `motion/` | `<entity type>/<surface>/<movement>/` | Footsteps and movement sounds, by the ground the entity walks on and how it moves |
| **Casting** | `casting/` | A folder for each sound | The wind-up of a cast |
| **Cast** | `cast/` | A folder for each sound | The release of a spell |
| **Shoot** | `shoot/` | A folder for each sound | Firing a projectile |
| **Impact** | `impact/` | A folder for each sound | Hits and impacts |
| **Status effects** | `status_effects/` | A folder for each sound | A buff or a debuff being applied |
| **Loop** | `loop/` | The files themselves | Looping ability sounds |
| **Environmental** | `environmental/` | A folder for each sound | 3D sounds of the world: a waterfall, a fire, a mechanism |
| **Interactables** | `interactables/` | A folder for each sound | Doors, chests, switches |
| **Spawns** | `spawns/` | The files themselves | The sound of something appearing |

The `loop` and `non_loop` folders are a way to sort your files: whether a track repeats is decided where it is used (the **Loop** setting of a [sound source](/basic/audio/music-albums#a-sound-source)), not by the folder. The editor asks which one when you import music or ambience.

Choose **sounds** in the editors with a [sound selection](/basic/abilities-and-effects/abilities): a category, a type, and optionally one particular file.

## The editor

| Control | What it does |
|---|---|
| The tree | The categories, each with its types and files, with counts |
| **Search**, **Refresh** | Filter; read the folders again |
| **Import** | Copy audio files in, **from anywhere on your computer**. For a category with types, it asks for a **new folder name** and imports into it; for music and ambience it asks for **loop** or **non-loop**. A file the folder has already is not copied again |
| **Settings > Add a sound folder...** | Makes a new type folder in a category (`fire`, `ice`), see [Adding a sound folder](#adding-a-sound-folder) |
| **Settings > Validate Database** | Checks every file and lists the ones that cannot be read, in a window; with none, a quiet line says so |
| **Play**, **Pause**, **Stop** and the time bar | Listen to the selected file |
| The label | The selected file and its category |
| **Sound variation** | For a folder, a footstep surface or a voice: how its sounds vary, see [below](#sound-variation) |

## Sounds of an entity

- **Voice.** An NPC, character or class has a voice: an [entity type](/basic/types-and-groups/entity-types) and a variant. Choose it in the editor ([NPCs](/basic/entities/npcs), Audio). The game plays files from `entity_voices/<type>/<variant>/<action>/` when the entity attacks, is hurt, dies, and so on.
- **Footsteps.** The same entity type is used for `motion/`: when it walks, the game looks for a file for the surface it stands on (`stone`, `grass`, `wood`) and the movement (`walk`, `run`). A world's terrain provider tells it the surface; on the toolkit's own terrain it is the **surface type** of the [terrain texture](/basic/assets/terrain-textures) the entity stands on, so name the folders like your surface types (`grass`, `rock`, `sand`, `snow`). The game times the steps by the distance walked (see [Footsteps](/basic/game-settings/gameplay-config#footsteps)); an animation can call for a step itself instead. A [movement volume](/basic/world/movement-volumes#footsteps-in-the-volume) can say what the ground sounds like inside it (shallow water, mud), and swimming makes `swim` sounds.

## Sound variation

Select a type folder (*Impact / sword*), a footstep surface (or one of its movements) or a voice, and under its label the editor shows **Sound variation of ...**: a drop-down with the [sound variation](/basic/audio/sound-variation) of that list, for every sound in it (all the movements of a surface, all the calls of a voice). **Default** uses the row of its kind in [Gameplay Config > General > Sound variation](/basic/game-settings/gameplay-config#sound-variation) and says what that row plays. A choice is saved at once in `src/data/config_data/sound_variations.tres`. Music, ambience and voice lines have no variation.

If a folder with a setting is renamed or deleted outside the editor, the bottom bar warns about the settings whose folder is gone; **Forget them** takes them away.

## Choosing a track in the editor

Wherever the editor asks for music or an ambient sound, the **+** (or **...**) button opens the same **track window** of the library: the tracks of a [Music Album](/basic/audio/music-albums), the *Set Music Track* and *Set Ambience Track* event actions, the **Music** and **Ambient sound** of a [zone](/basic/world/zones#music-and-ambient-sound), a [weather](/basic/world/weather#sound), the weather sounds of a [shelter](/basic/world/shelter#the-sound-for-each-kind-of-weather) and the [menu music](/basic/audio/music-albums#menu-music). It shows the music or the ambient sounds (loop and non-loop), you listen to a file with **Preview**, and the files you choose are added.

**Import files...** in the window copies sound files into the folder it shows (the **Category** and **Type** at the top) and selects them, so a new track is two clicks. A file outside the library can still be typed in the line next to the button, but it is not offered in the window and the editor does not know it.

## Interface sounds

The **ui_sfx** category holds the sounds of the interface. The game looks for them by name: click, hover, confirm, cancel, error_click, panel, navigation, tab_switch, window_open, window_close, loot, purchase_sell_item, inventory_move, equip_item, quest_complete, quest_failed, game_over, character_select, level_up, notification, mail, and the item, crafting and map sounds: item_drop, item_use, money, craft_complete, item_break, item_repair, map_open, map_close, journal_update, achievement, cant_do. The item and crafting sounds are interface sounds, not a separate kind. In the tree of the Audio tab the names the game knows that have no folder yet are listed grayed, **(no sound yet)**: create the folder and import files into it.

An **event** can play any of them with Play SFX Global (choose the *Interface sound* type of sound effect and the name). The interface itself plays them as it is built (the UI work).

## Adding a sound folder

**Settings > Add a sound folder...** (the tools button of the Audio tab) asks what the sound is for (music and ambience, interface, characters, abilities, world), then the kind of sound, and says in plain words what the folder name is used for ("the kind of casting sound, chosen in the Casting sound of an ability"). It lists the folders there already, offers for the interface sounds the names the game knows that have none yet, and shows the folder it will make. A name is lower case letters, numbers and underscores. Music, ambience, footsteps, voices and dialogue are not in the list: their folders are made when you **Import** (and loops and spawns are only files).

## Playing sounds

Sounds are played by pooled audio players (50 positional, 20 global, 5 for the interface): see [Pooling](/advanced/pooling#audio-players). When none is free the sound is skipped.

## See also

- [Music Albums](/basic/audio/music-albums) for collections of tracks and the sound sources that use them, [Worlds](/basic/world/worlds#music-and-ambience) for giving a world its music.
- [How the audio library is built](/advanced/assets/).
