<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ItemInstance

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Runtime instance of an item that references an ItemDefinition for configuration Handles individual item state, modifications, effects, and socket management

## Variables

| | | |
|---|---|---|
| `ItemDefinition` | [definition](#var-definition) |  |
| `String` | [instance_id](#var-instance-id) |  |
| `GameHost.SystemHub` | [system_hub](#var-system-hub) |  |
| `CombatManager` | [combat_manager](#var-combat-manager) |  |
| `int` | [stack_size](#var-stack-size) |  |
| `Dictionary` | [runtime_data](#var-runtime-data) | `{}` |
| `bool` | [was_held](#var-was-held) | `false` |
| `Array[EffectInstance]` | [active_equipment_effects](#var-active-equipment-effects) | `[]` |
| `GearGifts` | [gifts](#var-gifts) | `GearGifts.new()` |
| `bool` | [is_equipped](#var-is-equipped) | `false` |
| `Entity` | [equipped_to](#var-equipped-to) | `null` |
| `bool` | [switched_off](#var-switched-off) | `false` |
| `Array[SocketInstance]` | [socket_instances](#var-socket-instances) | `[]` |
| `bool` | [all_sockets_filled](#var-all-sockets-filled) | `false` |
| `EffectInstance` | [full_socket_bonus_effect](#var-full-socket-bonus-effect) | `null` |
| `Timer` | [cooldown_timer](#var-cooldown-timer) | `null` |
| `bool` | [is_on_cooldown](#var-is-on-cooldown) | `false` |
| `int` | [current_charges](#var-current-charges) | `0` |
| `AbilityInstance` | [ability_instance](#var-ability-instance) | `null` |
| `Array[EnchantEntry]` | [enchants](#var-enchants) | `[]` |
| `Effect` | [current_enchant](#var-current-enchant) |  |
| `Array` | [missing_gems](#var-missing-gems) | `[]` |

## Methods

| | |
|---|---|
| `bool` | [is_held_by_global_cooldown](#method-is-held-by-global-cooldown)( `user: Entity` ) |
| `bool` | [use_at](#method-use-at)( `user: Entity, target: Variant, aim: Vector3 = Vector3.ZERO` ) |
| `SocketInstance` | [get_socket](#method-get-socket)( `index: int` ) |
| `int` | [get_socket_count](#method-get-socket-count)() |
| `int` | [get_occupied_socket_count](#method-get-occupied-socket-count)() |
| `bool` | [are_all_sockets_filled](#method-are-all-sockets-filled)() |
| `bool` | [socket_item_at_index](#method-socket-item-at-index)( `index: int, item: ItemInstance` ) |
| `ItemInstance` | [unsocket_item_at_index](#method-unsocket-item-at-index)( `index: int` ) |
| `ItemInstance` | [make_piece](#method-make-piece)( `amount: int` ) |
| `String` | [unsocket_item_to_bag](#method-unsocket-item-to-bag)( `index: int, taker: Entity` ) |
| `int` | [find_available_socket_for_item](#method-find-available-socket-for-item)( `item: ItemInstance` ) |
| `bool` | [auto_socket_item](#method-auto-socket-item)( `item: ItemInstance` ) |
| `Array[ItemInstance]` | [get_socketed_items](#method-get-socketed-items)() |
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_description](#method-get-description)() |
| `Texture2D` | [get_icon](#method-get-icon)() |
| `int` | [get_vendor_value](#method-get-vendor-value)() |
| `Vector2i` | [get_shape](#method-get-shape)() |
| `float` | [get_unit_weight](#method-get-unit-weight)() |
| `float` | [get_total_weight](#method-get-total-weight)() |
| `int` | [get_max_stack_size](#method-get-max-stack-size)() |
| `int` | [get_item_level](#method-get-item-level)() |
| `Dictionary` | [get_generated](#method-get-generated)() |
| `bool` | [is_generated](#method-is-generated)() |
| `float` | [get_scale_factor](#method-get-scale-factor)() |
| `Quality` | [get_quality](#method-get-quality)() |
| `Color` | [get_quality_color](#method-get-quality-color)() |
| `String` | [get_quality_name](#method-get-quality-name)() |
| `int` | [get_quality_tier](#method-get-quality-tier)() |
| `void` | [apply_generated](#method-apply-generated)( `data: Dictionary` ) |
| `bool` | [equip](#method-equip)( `user: Entity` ) |
| `bool` | [unequip](#method-unequip)() |
| `bool` | [use](#method-use)( `user: Entity` ) |
| `bool` | [can_use](#method-can-use)( `user: Entity` ) |
| `bool` | [enchant_target_item](#method-enchant-target-item)( `target_equipment: ItemInstance, user: Entity` ) |
| `int` | [get_current_charges](#method-get-current-charges)() |
| `int` | [get_max_charges](#method-get-max-charges)() |
| `bool` | [has_charges](#method-has-charges)() |
| `bool` | [is_at_full_charges](#method-is-at-full-charges)() |
| `float` | [get_charge_percentage](#method-get-charge-percentage)() |
| `bool` | [can_stack_with](#method-can-stack-with)( `other_item: ItemInstance` ) |
| `int` | [add_to_stack](#method-add-to-stack)( `amount: int` ) |
| `int` | [remove_from_stack](#method-remove-from-stack)( `amount: int` ) |
| `bool` | [is_stack_full](#method-is-stack-full)() |
| `bool` | [is_stack_empty](#method-is-stack-empty)() |
| `bool` | [meets_requirements](#method-meets-requirements)( `user: Entity` ) |
| `String` | [get_requirement_failure_message](#method-get-requirement-failure-message)( `user: Entity` ) |
| `String` | [get_switched_off_reason](#method-get-switched-off-reason)() |
| `bool` | [is_equipment](#method-is-equipment)() |
| `bool` | [is_consumable](#method-is-consumable)() |
| `bool` | [is_weapon](#method-is-weapon)() |
| `bool` | [is_socketable](#method-is-socketable)() |
| `bool` | [add_enchant_effect](#method-add-enchant-effect)( `effect: Effect, duration: float = -1, source: String = ""` ) |
| `Dictionary` | [preview_enchant](#method-preview-enchant)( `effect: Effect` ) |
| `void` | [remove_enchant](#method-remove-enchant)( `effect: Effect = null, cleanup_reason: String = ""` ) |
| `void` | [remove_current_enchant](#method-remove-current-enchant)( `cleanup_reason: String = ""` ) |
| `bool` | [runs_for_item](#method-runs-for-item)( `instance: EffectInstance, effect: Effect = null` ) |
| `bool` | [gives_nothing](#method-gives-nothing)() |
| `bool` | [has_enchant](#method-has-enchant)() |
| `Effect` | [get_current_enchant](#method-get-current-enchant)() |
| `Array[Effect]` | [get_enchant_effects](#method-get-enchant-effects)() |
| `Dictionary` | [get_enchant_metadata](#method-get-enchant-metadata)( `effect: Effect = null` ) |
| `float` | [get_enchant_time_remaining](#method-get-enchant-time-remaining)( `effect: Effect = null` ) |
| `Array` | [get_enchant_save_data](#method-get-enchant-save-data)() |
| `void` | [restore_enchant_from_save](#method-restore-enchant-from-save)( `save_data: Variant` ) |
| `ItemInstance` | [from_saved_record](#method-from-saved-record)( `record: Dictionary` ) *static* |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `save_data: Dictionary` ) |
| `void` | [receive_shared_cooldown](#method-receive-shared-cooldown)( `duration: float` ) |
| `void` | [cleanup](#method-cleanup)() |

## Signals

### item_used( item_instance: ItemInstance ) {#signal-item-used}

Emitted when the item is used

### item_properties_changed( item_instance: ItemInstance ) {#signal-item-properties-changed}

Emitted when item properties are dynamically changed (durability, enchantments, etc.)

### item_equipped( item_instance: ItemInstance, user: Entity ) {#signal-item-equipped}

Emitted when item is equipped (for equipment items)

### item_unequipped( item_instance: ItemInstance, user: Entity ) {#signal-item-unequipped}

Emitted when item is unequipped (for equipment items)

### item_consumed( item_instance: ItemInstance, user: Entity, amount_consumed: int ) {#signal-item-consumed}

Emitted when item is consumed (for consumable items)

### item_depleted( item_instance: ItemInstance ) {#signal-item-depleted}

Emitted when on-use item has no charges left and should be removed

### socket_changed( item_instance: ItemInstance, socket_index: int, socketable_item: ItemInstance ) {#signal-socket-changed}

Emitted when a socket state changes (item socketed/unsocketed)

### sockets_full_status_changed( item_instance: ItemInstance, are_full: bool ) {#signal-sockets-full-status-changed}

Emitted when all sockets become filled or unfilled

### quest_item_used( item_instance: ItemInstance, quest_id: int, user: Entity ) {#signal-quest-item-used}

Emitted when a quest item is used: the item, the quest and the user.

### readable_item_used( item_instance: ItemInstance, pages: Array[String] ) {#signal-readable-item-used}

Emitted when a readable item is used: the item and its pages.

### enchant_applied( item_instance: ItemInstance, enchant_effect: Effect ) {#signal-enchant-applied}

Emitted when an enchant is applied to this item

### enchant_removed( item_instance: ItemInstance, enchant_effect: Effect, reason: String ) {#signal-enchant-removed}

Emitted when an enchant expires or is removed from this item

### enchant_scroll_used( item_instance: ItemInstance, enchant_scroll: ItemDefinitionEnchantScroll, user: Entity ) {#signal-enchant-scroll-used}

Emitted when an enchant scroll is used (for UI integration)

## Variable descriptions

### ItemDefinition definition {#var-definition}

Reference to the immutable item definition (shared across instances)

### String instance_id {#var-instance-id}

Unique instance ID for save/load and tracking

### GameHost.SystemHub system_hub {#var-system-hub}

Combat system manager

### CombatManager combat_manager {#var-combat-manager}

The combat manager of the game: item definitions start their effects (consumables, socketed gems) through it

### int stack_size {#var-stack-size}

Current stack size for this item instance

### Dictionary runtime_data =  {#var-runtime-data}

Runtime data storage for item-specific information

### bool was_held = false {#var-was-held}

The party has held this item before: when it comes into a bag of the party again (picked up after a drop, taken off, out of a chest) it is not a new item

### Array[EffectInstance] active_equipment_effects = [] {#var-active-equipment-effects}

Active effect instances from this equipment (only for ItemDefinitionEquipment)

### GearGifts gifts = GearGifts.new() {#var-gifts}

Starts and takes back the effects the item gives its wearer (its own, its enchants, full sockets; for a gem its effect), and keeps what was used of them while it is off

### bool is_equipped = false {#var-is-equipped}

Whether this equipment is currently equipped

### Entity equipped_to = null {#var-equipped-to}

The entity this equipment is equipped to (if any)

### bool switched_off = false {#var-switched-off}

Worn but switched off: its wearer no longer meets its requirements (the Gameplay Config rule Switch Off Unmet Gear, GearRequirements). It keeps its look and gives nothing: no stats or effects, no set or armor class count, no enchants or gems, no use, no basic attack. Not saved: a load asks the requirements again

### Array[SocketInstance] socket_instances = [] {#var-socket-instances}

Array of socket instances for this item (only for equipment with sockets)

### bool all_sockets_filled = false {#var-all-sockets-filled}

Whether all sockets are currently filled

### EffectInstance full_socket_bonus_effect = null {#var-full-socket-bonus-effect}

Active effect instance from full socket bonus (if any)

### Timer cooldown_timer = null {#var-cooldown-timer}

Cooldown timer for consumable items

### bool is_on_cooldown = false {#var-is-on-cooldown}

Whether this consumable is on cooldown

### int current_charges = 0 {#var-current-charges}

Current charges for on-use items

### AbilityInstance ability_instance = null {#var-ability-instance}

Ability instance for on-use items (holds the runtime state of the item's ability)

### Array[EnchantEntry] enchants = [] {#var-enchants}

The enchants of the item (see the enchant system below)

### Effect current_enchant {#var-current-enchant}

The first enchant effect (null if none), kept for older code

### Array missing_gems = [] {#var-missing-gems}

Saved records of gems the project has no definition for, with their socket (InventoryComponent.missing_records)

## Method descriptions

### bool is_held_by_global_cooldown( user: Entity ) {#method-is-held-by-global-cooldown}

Is the item refused because the user's global cooldown runs? Only an item that starts it, and not a piece that is put on

### bool use_at( user: Entity, target: Variant, aim: Vector3 = Vector3.ZERO ) {#method-use-at}

The item's ability goes to `target` (the target a player clicked): an on-use item spends its charges, worn equipment lends its ability. True when it started

### SocketInstance get_socket( index: int ) {#method-get-socket}

Get socket instance by index

### int get_socket_count() {#method-get-socket-count}

Get total number of sockets

### int get_occupied_socket_count() {#method-get-occupied-socket-count}

Get number of occupied sockets

### bool are_all_sockets_filled() {#method-are-all-sockets-filled}

Check if all sockets are filled

### bool socket_item_at_index( index: int, item: ItemInstance ) {#method-socket-item-at-index}

Socket an item into a specific socket

### ItemInstance unsocket_item_at_index( index: int ) {#method-unsocket-item-at-index}

Remove item from a specific socket

### ItemInstance make_piece( amount: int ) {#method-make-piece}

A new stack of `amount` of this item, for a part of the stack that goes elsewhere (the caller takes the amount off this one). It is as new, or as old, as the stack it is from

### String unsocket_item_to_bag( index: int, taker: Entity ) {#method-unsocket-item-to-bag}

Takes the gem out of a socket into the bag of `taker` (the checked way a player does it). Gives "" when it worked, or why not. With no room in the bag the gem stays in its socket (a worn item keeps its effect): it is never lost

### int find_available_socket_for_item( item: ItemInstance ) {#method-find-available-socket-for-item}

Find first available socket for a socketable item

### bool auto_socket_item( item: ItemInstance ) {#method-auto-socket-item}

Auto-socket an item into the first available compatible socket

### Array[ItemInstance] get_socketed_items() {#method-get-socketed-items}

Get all socketed items

### String get_display_name() {#method-get-display-name}

Get display name from definition (a generated item: with the names of its affixes, as its quality says)

### String get_description() {#method-get-description}

Get description from definition

### Texture2D get_icon() {#method-get-icon}

Get icon from definition

### int get_vendor_value() {#method-get-vendor-value}

Get vendor value from definition (a generated item: times the value multiplier of its quality and the growth of an item that scales)

### Vector2i get_shape() {#method-get-shape}

Get max stack size from definition The cells the item covers in a grid (width, height; never below 1 x 1)

### float get_unit_weight() {#method-get-unit-weight}

What one of this item weighs

### float get_total_weight() {#method-get-total-weight}

What the whole stack weighs

### int get_max_stack_size() {#method-get-max-stack-size}

How many of the item fit in one stack.

### int get_item_level() {#method-get-item-level}

The item level (a generated item: the level it was generated at)

### Dictionary get_generated() {#method-get-generated}

What was rolled for this item (empty for an item that was not generated)

### bool is_generated() {#method-is-generated}

Was the item generated (random affixes, a level)?

### float get_scale_factor() {#method-get-scale-factor}

How much the written stats grow for an item that scales with its item level (1 for any other item)

### Quality get_quality() {#method-get-quality}

The quality of the item: the one that was rolled for a generated item, else the one of the definition

### Color get_quality_color() {#method-get-quality-color}

The color of the quality of the item.

### String get_quality_name() {#method-get-quality-name}

The name of the quality of the item (Common when it has none).

### int get_quality_tier() {#method-get-quality-tier}

The tier of the quality of the item (higher is rarer).

### void apply_generated( data: Dictionary ) {#method-apply-generated}

Puts the rolled data on the item: the extra sockets it has, and the data itself (what ItemGenerator made; also what a save gives back)

### bool equip( user: Entity ) {#method-equip}

Equip this item (for equipment items) - now only handles state tracking

### bool unequip() {#method-unequip}

Unequip this item - now only handles state tracking

### bool use( user: Entity ) {#method-use}

Use the item

### bool can_use( user: Entity ) {#method-can-use}

Check if this item instance can be used

### bool enchant_target_item( target_equipment: ItemInstance, user: Entity ) {#method-enchant-target-item}

Enchant a target equipment item (for enchant scrolls)

### int get_current_charges() {#method-get-current-charges}

Get current charges for on-use items

### int get_max_charges() {#method-get-max-charges}

Get maximum charges for on-use items

### bool has_charges() {#method-has-charges}

Check if on-use item has charges remaining

### bool is_at_full_charges() {#method-is-at-full-charges}

Check if on-use item is at full charges

### float get_charge_percentage() {#method-get-charge-percentage}

Get charges remaining as a percentage (0.0 to 1.0)

### bool can_stack_with( other_item: ItemInstance ) {#method-can-stack-with}

Check if this item can stack with another item instance

### int add_to_stack( amount: int ) {#method-add-to-stack}

Add to stack size

### int remove_from_stack( amount: int ) {#method-remove-from-stack}

Remove from stack size

### bool is_stack_full() {#method-is-stack-full}

Check if stack is full

### bool is_stack_empty() {#method-is-stack-empty}

Check if stack is empty

### bool meets_requirements( user: Entity ) {#method-meets-requirements}

Check if this item meets requirements for a user

### String get_requirement_failure_message( user: Entity ) {#method-get-requirement-failure-message}

Get requirement failure message

### String get_switched_off_reason() {#method-get-switched-off-reason}

Why this worn item is switched off: the requirement its wearer does not meet (empty when it is not switched off)

### bool is_equipment() {#method-is-equipment}

Check if this is a specific item type

### bool is_consumable() {#method-is-consumable}

Is the item a consumable?

### bool is_weapon() {#method-is-weapon}

Is the item a weapon?

### bool is_socketable() {#method-is-socketable}

Is the item a gem or rune that fits a socket?

### bool add_enchant_effect( effect: Effect, duration: float = -1, source: String = "" ) {#method-add-enchant-effect}

Add an enchant effect to this equipment item. False when the item is not equipment, or a group of the enchant refuses it (the item keeps its enchants)

### Dictionary preview_enchant( effect: Effect ) {#method-preview-enchant}

Would this enchant be refused, and which enchants would it replace? (for a scroll or an ability that asks before it spends anything)

### void remove_enchant( effect: Effect = null, cleanup_reason: String = "" ) {#method-remove-enchant}

Remove one enchant (null: every enchant of the item)

### void remove_current_enchant( cleanup_reason: String = "" ) {#method-remove-current-enchant}

Remove every enchant (the single enchant of the old rules)

### bool runs_for_item( instance: EffectInstance, effect: Effect = null ) {#method-runs-for-item}

Is this effect instance still running for this item, alone or with other givers? (An instance that was taken off, by a death for one, goes back to the pool and may run for something else)

### bool gives_nothing() {#method-gives-nothing}

Does the worn item give nothing now: it is broken, or switched off (`switched_off`)?

### bool has_enchant() {#method-has-enchant}

Does this item have an enchant?

### Effect get_current_enchant() {#method-get-current-enchant}

The first enchant effect (null if none); `get_enchant_effects` lists them all

### Array[Effect] get_enchant_effects() {#method-get-enchant-effects}

The effects of the enchants on the item.

### Dictionary get_enchant_metadata( effect: Effect = null ) {#method-get-enchant-metadata}

The data of an enchant (the first one when no effect is given).

### float get_enchant_time_remaining( effect: Effect = null ) {#method-get-enchant-time-remaining}

Time left on an enchant (-1 for permanent, 0 if it is not on the item); the first enchant when none is given

### Array get_enchant_save_data() {#method-get-enchant-save-data}

Enchant save data: one entry per enchant

### void restore_enchant_from_save( save_data: Variant ) {#method-restore-enchant-from-save}

Restore the enchants from save data (a list, or the single enchant dictionary of older saves)

### ItemInstance from_saved_record( record: Dictionary ) {#method-from-saved-record}

Save instance runtime state The item of a saved record. Null when the project has no item of that number any more: it cannot be brought back, and that is said

### Dictionary to_save_data() {#method-to-save-data}

*No description yet.*

### void from_save_data( save_data: Dictionary ) {#method-from-save-data}

Load instance runtime state

### void receive_shared_cooldown( duration: float ) {#method-receive-shared-cooldown}

A member of one of the item's groups was used: this item is on cooldown for the shared time too (unless it is on a longer one)

### void cleanup() {#method-cleanup}

Clean up all resources used by this item instance

