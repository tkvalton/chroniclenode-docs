# Cloud saves

The toolkit has no cloud service of its own. It does not need one: everything a player's game keeps is in **one folder**, and the syncs of the stores (Steam Cloud, the Epic Games Store, GOG Galaxy) keep a folder in step between computers. This page says what is in that folder and how to point a sync at it.

## What is in the save folder

The folder is *Gameplay Config > Saving > Save directory* (`user://saves/` by default; `SaveLoadUtil.save_folder()`):

| File | What it is |
|---|---|
| `<name>.json` | One save: the player's own saves, the autosaves (`autosave_<character id>_<time>.json`) and the quick saves (`quicksave_<character id>.json`) |
| `<name>.json.bak` | The backup copy of a save: the one it replaced. The game offers it when a save is broken |
| `<name>.json.tmp` | A save being written. It is there only for a moment; never sync it |
| `account.data` | What [`SaveSections`](/advanced/save-and-load#saving-your-own-systems) of the `ACCOUNT` scope keep across games (only when your game has such sections) |

Two files of the player sit beside the folder, in `user://` itself. Sync them too if they should follow the player:

| File | What it is |
|---|---|
| `settings.cfg` | The player's settings (keys, volume, graphics) |
| `map_discovery.json` | Account-wide map discovery, when your game turns it on |

Where `user://` is on each system is Godot's choice, and depends on the project's name (*Project Settings > Application > Config > Name*) and *Use Custom User Dir*:

| System | `user://` |
|---|---|
| Windows | `%APPDATA%\Godot\app_userdata\<project name>\` (with a custom user dir: `%APPDATA%\<name>\`) |
| macOS | `~/Library/Application Support/Godot/app_userdata/<project name>/` |
| Linux | `~/.local/share/godot/app_userdata/<project name>/` |

::: tip Set a custom user dir before you ship
Turn on *Use Custom User Dir* and give it your game's name. Then the folder does not depend on the word "Godot", and does not move if the project is renamed. Changing it after release moves the saves away from players who already have some.
:::

## Steam Cloud

Steam's **Auto-Cloud** needs no code. In the Steamworks partner site, under *Application > Steam Cloud*:

1. Set a byte and file quota large enough for your saves. A save is often 100 to 300 KB as text; with *Save compressed* on, a twentieth of that. Count the player's saves, three autosaves per character, a quick save per character and the backup copies.
2. Add a **root path** for each system, the folder of the table above, with the subfolder `saves` and the pattern `*.json` (and `*.data` if your game has account sections). Add `settings.cfg` and `map_discovery.json` in `user://` itself if they should follow the player. Leave out `*.tmp`. Whether to include `*.bak` is your choice: with it, a broken save can be recovered on every computer, at twice the space.
3. Publish, and try it: save on one computer, start the game on another.

With the Steamworks API (the GodotSteam addon, for example) you can sync files yourself instead. Then write them after `SaveSections.events.saved` and read them before the menu shows the saves.

## Other stores and syncs

Epic Games Store (*Cloud Saves*) and GOG Galaxy (*Cloud saves*) ask for the same folder and file patterns in their own dashboards. A sync like Dropbox or OneDrive works too if the player points it at the folder.

## Things to know

- **Two computers, one save.** A sync keeps the newest file. When a player plays offline on two computers, one of the two games is lost; the stores ask the player which to keep.
- **Saves are per character**, and the menu groups them so: a sync brings every character's saves along.
- **A checked save** (*Save checked*) loads on every computer that runs the same game, because the key is in the game, not on the computer.
- **Newer saves on an older game.** A save made with a newer version of your game is refused by an older one with a message, never damaged. A player who updates on one computer and not the other sees that message.
- **Servers.** A game whose saves belong on a server does not sync files: it swaps the storage (`SaveLoadUtil.storage`, see [Where the saves are kept](/advanced/save-and-load#where-the-saves-are-kept)).

## See also

- [Save and load](/advanced/save-and-load)
