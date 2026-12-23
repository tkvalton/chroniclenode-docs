<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# GameEditorMainView

**Inherits:** [PanelContainer](https://docs.godotengine.org/en/stable/classes/class_panelcontainer.html)

Main container for the unified game editor system

## Variables

| | | |
|---|---|---|
| `BuildSizeEditor` | [build_size_editor](#var-build-size-editor) |  |
| `RandomStylesEditor` | [random_styles_editor](#var-random-styles-editor) |  |
| `TimeStylesEditor` | [time_styles_editor](#var-time-styles-editor) |  |
| `LettersEditor` | [letters_editor](#var-letters-editor) |  |
| `SkeletonsEditor` | [skeleton_database_editor](#var-skeleton-database-editor) |  |
| `InteractableScenesEditor` | [interactable_scenes_editor](#var-interactable-scenes-editor) |  |
| `ResourceManager  # For ResourceManager-based editors` | [resource_manager](#var-resource-manager) |  |
| `EditorPlugin` | [plugin](#var-plugin) |  |
| `DockState` | [dock_state](#var-dock-state) | `DockState.DOCKED` |
| `Window` | [floating_window](#var-floating-window) |  |
| `ViewMode` | [current_view_mode](#var-current-view-mode) | `ViewMode.WORLD` |
| `String` | [current_view](#var-current-view) | `"maps"` |
| `Array` | [entity_stats_panels](#var-entity-stats-panels) | `[]` |
| `Array` | [tags_panels](#var-tags-panels) | `[]` |
| `Array` | [items_panels](#var-items-panels) | `[]` |
| `Array` | [equipment_definitions_panels](#var-equipment-definitions-panels) | `[]` |
| `Array` | [entities_panels](#var-entities-panels) | `[]` |
| `Array` | [behaviors_panels](#var-behaviors-panels) | `[]` |
| `Array` | [abilities_effects_panels](#var-abilities-effects-panels) | `[]` |
| `Array` | [events_quests_panels](#var-events-quests-panels) | `[]` |
| `Array` | [world_panels](#var-world-panels) | `[]` |
| `Array` | [entity_assets_panels](#var-entity-assets-panels) | `[]` |
| `Array` | [assets_panels](#var-assets-panels) | `[]` |
| `Array` | [audio_panels](#var-audio-panels) | `[]` |
| `Array` | [game_settings_panels](#var-game-settings-panels) | `[]` |

## Methods

| | |
|---|---|
| `bool` | [open_resource](#method-open-resource)( `resource: Resource` ) |
| `void` | [open_import_profiles](#method-open-import-profiles)( `scope: Dictionary` ) |
| `void` | [make_floating](#method-make-floating)() |
| `void` | [dock_to_editor](#method-dock-to-editor)() |
| `bool` | [is_floating](#method-is-floating)() |
| `void` | [cleanup_floating_window](#method-cleanup-floating-window)() |
| `void` | [setup_plugin_reference](#method-setup-plugin-reference)( `p_plugin: EditorPlugin` ) |
| `Control` | [get_current_editor](#method-get-current-editor)() |
| `void` | [apply_theme](#method-apply-theme)() |

## Signals

### dock_state_changed( is_floating: bool ) {#signal-dock-state-changed}

## Enumerations

### enum DockState {#enum-dockstate}

- **DOCKED** = `0`
- **FLOATING** = `1`

### enum ViewMode {#enum-viewmode}

- **WORLD** = `0`
- **EVENTS_QUESTS** = `1`
- **ENTITIES** = `2`
- **ABILITIES_EFFECTS** = `3`
- **BEHAVIORS** = `4`
- **ENTITY_STATS** = `5`
- **TAGS** = `6`
- **ITEMS** = `7`
- **EQUIPMENT_DEFINITIONS** = `8`
- **ENTITY_ASSETS** = `9`
- **ASSETS** = `10`
- **AUDIO** = `11`
- **GAME_SETTINGS** = `12`

## Variable descriptions

### BuildSizeEditor build_size_editor {#var-build-size-editor}

The Build Size tab (made in code: it has no scene).

### RandomStylesEditor random_styles_editor {#var-random-styles-editor}

The Random Styles tab of Types &amp; Groups (its scene is added in code)

### TimeStylesEditor time_styles_editor {#var-time-styles-editor}

The Time Styles tab of Types &amp; Groups: the presets of slow motion and stops (its scene is added in code)

### LettersEditor letters_editor {#var-letters-editor}

Events &amp; Quests &gt; Letters, made in code

### SkeletonsEditor skeleton_database_editor {#var-skeleton-database-editor}

Entity Assets &gt; Skeletons and Interactable Scenes (2026-11-14: Model Scenes split in two; made here)

### InteractableScenesEditor interactable_scenes_editor {#var-interactable-scenes-editor}

*No description yet.*

### ResourceManager  # For ResourceManager-based editors resource_manager {#var-resource-manager}

*No description yet.*

### EditorPlugin plugin {#var-plugin}

*No description yet.*

### DockState dock_state = DockState.DOCKED {#var-dock-state}

*No description yet.*

### Window floating_window {#var-floating-window}

*No description yet.*

### ViewMode current_view_mode = ViewMode.WORLD {#var-current-view-mode}

*No description yet.*

### String current_view = "maps" {#var-current-view}

*No description yet.*

### Array entity_stats_panels = [] {#var-entity-stats-panels}

*No description yet.*

### Array tags_panels = [] {#var-tags-panels}

*No description yet.*

### Array items_panels = [] {#var-items-panels}

*No description yet.*

### Array equipment_definitions_panels = [] {#var-equipment-definitions-panels}

*No description yet.*

### Array entities_panels = [] {#var-entities-panels}

*No description yet.*

### Array behaviors_panels = [] {#var-behaviors-panels}

*No description yet.*

### Array abilities_effects_panels = [] {#var-abilities-effects-panels}

*No description yet.*

### Array events_quests_panels = [] {#var-events-quests-panels}

*No description yet.*

### Array world_panels = [] {#var-world-panels}

*No description yet.*

### Array entity_assets_panels = [] {#var-entity-assets-panels}

*No description yet.*

### Array assets_panels = [] {#var-assets-panels}

*No description yet.*

### Array audio_panels = [] {#var-audio-panels}

*No description yet.*

### Array game_settings_panels = [] {#var-game-settings-panels}

*No description yet.*

## Method descriptions

### bool open_resource( resource: Resource ) {#method-open-resource}

Opens a definition in its own editor of the Database: the category and the tab are chosen and the definition is loaded there. False when this kind of definition has no editor to go to.

### void open_import_profiles( scope: Dictionary ) {#method-open-import-profiles}

Goes to Assets &gt; Build Size &gt; Import profiles on a folder (&#123;"folder": "res://..."&#125;), an album (&#123;"album": a SoundAlbum or DynamicMusic&#125;) or the whole project (&#123;&#125;), previewed once a profile is chosen (none is chosen for you): the Optimise buttons of the Music Albums tab and of the FileSystem dock's folders

### void make_floating() {#method-make-floating}

*No description yet.*

### void dock_to_editor() {#method-dock-to-editor}

*No description yet.*

### bool is_floating() {#method-is-floating}

*No description yet.*

### void cleanup_floating_window() {#method-cleanup-floating-window}

*No description yet.*

### void setup_plugin_reference( p_plugin: EditorPlugin ) {#method-setup-plugin-reference}

*No description yet.*

### Control get_current_editor() {#method-get-current-editor}

*No description yet.*

### void apply_theme() {#method-apply-theme}

*No description yet.*

