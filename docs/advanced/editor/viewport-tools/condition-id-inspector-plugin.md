<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ConditionIdInspectorPlugin

**Inherits:** `EditorInspectorPlugin`

Godot's Inspector picks the id settings of a condition (an item, an effect, a quest, a placed thing ...) with the field the toolkit's windows use: the number stays and can be typed, the button beside it says what it stands for and opens the list

## Methods

| | |
|---|---|
| `String` | [kind_for](#method-kind-for)( `object: Object, setting: String, type: int` ) *static* |

## Method descriptions

### String kind_for( object: Object, setting: String, type: int ) {#method-kind-for}

The list a setting of an object picks from ("" = the Inspector draws it as it always does)

