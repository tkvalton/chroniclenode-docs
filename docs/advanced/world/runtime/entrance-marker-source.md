<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EntranceMarkerSource

**Inherits:** [MapMarkerSource](/advanced/world/runtime/map-marker-source) < [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The entrances of the interiors: every interior with a map of its own (a building, a cave, a dungeon: WorldMapLayers) gets an entrance marker on the map it is opened from, and a click on it in the world map opens the interior. The marker stands at each rabbit hole that leads into the interior (the hole's Map icon, else a door); an interior no rabbit hole leads into gets one in the middle of its ground (entered by walking in). Floors of an interior get none (the floor drop-down switches them). It is made again when a rabbit hole comes or goes.

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `void` | [layers_changed](#method-layers-changed)() |
| `void` | [rebuild](#method-rebuild)() |

## Constants

- `StringName` **DEFAULT_ICON** = `&"door"` - The icon of an entrance with no Map icon of its own
- `String` **DISCOVERY_PREFIX** = `"entrance:"` - The start of the discovery name of an entrance ("entrance:" + the id of its interior): every entrance of one interior shares it

## Method descriptions

### String get_display_name() {#method-get-display-name}

The name shown to the developer *(from [MapMarkerSource](/advanced/world/runtime/map-marker-source))*

### void layers_changed() {#method-layers-changed}

Called when the registry's layers change (the world map window gave its exact ones): a source whose markers depend on the layers makes them again *(from [MapMarkerSource](/advanced/world/runtime/map-marker-source))*

### void rebuild() {#method-rebuild}

Makes every entrance marker again

