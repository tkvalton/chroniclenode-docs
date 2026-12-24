<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EffectAdding

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

"New Effect..." beside the buttons that add an effect (abilities, composite effects, items): the type window, then the effect is made, named, attached to what is open and opened in the effect editor.

## Methods

| | |
|---|---|
| `void` | [ask](#method-ask)( `from: Node, dialog_manager: DialogManager, owner_name: String, attach: Callable` ) *static* |
| `Effect` | [make](#method-make)( `effect_type: String, effect_name: String` ) *static* |
| `Button` | [add_button_beside](#method-add-button-beside)( `existing: Button, pressed: Callable` ) *static* |

## Constants

- `String` **BUTTON_TEXT** = `"New Effect..."`
- `String` **BUTTON_TOOLTIP** = `"Make a new effect of a type you choose, add it here and open it"`

## Method descriptions

### void ask( from: Node, dialog_manager: DialogManager, owner_name: String, attach: Callable ) {#method-ask}

Asks for a type and makes the effect. `owner_name` is what the effect is for (its suggested name is "&lt;owner&gt; &lt;type&gt;"), `attach` takes the new effect and puts it where it belongs. `from` is a control of the editor that asks: the effect is opened from there

### Effect make( effect_type: String, effect_name: String ) {#method-make}

*No description yet.*

### Button add_button_beside( existing: Button, pressed: Callable ) {#method-add-button-beside}

A "New Effect..." button after `existing`, the button that picks an effect there is already. Its name is that button's with "New" behind it

