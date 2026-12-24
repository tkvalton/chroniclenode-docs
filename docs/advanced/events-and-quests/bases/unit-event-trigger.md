<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UnitEventTrigger

**Inherits:** [PlayerEventTrigger](/advanced/events-and-quests/bases/player-event-trigger) < [EventTrigger](/advanced/events-and-quests/bases/event-trigger) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [UnitAbilityCastTrigger](/advanced/events-and-quests/triggers-unit/unit-ability-cast-trigger), [UnitBasicAttackCastTrigger](/advanced/events-and-quests/triggers-unit/unit-basic-attack-cast-trigger), [UnitCastingTrigger](/advanced/events-and-quests/triggers-unit/unit-casting-trigger), [UnitCombatStateTrigger](/advanced/events-and-quests/triggers-unit/unit-combat-state-trigger), [UnitDamageDealtTrigger](/advanced/events-and-quests/triggers-unit/unit-damage-dealt-trigger), [UnitDamageIncomingTrigger](/advanced/events-and-quests/triggers-unit/unit-damage-incoming-trigger), [UnitDamageMitigatedTrigger](/advanced/events-and-quests/triggers-unit/unit-damage-mitigated-trigger), [UnitDamageTakenTrigger](/advanced/events-and-quests/triggers-unit/unit-damage-taken-trigger), [UnitDeathTrigger](/advanced/events-and-quests/triggers-unit/unit-death-trigger), [UnitEffectTrigger](/advanced/events-and-quests/triggers-unit/unit-effect-trigger), [UnitHealCastTrigger](/advanced/events-and-quests/triggers-unit/unit-heal-cast-trigger), [UnitHealingReceivedTrigger](/advanced/events-and-quests/triggers-unit/unit-healing-received-trigger), [UnitHealthChangedTrigger](/advanced/events-and-quests/triggers-unit/unit-health-changed-trigger), [UnitInterruptedTrigger](/advanced/events-and-quests/triggers-unit/unit-interrupted-trigger), [UnitLocalTimeTrigger](/advanced/events-and-quests/triggers-unit/unit-local-time-trigger), [UnitPetGainedTrigger](/advanced/events-and-quests/triggers-unit/unit-pet-gained-trigger), [UnitResourceChangedTrigger](/advanced/events-and-quests/triggers-unit/unit-resource-changed-trigger), [UnitSpecialDefensiveEffectTrigger](/advanced/events-and-quests/triggers-unit/unit-special-defensive-effect-trigger), [UnitSpecialHealingReceivedTrigger](/advanced/events-and-quests/triggers-unit/unit-special-healing-received-trigger), [UnitSpecialOffensiveEffectTrigger](/advanced/events-and-quests/triggers-unit/unit-special-offensive-effect-trigger), [UnitStatChangedTrigger](/advanced/events-and-quests/triggers-unit/unit-stat-changed-trigger), [UnitTargetChangedTrigger](/advanced/events-and-quests/triggers-unit/unit-target-changed-trigger)

Base class for triggers about something that happens to a unit: a player, an NPC or a pet. Its setting `who` says which ones count: the player, this one, this type, anyone. A trigger of your own only says which signals of the unit it listens to, and what counts:

## Description

```gdscript
@tool
class_name UnitLandedTrigger extends UnitEventTrigger
 
func get_display_name() -> String:
    return "Unit Landed"
 
func get_function_description() -> String:
    return "Trigger when %s lands" % who_placeholder()
 
func listens_to() -> Dictionary[StringName, Callable]:
    return {&"landed": _heard_landed}
 
func _heard_landed(fall_height: float, unit: Entity) -> void:
    tell(unit, {"fall_height": fall_height})
```

"The player" and "this one" are listened to directly. "This type" and "anyone" are heard through WorldEvents.listen_to_units: one connection for the trigger, however many units there are, and units that come later are heard too.

## Properties

| | | |
|---|---|---|
| `Who` | [who](#prop-who) | `Who.PLAYER` |
| `int` | [entity_unique_id](#prop-entity-unique-id) | `0` |
| `int` | [entity_id](#prop-entity-id) | `0` |

## Variables

| | | |
|---|---|---|
| `Entity` | [target_entity](#var-target-entity) | `null` |
| `String` | [display_name](#var-display-name) | `""` |

## Methods

| | |
|---|---|
| `Dictionary[StringName, Callable]` | [listens_to](#method-listens-to)() |
| `bool` | [holds](#method-holds)( `_event_data: Dictionary` ) |
| `void` | [tell](#method-tell)( `unit: Entity, event_data: Dictionary = {}` ) |
| `String` | [who_placeholder](#method-who-placeholder)() |
| `String` | [who_text](#method-who-text)() |
| `bool` | [means](#method-means)( `unit: Variant` ) |
| `bool` | [compares](#method-compares)( `value: float, logic: Condition.CheckLogic, wanted: float` ) *static* |
| `void` | [setup](#method-setup)() |
| `void` | [cleanup](#method-cleanup)() |
| `void` | [listen_to](#method-listen-to)( `unit: Entity` ) |
| `void` | [stop_listening_to](#method-stop-listening-to)( `unit: Entity` ) |
| `void` | [listen_to_all](#method-listen-to-all)() |
| `void` | [stop_listening_to_all](#method-stop-listening-to-all)() |
| `void` | [setup_player_connection](#method-setup-player-connection)( `player: Player` ) |
| `void` | [cleanup_player_connection](#method-cleanup-player-connection)( `player: Player` ) |
| `bool` | [is_triggered](#method-is-triggered)( `event_data: Dictionary` ) |
| `void` | [keep_old_form](#method-keep-old-form)( `fixed_who: Who, settings: Array[StringName] = []` ) |
| `bool` | [is_old_form](#method-is-old-form)() |
| `EventTrigger` | [in_new_form](#method-in-new-form)() |

## Enumerations

### enum Who {#enum-who}

Whom the trigger is about

- **PLAYER** = `0` - A player of the party: which one is player_target
- **THIS_ONE** = `1` - One NPC that was placed in a world (entity_unique_id)
- **THIS_TYPE** = `2` - Every NPC of one definition (entity_id), also one that spawns later
- **ANYONE** = `3` - Every unit there is: NPCs, pets and the players of the party

## Constants

- `Array[String]` **REPLACED_METHODS** = `["find_target_entity", "connect_signals", "update_entity_name", "_on_entity_r...` - Methods of the triggers that existed once for the player and once for an entity (until 2026-12-24). A developer's trigger that brings its own one of these is told once that it is not called any more

## Property descriptions

### Who who = Who.PLAYER {#prop-who}

Whom the trigger is about

### int entity_unique_id = 0 {#prop-entity-unique-id}

The one it is about (This One): the unique ID of an NPC in a world

### int entity_id = 0 {#prop-entity-id}

The NPCs it is about (This Type): the ID of their definition

## Variable descriptions

### Entity target_entity = null {#var-target-entity}

The unit it listens to now (This One)

### String display_name = "" {#var-display-name}

The name of the unit or the type (This One, This Type), once it is known

## Method descriptions

### Dictionary[StringName, Callable] listens_to() {#method-listens-to}

Override: the signals of the unit this listens to, each with what hears it. The callable gets the values of the signal and then the unit

### bool holds( _event_data: Dictionary ) {#method-holds}

Override: does the data hold what this trigger waits for (the right ability, enough damage)? Whom it is about is asked already

### void tell( unit: Entity, event_data: Dictionary = &#123;&#125; ) {#method-tell}

Tells that it happened. Adds who it happened to: "entity" always, "player" when it is one, and "entity_id" (This One: the unique ID, This Type: the ID of the type)

### String who_placeholder() {#method-who-placeholder}

Whom it is about, for get_function_description: the setting, and the one that goes with it

### String who_text() {#method-who-text}

Whom it is about, for the line of a quest objective

### bool means( unit: Variant ) {#method-means}

Is this unit one of those the trigger is about?

### bool compares( value: float, logic: Condition.CheckLogic, wanted: float ) {#method-compares}

Is a value what a setting asks for (at least 50, exactly 3)?

### void setup() {#method-setup}

Listens to whom the trigger is about

### void cleanup() {#method-cleanup}

Stops listening

### void listen_to( unit: Entity ) {#method-listen-to}

Starts to listen to one unit

### void stop_listening_to( unit: Entity ) {#method-stop-listening-to}

Stops listening to one unit

### void listen_to_all() {#method-listen-to-all}

Starts to listen to every unit (This Type and Anyone)

### void stop_listening_to_all() {#method-stop-listening-to-all}

Stops listening to every unit

### void setup_player_connection( player: Player ) {#method-setup-player-connection}

(PlayerEventTrigger: it follows the party)

### void cleanup_player_connection( player: Player ) {#method-cleanup-player-connection}

Stops listening to a player

### bool is_triggered( event_data: Dictionary ) {#method-is-triggered}

Is the data about whom this trigger means, and what it waits for?

### void keep_old_form( fixed_who: Who, settings: Array[StringName] = [] ) {#method-keep-old-form}

For the classes that existed once for the player and once for an entity: they are still there for the files and the code that name them. Whom they are about is fixed, and so are the settings of the new class that they give their old names to

### bool is_old_form() {#method-is-old-form}

Is this one of the old classes itself (not a developer's trigger that extends one)?

### EventTrigger in_new_form() {#method-in-new-form}

The same trigger in the class that replaced it. The event editors use it when they open an event or a quest: saving it writes the new class

