<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# GameplayConfigEditor

**Inherits:** [ConfigEditor](/advanced/editor/settings/config-editor) < [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

Editor for GameplayConfig resource with tab-based UI

## Variables

| | | |
|---|---|---|
| `DialogManager` | [dialog_manager](#var-dialog-manager) |  |

## Methods

| | |
|---|---|
| `void` | [setup_managers](#method-setup-managers)( `p_dialog_manager: DialogManager` ) |

## Constants

- `const` **CONFIG_PATH** = `"res://src/data/config_data/gameplay_config.tres"`
- `Array[String]` **MENU_MUSIC_PROPERTIES** = `["main_menu_music", "character_creation_music", "loading_screen_music", "paus...` - The music of the menus: sound sources (a track or a Music Album), each in a field of its own
- `String` **TIME_NOTE** = `"Pause, Story, Gameplay, Hit-stop and Interface change the time of the whole ...` - The note at the top of the Time section (General): what the switches are for
- `Dictionary` **TIME_LABELS** = `{` - The names of the settings of General &gt; Time that their property does not say well
- `Dictionary` **HIT_STOP_LABELS** = `{` - The names of the settings of Combat &gt; Hit-stop

## Variable descriptions

### DialogManager dialog_manager {#var-dialog-manager}

*No description yet.*

## Method descriptions

### void setup_managers( p_dialog_manager: DialogManager ) {#method-setup-managers}

*No description yet.*

