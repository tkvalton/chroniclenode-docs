<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UISettingsEditor

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

Editor for UISettingsConfig resource

## Variables

| | | |
|---|---|---|
| `UISettingsConfig` | [config](#var-config) |  |
| `float` | [save_rest](#var-save-rest) |  |
| `Variant` | [history](#var-history) | `ResourceHistory.new()` |

## Methods

| | |
|---|---|
| `void` | [save_what_is_left](#method-save-what-is-left)() |

## Signals

### settings_changed( config: UISettingsConfig ) {#signal-settings-changed}

## Constants

- `const` **CONFIG_PATH** = `"res://src/data/config_data/ui_settings_config.tres"`

## Variable descriptions

### UISettingsConfig config {#var-config}

*No description yet.*

### float save_rest {#var-save-rest}

How long after the last change the file is written (the one wait of all editors)

### history = ResourceHistory.new() {#var-history}

The undo of this tab: one step for each setting

## Method descriptions

### void save_what_is_left() {#method-save-what-is-left}

Called by the plugin too, before a game starts and when Godot saves

