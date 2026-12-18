<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ConversationInteraction

**Inherits:** [Interaction](/advanced/entities/interactions/interaction) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Interaction for dialogue/conversations with NPCs Uses the Conversation resource system with ConversationInstance for runtime state

## Properties

| | | |
|---|---|---|
| `int` | [conversation_id](#prop-conversation-id) |  |

## Variables

| | | |
|---|---|---|
| `ConversationInstance` | [conversation_instance](#var-conversation-instance) | `null` |

## Methods

| | |
|---|---|
| `void` | [set_entity_reference](#method-set-entity-reference)( `new_entity: Variant, p_system_hub: GameHost.SystemHub` ) |
| `bool` | [can_interact](#method-can-interact)( `player: Player` ) |
| `String` | [get_block_reason](#method-get-block-reason)( `entity: Entity` ) |
| `Dictionary` | [get_block_values](#method-get-block-values)( `entity: Entity` ) |
| `Entity` | [get_current_user](#method-get-current-user)() |
| `void` | [start_interaction](#method-start-interaction)( `player: Player` ) |
| `void` | [end_interaction](#method-end-interaction)() |
| `void` | [on_response_selected](#method-on-response-selected)( `response: ConversationResponse, player: Entity = null` ) |
| `void` | [switch_to_interaction](#method-switch-to-interaction)( `target_interaction: Interaction, player: Entity = null` ) |
| `ConversationInstance` | [get_conversation_instance](#method-get-conversation-instance)() |
| `Dictionary` | [get_save_data](#method-get-save-data)() |
| `void` | [load_save_data](#method-load-save-data)( `data: Dictionary` ) |
| `Dictionary` | [save_state](#method-save-state)() |
| `void` | [load_state](#method-load-state)( `state: Dictionary` ) |

## Signals

### conversation_ui_requested( conversation_instance: ConversationInstance, starting_chat: ConversationChat, interaction: ConversationInteraction ) {#signal-conversation-ui-requested}

## Property descriptions

### int conversation_id {#prop-conversation-id}

The conversation resource to use

## Variable descriptions

### ConversationInstance conversation_instance = null {#var-conversation-instance}

Runtime instance wrapping the resource

## Method descriptions

### void set_entity_reference( new_entity: Variant, p_system_hub: GameHost.SystemHub ) {#method-set-entity-reference}

Called by NPC when setting up interactions Creates the ConversationInstance here so it persists for the session

### bool can_interact( player: Player ) {#method-can-interact}

Someone else is talking with the NPC: it is busy for the others (N6, C20 of the multiplayer audit: one speaker at a time; listening comes later)

### String get_block_reason( entity: Entity ) {#method-get-block-reason}

Why the interaction cannot start now ("" = it can, or it says nothing): the user is told when `can_interact` is false *(from [Interaction](/advanced/entities/interactions/interaction))*

### Dictionary get_block_values( entity: Entity ) {#method-get-block-values}

The values of the &#123;holes&#125; of the block reason (the reason is a key, translated on the screen of the one told: PlayerScreens.tell) *(from [Interaction](/advanced/entities/interactions/interaction))*

### Entity get_current_user() {#method-get-current-user}

The one talking now, or null

### void start_interaction( player: Player ) {#method-start-interaction}

Starts the conversation for the player (the conversation instance, then the first chat).

### void end_interaction() {#method-end-interaction}

Ends the conversation if it is running.

### void on_response_selected( response: ConversationResponse, player: Entity = null ) {#method-on-response-selected}

Called when user selects a response

### void switch_to_interaction( target_interaction: Interaction, player: Entity = null ) {#method-switch-to-interaction}

Switch to a different interaction on the same entity, for the one who spoke (`player`; the character in control when nobody is named)

### ConversationInstance get_conversation_instance() {#method-get-conversation-instance}

Get the current conversation instance (for save/load systems)

### Dictionary get_save_data() {#method-get-save-data}

Get save data for this interaction's conversation state

### void load_save_data( data: Dictionary ) {#method-load-save-data}

Load conversation state from save data Call this AFTER set_entity_reference has been called

### Dictionary save_state() {#method-save-state}

The state for a save, the way an object saves its interaction (the same as get_save_data)

### void load_state( state: Dictionary ) {#method-load-state}

Puts the state of a save back, the way an object loads its interaction

