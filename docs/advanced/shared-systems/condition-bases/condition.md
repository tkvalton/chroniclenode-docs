<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# Condition

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [ChestContainsItemCondition](/advanced/shared-systems/general-conditions/chest-contains-item-condition), [DoorStateCondition](/advanced/shared-systems/general-conditions/door-state-condition), [EncounterCondition](/advanced/shared-systems/condition-bases/encounter-condition), [EntityCondition](/advanced/shared-systems/condition-bases/entity-condition), [EventActiveEntityCondition](/advanced/shared-systems/general-conditions/event-active-entity-condition), [EventCompletedEntityCondition](/advanced/shared-systems/general-conditions/event-completed-entity-condition), [GameTimeCondition](/advanced/shared-systems/general-conditions/game-time-condition), [GlobalVariableCondition](/advanced/shared-systems/general-conditions/global-variable-condition), [GroundWeatherCondition](/advanced/shared-systems/general-conditions/ground-weather-condition), [InteractableHealthCondition](/advanced/shared-systems/general-conditions/interactable-health-condition), [LocalVariableBoolCondition](/advanced/shared-systems/event-conditions/local-variable-bool-condition), [LocalVariableFloatCondition](/advanced/shared-systems/event-conditions/local-variable-float-condition), [LocalVariableIntCondition](/advanced/shared-systems/event-conditions/local-variable-int-condition), [LocalVariableStringCondition](/advanced/shared-systems/event-conditions/local-variable-string-condition), [MapDiscoveredCondition](/advanced/shared-systems/general-conditions/map-discovered-condition), [OrCondition](/advanced/shared-systems/general-conditions/or-condition), [PartyIncludesClassCondition](/advanced/shared-systems/general-conditions/party-includes-class-condition), [PartySizeCondition](/advanced/shared-systems/general-conditions/party-size-condition), [PlayerInZoneCondition](/advanced/shared-systems/general-conditions/player-in-zone-condition), [PlayerTriggerAreaPresenceCondition](/advanced/shared-systems/general-conditions/player-trigger-area-presence-condition), [ShelteredCondition](/advanced/shared-systems/general-conditions/sheltered-condition), [SpawnerActiveCondition](/advanced/shared-systems/spawner-conditions/spawner-active-condition), [SpawnerAliveCountCondition](/advanced/shared-systems/spawner-conditions/spawner-alive-count-condition), [TimeScaleCondition](/advanced/shared-systems/general-conditions/time-scale-condition), [TravelCondition](/advanced/shared-systems/general-conditions/travel-condition), [TriggerAreaPresenceCondition](/advanced/shared-systems/general-conditions/trigger-area-presence-condition)

Base class for all conditions that evaluate game state. Conditions return true or false based on current game state and optional arguments.

## Variables

| | | |
|---|---|---|
| `Callable` | [id_names](#var-id-names) |  |
| `GameHost.SystemHub` | [system_hub](#var-system-hub) |  |

## Methods

| | |
|---|---|
| `void` | [set_system_hub](#method-set-system-hub)( `p_system_hub: GameHost.SystemHub` ) |
| `bool` | [evaluate](#method-evaluate)( `argument: Variant = null` ) |
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_description](#method-get-description)() |
| `String` | [get_function_description](#method-get-function-description)() |
| `bool` | [is_valid](#method-is-valid)() |
| `String` | [get_expected_argument_type](#method-get-expected-argument-type)() |

## Enumerations

### enum CheckLogic {#enum-checklogic}

The options of check logic: equal, greater, less, greater equal, less equal, not equal, contains, not contains.

- **EQUAL** = `0`
- **GREATER** = `1`
- **LESS** = `2`
- **GREATER_EQUAL** = `3`
- **LESS_EQUAL** = `4`
- **NOT_EQUAL** = `5`
- **CONTAINS** = `6`
- **NOT_CONTAINS** = `7`

## Variable descriptions

### Callable id_names {#var-id-names}

What the editor calls the thing an id of a condition means: Callable(property_name, value) -&gt; String. A running game has none and says the number

### GameHost.SystemHub system_hub {#var-system-hub}

GameHost access for condition flexability

## Method descriptions

### void set_system_hub( p_system_hub: GameHost.SystemHub ) {#method-set-system-hub}

Gives the condition the hub of the game systems.

### bool evaluate( argument: Variant = null ) {#method-evaluate}

Evaluate this condition with an optional argument Override this in subclasses to implement specific logic @param argument: Optional data needed for evaluation (Entity, Encounter, etc.) @return: true if condition is met, false otherwise

### String get_display_name() {#method-get-display-name}

What the lists of an event call this condition. A script may give itself another name

### String get_description() {#method-get-description}

Get a human-readable description of this condition (for editor/debugging) Override in subclasses to provide meaningful descriptions

### String get_function_description() {#method-get-function-description}

Get function description with placeholders for EventTypeSelectionDialog inline editing Override in subclasses to provide template with &#123;parameter_name&#125; placeholders Falls back to get_description() if not overridden

### bool is_valid() {#method-is-valid}

Validate that this condition is properly configured Override in subclasses to check required fields

### String get_expected_argument_type() {#method-get-expected-argument-type}

Get the expected argument type for this condition (for editor hints) Override in subclasses to specify what argument type is expected

