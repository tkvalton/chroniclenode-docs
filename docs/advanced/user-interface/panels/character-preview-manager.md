<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# CharacterPreviewManager

**Inherits:** [Node3D](https://docs.godotengine.org/en/stable/classes/class_node3d.html)

A figure for a window: a second copy of the model of an entity that stands still and looks like the entity does. What the entity wears, holds, its hair, colors and materials are taken over from the meshes of its own model every frame the figure is shown, so every change is seen, whoever made it. Not taken over: effects that hang on the model (the glow of an enchantment)

## Variables

| | | |
|---|---|---|
| `Entity` | [target_entity](#var-target-entity) |  |
| `GeneralSkeleton` | [preview_skeleton](#var-preview-skeleton) |  |
| `AnimationPlayer` | [preview_animation_player](#var-preview-animation-player) |  |

## Methods

| | |
|---|---|
| `void` | [setup_preview](#method-setup-preview)( `entity: Entity, player_slot: int` ) |
| `void` | [mirror](#method-mirror)() |
| `float` | [get_height](#method-get-height)() |
| `void` | [cleanup](#method-cleanup)() |

## Variable descriptions

### Entity target_entity {#var-target-entity}

Reference to the entity being previewed

### GeneralSkeleton preview_skeleton {#var-preview-skeleton}

The preview skeleton instance (GeneralSkeleton or ModularSkeleton)

### AnimationPlayer preview_animation_player {#var-preview-animation-player}

Animation player for the preview

## Method descriptions

### void setup_preview( entity: Entity, player_slot: int ) {#method-setup-preview}

Shows that entity. `player_slot`: the figures of one backdrop have visual layers of their own (10 and up), one for each camera

### void mirror() {#method-mirror}

Every mesh of the figure looks like the same mesh of the entity's own model

### float get_height() {#method-get-height}

How high the figure stands: its highest bone, with a little for the hair

### void cleanup() {#method-cleanup}

Lets the entity go. The figure stays, for the next time

