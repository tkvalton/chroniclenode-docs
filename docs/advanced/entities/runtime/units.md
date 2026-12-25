<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# Units

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The questions about a thing of the world that can be a character (Entity: a player, an NPC, a pet) or an object (InteractableObject: a crate, a door, a ward). Both have components, health and effects when they can be targeted, and nothing else in common: ask here instead of writing both out, so neither is forgotten. A thing that is gone (freed), null or a point is never a unit.

## Methods

| | |
|---|---|
| `bool` | [is_unit](#method-is-unit)( `thing: Variant` ) *static* |
| `bool` | [is_gone](#method-is-gone)( `thing: Variant` ) *static* |
| `bool` | [is_down](#method-is-down)( `thing: Variant` ) *static* |
| `bool` | [is_targetable](#method-is-targetable)( `thing: Variant` ) *static* |
| `Array[int]` | [get_ui_tag_ids](#method-get-ui-tag-ids)( `unit: Variant` ) *static* |
| `StringName` | [get_map_icon_id](#method-get-map-icon-id)( `unit: Variant` ) *static* |
| `bool` | [has_pending_loot](#method-has-pending-loot)( `unit: Variant` ) *static* |
| `Entity` | [get_loot_receiver](#method-get-loot-receiver)( `killer: Variant` ) *static* |
| `bool` | [is_players_target](#method-is-players-target)( `unit: Variant` ) *static* |
| `void` | [show_hover](#method-show-hover)( `unit: Variant` ) *static* |
| `void` | [show_as_target](#method-show-as-target)( `unit: Variant, color: Color` ) *static* |
| `void` | [refresh_marks](#method-refresh-marks)( `unit: Variant, color: Color` ) *static* |
| `void` | [show_no_mark](#method-show-no-mark)( `unit: Variant` ) *static* |
| `Color` | [get_relation_color](#method-get-relation-color)( `unit: Variant, hostile: bool` ) *static* |
| `void` | [load_place](#method-load-place)( `unit: Node3D, save_data: Dictionary` ) *static* |
| `void` | [load_loot_rolled](#method-load-loot-rolled)( `unit: Variant, save_data: Dictionary` ) *static* |

## Method descriptions

### bool is_unit( thing: Variant ) {#method-is-unit}

Is it a character or an object?

### bool is_gone( thing: Variant ) {#method-is-gone}

Was it something that has been freed since? (`is` raises an error on such a thing, so ask this, or is_unit, before it)

### bool is_down( thing: Variant ) {#method-is-down}

Is it a dead character or a destroyed object?

### bool is_targetable( thing: Variant ) {#method-is-targetable}

Can it be made a target and be hit or healed? Every character; an object when its settings say so

### Array[int] get_ui_tag_ids( unit: Variant ) {#method-get-ui-tag-ids}

The UI tags of a unit: those of its definition, with what its placed record adds and takes away

### StringName get_map_icon_id( unit: Variant ) {#method-get-map-icon-id}

The Map icon chosen for a unit (an id of the map icon catalog; empty = none): the placed one's, else the one of the spawner that made it, else the definition's

### bool has_pending_loot( unit: Variant ) {#method-has-pending-loot}

Is there a loot rule that rolls the first time the bag of the unit is opened (a pocket picked, a chest opened) and has not rolled yet?

### Entity get_loot_receiver( killer: Variant ) {#method-get-loot-receiver}

Who the loot of a death or a destruction is for, and whose loot gains count: the killer, or the one it acts for (null: nobody)

### bool is_players_target( unit: Variant ) {#method-is-players-target}

Does the player this machine shows have the unit as target?

### void show_hover( unit: Variant ) {#method-show-hover}

The mark of the pointer on a unit (not on the player's target: that one keeps its own)

### void show_as_target( unit: Variant, color: Color ) {#method-show-as-target}

The mark of the player's target on a unit, in a color

### void refresh_marks( unit: Variant, color: Color ) {#method-refresh-marks}

What a unit is to the player changed (a charm, a neutral one that was attacked): the marks it has now get the color of that

### void show_no_mark( unit: Variant ) {#method-show-no-mark}

Takes the marks off a unit

### Color get_relation_color( unit: Variant, hostile: bool ) {#method-get-relation-color}

The color of the relation of a unit to the player (one without a faction is neutral). `hostile`: is it hostile to the player?

### void load_place( unit: Node3D, save_data: Dictionary ) {#method-load-place}

Puts a unit where a save has it ("position" and "rotation", as three numbers or a Vector3)

### void load_loot_rolled( unit: Variant, save_data: Dictionary ) {#method-load-loot-rolled}

The loot rules a save says have rolled (a JSON save gives the numbers back as decimals)

