<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ParamFields

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The settings fields of the windows that make and edit a condition or an action from its script (ConditionalEditDialog, EncounterConditionEditDialog, EncounterActionEditDialog): one implementation, so the same kind of setting gets the same field in each window. One row per exported variable:

## Description

- a random style (ChanceStyle, PickStyle ...): the one RandomStyleField, on a holder until the window is confirmed (an inline style is edited on a copy, so

Cancel leaves the resource as it was; a preset stays referred to). Its chance readout reads the chance box of the same window;

- the id of a definition or of a thing in a world (PropertySelectorRegistry.event_selector): picked by name, or typed (IdPickField);
- a number with a range hint: a box with that least, most and step (RangeHint); a chance 0 to 1 on the one chance step (ChanceField);
- an enum: a list; a bool, an int, a float, a String, a Vector3: a box each.

Other values (resources, arrays, dictionaries) are not drawn and are left out of `read`, so they keep what the resource holds (the windows used to write the text of a LineEdit into them).

## Methods

| | |
|---|---|
| `Control` | [add](#method-add)( `container: Container, param_name: String, property: Dictionary, value: Variant, label_width: float = LABEL_WIDTH` ) *static* |
| `Array[Control]` | [fields](#method-fields)( `container: Node` ) *static* |
| `void` | [load_values](#method-load-values)( `container: Node, resource: Object` ) *static* |
| `Dictionary` | [read_values](#method-read-values)( `container: Node` ) *static* |
| `void` | [apply](#method-apply)( `resource: Object, values: Dictionary` ) *static* |
| `void` | [refresh_readouts](#method-refresh-readouts)( `container: Node` ) *static* |

## Constants

- `float` **LABEL_WIDTH** = `150.0`
- `String` **META_NAME** = `"param_name"`
- `String` **META_STYLE** = `"is_style"`
- `String` **META_VECTOR3** = `"is_vector3"`

## Method descriptions

### Control add( container: Container, param_name: String, property: Dictionary, value: Variant, label_width: float = LABEL_WIDTH ) {#method-add}

Adds the row of one setting to `container` (shown with `value`). Returns the field (null when the setting is not drawn)

### Array[Control] fields( container: Node ) {#method-fields}

Every field of the settings in `container` (the style fields and the other controls with a name)

### void load_values( container: Node, resource: Object ) {#method-load-values}

Shows the values of a resource in the fields

### Dictionary read_values( container: Node ) {#method-read-values}

The values of the fields: &#123;name: value&#125; (a style is the holder's style; values that are not drawn are not in it)

### void apply( resource: Object, values: Dictionary ) {#method-apply}

Writes values to a resource: only to properties it has, converted to the property's type (an int stays an int, a style must be a style of its family or null)

### void refresh_readouts( container: Node ) {#method-refresh-readouts}

Shows the real average chance again in the style fields of the window (it reads the chance box of the same window)

