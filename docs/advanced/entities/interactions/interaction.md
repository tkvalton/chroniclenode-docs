<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# Interaction

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [ConversationInteraction](/advanced/entities/interactions/conversation-interaction), [CraftingInteraction](/advanced/entities/interactions/crafting-interaction), [EntityInteraction](/advanced/entities/interactions/entity-interaction), [GrantQuestInteraction](/advanced/entities/interactions/grant-quest-interaction), [InteractableObjectInteraction](/advanced/entities/interactions/interactable-object-interaction), [ShowUIPanelInteraction](/advanced/entities/interactions/show-ui-panel-interaction), [SpeakInteraction](/advanced/entities/interactions/speak-interaction), [TrainerInteraction](/advanced/entities/interactions/trainer-interaction), [VendorInteraction](/advanced/entities/interactions/vendor-interaction)

Base class for all entity interactions Provides the foundation for different types of NPC interactions

## Variables

| | | |
|---|---|---|
| `float` | [interaction_distance](#var-interaction-distance) | `2.0` |
| `Variant` | [entity](#var-entity) |  |
| `GameHost.SystemHub` | [system_hub](#var-system-hub) |  |

## Methods

| | |
|---|---|
| `void` | [set_entity_reference](#method-set-entity-reference)( `new_entity: Variant, p_system_hub: GameHost.SystemHub` ) |
| `void` | [setup_for_interactable_objects](#method-setup-for-interactable-objects)( `interactable: InteractableObject` ) |
| `bool` | [can_interact](#method-can-interact)( `player: Player` ) |
| `String` | [get_block_reason](#method-get-block-reason)( `_entity: Entity` ) |
| `Dictionary` | [get_block_values](#method-get-block-values)( `_entity: Entity` ) |
| `Entity` | [get_current_user](#method-get-current-user)() |
| `bool` | [needs_use_time](#method-needs-use-time)( `_entity: Entity` ) |
| `InteractableObject` | [get_object](#method-get-object)() |
| `void` | [start_interaction](#method-start-interaction)( `_player: Player` ) |
| `bool` | [can_be_used_by_npc](#method-can-be-used-by-npc)( `npc: Entity` ) |
| `String` | [get_npc_block_reason](#method-get-npc-block-reason)( `_npc: Entity` ) |
| `void` | [use_by_npc](#method-use-by-npc)( `_npc: Entity` ) |
| `void` | [end_interaction](#method-end-interaction)() |
| `void` | [end_use](#method-end-use)() |
| `void` | [watch_use](#method-watch-use)( `user: Entity` ) |
| `void` | [watch_distance](#method-watch-distance)( `user: Entity` ) |
| `void` | [unwatch_use](#method-unwatch-use)() |
| `void` | [accept_thing_state](#method-accept-thing-state)() |

## Constants

- `float` **WALK_AWAY_SLACK** = `1.0` - How far away the user may go before a use ends that watches them (watch_distance), over the reach of the thing or the place where the use began
- `float` **WALK_AWAY_INTERVAL** = `0.5` - How often it looks, in seconds

## Variable descriptions

### float interaction_distance = 2.0 {#var-interaction-distance}

Range needed for interaction

### Variant entity {#var-entity}

Reference to the entity this interaction belongs to

### GameHost.SystemHub system_hub {#var-system-hub}

Refrence to the combat manager

## Method descriptions

### void set_entity_reference( new_entity: Variant, p_system_hub: GameHost.SystemHub ) {#method-set-entity-reference}

Set the entity reference

### void setup_for_interactable_objects( interactable: InteractableObject ) {#method-setup-for-interactable-objects}

Sets the interaction up on its object. Nothing by default.

### bool can_interact( player: Player ) {#method-can-interact}

Check if the player can interact with this interaction

### String get_block_reason( _entity: Entity ) {#method-get-block-reason}

Why the interaction cannot start now ("" = it can, or it says nothing): the user is told when `can_interact` is false

### Dictionary get_block_values( _entity: Entity ) {#method-get-block-values}

The values of the &#123;holes&#125; of the block reason (the reason is a key, translated on the screen of the one told: PlayerScreens.tell)

### Entity get_current_user() {#method-get-current-user}

The one using the interaction now (the looter of a corpse, the customer of a shop, the one at a station), or null: nobody, or it serves anyone. A request of another player is refused while someone uses it (PlayerRequests)

### bool needs_use_time( _entity: Entity ) {#method-needs-use-time}

Does this use take the time the object asks for (its use time) right now? An interaction that is only a second look at something that is already there (a loot window with loot waiting) says no

### InteractableObject get_object() {#method-get-object}

The object this interaction is on, or null (it is on an NPC): where it tells that it was opened, closed or switched

### void start_interaction( _player: Player ) {#method-start-interaction}

Start the interaction with the given player

### bool can_be_used_by_npc( npc: Entity ) {#method-can-be-used-by-npc}

Can this NPC use it now? (its behavior tasks ask: InteractableObject.use_by_npc)

### String get_npc_block_reason( _npc: Entity ) {#method-get-npc-block-reason}

Why an NPC cannot use it now ("" = it can), for the developer (the reason of a task that failed). An interaction that NPCs can use says so here, and does it in use_by_npc: what opens a window or gives something to a player is not for them

### void use_by_npc( _npc: Entity ) {#method-use-by-npc}

An NPC uses it (only called when get_npc_block_reason is empty)

### void end_interaction() {#method-end-interaction}

End the current interaction

### void end_use() {#method-end-use}

The one using it closed its window (PlayerRequests.end_use): nobody uses it any more

### void watch_use( user: Entity ) {#method-watch-use}

A window is open for `user` on this thing: the use ends when the thing dies, is switched off, hidden or leaves the world, and when the user dies or leaves. A thing that was dead already can be used (a corpse or spirit that talks)

### void watch_distance( user: Entity ) {#method-watch-distance}

The use ends when `user` walks away from the thing. (Only their own steps count: a thing that wanders off from someone who stands still ends nothing)

### void unwatch_use() {#method-unwatch-use}

Stops watching.

### void accept_thing_state() {#method-accept-thing-state}

The thing is as the use itself left it (a reply that kills or hides the one who talks): the use goes on

