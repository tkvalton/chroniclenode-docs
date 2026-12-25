<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EventTrigger

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [ConversationChatTrigger](/advanced/events-and-quests/triggers-conversation/conversation-chat-trigger), [EncounterCombatStateChangeTrigger](/advanced/events-and-quests/triggers-encounter/encounter-combat-state-change-trigger), [EntityDeathGroupTrigger](/advanced/events-and-quests/triggers-entity/entity-death-group-trigger), [EntityInteractTrigger](/advanced/events-and-quests/triggers-entity/entity-interact-trigger), [FactionStandingChangedTrigger](/advanced/events-and-quests/triggers-faction/faction-standing-changed-trigger), [GameStartTrigger](/advanced/events-and-quests/triggers-time/game-start-trigger), [GameTimeTrigger](/advanced/events-and-quests/triggers-time/game-time-trigger), [GlobalVariableTrigger](/advanced/events-and-quests/triggers-variable/global-variable-trigger), [LetterTrigger](/advanced/events-and-quests/bases/letter-trigger), [LocalVariableChangeTrigger](/advanced/events-and-quests/triggers-variable/local-variable-change-trigger), [LocalVariableReachTrigger](/advanced/events-and-quests/triggers-variable/local-variable-reach-trigger), [ObjectContainerStateChangeTrigger](/advanced/events-and-quests/triggers-interactable-object/object-container-state-change-trigger), [ObjectDestructibleDamagedTrigger](/advanced/events-and-quests/triggers-interactable-object/object-destructible-damaged-trigger), [ObjectDestructibleDestroyedTrigger](/advanced/events-and-quests/triggers-interactable-object/object-destructible-destroyed-trigger), [ObjectDoorStateChangeTrigger](/advanced/events-and-quests/triggers-interactable-object/object-door-state-change-trigger), [ObjectInteractTrigger](/advanced/events-and-quests/triggers-interactable-object/object-interact-trigger), [ObjectLadderClimbTrigger](/advanced/events-and-quests/triggers-interactable-object/object-ladder-climb-trigger), [ObjectLockedStateChangeTrigger](/advanced/events-and-quests/triggers-interactable-object/object-locked-state-change-trigger), [ObjectSwitchStateChangeTrigger](/advanced/events-and-quests/triggers-interactable-object/object-switch-state-change-trigger), [ObjectTeleportationTrigger](/advanced/events-and-quests/triggers-interactable-object/object-teleportation-trigger), [ObjectTrapTrigger](/advanced/events-and-quests/triggers-interactable-object/object-trap-trigger), [PackActiveStateChangeTrigger](/advanced/events-and-quests/triggers-encounter/pack-active-state-change-trigger), [PlatformStopTrigger](/advanced/events-and-quests/triggers-interactable-object/platform-stop-trigger), [PlayerAddedToPartyTrigger](/advanced/events-and-quests/triggers-party/player-added-to-party-trigger), [PlayerEquipmentChangeTrigger](/advanced/events-and-quests/triggers-item/player-equipment-change-trigger), [PlayerEventTrigger](/advanced/events-and-quests/bases/player-event-trigger), [PlayerExperienceGainedTrigger](/advanced/events-and-quests/triggers-player/player-experience-gained-trigger), [PlayerInputTrigger](/advanced/events-and-quests/triggers-input/player-input-trigger), [PlayerLevelUpTrigger](/advanced/events-and-quests/triggers-player/player-level-up-trigger), [PlayerRemovedFromPartyTrigger](/advanced/events-and-quests/triggers-party/player-removed-from-party-trigger), [PlayerStandingChangedTrigger](/advanced/events-and-quests/triggers-faction/player-standing-changed-trigger), [PopupClosedTrigger](/advanced/events-and-quests/triggers-user-interface/popup-closed-trigger), [QuestStateChangeTrigger](/advanced/events-and-quests/triggers-quest/quest-state-change-trigger), [SpawnerTrigger](/advanced/events-and-quests/triggers-spawner/spawner-trigger), [TimeScaleChangedTrigger](/advanced/events-and-quests/triggers-time/time-scale-changed-trigger), [TimerTrigger](/advanced/events-and-quests/triggers-time/timer-trigger), [TriggerAreaDetectionAnyEntityTrigger](/advanced/events-and-quests/triggers-trigger-area/trigger-area-detection-any-entity-trigger), [TriggerAreaDetectionFactionTrigger](/advanced/events-and-quests/triggers-trigger-area/trigger-area-detection-faction-trigger), [TriggerAreaDetectionPlayerTrigger](/advanced/events-and-quests/triggers-trigger-area/trigger-area-detection-player-trigger), [TriggerAreaDetectionUniqueEntityTrigger](/advanced/events-and-quests/triggers-trigger-area/trigger-area-detection-unique-entity-trigger), [ZoneTrigger](/advanced/events-and-quests/triggers-zone/zone-trigger)

Base class for all "When" conditions that trigger events These represent the entry points for event triggering

## Variables

| | | |
|---|---|---|
| `GameHost.SystemHub` | [system_hub](#var-system-hub) |  |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |
| `bool` | [is_triggered](#method-is-triggered)( `_event_data: Dictionary` ) |
| `void` | [setup](#method-setup)() |
| `void` | [cleanup](#method-cleanup)() |
| `bool` | [concerns_target](#method-concerns-target)( `_target: Variant` ) |
| `void` | [reset](#method-reset)() |
| `Variant` | [save_progress](#method-save-progress)() |
| `void` | [load_progress](#method-load-progress)( `_saved: Variant` ) |
| `int` | [get_tally_target](#method-get-tally-target)() |
| `int` | [get_tally_progress](#method-get-tally-progress)() |
| `void` | [poll](#method-poll)() |
| `bool` | [is_old_form](#method-is-old-form)() |
| `EventTrigger` | [in_new_form](#method-in-new-form)() |
| `void` | [emit_triggered](#method-emit-triggered)( `event_data: Dictionary = {}` ) |
| `bool` | [was_done_by_npc](#method-was-done-by-npc)( `event_data: Dictionary` ) *static* |
| `bool` | [is_npc_of_its_own](#method-is-npc-of-its-own)( `who: Variant` ) *static* |
| `String` | [name_in_text](#method-name-in-text)( `category: String, id: int, missing: String` ) *static* |
| `String` | [generate_objective_description](#method-generate-objective-description)() |

## Signals

### triggered( event_data: Dictionary ) {#signal-triggered}

Signal emitted when this trigger is activated

### progressed( event_data: Dictionary ) {#signal-progressed}

Signal emitted by a trigger that counts toward a goal when it moves closer without having reached it (an objective shows the tally; an event does not start)

## Variable descriptions

### GameHost.SystemHub system_hub {#var-system-hub}

GameHost access for trigger flexability

## Method descriptions

### String get_display_name() {#method-get-display-name}

Return the display name of this Trigger

### String get_function_description() {#method-get-function-description}

Return a description of this trigger with parameter placeholders

### bool is_triggered( _event_data: Dictionary ) {#method-is-triggered}

Check if this trigger is currently active

### void setup() {#method-setup}

Set up any listeners or connections needed by this trigger

### void cleanup() {#method-cleanup}

Clean up any listeners or connections

### bool concerns_target( _target: Variant ) {#method-concerns-target}

Is this trigger about this entity or object (the one to kill, to talk to, to open ...)? An objective with such a trigger is listed on the tooltip of the target (EntityTooltip). A trigger about something else than one entity or object (items held, a trigger area entered) returns false

### void reset() {#method-reset}

What a trigger that holds a count does when its owner starts it over (see QuestObjective.reset)

### Variant save_progress() {#method-save-progress}

What a trigger that counts puts in a save, so an event or objective counts on from there after a load (null: nothing to keep). Anything SaveValues can keep; it comes back with the type it had

### void load_progress( _saved: Variant ) {#method-load-progress}

Gives back what save_progress gave

### int get_tally_target() {#method-get-tally-target}

How far a counting trigger has to count (0 = it does not count: a quest objective of it is done or not). An objective shows the tally "3/10" for it

### int get_tally_progress() {#method-get-tally-progress}

How far a counting trigger has counted

### void poll() {#method-poll}

Asked once the owner listens: a trigger that can already hold true when it starts (the player has the items now) says so. Fires `triggered` or `progressed`

### bool is_old_form() {#method-is-old-form}

Is this a class that is only still there for old files? The picker of the editor leaves it out

### EventTrigger in_new_form() {#method-in-new-form}

The same trigger in the class that replaced its own (itself, when it is not an old form)

### void emit_triggered( event_data: Dictionary = &#123;&#125; ) {#method-emit-triggered}

Emit the triggered signal with event data

### bool was_done_by_npc( event_data: Dictionary ) {#method-was-done-by-npc}

Did an NPC do this, of its own accord? (`by` in the data: who used the object.) An event hears of it all the same; a step of a quest does not count it (QuestObjective), and "the player used" is not said of it. A summon does it for its owner

### bool is_npc_of_its_own( who: Variant ) {#method-is-npc-of-its-own}

*No description yet.*

### String name_in_text( category: String, id: int, missing: String ) {#method-name-in-text}

The name of a record as the player reads it, for the text of an objective. A record that is gone: `missing` with its number ("Item %d")

### String generate_objective_description() {#method-generate-objective-description}

Generate quest objective description

