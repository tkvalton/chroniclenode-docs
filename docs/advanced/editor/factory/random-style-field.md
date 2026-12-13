<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# RandomStyleField

**Inherits:** [ConfigField](/advanced/editor/factory/config-field) < [HBoxContainer](https://docs.godotengine.org/en/stable/classes/class_hboxcontainer.html)

The one field for a random style (ChanceStyle, PickStyle, ValueStyle, PlacementStyle or SoundVariation) of a property: every place where a style is chosen uses it.

## Description

- A drop-down: **Default** (no style: the family's default, or what the resource says it does: a resource with `get_style_default(property)` returning

&#123;"name", "text"&#125; names its own, such as a sound variation row and its preset), every style class of the family that is found (made inline, as a sub-resource of what holds it), and every preset of the family in the database (referred to, not copied).

- The settings of an inline style are drawn from its exported variables (ResourcePropertyForm). A preset shows its name and a button to make an inline copy.
- The style's one-line description, and for a chance style the **real average chance** (the long-run share of successes for the chance of the property

`chance_property` of the same resource), with the longest run of failures there can be. Use it from a scene (set Property, Family, Label text) or from code with `RandomStyleField.make()` / `for_property()`, then `bind(resource)`.

## Properties

| | | |
|---|---|---|
| `StringName` | [family](#prop-family) | `&"ChanceStyle"` |
| `StringName` | [chance_property](#prop-chance-property) | `&"chance"` |

## Variables

| | | |
|---|---|---|
| `String` | [default_name_override](#var-default-name-override) | `""` |
| `String` | [default_text_override](#var-default-text-override) | `""` |

## Methods

| | |
|---|---|
| `RandomStyleField` | [make](#method-make)( `p_family: StringName, p_property: StringName, p_label: String, p_help: String = "", p_chance_property: StringName = &"chance"` ) *static* |
| `RandomStyleField` | [for_property](#method-for-property)( `resource: Resource, property_info: Dictionary, label: String, on_changed: Callable = Callable(), help: String = "", label_width: float = -1.0` ) *static* |
| `void` | [refresh_readout](#method-refresh-readout)() |
| `Dictionary` | [default_info](#method-default-info)() |
| `String` | [readout_text](#method-readout-text)() |
| `StringName` | [base_chance_property](#method-base-chance-property)() |
| `PackedStringArray` | [get_option_texts](#method-get-option-texts)() |
| `bool` | [select_option_text](#method-select-option-text)( `text: String` ) |

## Constants

- `String` **SCENE** = `"res://addons/chroniclenode/editor_components/controls/config_fields/random_s...`
- `Array[String]` **SKIP** = `["id", "display_name", "description", "icon"]` - The variables of DatabaseResource that are not settings of a style

## Property descriptions

### StringName family = &amp;"ChanceStyle" {#prop-family}

The family of the styles the field holds (RandomStyles.CHANCE, PICK, VALUE, PLACEMENT)

### StringName chance_property = &amp;"chance" {#prop-chance-property}

The property of the same resource with the base chance, for the real average readout of a chance style ("" = no readout)

## Variable descriptions

### String default_name_override = "" {#var-default-name-override}

What Default is called and says, for a field bound to a Holder (the list of a sound in the library): "" = the family's default, or the resource's own

### String default_text_override = "" {#var-default-text-override}

*No description yet.*

## Method descriptions

### RandomStyleField make( p_family: StringName, p_property: StringName, p_label: String, p_help: String = "", p_chance_property: StringName = &amp;"chance" ) {#method-make}

A field for a family, made from the scene (bind it to a resource after)

### RandomStyleField for_property( resource: Resource, property_info: Dictionary, label: String, on_changed: Callable = Callable(), help: String = "", label_width: float = -1.0 ) {#method-for-property}

For the generic editors: a field bound to the property of a resource when the property holds a random style (null otherwise). `on_changed` gets the new value

### void refresh_readout() {#method-refresh-readout}

The real average chance of a chance style (call it again when the base chance changes elsewhere); a dice style's range for a value style

### Dictionary default_info() {#method-default-info}

What Default is called and says: &#123;"name", "text"&#125;. The override of the field, else what the bound resource says for the property (get_style_default), else the family's default

### String readout_text() {#method-readout-text}

The text of the readout ("" = none)

### StringName base_chance_property() {#method-base-chance-property}

The property with the base chance of the readout: `chance_property` when the resource has it, else the name of the style's property without "_style" (reflect_chance_style -&gt; reflect_chance, apply_chance_style -&gt; apply_chance); "" when the resource has neither (no readout)

### PackedStringArray get_option_texts() {#method-get-option-texts}

The texts of the drop-down (for the tests)

### bool select_option_text( text: String ) {#method-select-option-text}

Chooses an item of the drop-down by its text (for the tests); false when there is none

