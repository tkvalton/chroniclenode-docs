<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# HeldSelectionField

**Inherits:** [HBoxContainer](https://docs.godotengine.org/en/stable/classes/class_hboxcontainer.html)

The field of a sound or a social animation that a resource holds: a button that says what is picked and opens its picker, and Clear. The picker works on a copy, so closing it without OK changes nothing.

## Variables

| | | |
|---|---|---|
| `String` | [kind](#var-kind) | `ANIMATION` |
| `Resource` | [selection](#var-selection) | `null` |
| `DialogManager` | [dialog_manager](#var-dialog-manager) |  |
| `Button` | [pick_button](#var-pick-button) |  |
| `Button` | [clear_button](#var-clear-button) |  |

## Methods

| | |
|---|---|
| `void` | [set_selection](#method-set-selection)( `value: Resource` ) |

## Signals

### selection_changed( selection: Resource ) {#signal-selection-changed}

## Constants

- `String` **ANIMATION** = `"AnimationSelectionSocial"`
- `String` **SOUND** = `"SFXSelection"`
- `PackedStringArray` **KINDS** = `[ANIMATION, SOUND]` - The kinds of settings (the class of the export) this field edits

## Variable descriptions

### String kind = ANIMATION {#var-kind}

*No description yet.*

### Resource selection = null {#var-selection}

*No description yet.*

### DialogManager dialog_manager {#var-dialog-manager}

*No description yet.*

### Button pick_button {#var-pick-button}

*No description yet.*

### Button clear_button {#var-clear-button}

*No description yet.*

## Method descriptions

### void set_selection( value: Resource ) {#method-set-selection}

Shows a selection (without telling anyone: the holder gave it)

