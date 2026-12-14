<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TriggerTagsEditor

**Inherits:** [ResourceEditor](/advanced/editor/base/resource-editor) < [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

Trigger Tags Editor: the tags a calculation can set on a hit (critical strike, dodge, block, multistrike, armor penetration). The name and description are the base editor's; everything else (kind, magnitude, what the magnitude does to the hit, animation, message, log phrase, the calculations it fires in) is shown by reflection of the definition. See docs/systems/entity-stats.md, section 24.1.

## Variables

| | | |
|---|---|---|
| `TriggerTagDefinition:` | [current_trigger_tag](#var-current-trigger-tag) |  |
| `VBoxContainer` | [hit_stop_container](#var-hit-stop-container) | `null` |
| `TimeStyleField` | [hit_stop_field](#var-hit-stop-field) | `null` |
| `OptionButton` | [hit_stop_where_option](#var-hit-stop-where-option) | `null` |

## Methods

| | |
|---|---|
| `TriggerTagDefinition` | [get_current_trigger_tag](#method-get-current-trigger-tag)() |

## Variable descriptions

### TriggerTagDefinition: current_trigger_tag {#var-current-trigger-tag}

*No description yet.*

### VBoxContainer hit_stop_container = null {#var-hit-stop-container}

The Hit-stop of the tag (a time style, none by default) and what it freezes, under the sound: made in code

### TimeStyleField hit_stop_field = null {#var-hit-stop-field}

*No description yet.*

### OptionButton hit_stop_where_option = null {#var-hit-stop-where-option}

*No description yet.*

## Method descriptions

### TriggerTagDefinition get_current_trigger_tag() {#method-get-current-trigger-tag}

*No description yet.*

