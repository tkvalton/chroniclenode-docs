<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PropertySelectorRegistry

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Utility class for mapping property names to database/selector types Single source of truth for property name → database mappings Used by editors, dialogs, and dynamic UI generation systems

## Methods

| | |
|---|---|
| `void` | [register_part](#method-register-part)( `setting: String, needs: Array, source: Callable` ) *static* |
| `Array` | [part_needs](#method-part-needs)( `setting: String` ) *static* |
| `bool` | [is_part](#method-is-part)( `setting: String, settings: Variant` ) *static* |
| `Dictionary` | [list_part](#method-list-part)( `setting: String, values: Dictionary` ) *static* |
| `String` | [describe_part](#method-describe-part)( `setting: String, id: Variant, settings: Variant` ) *static* |
| `String` | [event_selector](#method-event-selector)( `property_name: String` ) *static* |
| `String` | [describe_definition](#method-describe-definition)( `database: String, id: Variant` ) *static* |
| `String` | [get_database_for_property](#method-get-database-for-property)( `property_name: String` ) *static* |
| `bool` | [has_database_mapping](#method-has-database-mapping)( `property_name: String` ) *static* |
| `Array[String]` | [get_properties_for_database](#method-get-properties-for-database)( `database_name: String` ) *static* |
| `bool` | [is_unique_id_type](#method-is-unique-id-type)( `database_name: String` ) *static* |
| `String` | [get_database_display_name](#method-get-database-display-name)( `database_name: String` ) *static* |
| `String` | [format_property_value](#method-format-property-value)( `property_name: String, value` ) *static* |
| `void` | [register_mapping](#method-register-mapping)( `property_name: String, database_name: String` ) *static* |
| `void` | [unregister_mapping](#method-unregister-mapping)( `property_name: String` ) *static* |
| `String` | [get_database_with_runtime](#method-get-database-with-runtime)( `property_name: String` ) *static* |
| `void` | [clear_runtime_mappings](#method-clear-runtime-mappings)() *static* |

## Constants

- `Dictionary` **PROPERTY_SELECTORS** = `{`
- `Dictionary` **EVENT_SELECTORS** = `{` - Names that only events, conditions and triggers use: the definition, or the thing in a world (PlacedThings), that their number or text means. (Kept apart: the effect and Unique Object panels read PROPERTY_SELECTORS)

## Method descriptions

### void register_part( setting: String, needs: Array, source: Callable ) {#method-register-part}

*No description yet.*

### Array part_needs( setting: String ) {#method-part-needs}

The settings the part of this name depends on (empty: it is no part)

### bool is_part( setting: String, settings: Variant ) {#method-is-part}

Is this setting a part, on a resource (or a Dictionary of settings) that has what it needs?

### Dictionary list_part( setting: String, values: Dictionary ) {#method-list-part}

*No description yet.*

### String describe_part( setting: String, id: Variant, settings: Variant ) {#method-describe-part}

A part by its id, in words; `settings` is the resource (or the Dictionary) that holds the settings it needs

### String event_selector( property_name: String ) {#method-event-selector}

What an event, condition or trigger setting of this name means ("" = a plain value)

### String describe_definition( database: String, id: Variant ) {#method-describe-definition}

A definition by its id, in words; an id that leads nowhere says so

### String get_database_for_property( property_name: String ) {#method-get-database-for-property}

Get database name for a property by its name Returns empty string if no mapping found

### bool has_database_mapping( property_name: String ) {#method-has-database-mapping}

Check if a property name has a database mapping

### Array[String] get_properties_for_database( database_name: String ) {#method-get-properties-for-database}

Get all property names that map to a specific database

### bool is_unique_id_type( database_name: String ) {#method-is-unique-id-type}

Check if a database is a "unique ID" type (runtime, not database)

### String get_database_display_name( database_name: String ) {#method-get-database-display-name}

Get display name for a database type

### String format_property_value( property_name: String, value ) {#method-format-property-value}

Format a property value for display (with database lookup if applicable)

### void register_mapping( property_name: String, database_name: String ) {#method-register-mapping}

Register a custom property → database mapping at runtime

### void unregister_mapping( property_name: String ) {#method-unregister-mapping}

Unregister a custom mapping

### String get_database_with_runtime( property_name: String ) {#method-get-database-with-runtime}

Get database with runtime mappings considered

### void clear_runtime_mappings() {#method-clear-runtime-mappings}

Clear all runtime mappings

