<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ResourceFields

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

Some settings of a resource, one row each, with their comments as tooltips. What is changed is written to the resource at once. For an editor that has a place for a few plain settings (the kinds of fields are those of ParamFields).

## Variables

| | | |
|---|---|---|
| `Dictionary` | [fields](#var-fields) | `{}` |

## Methods

| | |
|---|---|
| `void` | [show_settings](#method-show-settings)( `resource: Resource, settings: Array[String], label_width: float = ParamFields.LABEL_WIDTH` ) |

## Signals

### setting_changed( setting: String ) {#signal-setting-changed}

A setting was changed (and written)

## Variable descriptions

### Dictionary fields =  {#var-fields}

setting -&gt; its control

## Method descriptions

### void show_settings( resource: Resource, settings: Array[String], label_width: float = ParamFields.LABEL_WIDTH ) {#method-show-settings}

Shows these settings of a resource (null: nothing)

