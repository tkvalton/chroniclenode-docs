<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ItemDefinition

**Inherits:** [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [ItemDefinitionConsumable](/advanced/items/item-definitions/item-definition-consumable), [ItemDefinitionEnchantScroll](/advanced/items/item-definitions/item-definition-enchant-scroll), [ItemDefinitionEquipment](/advanced/items/item-definitions/item-definition-equipment), [ItemDefinitionMaterial](/advanced/items/item-definitions/item-definition-material), [ItemDefinitionOnUse](/advanced/items/item-definitions/item-definition-on-use), [ItemDefinitionQuest](/advanced/items/item-definitions/item-definition-quest), [ItemDefinitionReadable](/advanced/items/item-definitions/item-definition-readable), [ItemDefinitionSocketable](/advanced/items/item-definitions/item-definition-socketable)

Base class for all item definitions with integrated Requirement system

## Properties

| | | |
|---|---|---|
| `Mesh` | [item_model](#prop-item-model) | `null` |
| `Array[Material]` | [item_material_override](#prop-item-material-override) | `[]` |
| `Mesh` | [projectile_model](#prop-projectile-model) | `null` |
| `Vector3` | [projectile_rotation](#prop-projectile-rotation) | `Vector3.ZERO` |
| `int` | [quality_id](#prop-quality-id) | `0` |
| `bool` | [randomize_quality](#prop-randomize-quality) | `false` |
| `Array[int]` | [rollable_quality_ids](#prop-rollable-quality-ids) | `[]` |
| `bool` | [stackable](#prop-stackable) | `false` |
| `int` | [max_stack_size](#prop-max-stack-size) | `1` |
| `Vector2i` | [shape_size](#prop-shape-size) | `Vector2i(1, 1)` |
| `float` | [weight](#prop-weight) | `0.0` |
| `int` | [vendor_value](#prop-vendor-value) | `0` |
| `bool` | [is_key_item](#prop-is-key-item) | `false` |
| `int` | [item_level](#prop-item-level) | `1` |
| `bool` | [scales_with_item_level](#prop-scales-with-item-level) | `false` |
| `Array[int]` | [groups](#prop-groups) | `[]` |
| `float` | [dropped_scale](#prop-dropped-scale) | `1.0` |
| `VFXSelection` | [dropped_vfx](#prop-dropped-vfx) |  |
| `SFXSelection` | [pickup_sound](#prop-pickup-sound) |  |
| `Array[Requirement]` | [requirements](#prop-requirements) | `[]` |
| `bool` | [starts_global_cooldown](#prop-starts-global-cooldown) | `false` |

## Methods

| | |
|---|---|
| `Dictionary` | [check_requirements](#method-check-requirements)( `user: Entity, item_instance: ItemInstance = null` ) |
| `bool` | [meets_requirements](#method-meets-requirements)( `user: Entity, item_instance: ItemInstance = null, extra_context: Dictionary = {}` ) |
| `String` | [get_requirement_failure_message](#method-get-requirement-failure-message)( `user: Entity, item_instance: ItemInstance = null, extra_context: Dictionary = {}` ) |
| `Array[Requirement]` | [get_all_requirements](#method-get-all-requirements)() |
| `String` | [get_requirements_summary](#method-get-requirements-summary)( `item_instance: ItemInstance = null` ) |
| `bool` | [can_drop_now](#method-can-drop-now)( `_system_hub: GameHost.SystemHub` ) |
| `bool` | [is_kept_aside](#method-is-kept-aside)() |
| `bool` | [needs_generation](#method-needs-generation)() |
| `Quality` | [get_quality](#method-get-quality)() |
| `Color` | [get_quality_color](#method-get-quality-color)() |
| `String` | [get_quality_name](#method-get-quality-name)() |
| `int` | [get_quality_tier](#method-get-quality-tier)() |
| `bool` | [has_higher_quality_than](#method-has-higher-quality-than)( `other_item: ItemDefinition` ) |
| `bool` | [can_use](#method-can-use)( `user: Entity, _item_instance: ItemInstance = null` ) |
| `bool` | [execute_use](#method-execute-use)( `_user: Entity, _item_instance: ItemInstance` ) |
| `String` | [get_use_action_name](#method-get-use-action-name)( `_item_instance: ItemInstance` ) |

## Property descriptions

### Mesh item_model = null {#prop-item-model}

3D mesh used when displaying this item in the world

### Array[Material] item_material_override = [] {#prop-item-material-override}

Material overrides applied to the item model

*Projectile*

### Mesh projectile_model = null {#prop-projectile-model}

The mesh this item has when it flies as a projectile (an arrow, a bolt, a thrown axe): the projectile effects that have a projectile mesh show it. Empty: the item model above is used.

### Vector3 projectile_rotation = Vector3.ZERO {#prop-projectile-rotation}

How the model is turned so that its tip points along +Y (the direction the projectile effects fly along), in degrees. 0, 0, 0: the model already has its tip up.

### int quality_id = 0 {#prop-quality-id}

Quality ID that determines rarity and color coding (0 = no quality)

### bool randomize_quality = false {#prop-randomize-quality}

Pick the quality when the item is generated (loot, rewards, vendors) from the qualities below, instead of using the quality above. The chance of each is its drop weight

### Array[int] rollable_quality_ids = [] {#prop-rollable-quality-ids}

The qualities the item can roll (Quality ids). Empty with the box ticked = it keeps the quality above

*Stack Settings*

### bool stackable = false {#prop-stackable}

Whether multiple instances can stack together in inventory slots

### int max_stack_size = 1 {#prop-max-stack-size}

Maximum number of items in a single inventory slot

*Value and Flags*

### Vector2i shape_size = Vector2i(1, 1) {#prop-shape-size}

How many cells the item covers in a grid inventory: width and height (1 x 1 = one cell). Always a rectangle. A slots inventory ignores it

### float weight = 0.0 {#prop-weight}

What one of the item weighs, when the inventory style counts weight (a stack weighs this times its size). 0 = nothing

### int vendor_value = 0 {#prop-vendor-value}

Base vendor sale value in copper pieces

### bool is_key_item = false {#prop-is-key-item}

Whether this item cannot be discarded or sold

*Level*

### int item_level = 1 {#prop-item-level}

The item level: how powerful the item is. It sets the stat budget of a generated item and which affixes can roll. This is not a level requirement: use a Level requirement in Requirements for that (it can follow the item level). For an item that scales with its item level this is the level its values are written for

### bool scales_with_item_level = false {#prop-scales-with-item-level}

The item scales with the item level it is generated at: its stats (and weapon damage) grow with the level of the budget, so one authored item can be a reward at every stage of the game. Needs a level when it is given (loot table, reward, vendor)

*Groups*

### Array[int] groups = [] {#prop-groups}

Groups this item is in (see GroupDefinition): consumables of a group that shares its cooldown go on cooldown together, and ammo or reagent costs can name a group

*Dropped Item*

### float dropped_scale = 1.0 {#prop-dropped-scale}

How big the model (or the picture of the icon) is when the item lies in the world

### VFXSelection dropped_vfx {#prop-dropped-vfx}

A visual effect shown on the item while it lies in the world (a glow, a beam of light). The quality of the item can have one too: both are shown

### SFXSelection pickup_sound {#prop-pickup-sound}

The sound that plays when the item is picked up from the ground

*Requirements*

### Array[Requirement] requirements = [] {#prop-requirements}

Array of requirements that must be met to use/equip this item

### bool starts_global_cooldown = false {#prop-starts-global-cooldown}

Using the item starts the global cooldown, and it cannot be used while the global cooldown runs. Off: items start none and are never held by it, whatever the item's ability says. Putting on a piece of equipment is not held by it

## Method descriptions

### Dictionary check_requirements( user: Entity, item_instance: ItemInstance = null ) {#method-check-requirements}

Check if user meets all requirements to use this item

### bool meets_requirements( user: Entity, item_instance: ItemInstance = null, extra_context: Dictionary = &#123;&#125; ) {#method-meets-requirements}

Quick check: can this item be used? `extra_context` adds to what the requirements are told (RequirementStat.OWN_STATS_KEY: what a worn item gives itself)

### String get_requirement_failure_message( user: Entity, item_instance: ItemInstance = null, extra_context: Dictionary = &#123;&#125; ) {#method-get-requirement-failure-message}

Get failure message for why requirements aren't met (`extra_context` as in meets_requirements)

### Array[Requirement] get_all_requirements() {#method-get-all-requirements}

Every requirement of the item: its own and the proficiencies that gate it

### String get_requirements_summary( item_instance: ItemInstance = null ) {#method-get-requirements-summary}

Get requirements summary for tooltip display

### bool can_drop_now( _system_hub: GameHost.SystemHub ) {#method-can-drop-now}

Is the item generated when it is given (loot, reward, vendor) rather than copied as it is? It is when it rolls its quality or scales with its item level; equipment also when it rolls stats or effects. See ItemGenerator Can loot give this item right now? Items hold nothing back; a quest item can wait for its quest (ItemDefinitionQuest.Availability)

### bool is_kept_aside() {#method-is-kept-aside}

Is this item kept aside in the bag (taking no slot, cell or weight)? Only a quest item can be (ItemDefinitionQuest.BagSpace)

### bool needs_generation() {#method-needs-generation}

Must the item be generated when it is made (a random quality or a level)?

### Quality get_quality() {#method-get-quality}

Get the actual Quality resource from the ID

### Color get_quality_color() {#method-get-quality-color}

*No description yet.*

### String get_quality_name() {#method-get-quality-name}

The name of the quality of the item.

### int get_quality_tier() {#method-get-quality-tier}

The tier of the quality of the item (higher is rarer).

### bool has_higher_quality_than( other_item: ItemDefinition ) {#method-has-higher-quality-than}

Is the quality of this item higher than the other?

### bool can_use( user: Entity, _item_instance: ItemInstance = null ) {#method-can-use}

Check if this item can be used by a specific user Pure validation - no side effects item_instance parameter is optional but needed for quest items

### bool execute_use( _user: Entity, _item_instance: ItemInstance ) {#method-execute-use}

Virtual method to execute item usage effects Called by ItemInstance - definitions handle logic, instances handle state

### String get_use_action_name( _item_instance: ItemInstance ) {#method-get-use-action-name}

Get the display name for the use action (e.g., "Use", "Read", "Equip") Used by UI to show appropriate action text

