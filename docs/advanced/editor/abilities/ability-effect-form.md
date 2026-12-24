<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# AbilityEffectForm

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

The form of the effect that is selected on the page of an ability: the effect editor itself, without its list, under a line that says whether the effect is shared. An effect is saved by the form, as in the effect editor.

## Variables

| | | |
|---|---|---|
| `ResourceManager` | [resource_manager](#var-resource-manager) | `null` |
| `DialogManager` | [dialog_manager](#var-dialog-manager) | `null` |
| `EffectEditor` | [effects](#var-effects) | `null` |
| `Callable` | [select_effect](#var-select-effect) | `Callable()` |
| `Label` | [shared_label](#var-shared-label) |  |
| `Label` | [message_label](#var-message-label) |  |
| `Button` | [copy_button](#var-copy-button) |  |
| `Button` | [open_button](#var-open-button) |  |

## Methods

| | |
|---|---|
| `void` | [setup](#method-setup)( `p_resource_manager: ResourceManager, p_dialog_manager: DialogManager` ) |
| `void` | [show_effect](#method-show-effect)( `effect: Effect, copy_text: String = "", missing: String = "This effect is missing: no effect has its id any more. Remove it from the list."` ) |
| `void` | [clear](#method-clear)() |
| `void` | [refresh](#method-refresh)() |
| `bool` | [open_resource](#method-open-resource)( `resource: Resource` ) |

## Signals

### effect_saved( effect: Effect ) {#signal-effect-saved}

The effect was saved after a change in the form

### open_requested( effect: Effect ) {#signal-open-requested}

### copy_requested() {#signal-copy-requested}

### show_error_dialog( message: String ) {#signal-show-error-dialog}

## Constants

- `String` **EFFECT_EDITOR_PATH** = `"res://addons/chroniclenode/editor_components/editors/abilities/effect_editor...`

## Variable descriptions

### ResourceManager resource_manager = null {#var-resource-manager}

*No description yet.*

### DialogManager dialog_manager = null {#var-dialog-manager}

*No description yet.*

### EffectEditor effects = null {#var-effects}

The form itself, made when an effect is first shown

### Callable select_effect = Callable() {#var-select-effect}

Where an effect that New Effect... made is selected (the outline)

### Label shared_label {#var-shared-label}

*No description yet.*

### Label message_label {#var-message-label}

*No description yet.*

### Button copy_button {#var-copy-button}

*No description yet.*

### Button open_button {#var-open-button}

*No description yet.*

## Method descriptions

### void setup( p_resource_manager: ResourceManager, p_dialog_manager: DialogManager ) {#method-setup}

*No description yet.*

### void show_effect( effect: Effect, copy_text: String = "", missing: String = "This effect is missing: no effect has its id any more. Remove it from the list." ) {#method-show-effect}

Shows the form of an effect. `copy_text` empty: the place cannot take a copy. `missing`: what to say when there is no effect

### void clear() {#method-clear}

Says nothing: the page shows something else

### void refresh() {#method-refresh}

The form is shown again after the effect was changed somewhere else

### bool open_resource( resource: Resource ) {#method-open-resource}

New Effect... and a double click in the lists inside the form: the outline has the effect, so it is selected there

