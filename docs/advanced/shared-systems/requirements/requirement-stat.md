<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# RequirementStat

**Inherits:** [Requirement](/advanced/shared-systems/requirements/requirement) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Requires entity to have a minimum value in a specific stat

## Properties

| | | |
|---|---|---|
| `int` | [stat_id](#prop-stat-id) | `0` |
| `float` | [minimum_value](#prop-minimum-value) | `0.0` |
| `bool` | [check_base_stat](#prop-check-base-stat) | `false` |

## Methods

| | |
|---|---|
| `bool` | [check](#method-check)( `entity: Entity` ) |
| `bool` | [check_in_context](#method-check-in-context)( `entity: Entity, context: Dictionary` ) |
| `String` | [get_failure_message_in_context](#method-get-failure-message-in-context)( `entity: Entity, context: Dictionary` ) |
| `Array[String]` | [get_watched_changes](#method-get-watched-changes)() |
| `String` | [get_failure_message](#method-get-failure-message)( `entity: Entity` ) |
| `String` | [get_summary](#method-get-summary)() |
| `Array[Dictionary]` | [validate](#method-validate)() |
| `void` | [connect_to_entity_signals](#method-connect-to-entity-signals)( `entity: Entity` ) |
| `void` | [disconnect_from_entity_signals](#method-disconnect-from-entity-signals)( `entity: Entity` ) |

## Constants

- `String` **OWN_STATS_KEY** = `"own_stats"` - The key of a context that holds what the item the requirement guards adds to the stats itself: &#123;stat_id: &#123;"bonus": float, "multiplier": float&#125;&#125; (EquipmentInventoryComponent.get_own_stat_contributions). That share is left out, so an item never meets its own requirement with what it gives

## Property descriptions

### int stat_id = 0 {#prop-stat-id}

Name of the stat to check (e.g., "strength", "intelligence")

### float minimum_value = 0.0 {#prop-minimum-value}

Minimum stat value required

### bool check_base_stat = false {#prop-check-base-stat}

If true, check base stat; if false, check modified stat

## Method descriptions

### bool check( entity: Entity ) {#method-check}

Does the entity meet the requirement?

### bool check_in_context( entity: Entity, context: Dictionary ) {#method-check-in-context}

The same check without what the guarded item adds to the stat itself (OWN_STATS_KEY in the context)

### String get_failure_message_in_context( entity: Entity, context: Dictionary ) {#method-get-failure-message-in-context}

The reason shown, with the value the check used

### Array[String] get_watched_changes() {#method-get-watched-changes}

One stat changes it

### String get_failure_message( entity: Entity ) {#method-get-failure-message}

The reason shown when the entity does not meet the requirement.

### String get_summary() {#method-get-summary}

A short text about the requirement and its settings.

### Array[Dictionary] validate() {#method-validate}

No stat chosen means the requirement asks nothing

### void connect_to_entity_signals( entity: Entity ) {#method-connect-to-entity-signals}

Connect to entity stat change signals

### void disconnect_from_entity_signals( entity: Entity ) {#method-disconnect-from-entity-signals}

Disconnect from entity stat change signals

