<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# InstanceUtility

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

Utility script to help item/ability creation anywhere.

## Variables

| | | |
|---|---|---|
| `GameHost.SystemHub` | [system_hub](#var-system-hub) |  |

## Methods

| | |
|---|---|
| `void` | [initialize](#method-initialize)( `p_system_hub: GameHost.SystemHub` ) *static* |
| `void` | [warn_player](#method-warn-player)( `player: Variant, key: String, values: Dictionary = {}` ) *static* |
| `void` | [tell_player](#method-tell-player)( `channel_id: String, text: String, data: Dictionary = {}, for_player: Variant = null` ) *static* |
| `ItemInstance` | [create_item_instance](#method-create-item-instance)( `item_id: int` ) *static* |
| `ItemInstance` | [create_item_instance_from_definition](#method-create-item-instance-from-definition)( `item_def: ItemDefinition` ) *static* |
| `Array[ItemInstance]` | [create_item_instances](#method-create-item-instances)( `item_id: int, quantity: int` ) *static* |
| `InventoryComponent` | [get_current_player_inventory](#method-get-current-player-inventory)() *static* |
| `bool` | [add_item_to_inventory](#method-add-item-to-inventory)( `inventory: InventoryComponent, item_id: int, quantity: int = 1` ) *static* |
| `bool` | [put_new_items](#method-put-new-items)( `inventory: InventoryComponent, definition: ItemDefinition, quantity: int, item_level: int = 0` ) *static* |
| `bool` | [remove_item_from_inventory](#method-remove-item-from-inventory)( `inventory: InventoryComponent, item_id: int, quantity: int = 1` ) *static* |
| `AbilityInstance` | [create_ability_instance](#method-create-ability-instance)( `definition: AbilityDefinition, user: Entity` ) *static* |

## Variable descriptions

### GameHost.SystemHub system_hub {#var-system-hub}

The hub of the game systems.

## Method descriptions

### void initialize( p_system_hub: GameHost.SystemHub ) {#method-initialize}

Initialize the utility Call this from GameHost on startup

### void warn_player( player: Variant, key: String, values: Dictionary = &#123;&#125; ) {#method-warn-player}

Tells a player something in the message area of their screen (a reward that does not fit, a craft without room): a key (an English text with &#123;holes&#125;, written as Localization.key("...")) and its values, translated on the screen that shows it (PlayerScreens.tell). Nobody is told when the player is an NPC

### void tell_player( channel_id: String, text: String, data: Dictionary = &#123;&#125;, for_player: Variant = null ) {#method-tell-player}

Writes a line in the chat, on a channel of the message manager (Loot, Trade, Discovery ...). `for_player`: the character the line tells about (shown on the screen of the person it belongs to, ChatMessage.recipient); null = everyone. Does nothing without a chat

### ItemInstance create_item_instance( item_id: int ) {#method-create-item-instance}

Create a new item instance from a definition ID

### ItemInstance create_item_instance_from_definition( item_def: ItemDefinition ) {#method-create-item-instance-from-definition}

Create a new item instance from a definition

### Array[ItemInstance] create_item_instances( item_id: int, quantity: int ) {#method-create-item-instances}

Create multiple item instances (for stacking items)

### InventoryComponent get_current_player_inventory() {#method-get-current-player-inventory}

The inventory of the current player, or null.

### bool add_item_to_inventory( inventory: InventoryComponent, item_id: int, quantity: int = 1 ) {#method-add-item-to-inventory}

Add item by ID to any inventory (creates ItemInstance automatically)

### bool put_new_items( inventory: InventoryComponent, definition: ItemDefinition, quantity: int, item_level: int = 0 ) {#method-put-new-items}

Makes new items and puts them in an inventory: all of them, or none when there is no room for all. The one way items are given out of nothing (a reward, the effect and the task that create an item, the event action that fills a container). An item that is generated gets its roll at `item_level` (0 = its own level)

### bool remove_item_from_inventory( inventory: InventoryComponent, item_id: int, quantity: int = 1 ) {#method-remove-item-from-inventory}

Remove item by ID from any inventory (finds and removes instances)

### AbilityInstance create_ability_instance( definition: AbilityDefinition, user: Entity ) {#method-create-ability-instance}

Makes an ability instance of a definition for a user.

