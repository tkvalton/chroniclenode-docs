<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ResourcePropertyForm

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Builds the fields of a resource from its exported variables, so a class that someone adds (a TurretSeat, a HoverDrive) is editable without an editor of its own: a switch for a bool, a number box for an int or a float (with the range of the export), a line for a String, a list for an enum, a color button, three boxes for a Vector3. Arrays and resources are left to the editor that uses the form, except a random style (ChanceStyle, PickStyle ...), which gets the RandomStyleField, and a time style (TimeStyleField). Give the class a `get_field_descriptions()` that returns &#123;variable name: sentence&#125; and the sentences are the tooltips. A `get_field_display()` that returns &#123;variable name: &#123;"label", "scale", "prefix", "suffix", "step"&#125;&#125; shows a number differently: its own label, the value times the scale (a share 0.06 shown as 6 with scale 100), a prefix and a suffix ("±", "%"), and the step of the shown number. A switch (a bool) takes only the label.

## Methods

| | |
|---|---|
| `void` | [build](#method-build)( `container: Container, resource: Resource, on_changed: Callable, skip: Array[String] = []` ) *static* |

## Constants

- `const` **ShownWords** = `preload("res://addons/chroniclenode/editor_components/utility/shown_words.gd")` - Adds the fields of `resource` to `container`. `on_changed` is called after every change. `skip` lists variables that the caller draws itself
- `PackedStringArray` **HARD_ENDS** = `["amount_of_effects", "quantity", "max_position_attempts"]` - Counts that make objects or run a loop: their ends stay hard (KeepBox)

## Method descriptions

### void build( container: Container, resource: Resource, on_changed: Callable, skip: Array[String] = [] ) {#method-build}

*No description yet.*

