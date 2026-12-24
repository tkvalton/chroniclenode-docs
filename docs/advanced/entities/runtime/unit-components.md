<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UnitComponents

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

**Inherited by:** [EntityComponentRegistry](/advanced/entities/runtime/entity-component-registry), [ObjectComponents](/advanced/entities/runtime/object-components)

The parts of a character or an object: stats, effects, inventory, sounds, rig ... One that a unit does not have is null (a chest that cannot be hit has no stats). EntityComponentRegistry makes the parts of a character, ObjectComponents those of an object. What both can be asked about their stats, pools and effects is answered here once, also when the part is missing; the functions of Entity and InteractableObject with the same names only pass the question on.

## Methods

| | |
|---|---|
| `Variant` | [get_component](#method-get-component)( `type: ComponentType` ) |
| `bool` | [has_component](#method-has-component)( `type: ComponentType` ) |
| `StatsComponent` | [stats](#method-stats)() |
| `EffectsComponent` | [effects](#method-effects)() |
| `InventoryComponent` | [inventory](#method-inventory)() |
| `AudioComponent` | [audio](#method-audio)() |
| `RigComponent` | [rig](#method-rig)() |
| `bool` | [has_stats](#method-has-stats)() |
| `bool` | [has_effects](#method-has-effects)() |
| `bool` | [has_inventory](#method-has-inventory)() |
| `void` | [cleanup](#method-cleanup)() |
| `float` | [get_stat](#method-get-stat)( `stat_id: int` ) |
| `bool` | [has_stat](#method-has-stat)( `stat_id: int` ) |
| `Array[int]` | [get_stat_ids_in_group](#method-get-stat-ids-in-group)( `group_id: int` ) |
| `bool` | [add_stat_bonus](#method-add-stat-bonus)( `stat_id: int, amount: float` ) |
| `bool` | [add_stat_multiplier](#method-add-stat-multiplier)( `stat_id: int, amount: float` ) |
| `bool` | [set_stat_base](#method-set-stat-base)( `stat_id: int, value: float` ) |
| `bool` | [can_apply_school_effect](#method-can-apply-school-effect)( `school_id: int, source_entity: Variant = null, effect: EffectInstance = null` ) |
| `float` | [get_pool_value](#method-get-pool-value)( `pool_id: int, kind: String` ) |
| `float` | [get_health_value](#method-get-health-value)( `kind: String` ) |
| `bool` | [has_pool](#method-has-pool)( `pool_id: int` ) |
| `bool` | [is_master_pool](#method-is-master-pool)( `pool_id: int` ) |
| `bool` | [is_resource_pool](#method-is-resource-pool)( `pool_id: int` ) |
| `PoolInstance` | [get_master_pool](#method-get-master-pool)() |
| `float` | [add_pool_value](#method-add-pool-value)( `pool_id: int, amount: float, who: String` ) |
| `bool` | [remove_pool_value](#method-remove-pool-value)( `pool_id: int, amount: float, who: String` ) |
| `EffectInstance` | [get_effect](#method-get-effect)( `effect_id: int` ) |
| `EffectInstance` | [get_effect_from_caller](#method-get-effect-from-caller)( `effect_id: int, originator: Entity` ) |
| `Array[EffectInstance]` | [get_active_effects_by_type](#method-get-active-effects-by-type)( `effect_type: String` ) |
| `Array[EffectInstance]` | [get_all_active_effects](#method-get-all-active-effects)() |
| `void` | [remove_all_effects](#method-remove-all-effects)() |
| `void` | [reduce_effect_stacks](#method-reduce-effect-stacks)( `effect_instance: EffectInstance, stacks_to_remove: int` ) |

## Enumerations

### enum ComponentType {#enum-componenttype}

The options of component type: stats, effects, abilities, equipment, inventory, audio, rig, animation, states, pets ....

- **STATS** = `0`
- **EFFECTS** = `1`
- **ABILITIES** = `2`
- **EQUIPMENT** = `3`
- **INVENTORY** = `4`
- **AUDIO** = `5`
- **RIG** = `6`
- **ANIMATION** = `7`
- **STATES** = `8`
- **PETS** = `9`
- **MEDIATOR** = `10`

## Method descriptions

### Variant get_component( type: ComponentType ) {#method-get-component}

Get a component by type (null when the unit has none)

### bool has_component( type: ComponentType ) {#method-has-component}

Check if component exists

### StatsComponent stats() {#method-stats}

The stats of the unit (null for an object that cannot be a target)

### EffectsComponent effects() {#method-effects}

The effects on the unit (null for an object that cannot be a target)

### InventoryComponent inventory() {#method-inventory}

The bag of the unit

### AudioComponent audio() {#method-audio}

The sounds of the unit

### RigComponent rig() {#method-rig}

The model of the unit and its points

### bool has_stats() {#method-has-stats}

Does the unit have stats?

### bool has_effects() {#method-has-effects}

Can effects be on the unit?

### bool has_inventory() {#method-has-inventory}

Does the unit have a bag?

### void cleanup() {#method-cleanup}

Forgets every part

### float get_stat( stat_id: int ) {#method-get-stat}

The value of a stat (0 without stats)

### bool has_stat( stat_id: int ) {#method-has-stat}

Does the unit have this stat?

### Array[int] get_stat_ids_in_group( group_id: int ) {#method-get-stat-ids-in-group}

The ids of the stats of a group

### bool add_stat_bonus( stat_id: int, amount: float ) {#method-add-stat-bonus}

Adds to the bonus of a stat. False when the unit does not have it

### bool add_stat_multiplier( stat_id: int, amount: float ) {#method-add-stat-multiplier}

Adds to the multiplier of a stat. False when the unit does not have it

### bool set_stat_base( stat_id: int, value: float ) {#method-set-stat-base}

Sets the base value of a stat. False when the unit does not have it

### bool can_apply_school_effect( school_id: int, source_entity: Variant = null, effect: EffectInstance = null ) {#method-can-apply-school-effect}

Can an effect of this school land on the unit? (One without stats has no immunity)

### float get_pool_value( pool_id: int, kind: String ) {#method-get-pool-value}

A value of a pool: "current", "max" or "percentage" (0 without stats)

### float get_health_value( kind: String ) {#method-get-health-value}

A value of the health (the master pool): "current", "max" or "percentage" (0 without stats)

### bool has_pool( pool_id: int ) {#method-has-pool}

Does the unit have this pool?

### bool is_master_pool( pool_id: int ) {#method-is-master-pool}

Is this pool its health?

### bool is_resource_pool( pool_id: int ) {#method-is-resource-pool}

Is this one of its resource pools?

### PoolInstance get_master_pool() {#method-get-master-pool}

The health pool (null without stats)

### float add_pool_value( pool_id: int, amount: float, who: String ) {#method-add-pool-value}

Fills a pool. Returns how much went in. `who` names the unit in the error when it has no such pool

### bool remove_pool_value( pool_id: int, amount: float, who: String ) {#method-remove-pool-value}

Takes from a pool. False when it could not be paid. `who` names the unit in the error when it has no such pool

### EffectInstance get_effect( effect_id: int ) {#method-get-effect}

The effect with this id on the unit (null: none)

### EffectInstance get_effect_from_caller( effect_id: int, originator: Entity ) {#method-get-effect-from-caller}

The effect with this id that `originator` put on the unit (null: none)

### Array[EffectInstance] get_active_effects_by_type( effect_type: String ) {#method-get-active-effects-by-type}

The effects of a type on the unit

### Array[EffectInstance] get_all_active_effects() {#method-get-all-active-effects}

Every effect on the unit (a copy of the list)

### void remove_all_effects() {#method-remove-all-effects}

Takes every effect off the unit

### void reduce_effect_stacks( effect_instance: EffectInstance, stacks_to_remove: int ) {#method-reduce-effect-stacks}

Takes stacks off an effect; without any left it ends

