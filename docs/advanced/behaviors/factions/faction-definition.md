<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# FactionDefinition

**Inherits:** [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Enhanced faction definition with reputation levels and relationships

## Properties

| | | |
|---|---|---|
| `Color` | [faction_color](#prop-faction-color) | `Color.WHITE` |
| `Array[ReputationLevel]` | [reputation_levels](#prop-reputation-levels) | `[]` |
| `Dictionary` | [faction_relationships](#prop-faction-relationships) | `{}` |
| `bool` | [is_builtin](#prop-is-builtin) | `false` |
| `Array[int]` | [skill_trees](#prop-skill-trees) | `[]` |
| `bool` | [show_in_reputation_window](#prop-show-in-reputation-window) | `true` |

## Variables

| | | |
|---|---|---|
| `int` | [player_faction_id](#var-player-faction-id) | `Database.ID_PLAYER_FACTION` |
| `Dictionary` | [runtime_reputation](#var-runtime-reputation) | `{}` |

## Methods

| | |
|---|---|
| `bool` | [add_reputation](#method-add-reputation)( `other_faction_id: int, amount: int` ) |
| `bool` | [set_reputation](#method-set-reputation)( `other_faction_id: int, amount: int` ) |
| `int` | [get_reputation](#method-get-reputation)( `other_faction_id: int` ) |
| `ReputationLevel` | [get_standing_level](#method-get-standing-level)( `other_faction_id: int` ) |
| `String` | [get_standing_name](#method-get-standing-name)( `other_faction_id: int` ) |
| `Array[ReputationLevel]` | [levels_with](#method-levels-with)( `other_faction_id: int` ) |
| `Array[ReputationLevel]` | [levels_of](#method-levels-of)( `faction_id: int` ) *static* |
| `ReputationLevel` | [level_for_value](#method-level-for-value)( `levels: Array[ReputationLevel], reputation: int` ) *static* |
| `ReputationLevel` | [level_named](#method-level-named)( `levels: Array[ReputationLevel], level_name: String` ) *static* |
| `void` | [add_reputation_level](#method-add-reputation-level)( `level: ReputationLevel` ) |
| `bool` | [remove_reputation_level](#method-remove-reputation-level)( `level_name: String` ) |
| `Array[String]` | [get_reputation_level_names](#method-get-reputation-level-names)() |
| `ReputationLevel` | [get_highest_reputation_level](#method-get-highest-reputation-level)() |
| `ReputationLevel` | [get_lowest_reputation_level](#method-get-lowest-reputation-level)() |
| `void` | [set_relationship_with_faction](#method-set-relationship-with-faction)( `other_faction_id: int, standing_name: String` ) |
| `String` | [get_relationship_with_faction](#method-get-relationship-with-faction)( `other_faction_id: int` ) |
| `bool` | [remove_relationship_with_faction](#method-remove-relationship-with-faction)( `other_faction_id: int` ) |
| `bool` | [is_hostile_to](#method-is-hostile-to)( `other_faction_id: int` ) |
| `bool` | [is_friendly_to](#method-is-friendly-to)( `other_faction_id: int` ) |
| `bool` | [is_neutral_to](#method-is-neutral-to)( `other_faction_id: int` ) |
| `bool` | [can_target_as_enemy](#method-can-target-as-enemy)( `other_faction_id: int` ) |
| `void` | [clear_runtime_reputation](#method-clear-runtime-reputation)() |
| `void` | [set_runtime_reputation](#method-set-runtime-reputation)( `reputation_data: Dictionary` ) |
| `Dictionary` | [get_runtime_reputation](#method-get-runtime-reputation)() |
| `int` | [get_id](#method-get-id)() |

## Signals

### standing_changed( other_faction_id: int, old_standing: String, new_standing: String ) {#signal-standing-changed}

Emitted when this faction's standing with another faction changes

### reputation_changed( other_faction_id: int, old_reputation: int, new_reputation: int ) {#signal-reputation-changed}

Emitted on every change of this faction's reputation with another faction, also within one standing (a requirement may ask for a number)

## Property descriptions

### Color faction_color = Color.WHITE {#prop-faction-color}

Primary color associated with this faction

### Array[ReputationLevel] reputation_levels = [] {#prop-reputation-levels}

The levels that name a standing with this faction and say whether it is hostile or friendly (sorted by min_reputation). Empty: those of the player's faction

### Dictionary faction_relationships =  {#prop-faction-relationships}

Predefined relationships with other factions (faction_id -&gt; standing_name like "Hostile", "Friendly")

### bool is_builtin = false {#prop-is-builtin}

Whether this faction is a built-in system faction

### Array[int] skill_trees = [] {#prop-skill-trees}

Skill trees of this faction (ids of the skill_tree type). They open once the party has met the faction (it has a standing with it) and spend the points of the faction pools (SkillPointPool.scope)

### bool show_in_reputation_window = true {#prop-show-in-reputation-window}

The reputation window of the player lists this faction once the party has met it. Off: it is never listed there (a hidden faction)

## Variable descriptions

### int player_faction_id = Database.ID_PLAYER_FACTION {#var-player-faction-id}

The player's faction (the faction manager keeps it): a standing between the player and a faction is named by the levels of that faction, from both sides

### Dictionary runtime_reputation =  {#var-runtime-reputation}

Runtime reputation values with other factions (faction_id -&gt; reputation_value)

## Method descriptions

### bool add_reputation( other_faction_id: int, amount: int ) {#method-add-reputation}

Add reputation with another faction

### bool set_reputation( other_faction_id: int, amount: int ) {#method-set-reputation}

Set reputation with another faction

### int get_reputation( other_faction_id: int ) {#method-get-reputation}

Get reputation with another faction

### ReputationLevel get_standing_level( other_faction_id: int ) {#method-get-standing-level}

Get current standing level with another faction

### String get_standing_name( other_faction_id: int ) {#method-get-standing-name}

Get standing name with another faction

### Array[ReputationLevel] levels_with( other_faction_id: int ) {#method-levels-with}

THE RULE of whose levels name a standing: those of the faction it is with; when that one has none, those of the player's faction. A standing between the player and a faction is with that faction, whichever of the two asks. Every place that turns a reputation into a level, or the name of a level into a reputation, asks here (or levels_of, when only the faction that is meant is known)

### Array[ReputationLevel] levels_of( faction_id: int ) {#method-levels-of}

The levels that name a standing with this faction: its own, else those of the player's faction

### ReputationLevel level_for_value( levels: Array[ReputationLevel], reputation: int ) {#method-level-for-value}

The level of these that a reputation has reached (null below the lowest)

### ReputationLevel level_named( levels: Array[ReputationLevel], level_name: String ) {#method-level-named}

The level of these with this name (upper and lower case alike), or null

### void add_reputation_level( level: ReputationLevel ) {#method-add-reputation-level}

Add a new reputation level (maintains sorting)

### bool remove_reputation_level( level_name: String ) {#method-remove-reputation-level}

Remove reputation level by name

### Array[String] get_reputation_level_names() {#method-get-reputation-level-names}

Get all reputation level names

### ReputationLevel get_highest_reputation_level() {#method-get-highest-reputation-level}

Get the highest reputation level

### ReputationLevel get_lowest_reputation_level() {#method-get-lowest-reputation-level}

Get the lowest reputation level

### void set_relationship_with_faction( other_faction_id: int, standing_name: String ) {#method-set-relationship-with-faction}

Set relationship with another faction

### String get_relationship_with_faction( other_faction_id: int ) {#method-get-relationship-with-faction}

Get relationship with another faction

### bool remove_relationship_with_faction( other_faction_id: int ) {#method-remove-relationship-with-faction}

Remove relationship with another faction

### bool is_hostile_to( other_faction_id: int ) {#method-is-hostile-to}

Check if this faction is hostile to another faction

### bool is_friendly_to( other_faction_id: int ) {#method-is-friendly-to}

Check if this faction is friendly to another faction

### bool is_neutral_to( other_faction_id: int ) {#method-is-neutral-to}

Check if this faction is neutral to another faction

### bool can_target_as_enemy( other_faction_id: int ) {#method-can-target-as-enemy}

Check if this faction can target another as an enemy

### void clear_runtime_reputation() {#method-clear-runtime-reputation}

Clear runtime reputation (for new game)

### void set_runtime_reputation( reputation_data: Dictionary ) {#method-set-runtime-reputation}

Initialize runtime reputation from save data

### Dictionary get_runtime_reputation() {#method-get-runtime-reputation}

Get runtime reputation for saving

### int get_id() {#method-get-id}

Get ID from filename or use faction_id

