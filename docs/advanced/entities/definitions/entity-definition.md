<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EntityDefinition

**Inherits:** [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [CharacterDefinition](/advanced/entities/definitions/character-definition), [NPCDefinition](/advanced/entities/definitions/npc-definition)

EntityDefinition contains all visual, audio, and display configuration for entities This serves as the base class for NPCDefinition and CharacterDefinition

## Properties

| | | |
|---|---|---|
| `PackedScene` | [entity_model](#prop-entity-model) |  |
| `Vector3` | [model_scale](#prop-model-scale) | `Vector3(1.0, 1.0, 1.0)` |
| `EntityCollisionShape` | [entity_collision_shape](#prop-entity-collision-shape) | `EntityCollisionShape.NORMAL` |
| `NavigationDomain` | [navigation_domain](#prop-navigation-domain) | `NavigationDomain.AMPHIBIOUS` |
| `Texture2D` | [footprint_texture](#prop-footprint-texture) |  |
| `MovementVFXSet` | [movement_vfx](#prop-movement-vfx) |  |
| `String` | [animation_type](#prop-animation-type) | `""` |
| `Array[String]` | [animation_packages](#prop-animation-packages) | `["core", "ability_animations", "transitions"]` |
| `String` | [selected_voice_type](#prop-selected-voice-type) | `""` |
| `String` | [footstep_entity_type](#prop-footstep-entity-type) | `""` |
| `Array[int]` | [entity_tags](#prop-entity-tags) | `[]` |
| `int` | [spoken_language_id](#prop-spoken-language-id) | `0` |
| `Array[int]` | [ui_tags](#prop-ui-tags) | `[]` |
| `StringName` | [map_icon](#prop-map-icon) | `&""` |
| `bool` | [template](#prop-template) | `false` |

## Methods

| | |
|---|---|
| `Vector3` | [get_collision_size](#method-get-collision-size)( `shape: EntityCollisionShape` ) *static* |
| `void` | [set_entity_name](#method-set-entity-name)( `new_name: String` ) |
| `String` | [get_entity_name](#method-get-entity-name)() |
| `void` | [set_entity_id](#method-set-entity-id)( `new_id: int` ) |
| `int` | [get_entity_id](#method-get-entity-id)() |
| `void` | [set_animation_type](#method-set-animation-type)( `new_animation: String` ) |
| `String` | [get_animation_type](#method-get-animation-type)() |
| `void` | [set_animation_packages](#method-set-animation-packages)( `new_animation_packages: Array[String]` ) |
| `Array[String]` | [get_animation_packages](#method-get-animation-packages)() |
| `void` | [set_entity_model](#method-set-entity-model)( `new_model: PackedScene` ) |
| `PackedScene` | [get_entity_model](#method-get-entity-model)() |
| `bool` | [has_entity_model](#method-has-entity-model)() |
| `void` | [set_model_scale](#method-set-model-scale)( `new_scale: Vector3` ) |
| `Vector3` | [get_model_scale](#method-get-model-scale)() |
| `void` | [set_uniform_model_scale](#method-set-uniform-model-scale)( `scale: float` ) |
| `void` | [set_collision_shape](#method-set-collision-shape)( `new_shape: EntityCollisionShape` ) |
| `EntityCollisionShape` | [get_collision_shape](#method-get-collision-shape)() |
| `String` | [get_collision_shape_name](#method-get-collision-shape-name)() |
| `bool` | [has_voice_type_selection](#method-has-voice-type-selection)() |
| `void` | [clear_voice_type_selection](#method-clear-voice-type-selection)() |
| `void` | [set_voice_type_selection](#method-set-voice-type-selection)( `entity_type: String, voice_variant: String` ) |
| `String` | [get_voice_entity_type](#method-get-voice-entity-type)() |
| `String` | [get_voice_variant](#method-get-voice-variant)() |
| `bool` | [has_footstep_entity_type](#method-has-footstep-entity-type)() |
| `void` | [clear_footstep_entity_type](#method-clear-footstep-entity-type)() |
| `bool` | [is_template](#method-is-template)() |
| `String` | [get_display_name](#method-get-display-name)() |
| `bool` | [is_valid](#method-is-valid)() |

## Enumerations

### enum EntityCollisionShape {#enum-entitycollisionshape}

- **TINY** = `0`
- **SMALL** = `1`
- **NORMAL** = `2`
- **LARGE** = `3`

### enum NavigationDomain {#enum-navigationdomain}

Where the navigation of an entity goes (NavigationController): **Amphibious** walks and swims (the default: it never enters lava, it crosses deep water by swimming), **Land** walks only (it goes round deep water and lava), **Water** lives in the water and cannot walk (a fish, a sea monster: it moves over the surface of the water and is stuck on land). The party is always amphibious. See docs: World &gt; Movement volumes &gt; Navigation.

- **AMPHIBIOUS** = `0`
- **LAND** = `1`
- **WATER** = `2`

## Constants

- `Dictionary` **COLLISION_SIZES** = `{` - The capsule of every collision shape: x = radius, y = height, z = how high the capsule's center is above the entity's feet (half its height: it stands on them). The one table the collision, the navigation bake and the navigation agents read.

## Property descriptions

*Visual Configuration*

### PackedScene entity_model {#prop-entity-model}

3D model/skeleton scene for this entity

### Vector3 model_scale = Vector3(1.0, 1.0, 1.0) {#prop-model-scale}

Scale multiplier applied to the entity model

### EntityCollisionShape entity_collision_shape = EntityCollisionShape.NORMAL {#prop-entity-collision-shape}

Collision shape size category for physics interactions

### NavigationDomain navigation_domain = NavigationDomain.AMPHIBIOUS {#prop-navigation-domain}

Where this kind of entity can go: walk and swim (Amphibious), walk only (Land) or swim only (Water). The party members are always Amphibious

### Texture2D footprint_texture {#prop-footprint-texture}

The picture of one footprint of this kind of entity (a boot sole, a paw, a hoof): a white shape on a transparent background, the toes pointing up. The ground tints it and says how long it stays. Empty = this entity leaves no footprints

### MovementVFXSet movement_vfx {#prop-movement-vfx}

The VFX of how it moves (footprint effects, a trail, a jump and a landing). A rider uses the set of its mount. Null = none

*Animation Configuration*

### String animation_type = "" {#prop-animation-type}

Animation type identifier for DatabaseAnimation lookup

### Array[String] animation_packages = ["core", "ability_animations", "transitions"] {#prop-animation-packages}

Animation packages to include (core, ability_animations, transitions, etc.)

*Audio Configuration*

### String selected_voice_type = "" {#prop-selected-voice-type}

Voice audio selection in format "entity_type/voice_variant" (e.g. "humanoid/voice_humanoid_masculine_01")

### String footstep_entity_type = "" {#prop-footstep-entity-type}

Footstep audio entity type for DatabaseAudio lookup (e.g. "humanoid", "beast")

### Array[int] entity_tags = [] {#prop-entity-tags}

Type tags of this kind of entity (Humanoid, Beast, Undead ...): EntityTagDefinition ids. Conditions read them

### int spoken_language_id = 0 {#prop-spoken-language-id}

The language this kind of entity speaks (the id of a proficiency that is a language). Its lines are in that language: a listener who does not understand it reads them garbled. 0 = none

### Array[int] ui_tags = [] {#prop-ui-tags}

The entity tags of this kind of entity (UITagDefinition ids: Boss, Elite, Rare ...): labels with no effect on the entity that the interface reads to show it differently (the unit frame, the nameplate, the map icon). A placed NPC can add tags and take some away (UniqueEntityData)

### StringName map_icon = &amp;"" {#prop-map-icon}

The icon of this kind of entity on the mini map and the world map (an id of the map icon catalog: UI settings &gt; Map icons). Empty = the icon its tags, rank and faction give (a blacksmith points at blacksmith, a boss at enemy_boss). A placed NPC or a spawner can choose another

### bool template = false {#prop-template}

True when this definition is a template: other definitions follow it and it is not placed in the world.

## Method descriptions

### Vector3 get_collision_size( shape: EntityCollisionShape ) {#method-get-collision-size}

The capsule of a collision shape: x = radius, y = height, z = the height of its center above the feet.

### void set_entity_name( new_name: String ) {#method-set-entity-name}

Set entity display name

### String get_entity_name() {#method-get-entity-name}

Get entity display name

### void set_entity_id( new_id: int ) {#method-set-entity-id}

Set entity ID

### int get_entity_id() {#method-get-entity-id}

Get entity ID

### void set_animation_type( new_animation: String ) {#method-set-animation-type}

Set animation type

### String get_animation_type() {#method-get-animation-type}

Get animation type

### void set_animation_packages( new_animation_packages: Array[String] ) {#method-set-animation-packages}

Set animation packages

### Array[String] get_animation_packages() {#method-get-animation-packages}

Get animation packages

### void set_entity_model( new_model: PackedScene ) {#method-set-entity-model}

Set entity model

### PackedScene get_entity_model() {#method-get-entity-model}

Get entity model

### bool has_entity_model() {#method-has-entity-model}

Check if entity has a model

### void set_model_scale( new_scale: Vector3 ) {#method-set-model-scale}

Set model scale (ensures positive values)

### Vector3 get_model_scale() {#method-get-model-scale}

Get model scale

### void set_uniform_model_scale( scale: float ) {#method-set-uniform-model-scale}

Set uniform scale for all axes

### void set_collision_shape( new_shape: EntityCollisionShape ) {#method-set-collision-shape}

Set collision shape

### EntityCollisionShape get_collision_shape() {#method-get-collision-shape}

Get collision shape

### String get_collision_shape_name() {#method-get-collision-shape-name}

Get collision shape name as string

### bool has_voice_type_selection() {#method-has-voice-type-selection}

Check if voice type is selected

### void clear_voice_type_selection() {#method-clear-voice-type-selection}

Clear voice type selection

### void set_voice_type_selection( entity_type: String, voice_variant: String ) {#method-set-voice-type-selection}

Set voice type selection

### String get_voice_entity_type() {#method-get-voice-entity-type}

Get voice entity type

### String get_voice_variant() {#method-get-voice-variant}

Get voice variant

### bool has_footstep_entity_type() {#method-has-footstep-entity-type}

Check if footstep entity type is set

### void clear_footstep_entity_type() {#method-clear-footstep-entity-type}

Clear footstep entity type

### bool is_template() {#method-is-template}

Check if this EntityDefinition is a template

### String get_display_name() {#method-get-display-name}

Get display name appropriate for templates vs entities

### bool is_valid() {#method-is-valid}

Validates that all required entity configuration is present

