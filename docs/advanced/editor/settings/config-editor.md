<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ConfigEditor

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

**Inherited by:** [CharacterCreationConfigEditor](/advanced/editor/settings/character-creation-config-editor), [GameplayConfigEditor](/advanced/editor/settings/gameplay-config-editor), [SettingsEditor](/advanced/editor/settings/settings-editor), [TerrainConfigEditor](/advanced/editor/settings/terrain-config-editor)

Base class for configuration editors that dynamically build UI from exported properties Provides common functionality for GameplayConfigEditor and SettingsEditor A change saves by itself, writes only its own setting and can be taken back. An editor of a developer's own gets the same: a control it makes in `_create_control_for_type` is heard by itself, and one with fields of its own calls `_save_soon()` (or `_save_resource()`, at once)

## Variables

| | | |
|---|---|---|
| `float` | [save_rest](#var-save-rest) |  |
| `Variant` | [history](#var-history) | `ResourceHistory.new()` |

## Methods

| | |
|---|---|
| `void` | [save_what_is_left](#method-save-what-is-left)() |

## Signals

### config_changed( config: Resource ) {#signal-config-changed}

## Constants

- `String` **SAVES_BY_ITSELF** = `". Every change is saved by itself; a game that is running reads it when it i...`

## Variable descriptions

### float save_rest {#var-save-rest}

How long after the last change the file is written (the one wait of all editors)

### history = ResourceHistory.new() {#var-history}

The undo of this tab: one step for each setting

## Method descriptions

### void save_what_is_left() {#method-save-what-is-left}

Called by the plugin too, before a game starts and when Godot saves

