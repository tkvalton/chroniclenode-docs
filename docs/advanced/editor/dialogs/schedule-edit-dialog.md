<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ScheduleEditDialog

**Inherits:** `ConfirmationDialog`

The window that edits the settings of a schedule. Each field names a property of the schedule: it shows the property, takes the comment of the property as its tooltip, and writes it on OK when it was changed. (tests/schedule_window_check compares the fields with the properties of every kind of schedule)

## Variables

| | | |
|---|---|---|
| `Dictionary` | [fields](#var-fields) | `{}` |

## Methods

| | |
|---|---|
| `Dictionary` | [settings_of](#method-settings-of)( `schedule: TaskSchedule` ) *static* |
| `void` | [edit_schedule](#method-edit-schedule)( `schedule: TaskSchedule` ) |
| `Variant` | [value_of](#method-value-of)( `property: String` ) |

## Signals

### schedule_confirmed( schedule: TaskSchedule ) {#signal-schedule-confirmed}

## Constants

- `Dictionary` **COMMON** = `{` - Settings that every kind of schedule has: property -&gt; [label, kind of field, options]
- `Dictionary` **PRIORITY** = `{`
- `Dictionary` **WANDER** = `{`
- `Array[String]` **NOT_FOR_PRIORITY** = `["loop_sequence", "randomize_order"]` - Settings that do nothing in a priority schedule: it always goes on, and in the order of the priorities
- `Dictionary` **WITHOUT_FIELD** = `{` - Exported properties that have no field here, with the reason

## Variable descriptions

### Dictionary fields =  {#var-fields}

property -&gt; its control, for the schedule that is open

## Method descriptions

### Dictionary settings_of( schedule: TaskSchedule ) {#method-settings-of}

The settings a schedule shows: property -&gt; [label, kind of field, options]

### void edit_schedule( schedule: TaskSchedule ) {#method-edit-schedule}

*No description yet.*

### Variant value_of( property: String ) {#method-value-of}

What a field says now

