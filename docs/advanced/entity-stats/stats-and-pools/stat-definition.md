<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# StatDefinition

**Inherits:** [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

The definition of one stat (Strength, Armor, Haste): its name, color and icon, whole numbers or decimals, the default value and the limits, whether it can be on items, and the effects it has on other stats and pools. (How stats grow with the level is the entity's: see GrowthProfile.) Made in Entity Stats &gt; Stats. Every entity has one instance of every stat definition.

## Properties

| | | |
|---|---|---|
| `Color` | [color](#prop-color) | `Color.WHITE` |
| `float` | [default_value](#prop-default-value) | `0.0` |
| `float` | [min_value](#prop-min-value) | `0.0` |
| `float` | [max_value](#prop-max-value) | `-1.0` |
| `ValueType` | [value_type](#prop-value-type) | `ValueType.FLOAT` |
| `int` | [decimal_places](#prop-decimal-places) | `1  # Only used for FLOAT, and only for display (the value...` |
| `String` | [display_suffix](#prop-display-suffix) | `""  # "", "%", "sec", "pts", etc.` |
| `bool` | [allow_negative_values](#prop-allow-negative-values) | `false` |
| `bool` | [stored_as_fraction](#prop-stored-as-fraction) | `false` |
| `Array[int]` | [groups](#prop-groups) | `[]` |
| `bool` | [on_items](#prop-on-items) | `false` |
| `float` | [budget_cost](#prop-budget-cost) | `1.0` |
| `Array[StatEffect]` | [stat_effects](#prop-stat-effects) | `[]  # Composable effects` |

## Methods

| | |
|---|---|
| `bool` | [is_virtual](#method-is-virtual)() |
| `bool` | [is_item_stat](#method-is-item-stat)( `stat: Resource` ) *static* |
| `bool` | [is_in_group](#method-is-in-group)( `group_id: int` ) |
| `String` | [format_display_value](#method-format-display-value)( `raw_value: float` ) |
| `String` | [format_percent](#method-format-percent)( `percent: float, decimals: int` ) *static* |
| `String` | [get_display_suffix](#method-get-display-suffix)() |
| `bool` | [is_fraction](#method-is-fraction)() |
| `float` | [get_display_scale](#method-get-display-scale)() |
| `float` | [get_value_step](#method-get-value-step)() |
| `float` | [snap_value](#method-snap-value)( `raw_value: float` ) |
| `float` | [validate_and_format_value](#method-validate-and-format-value)( `raw_value: float` ) |
| `String` | [get_value_type_description](#method-get-value-type-description)() |
| `bool` | [is_percentage_display](#method-is-percentage-display)() |
| `float` | [calculate_final_value](#method-calculate-final-value)( `instance_data: Dictionary` ) |
| `StatInstance` | [create_instance](#method-create-instance)( `initial_base: float = -1.0` ) |
| `String` | [format_tooltip](#method-format-tooltip)( `instance_data: Dictionary` ) |

## Enumerations

### enum ValueType {#enum-valuetype}

The options of value type: integer, float.

- **INTEGER** = `0`

## Constants

- `int` **VIRTUAL_ID_BASE** = `500000000` - The ids from here up belong to the hidden stats that carry the effects of proficiencies (ProficiencyDefinition.get_virtual_stat)

## Property descriptions

### Color color = Color.WHITE {#prop-color}

The color that stands for this in the interface

*Value Settings*

### float default_value = 0.0 {#prop-default-value}

The base value of the stat when an entity is created

### float min_value = 0.0 {#prop-min-value}

The value cannot go below this

### float max_value = -1.0 {#prop-max-value}

The value cannot go above this (-1 = no limit)

*Value Display*

### ValueType value_type = ValueType.FLOAT {#prop-value-type}

Whole numbers (INTEGER) or decimals (FLOAT)

### int decimal_places = 1  # Only used for FLOAT, and only for display (the value it {#prop-decimal-places}

How many decimals are shown, 0 to 3. Only for FLOAT, and only for display (the value itself keeps 4 decimals)

### String display_suffix = ""  # "", "%", "sec", "pts", etc. {#prop-display-suffix}

Text shown after the value: "", "%", "sec", "pts" ...

### bool allow_negative_values = false {#prop-allow-negative-values}

Can the value be negative (debuffs, penalties)?

### bool stored_as_fraction = false {#prop-stored-as-fraction}

A chance stat (Critical Strike Chance, Parry, Block, Multistrike): the value is stored 0 to 1 like every chance of the toolkit and shown as a percent (0.05 shows "5%"). Its default, limits, item bonuses, affix caps, base values and growth are 0 to 1 too, and its budget cost is per 1 %. Off: the value is points, shown as they are ("%" after points is only a word: Movement Speed Bonus 10 shows "10%")

*Stat Groups*

### Array[int] groups = [] {#prop-groups}

The stat groups this stat is in (StatGroupDefinition ids: Primary, Offensive, Defensive ...). Effects can target a whole group, and the character sheet and tooltips list the stat under the heading of its first group. A group that hides its stats (Hidden) keeps the stat off the sheet and out of tooltips

*Items*

### bool on_items = false {#prop-on-items}

Can this stat be put on items (equipment bonuses and affixes)? Only the stats that can be are offered in the item editors, so the list stays short

### float budget_cost = 1.0 {#prop-budget-cost}

What one point of this stat costs in the budget of a generated item (see ItemBudget). 1 = a point of this stat costs as much as a point of Strength, 2 = it costs double, so an item can hold half as many points of it. Only used for items that are generated or scale with their item level

*Stat Effects*

### Array[StatEffect] stat_effects = []  # Composable effects {#prop-stat-effects}

What the stat does: each effect turns the points of the stat into something (another stat, pool capacity, a damage change, a crit chance, leech ...)

## Method descriptions

### bool is_virtual() {#method-is-virtual}

Is this the hidden stat of a proficiency?

### bool is_item_stat( stat: Resource ) {#method-is-item-stat}

Can this stat be on items? (for the pickers of the item editors: `only` of StatPropertyFields.add_database_picker)

### bool is_in_group( group_id: int ) {#method-is-in-group}

Is the stat in this stat group?

### String format_display_value( raw_value: float ) {#method-format-display-value}

Format a raw float value according to this stat's display settings. A stat stored 0 to 1 shows value x 100 with the decimals it needs, up to its decimal places (0.05 -&gt; "5%", 0.055 -&gt; "5.5%"); an INTEGER one shows whole percents. Any other number too: 6 m/s, 6.5 m/s, never 6.0

### String format_percent( percent: float, decimals: int ) {#method-format-percent}

A number with at most `decimals` decimals and no trailing zeros: 5 -&gt; "5", 5.5 -&gt; "5.5", 5.25 at 1 decimal -&gt; "5.3"

### String get_display_suffix() {#method-get-display-suffix}

The text after the value: the suffix, or "%" for a stat stored 0 to 1 without one

### bool is_fraction() {#method-is-fraction}

Is the value stored 0 to 1 and shown as a percent (a chance stat)?

### float get_display_scale() {#method-get-display-scale}

The factor between the stored value and the number a player reads: 100 for a stat stored 0 to 1, else 1

### float get_value_step() {#method-get-value-step}

The smallest step of the value in its own units: 1 (or 0.01 = 1 % stored 0 to 1) for INTEGER, the decimal places of the shown number for FLOAT (0.1 for 1 decimal; 0.001 = 0.1 % stored 0 to 1). Rolled item values snap to it

### float snap_value( raw_value: float ) {#method-snap-value}

A value snapped to the step of the stat (see get_value_step), without float noise: 0.0537 of a 1-decimal chance stat is 0.054 (rounded, then divided by a power of ten, so the result is the closest float to the decimal)

### float validate_and_format_value( raw_value: float ) {#method-validate-and-format-value}

Apply value type constraints and formatting to a raw value

### String get_value_type_description() {#method-get-value-type-description}

Get human-readable description of the value type

### bool is_percentage_display() {#method-is-percentage-display}

Check if this stat displays as a percentage: its suffix is "%", or it is stored 0 to 1 (see is_fraction: only those are shown x 100)

### float calculate_final_value( instance_data: Dictionary ) {#method-calculate-final-value}

Calculate final stat value from instance data

### StatInstance create_instance( initial_base: float = -1.0 ) {#method-create-instance}

Makes the instance of the stat for an entity (with a starting base value, or the default).

### String format_tooltip( instance_data: Dictionary ) {#method-format-tooltip}

Format a tooltip string for this stat with breakdown information

