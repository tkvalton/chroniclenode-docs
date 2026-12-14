<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TimeStyleField

**Inherits:** [ConfigField](/advanced/editor/factory/config-field) < [HBoxContainer](https://docs.godotengine.org/en/stable/classes/class_hboxcontainer.html)

The one field for a time style (TimeStyle) of a property: the Time Scale effect, the Time Scale event action and any resource with an exported TimeStyle.

## Description

- A drop-down: **Default** (no style: what the resource says it uses, through `get_style_default(property)` returning &#123;"name", "text"&#125;, such as the Time Scale

effect's Bullet time), **Own style** (a style made here, inline: a sub-resource of what holds it) and every preset of Types &amp; Groups &gt; Time Styles (referred to, not copied: a change of the preset changes every user).

- The settings of an own style (scale, hold, eases, sounds) are drawn from its exported variables (ResourcePropertyForm). A preset shows its numbers and a button

to make an own copy.

- One line under it says what the style does ("0.30, held, ease 0.2 / 0.3 s, sounds follow").

Use it from a scene (set Property, Label text) or from code with `TimeStyleField.make()` / `for_property()`, then `bind(resource)`.

## Variables

| | | |
|---|---|---|
| `String` | [default_name_override](#var-default-name-override) | `""` |
| `String` | [default_text_override](#var-default-text-override) | `""` |
| `TimeStyle` | [default_style](#var-default-style) | `null` |

## Methods

| | |
|---|---|
| `TimeStyleField` | [make](#method-make)( `p_property: StringName, p_label: String, p_help: String = ""` ) *static* |
| `bool` | [is_time_style_property](#method-is-time-style-property)( `property_info: Dictionary` ) *static* |
| `TimeStyleField` | [for_property](#method-for-property)( `resource: Resource, property_info: Dictionary, label: String, on_changed: Callable = Callable(), help: String = "", label_width: float = -1.0` ) *static* |
| `Dictionary` | [default_info](#method-default-info)() |
| `PackedStringArray` | [get_option_texts](#method-get-option-texts)() |
| `bool` | [select_option_text](#method-select-option-text)( `text: String` ) |
| `String` | [get_description_text](#method-get-description-text)() |

## Constants

- `String` **SCENE** = `"res://addons/chroniclenode/editor_components/controls/config_fields/time_sty...`
- `Array[String]` **SKIP** = `["id", "display_name", "description", "icon"]` - The variables of DatabaseResource that are not settings of a style
- `String` **OWN_TEXT** = `"Own style"`

## Variable descriptions

### String default_name_override = "" {#var-default-name-override}

What Default is called and says, for a field bound to a Holder: "" = what the resource says, else "Default"

### String default_text_override = "" {#var-default-text-override}

*No description yet.*

### TimeStyle default_style = null {#var-default-style}

The style Default stands for, for a field bound to a Holder: Own style starts from its numbers (null = the resource's get_style(), else a plain style)

## Method descriptions

### TimeStyleField make( p_property: StringName, p_label: String, p_help: String = "" ) {#method-make}

A field made from the scene (bind it to a resource after)

### bool is_time_style_property( property_info: Dictionary ) {#method-is-time-style-property}

Does a property hold a time style (an exported TimeStyle)?

### TimeStyleField for_property( resource: Resource, property_info: Dictionary, label: String, on_changed: Callable = Callable(), help: String = "", label_width: float = -1.0 ) {#method-for-property}

For the generic editors: a field bound to the property of a resource when the property holds a time style (null otherwise). `on_changed` gets the new value

### Dictionary default_info() {#method-default-info}

What Default is called and says: &#123;"name", "text"&#125;. The override of the field, else what the bound resource says for the property (get_style_default), else "Default"

### PackedStringArray get_option_texts() {#method-get-option-texts}

The texts of the drop-down (for the tests)

### bool select_option_text( text: String ) {#method-select-option-text}

Chooses an item of the drop-down by its text (for the tests); false when there is none

### String get_description_text() {#method-get-description-text}

The line under the drop-down (for the tests)

