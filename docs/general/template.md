# Using the template project

The template project is a complete Godot project with ChronicleNode already installed and a small demo game built with it. There is nothing to configure.

## Open it

<Shot name="general-project-import" caption="Importing the template project: pick its project.godot in the Godot Project Manager." />

1. Download the template project and unpack it somewhere on your computer.
2. Start **Godot 4.8**. In the Project Manager choose **Import**, browse to the unpacked folder, and select its `project.godot` file.
3. Open the project.

::: info The first open is slow
The first time Godot opens the project it imports the art, audio and models. This takes a few minutes, and Godot shows a progress bar. It only happens once.
:::

The ChronicleNode plugin is already enabled in the template, so you do not need to do anything in Project Settings.

## Play the demo

<Shot name="general-main-menu" caption="The main menu of the demo." />

Press **Play** (**F5**). The project's main scene is the ChronicleNode game root, so the game starts at its **main menu**. From there you can start a new game, load a saved game, change the settings, or quit. Starting a new game puts you in the **demo world**.

### The demo world

<Shot name="general-demo-world" caption="The demo world: a target dummy and an enemy by the river." />

The demo world (**Test World**) is small. In it you find:

- a **target dummy** to try abilities on;
- an **enemy** that fights back;
- a **house**, a **lake** and a **river** to swim in;
- a piece of armour lying on the ground to pick up.

It has no vendors, no NPCs to talk to and no quest to accept. The Database holds more than the world shows (other interactables, such as a door and a ladder, and one test quest that no NPC offers). You add the rest yourself, and each of these pages walks you through it:

- [Your first item](/basic/items/first-item): an item, a potion and loot;
- [Your first NPC](/basic/entities/first-npc): a person in the world with a shop and a conversation;
- [Your first quest](/basic/events-and-quests/first-quest): a quest an NPC gives and takes back;
- the [ability tutorials](/basic/abilities-and-effects/tutorials/): abilities and effects to try on the dummy.

### Two more worlds

| World | What is in it |
|---|---|
| **Terrain Demo** | Another landscape, with three target dummies, an enemy, a house and a piece of armour on the ground |
| **Mount Test Ground** | A test course with slopes, steps, jumps, tight turns and rough ground, and a horse and a cart to ride and drive |

To play one, open **Database > World > Worlds**, select it and click **Play Test World** (see [Worlds](/basic/world/worlds)).

### Default controls

The demo uses a third-person camera with the mouse and keyboard:

| Action | Control |
|---|---|
| Move | **W A S D** |
| Turn the character (the camera follows) | Hold the **right mouse button** and drag |
| Orbit the camera | Hold the **left mouse button** and drag |
| Zoom | **Mouse wheel** |
| Select or target | **Left click** |
| Attack or interact | **Right click** |

Mouse sensitivity and inversion are in the in-game options, under *Gameplay*. Both the camera and the controls are presets that you can change or replace: see *Game Settings* in the [editor tour](/general/editor-tour).

## Open the editor

Look at the row of tabs at the top of Godot, next to **2D**, **3D**, **Script** and **Asset Store**. The **Database** tab is where you author the game. Click it.

Everything you just played is in there: the character classes, their abilities, the items, the quest, the worlds, and the settings that decide how the game plays. The [editor tour](/general/editor-tour) explains how it is organised.

::: tip Try a small change
Open **Abilities & Effects**, pick an ability, change a number such as its damage or [cooldown](/basic/keywords#cooldown), and play again. Changes in the editor are saved to the project's data files straight away.
:::

## Where the content lives

All the content you author is saved as resource files under `res://src/data/`, with one folder per kind of content (abilities, items, quests and so on). The demo's art, audio and models are in `res://assets/`. The ChronicleNode addon itself is in `res://addons/`, and you normally never edit it.

## Making your own game from the template

You can keep the demo content, delete the parts you do not want, or empty the project and build your own. Either way you do not touch the addon: your game is the content in `src/data/` and the settings in `src/data/config_data/`.

## Next

- [The editor at a glance](/general/editor-tour)
- The [Basic guide](/basic/)
- [Exporting your game](/general/exporting)
