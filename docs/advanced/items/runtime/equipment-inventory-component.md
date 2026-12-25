<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EquipmentInventoryComponent

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Equipment signals for Entity to connect to Emitted when stat bonuses are applied/removed from equipment

## Variables

| | | |
|---|---|---|
| `Array[EquipmentSlotInstance]` | [slots](#var-slots) | `[]` |
| `Entity` | [entity_owner](#var-entity-owner) | `null` |
| `Dictionary` | [active_set_bonus_effects](#var-active-set-bonus-effects) | `{} # Key: SetBonusDefinition, Value: Array[EffectInstance]` |
| `GearGifts` | [gifts](#var-gifts) | `GearGifts.new()` |
| `CombatManager` | [combat_manager](#var-combat-manager) |  |
| `GearRequirements` | [gear_requirements](#var-gear-requirements) | `null` |
| `Dictionary` | [active_armor_class_effects](#var-active-armor-class-effects) | `{}` |
| `Array` | [missing_records](#var-missing-records) | `[]` |

## Methods

| | |
|---|---|
| `void` | [equipment_inventory_setup](#method-equipment-inventory-setup)( `unlocked_slots: Array[EquipmentSlotDefinition] = [], owner: Entity = null` ) |
| `void` | [update_unlocked_slots](#method-update-unlocked-slots)( `unlocked_slots: Array[EquipmentSlotDefinition]` ) |
| `Array[EquipmentSlotInstance]` | [get_locked_slots](#method-get-locked-slots)() |
| `Array[EquipmentSlotInstance]` | [get_unlocked_slots](#method-get-unlocked-slots)() |
| `bool` | [equip_item](#method-equip-item)( `item_instance: ItemInstance, forced: bool = false` ) |
| `bool` | [equip_item_to_slot](#method-equip-item-to-slot)( `item_instance: ItemInstance, slot_data: EquipmentSlotInstance, forced: bool = false` ) |
| `ItemInstance` | [unequip_slot](#method-unequip-slot)( `slot_data: EquipmentSlotInstance, forced: bool = false` ) |
| `void` | [break_item](#method-break-item)( `item_instance: ItemInstance` ) |
| `void` | [repair_broken_item](#method-repair-broken-item)( `item_instance: ItemInstance` ) |
| `bool` | [unequip_item](#method-unequip-item)( `item_instance: ItemInstance` ) |
| `Array[ItemInstance]` | [get_all_equipped_items](#method-get-all-equipped-items)() |
| `ItemInstance` | [get_item_at_index](#method-get-item-at-index)( `index: int` ) |
| `int` | [get_index_of_slot](#method-get-index-of-slot)( `slot_instance: EquipmentSlotInstance` ) |
| `bool` | [is_item_equipped](#method-is-item-equipped)( `item_instance: ItemInstance` ) |
| `Array[EquipmentSlotInstance]` | [get_slots_by_definition](#method-get-slots-by-definition)( `slot_def: EquipmentSlotDefinition` ) |
| `bool` | [has_item_equipped_in_slot_definition](#method-has-item-equipped-in-slot-definition)( `slot_def: EquipmentSlotDefinition` ) |
| `ItemInstance` | [get_equipped_item_from_slot_definition](#method-get-equipped-item-from-slot-definition)( `slot_def: EquipmentSlotDefinition` ) |
| `Array[ItemInstance]` | [get_all_equipped_items_from_slot_definition](#method-get-all-equipped-items-from-slot-definition)( `slot_def: EquipmentSlotDefinition` ) |
| `void` | [clear_all_equipment](#method-clear-all-equipment)() |
| `void` | [check_gear_requirements](#method-check-gear-requirements)() |
| `void` | [set_item_switched_off](#method-set-item-switched-off)( `item_instance: ItemInstance, off: bool` ) |
| `Dictionary` | [get_own_stat_contributions](#method-get-own-stat-contributions)( `item_instance: ItemInstance` ) |
| `void` | [restore_gear_effects](#method-restore-gear-effects)() |
| `void` | [give_back_group_effects](#method-give-back-group-effects)( `group_ids: Array, left_item: Variant, left_effect: Effect` ) |
| `EquipmentSlotInstance` | [find_best_compatible_slot](#method-find-best-compatible-slot)( `item: ItemInstance` ) |
| `EquipmentSlotInstance` | [find_compatible_unlocked_slot](#method-find-compatible-unlocked-slot)( `item: ItemInstance` ) |
| `EquipmentSlotInstance` | [find_slot_with_item_instance](#method-find-slot-with-item-instance)( `item_instance: ItemInstance` ) |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `Array[ItemInstance]` | [from_save_data](#method-from-save-data)( `save_data: Dictionary, owner: Entity = null` ) |

## Signals

### equipment_stat_bonuses_applied( item_instance: ItemInstance, bonuses: Dictionary, is_applying: bool ) {#signal-equipment-stat-bonuses-applied}

Equipment signals for Entity to connect to Emitted when stat bonuses are applied/removed from equipment

### equipment_visual_changed( item_instance: ItemInstance, slot_def: EquipmentSlotDefinition, is_equipping: bool ) {#signal-equipment-visual-changed}

Emitted when equipment visual appearance changes (mesh/material assignments)

### equipment_effects_applied( item_instance: ItemInstance, effects: Array[EffectInstance], is_applying: bool ) {#signal-equipment-effects-applied}

Emitted when equipment-specific effects (not stats) are applied/removed

### equipment_changed( item_instance: ItemInstance, slot_def: EquipmentSlotDefinition, equipped: bool ) {#signal-equipment-changed}

Emitted whenever any equipment change occurs (equip/unequip)

### item_broken( item_instance: ItemInstance ) {#signal-item-broken}

Emitted when a worn piece reaches 0 durability and breaks.

### set_bonus_changed( item_instance: ItemInstance, set_def: SetBonusDefinition, is_applying: bool ) {#signal-set-bonus-changed}

Emitted when set bonus effects are applied/removed

### item_switched( item_instance: ItemInstance, switched_off: bool ) {#signal-item-switched}

Emitted when a worn item is switched off (its wearer no longer meets its requirements: it stays worn and gives nothing) or on again (Gameplay Config &gt; Switch Off Unmet Gear)

## Variable descriptions

### Array[EquipmentSlotInstance] slots = [] {#var-slots}

Array of all equipment slots this entity has (includes locked/unlocked)

### Entity entity_owner = null {#var-entity-owner}

Reference to the entity that owns this equipment inventory

### Dictionary active_set_bonus_effects =  # Key: SetBonusDefinition, Value: Array[EffectInstance] {#var-active-set-bonus-effects}

Track active set bonus effects for proper removal

### GearGifts gifts = GearGifts.new() {#var-gifts}

Starts and takes back the effects of the set and armor class bonuses, and keeps what was used of them while they are not earned (an item keeps its own: ItemInstance.gifts)

### CombatManager combat_manager {#var-combat-manager}

The combat system manager

### GearRequirements gear_requirements = null {#var-gear-requirements}

What asks the requirements of the worn items again when something they ask about changes: only for a player, and only with the Gameplay Config rule Switch Off Unmet Gear on (null otherwise: nothing is connected)

### Dictionary active_armor_class_effects =  {#var-active-armor-class-effects}

The bonuses of armor classes that are active now: "class id:number of the bonus" -&gt; the effect instances that run

### Array missing_records = [] {#var-missing-records}

Serialize equipment inventory state to dictionary for saving Saved records of worn pieces the project has no definition for (InventoryComponent.missing_records)

## Method descriptions

### void equipment_inventory_setup( unlocked_slots: Array[EquipmentSlotDefinition] = [], owner: Entity = null ) {#method-equipment-inventory-setup}

Initialize equipment inventory with slot definitions and ownership

### void update_unlocked_slots( unlocked_slots: Array[EquipmentSlotDefinition] ) {#method-update-unlocked-slots}

Update which slots are unlocked based on provided definitions

### Array[EquipmentSlotInstance] get_locked_slots() {#method-get-locked-slots}

Get all currently locked equipment slots

### Array[EquipmentSlotInstance] get_unlocked_slots() {#method-get-unlocked-slots}

Get all currently unlocked equipment slots

### bool equip_item( item_instance: ItemInstance, forced: bool = false ) {#method-equip-item}

Equip an item to the best available slot. `forced` skips the requirements of the item (a trigger, an effect, starting gear or a reward puts it on; a player who equips it themselves does not use it)

### bool equip_item_to_slot( item_instance: ItemInstance, slot_data: EquipmentSlotInstance, forced: bool = false ) {#method-equip-item-to-slot}

Equip an item to a specific slot. Nothing changes unless the whole equip works: the slot must take the item, the player must meet its requirements (unless `forced`), and everything that has to come off for it (what the slot held, what a two-hander leaves no hand for) must find room in the bag together. An item that comes from the bag leaves it.

### ItemInstance unequip_slot( slot_data: EquipmentSlotInstance, forced: bool = false ) {#method-unequip-slot}

Unequip a specific slot and return the item instance. `forced` takes a bag off even when what it holds has no room elsewhere (a load replaces all of it)

### void break_item( item_instance: ItemInstance ) {#method-break-item}

A worn piece reached 0 durability: its effects go, it is marked broken, and what the project says happens to a broken piece happens

### void repair_broken_item( item_instance: ItemInstance ) {#method-repair-broken-item}

A broken worn piece was repaired: it gives its effects again

### bool unequip_item( item_instance: ItemInstance ) {#method-unequip-item}

Unequip a specific item instance

### Array[ItemInstance] get_all_equipped_items() {#method-get-all-equipped-items}

Get all equipped items

### ItemInstance get_item_at_index( index: int ) {#method-get-item-at-index}

Get item at specific slot index

### int get_index_of_slot( slot_instance: EquipmentSlotInstance ) {#method-get-index-of-slot}

Get the index of a specific slot instance

### bool is_item_equipped( item_instance: ItemInstance ) {#method-is-item-equipped}

Check if a specific item instance is currently equipped

### Array[EquipmentSlotInstance] get_slots_by_definition( slot_def: EquipmentSlotDefinition ) {#method-get-slots-by-definition}

Get all slots that match a specific slot definition

### bool has_item_equipped_in_slot_definition( slot_def: EquipmentSlotDefinition ) {#method-has-item-equipped-in-slot-definition}

Check if any item is equipped in slot definition

### ItemInstance get_equipped_item_from_slot_definition( slot_def: EquipmentSlotDefinition ) {#method-get-equipped-item-from-slot-definition}

Get first equipped item from slot definition

### Array[ItemInstance] get_all_equipped_items_from_slot_definition( slot_def: EquipmentSlotDefinition ) {#method-get-all-equipped-items-from-slot-definition}

Get all equipped items from slot definition

### void clear_all_equipment() {#method-clear-all-equipment}

Clear all equipment Remove all equipped items and clear all slots

### void check_gear_requirements() {#method-check-gear-requirements}

Asks the requirements of every worn item now and switches them off or on (with the rule Switch Off Unmet Gear; nothing without it). The end of a load calls it

### void set_item_switched_off( item_instance: ItemInstance, off: bool ) {#method-set-item-switched-off}

Switches a worn item off (it stays worn and keeps its look, and gives nothing: stats, effects, gems, enchants, its count for set and armor class bonuses, its basic attack) or on again (it gives everything again). GearRequirements calls it when the requirements of the item say so

### Dictionary get_own_stat_contributions( item_instance: ItemInstance ) {#method-get-own-stat-contributions}

What a worn item adds to the stats of its wearer now, by itself: &#123;stat_id: &#123;"bonus": float, "multiplier": float&#125;&#125;. Its flat stat bonuses, and what its own stat effects, gems and enchants add (StatModifierEffect.get_stat_contributions). Empty for an item that is not worn here, is switched off or broken. The requirements of the item leave it out (RequirementStat.OWN_STATS_KEY): an item never meets its own requirement with what it gives

### void restore_gear_effects() {#method-restore-gear-effects}

Gives back what the worn gear gives and no longer runs on the wearer: a death took the effects off (EffectsComponent.remove_effects_on_death), and Entity.restore_lasting_effects calls this when the wearer comes back (and after a load). The effects of the items, their gems and enchants, the set and armor class bonuses. What still runs stays: nothing is given twice. A piece that is switched off or broken gives nothing; flat stat bonuses are not effects and stay through a death; an effect that acts once (immediate) did what it does when the piece went on and is not done again

### void give_back_group_effects( group_ids: Array, left_item: Variant, left_effect: Effect ) {#method-give-back-group-effects}

A place in exclusive groups came free (`group_ids`): worn gear whose lasting effect was pushed out of one of them, or refused, gives it again when nothing has to go for it. `left_item` and `left_effect` are what just ended: that one does not come back by itself

### EquipmentSlotInstance find_best_compatible_slot( item: ItemInstance ) {#method-find-best-compatible-slot}

Find the best compatible slot: prefer empty slots, then fall back to occupied ones

### EquipmentSlotInstance find_compatible_unlocked_slot( item: ItemInstance ) {#method-find-compatible-unlocked-slot}

Find the first unlocked slot that can accept the given item and is not blocked by weapons

### EquipmentSlotInstance find_slot_with_item_instance( item_instance: ItemInstance ) {#method-find-slot-with-item-instance}

Find the slot that currently contains the specified item instance

### Dictionary to_save_data() {#method-to-save-data}

*No description yet.*

### Array[ItemInstance] from_save_data( save_data: Dictionary, owner: Entity = null ) {#method-from-save-data}

Restores what is worn from a save, for `owner` (left out: whoever has this equipment now). What was worn when the game was saved goes back on, whatever its requirements say now, also in a slot that is locked. Gives back the items that cannot be worn any more (the slot is gone or no longer takes them, a weapon blocks it): the caller keeps them in the bag (InventoryComponent.keep_item), so that a load never destroys an item

