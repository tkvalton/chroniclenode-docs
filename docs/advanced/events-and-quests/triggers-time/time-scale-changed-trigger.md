<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TimeScaleChangedTrigger

**Inherits:** [EventTrigger](/advanced/events-and-quests/bases/event-trigger) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Triggers when a request of the global time scale starts or ends: the Time Scale event action, the Time Scale effect, a hit-stop of the whole world, a window that slows time, the pause. See docs/systems/time-scale-plan.md, 5.3.

## Description

When: when a request starts, when it ends, or either.

Key: empty = any request. Otherwise the key of one, such as the Key of a Time Scale event action ("bossfight" matches the action's request "event:bossfight", and an action with no Key is "story"). A request's whole key works too ("hitstop", "menu").

Kind: which kind of request counts. Hit-stops start and end very often in a fight (every critical strike, every kill), so the default, Any but hit-stops, leaves them out. A hit-stop of Only the fighters or Only the look makes no request of the time scale, so it never fires this trigger.

The event data: "key" (the request's key), "kind" (TimeScale.Kind), "kind_name", "started" (true when it started, false when it ended) and "scale" (the time scale of the whole game after the change). Nothing fires while a save is loading (a load ends every request at once).

## Properties

| | | |
|---|---|---|
| `When` | [when](#prop-when) | `When.STARTED` |
| `String` | [key](#prop-key) | `""` |
| `KindFilter` | [kind](#prop-kind) | `KindFilter.ANY_BUT_HIT_STOPS` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |
| `void` | [setup](#method-setup)() |
| `void` | [cleanup](#method-cleanup)() |
| `bool` | [is_listening](#method-is-listening)() |
| `bool` | [is_triggered](#method-is-triggered)( `event_data: Dictionary` ) |
| `bool` | [matches_key](#method-matches-key)( `request_key: String` ) |
| `bool` | [matches_kind](#method-matches-kind)( `request_kind: int` ) |
| `String` | [generate_objective_description](#method-generate-objective-description)() |

## Enumerations

### enum When {#enum-when}

When the trigger fires: a request starts, ends, or either

- **STARTED** = `0`
- **ENDED** = `1`
- **EITHER** = `2`

### enum KindFilter {#enum-kindfilter}

Which requests count (TimeScale.Kind). Any but hit-stops is the default: hit-stops start and end very often in a fight

- **ANY_BUT_HIT_STOPS** = `0`
- **ANY** = `1`
- **STORY** = `2`
- **GAMEPLAY** = `3`
- **HIT_STOP** = `4`
- **INTERFACE** = `5`
- **PAUSE** = `6`

## Property descriptions

### When when = When.STARTED {#prop-when}

When the trigger fires: a request of the time scale starts, ends, or either

### String key = "" {#prop-key}

The key of the request, such as the Key of a Time Scale event action. Empty = any request

### KindFilter kind = KindFilter.ANY_BUT_HIT_STOPS {#prop-kind}

Which kind of request counts. Hit-stops start and end very often in a fight: the default, Any but hit-stops, leaves them out

## Method descriptions

### String get_display_name() {#method-get-display-name}

Return the display name for this trigger

### String get_function_description() {#method-get-function-description}

Return the function description with parameter placeholders

### void setup() {#method-setup}

Starts listening: connects the signals the trigger waits for

### void cleanup() {#method-cleanup}

Stops listening: disconnects the signals of the trigger

### bool is_listening() {#method-is-listening}

Is it listening now (a test asks)?

### bool is_triggered( event_data: Dictionary ) {#method-is-triggered}

Does this event data satisfy the trigger? Its When, Key and Kind

### bool matches_key( request_key: String ) {#method-matches-key}

Is this the key the trigger waits for? Empty = any; else the request's whole key, or the Key of a Time Scale event action

### bool matches_kind( request_kind: int ) {#method-matches-kind}

Does a kind of request (TimeScale.Kind) count?

### String generate_objective_description() {#method-generate-objective-description}

Generate quest objective description

