<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# UnifiedResourceDialog

**Inherits:** `AcceptDialog`

Unified dialog for creating and editing resources with dynamic UI generation Similar to EventTypeSelector but for creating/editing resources like Rewards and Requirements

## Description

Uses property name mapping to determine which UI control to create Automatically scans directories for resource types Builds UI dynamically based on exported properties

## Variables

| | | |
|---|---|---|
| `OptionButton` | [resource_type_option](#var-resource-type-option) |  |
| `VBoxContainer` | [dynamic_container](#var-dynamic-container) |  |
| `Resource` | [current_resource](#var-current-resource) |  |
| `bool` | [is_editing](#var-is-editing) | `false` |
| `Dictionary` | [param_values](#var-param-values) | `{}  # Property name -> current value` |
| `String` | [current_type_key](#var-current-type-key) | `""` |
| `Dictionary` | [current_type_info](#var-current-type-info) | `{}  # Store current type info for single-type mode` |
| `DialogManager` | [dialog_manager](#var-dialog-manager) |  |
| `String` | [resource_category](#var-resource-category) | `""  # one of TYPE_PATHS` |
| `ScrollContainer` | [scroll](#var-scroll) |  |
| `Array[Dictionary]` | [scanned_types](#var-scanned-types) | `[]` |

## Methods

| | |
|---|---|
| `void` | [setup_managers](#method-setup-managers)( `p_dialog_manager: DialogManager` ) |
| `void` | [setup](#method-setup)( `category: String, without: Array[Script] = []` ) |
| `void` | [setup_single_type](#method-setup-single-type)( `resource_script: Script, display_name: String = ""` ) |
| `void` | [edit_resource](#method-edit-resource)( `resource: Resource, is_single_type: bool = false` ) |
| `void` | [explain](#method-explain)( `row: Node, comment: String` ) *static* |

## Signals

### resource_configured( resource: Resource ) {#signal-resource-configured}

## Constants

- `Dictionary` **TYPE_PATHS** = `{`
- `Dictionary` **PROJECT_PATHS** = `{` - Where a project keeps its own types of a category (the addon folder is overwritten by updates, these never are). Missing folders are fine
- `Dictionary` **PROPERTY_SELECTORS** = `{`
- `Dictionary` **EDITED_ELSEWHERE** = `{` - Settings that are not edited in this window, with the place where they are: the window says so
- `float` **SCREEN_PART** = `0.8` - The window does not get higher than this part of the screen

## Variable descriptions

### OptionButton resource_type_option {#var-resource-type-option}

*No description yet.*

### VBoxContainer dynamic_container {#var-dynamic-container}

*No description yet.*

### Resource current_resource {#var-current-resource}

*No description yet.*

### bool is_editing = false {#var-is-editing}

*No description yet.*

### Dictionary param_values =   # Property name -&gt; current value {#var-param-values}

*No description yet.*

### String current_type_key = "" {#var-current-type-key}

*No description yet.*

### Dictionary current_type_info =   # Store current type info for single-type mode {#var-current-type-info}

*No description yet.*

### DialogManager dialog_manager {#var-dialog-manager}

*No description yet.*

### String resource_category = ""  # one of TYPE_PATHS {#var-resource-category}

*No description yet.*

### ScrollContainer scroll {#var-scroll}

The fields are in it: a long list scrolls, the window stays on the screen

### Array[Dictionary] scanned_types = [] {#var-scanned-types}

*No description yet.*

## Method descriptions

### void setup_managers( p_dialog_manager: DialogManager ) {#method-setup-managers}

*No description yet.*

### void setup( category: String, without: Array[Script] = [] ) {#method-setup}

Setup for creating a new resource of a specific category (reward/requirement) `without`: types that are not on offer

### void setup_single_type( resource_script: Script, display_name: String = "" ) {#method-setup-single-type}

Setup for creating a new resource of a specific single type (e.g., CombatReaction, EncounterReaction) This is for resources that don't have multiple types to choose from

### void edit_resource( resource: Resource, is_single_type: bool = false ) {#method-edit-resource}

Setup for editing an existing resource

### void explain( row: Node, comment: String ) {#method-explain}

Gives a row the comment of its setting as its tooltip: the label, and each control that says nothing itself

