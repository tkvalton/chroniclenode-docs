# Adding the addon to your project

This page adds ChronicleNode to a Godot project of your own. It shows the steps, what enabling the plugin does to your project, and what you see the first time you run it.

::: info Before you start
You need **Godot 4.8** and a 3D project. If you only want to try the toolkit, the [template project](/general/template) needs no setup.
:::

## 1. Copy the addon

Copy the `chroniclenode` folder from the download into the `addons` folder of your project, so that you end up with:

```
your_project/
  addons/
    chroniclenode/
      plugin.cfg
      plugin.gd
      ...
  project.godot
```

If your project has no `addons` folder yet, create it. Go back to the Godot editor and wait for it to finish importing.

## 2. Enable the plugin

<Shot name="general-plugins-enable" caption="Project Settings > Addons > Plugins, with the ChronicleNode plugin enabled." />

1. Open **Project > Project Settings**.
2. Choose the **Addons** tab, then **Plugins**.
3. Tick **Enable** next to the ChronicleNode plugin.

::: tip Restart the editor
Close and reopen the project after enabling. Godot only shows new input actions and global shader parameters in Project Settings after a restart.
:::

## What enabling the plugin does

Enabling the plugin prepares your project so the toolkit can run. It never overwrites an input action or a settings file that already exists.

| What | Details |
|---|---|
| **Sets the main scene** | The project's main scene becomes the ChronicleNode game root, so pressing play starts the toolkit's game (main menu, new game, load). If your project already had a main scene, it is replaced. Set it back in Project Settings if you need to: disabling the plugin does not change it back |
| **Adds input actions** | Movement (**W A S D**), the mouse actions (primary, secondary, zoom, rotate), interact, jump, crouch, chat, **Take all** (**R**), fly (**F**), twenty panel keys (the first four on **K**, **P**, **L**, **M**: see [Panel keys](/basic/game-settings/panel-keys)), pause, and sixty action bar slots (the first thirty on **1** to **0**, with **Shift** and **Ctrl**; the others have no keys until you bind them: see [Action bars and keybinds](/basic/game-settings/action-bars-and-keybinds)). An action that already has the same name keeps your keys. A project that had the toolkit before an action was added gets it by disabling and enabling the plugin again |
| **Adds audio buses** | `Music`, `SFX`, `Voice`, `Ambience` and `UI`, saved in the project's audio bus layout so the game's volume settings work |
| **Adds shader globals** | The [shader globals](/basic/world/shader-globals) of the toolkit (the weather of the ground, the wind, the pictures of the water and of the plants that are pushed aside) |
| **Creates the data folders** | A `res://src/data/` folder with one subfolder for each kind of content: abilities, effects, items, quests, worlds and so on |
| **Creates the records every project has** | The factions **Player** and **Environmental**, the pools **Health** and **Shield**, ten core stats (Movement Speed, Attack Speed and the others), seven [stat groups](/basic/entity-stats/stat-groups), a [growth profile](/basic/entities/growth-profiles), the **Unarmed** [weapon profile](/basic/entity-assets/weapon-profiles), the **Message** [popup](/basic/events-and-quests/popups), and one record each of [Time](/basic/world/time-config), [Sun](/basic/world/sun-config), [Sky](/basic/world/sky-config), [Environment](/basic/world/environment-config) and [Weather](/basic/world/weather) |
| **Creates the settings files** | Six files in `res://src/data/config_data/` with the default settings: *Settings*, *[Gameplay Config](/basic/game-settings/gameplay-config)*, *UI Settings*, *Character Creation*, *[Collision Layers](/basic/game-settings/collision-layers)* and *[Terrain Settings](/basic/game-settings/terrain-settings)*. You edit them in the **Game Settings** editors |
| **Adds the editor tab** | A **Database** tab next to **2D**, **3D**, **Script** and **Asset Store** |

It does not make any of your game's content: there are no classes, characters, NPCs, abilities, items, quests or worlds until you make them.

## 3. Open the editor

<Shot name="general-database-tab" caption="The Database tab, next to 2D, 3D, Script, Game and Asset Store." />

Click the **Database** tab. The editor opens on the **World** category, with no worlds yet. Its Time, Sun, Sky, Environment and Weather tabs each hold one record to start from. Use the drop-down at the top left to move between the categories. The [editor tour](/general/editor-tour) explains them.

## What happens when you press Play

<Shot name="general-no-starting-map" caption="The message in Debugger > Errors when the project has no world yet." />

Press **Play** (**F5**) right away and the game starts, then stops with a message like this in Godot's *Debugger* panel, under *Errors*:

```
No starting map found (id 5754345). Create a world in the editor (World > Worlds) and
set it as the Starting Map in Game Settings > Gameplay Config.
```

This is expected. The toolkit starts every new game in a *starting map*, and a new project does not have a world yet. Once you have created a world and chosen it as the starting map, the game starts at its main menu.

## Next

1. [The editor at a glance](/general/editor-tour) shows how the editors are organized.
2. The [Basic guide](/basic/) has a chapter for each part of the editor, including the world editor and the Game Settings you need to choose a starting map.
3. [Exporting your game](/general/exporting), when you want others to play it.

## Turning the plugin off

Disabling the plugin removes the **Database** tab. It leaves what it added (the main scene, input actions, audio buses and your `src/data/` content) in place, so it never breaks a project. Remove those by hand if you no longer want them.
