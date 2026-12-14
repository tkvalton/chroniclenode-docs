<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# CharacterEditor

**Inherits:** [ResourceEditor](/advanced/editor/base/resource-editor) < [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

CharacterEditor for managing CharacterDefinition resources CharacterDefinition inherits EntityDefinition for visual/audio and links to PlayerClassDefinition

## Variables

| | | |
|---|---|---|
| `StarterEquipmentEditor` | [starter_equipment_editor](#var-starter-equipment-editor) |  |
| `CharacterDefinition:` | [current_character](#var-current-character) |  |
| `Array[PlayerClassDefinition]` | [available_player_classes](#var-available-player-classes) | `[]` |
| `Array[EquipmentSlotDefinition]` | [all_equipment_slots](#var-all-equipment-slots) | `[]` |
| `Array[String]` | [available_collision_shapes](#var-available-collision-shapes) | `[]` |
| `Array[String]` | [available_animation_types](#var-available-animation-types) | `[]` |
| `Array[String]` | [available_voice_types](#var-available-voice-types) | `[]` |
| `Array[String]` | [available_voice_variants](#var-available-voice-variants) | `[]` |
| `EditorResourcePicker` | [footprint_picker](#var-footprint-picker) |  |
| `Array[String]` | [available_motion_entities](#var-available-motion-entities) | `[]` |
| `bool` | [item_selection_mode](#var-item-selection-mode) | `false` |
| `AssetViewport3D` | [model_preview](#var-model-preview) |  |
| `MapIconPicker` | [map_icon_picker](#var-map-icon-picker) | `null` |

## Methods

| | |
|---|---|
| `void` | [setup_managers](#method-setup-managers)( `p_resource_manager: ResourceManager, p_dialog_manager: DialogManager` ) |

## Constants

- `const` **CONTEXT_ADD_ITEM** = `400`
- `const` **CONTEXT_ADD_CURRENCY** = `401`
- `const` **CONTEXT_EDIT_ITEM** = `402`
- `const` **CONTEXT_REMOVE** = `403`

## Variable descriptions

### StarterEquipmentEditor starter_equipment_editor {#var-starter-equipment-editor}

*No description yet.*

### CharacterDefinition: current_character {#var-current-character}

*No description yet.*

### Array[PlayerClassDefinition] available_player_classes = [] {#var-available-player-classes}

*No description yet.*

### Array[EquipmentSlotDefinition] all_equipment_slots = [] {#var-all-equipment-slots}

*No description yet.*

### Array[String] available_collision_shapes = [] {#var-available-collision-shapes}

*No description yet.*

### Array[String] available_animation_types = [] {#var-available-animation-types}

*No description yet.*

### Array[String] available_voice_types = [] {#var-available-voice-types}

*No description yet.*

### Array[String] available_voice_variants = [] {#var-available-voice-variants}

*No description yet.*

### EditorResourcePicker footprint_picker {#var-footprint-picker}

*No description yet.*

### Array[String] available_motion_entities = [] {#var-available-motion-entities}

*No description yet.*

### bool item_selection_mode = false {#var-item-selection-mode}

*No description yet.*

### AssetViewport3D model_preview {#var-model-preview}

The 3D preview of the model under the button that chooses it (made the first time it is needed)

### MapIconPicker map_icon_picker = null {#var-map-icon-picker}

The icon on the mini map and the world map (EntityDefinition.map_icon): a drop-down of the map icon catalog, made in code under the entity tags

## Method descriptions

### void setup_managers( p_resource_manager: ResourceManager, p_dialog_manager: DialogManager ) {#method-setup-managers}

*Overrides this function of [ResourceEditor](/advanced/editor/base/resource-editor).*

