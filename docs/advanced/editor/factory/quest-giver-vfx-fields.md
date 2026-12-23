<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# QuestGiverVFXFields

**Inherits:** `FoldableContainer`

The quest giver loops (QuestGiverVFXSet) of what an editor shows: the Gameplay Config or an NPC. One foldable section with a row for each quest state. The set is made when the first effect is picked and taken away when the last one is cleared.

## Variables

| | | |
|---|---|---|
| `Resource` | [holder](#var-holder) |  |
| `DialogManager` | [dialog_manager](#var-dialog-manager) |  |
| `Callable` | [changed](#var-changed) |  |
| `VBoxContainer` | [box](#var-box) |  |

## Methods

| | |
|---|---|
| `QuestGiverVFXFields` | [show_for](#method-show-for)( `after: Control, p_holder: Resource, p_dialog_manager: DialogManager, p_changed: Callable` ) *static* |
| `void` | [rebuild](#method-rebuild)() |

## Constants

- `String` **NODE_NAME** = `"QuestGiverVFXFields"`
- `Array` **ROWS** = `[`

## Variable descriptions

### Resource holder {#var-holder}

*No description yet.*

### DialogManager dialog_manager {#var-dialog-manager}

*No description yet.*

### Callable changed {#var-changed}

*No description yet.*

### VBoxContainer box {#var-box}

*No description yet.*

## Method descriptions

### QuestGiverVFXFields show_for( after: Control, p_holder: Resource, p_dialog_manager: DialogManager, p_changed: Callable ) {#method-show-for}

Shows the section for `p_holder` (a resource with `quest_giver_vfx`), placed after `after` (made there the first time). Null when it has no place

### void rebuild() {#method-rebuild}

*No description yet.*

