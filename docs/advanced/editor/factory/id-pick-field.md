<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# IdPickField

**Inherits:** [HBoxContainer](https://docs.godotengine.org/en/stable/classes/class_hboxcontainer.html)

The field of a setting that holds the id of a definition or of a thing in a world: the id (it can be typed: a thing made by code or by a spawner is in no list) and a button that says what the id stands for and opens the catalog to pick it. An id that leads nowhere says so and stays as it is. `kind` is a database name or a kind of PlacedThings.

## Variables

| | | |
|---|---|---|
| `String` | [kind](#var-kind) | `""` |
| `SpinBox  # the typed id (null for the kinds whose ids are texts)` | [number](#var-number) |  |
| `LineEdit  # the typed id of those kinds` | [text](#var-text) |  |
| `Button` | [pick_button](#var-pick-button) |  |
| `ListCatalog  # made when it is first opened` | [catalog](#var-catalog) |  |

## Methods

| | |
|---|---|
| `Variant` | [get_id](#method-get-id)() |
| `void` | [set_id](#method-set-id)( `id: Variant` ) |
| `void` | [set_kind](#method-set-kind)( `p_kind: String` ) |
| `void` | [open_catalog](#method-open-catalog)() |

## Signals

### id_changed( id: Variant ) {#signal-id-changed}

## Constants

- `String` **CATALOG_PATH** = `"res://addons/chroniclenode/editor_components/catalogs/list_catalog.tscn"`

## Variable descriptions

### String kind = "" {#var-kind}

*No description yet.*

### SpinBox  # the typed id (null for the kinds whose ids are texts) number {#var-number}

*No description yet.*

### LineEdit  # the typed id of those kinds text {#var-text}

*No description yet.*

### Button pick_button {#var-pick-button}

*No description yet.*

### ListCatalog  # made when it is first opened catalog {#var-catalog}

*No description yet.*

## Method descriptions

### Variant get_id() {#method-get-id}

*No description yet.*

### void set_id( id: Variant ) {#method-set-id}

Shows an id (without telling anyone: the holder gave it)

### void set_kind( p_kind: String ) {#method-set-kind}

Another list for the same number (the setting beside it says which)

### void open_catalog() {#method-open-catalog}

*No description yet.*

