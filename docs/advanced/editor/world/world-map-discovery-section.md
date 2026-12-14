<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldMapDiscoverySection

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

**Discovery** in the Map Preview section of the Worlds editor (M3): does this world follow the project's map discovery (Gameplay Config &gt; Map Discovery) or say its own, and the same for the map fog. With discovery on, the places of the maps start unknown and the player discovers them: zones by entering (or a viewpoint, a map item, an event), placed markers by walking near them, the map fog by walking. Kept in WorldData.map_discovery and WorldData.map_fog. What each zone gives is in the Zones section (Discoverable, Discovery XP).

## Variables

| | | |
|---|---|---|
| `WorldData` | [world](#var-world) | `null` |
| `OptionButton` | [discovery_option](#var-discovery-option) |  |
| `OptionButton` | [fog_option](#var-fog-option) |  |
| `Label` | [project_label](#var-project-label) |  |

## Methods

| | |
|---|---|
| `void` | [show_world](#method-show-world)( `new_world: WorldData` ) |

## Signals

### world_changed() {#signal-world-changed}

Something of the world changed: the editor saves the world.

## Constants

- `PackedStringArray` **RULE_NAMES** = `["As the project (Gameplay Config)", "On", "Off"]`

## Variable descriptions

### WorldData world = null {#var-world}

*No description yet.*

### OptionButton discovery_option {#var-discovery-option}

*No description yet.*

### OptionButton fog_option {#var-fog-option}

*No description yet.*

### Label project_label {#var-project-label}

*No description yet.*

## Method descriptions

### void show_world( new_world: WorldData ) {#method-show-world}

Shows a world (null: nothing can be changed)

