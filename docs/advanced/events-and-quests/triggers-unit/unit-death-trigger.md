<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UnitDeathTrigger

**Inherits:** [UnitEventTrigger](/advanced/events-and-quests/bases/unit-event-trigger) < [PlayerEventTrigger](/advanced/events-and-quests/bases/player-event-trigger) < [EventTrigger](/advanced/events-and-quests/bases/event-trigger) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [EntityDeathTypeTrigger](/advanced/events-and-quests/triggers-entity/entity-death-type-trigger), [EntityDeathUniqueTrigger](/advanced/events-and-quests/triggers-entity/entity-death-unique-trigger), [PlayerDeathTrigger](/advanced/events-and-quests/triggers-player/player-death-trigger)

Triggers when a unit dies, or a number of them (kill 5 wolves). Whom it is about: `who` (UnitEventTrigger)

## Properties

| | | |
|---|---|---|
| `int` | [amount_required](#prop-amount-required) | `1` |

## Variables

| | | |
|---|---|---|
| `int` | [current_amount](#var-current-amount) | `0` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |
| `Dictionary[StringName, Callable]` | [listens_to](#method-listens-to)() |
| `void` | [add_death](#method-add-death)( `unit: Entity, killer: Variant = null` ) |
| `bool` | [holds](#method-holds)( `event_data: Dictionary` ) |
| `void` | [setup](#method-setup)() |
| `void` | [cleanup](#method-cleanup)() |
| `void` | [reset](#method-reset)() |
| `Variant` | [save_progress](#method-save-progress)() |
| `void` | [load_progress](#method-load-progress)( `saved: Variant` ) |
| `void` | [set_progress](#method-set-progress)( `amount: int` ) |
| `String` | [generate_objective_description](#method-generate-objective-description)() |
| `bool` | [concerns_target](#method-concerns-target)( `target: Variant` ) |

## Property descriptions

### int amount_required = 1 {#prop-amount-required}

How many deaths it takes, of all of them together

## Variable descriptions

### int current_amount = 0 {#var-current-amount}

How many died so far

## Method descriptions

### String get_display_name() {#method-get-display-name}

The name of the trigger in the editor

### String get_function_description() {#method-get-function-description}

The sentence the editor shows, with &#123;placeholders&#125; for the values

### Dictionary[StringName, Callable] listens_to() {#method-listens-to}

The signal of the unit it listens to

### void add_death( unit: Entity, killer: Variant = null ) {#method-add-death}

Counts a death. Each one is told; the last of the number "completes" it

### bool holds( event_data: Dictionary ) {#method-holds}

Only the last death of the number counts for an event

### void setup() {#method-setup}

Listens, and marks on the map the ones to look for

### void cleanup() {#method-cleanup}

Stops listening, and takes the marks away

### void reset() {#method-reset}

The count starts again (the objective or event that owns this trigger starts over)

### Variant save_progress() {#method-save-progress}

The count for a save

### void load_progress( saved: Variant ) {#method-load-progress}

The count from a save

### void set_progress( amount: int ) {#method-set-progress}

Sets the count

### String generate_objective_description() {#method-generate-objective-description}

The line of a quest objective ("Defeat 5 wolves")

### bool concerns_target( target: Variant ) {#method-concerns-target}

Is this one to be killed for it?

