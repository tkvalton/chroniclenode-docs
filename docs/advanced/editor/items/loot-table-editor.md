<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# LootTableEditor

**Inherits:** [ResourceEditor](/advanced/editor/base/resource-editor) < [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

LootTable Editor - handles loot table definitions using the unified ResourceEditor base

## Variables

| | | |
|---|---|---|
| `PopupMenu` | [context_menu](#var-context-menu) |  |
| `LootEntry` | [selected_entry](#var-selected-entry) |  |
| `int` | [selected_entry_index](#var-selected-entry-index) | `-1` |
| `bool` | [selected_is_guaranteed](#var-selected-is-guaranteed) | `false` |
| `bool` | [adding_guaranteed](#var-adding-guaranteed) | `false` |

## Methods

| | |
|---|---|
| `Array[Dictionary]` | [preview_drops](#method-preview-drops)( `loot_table: LootTable, level: int, count: int, rng: RandomStream = null` ) *static* |
| `LootTable` | [get_current_loot_table](#method-get-current-loot-table)() |
| `void` | [set_current_loot_table](#method-set-current-loot-table)( `loot_table: LootTable` ) |

## Variable descriptions

### PopupMenu context_menu {#var-context-menu}

*No description yet.*

### LootEntry selected_entry {#var-selected-entry}

*No description yet.*

### int selected_entry_index = -1 {#var-selected-entry-index}

*No description yet.*

### bool selected_is_guaranteed = false {#var-selected-is-guaranteed}

*No description yet.*

### bool adding_guaranteed = false {#var-adding-guaranteed}

*No description yet.*

## Method descriptions

### Array[Dictionary] preview_drops( loot_table: LootTable, level: int, count: int, rng: RandomStream = null ) {#method-preview-drops}

The drops of `count` test rolls of a table at an item level, as the editor's test shows them: on a private generator (`rng`; a random one when null), so the game's loot stream does not move, and for a private looter, so the style states of the game ("no looter" included) are not used and each test starts its streaks and bags again (the preview's states are forgotten after)

### LootTable get_current_loot_table() {#method-get-current-loot-table}

*No description yet.*

### void set_current_loot_table( loot_table: LootTable ) {#method-set-current-loot-table}

*No description yet.*

