<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ItemReadableEditor

**Inherits:** [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

Item Readable Editor - handles ItemDefinitionReadable specific properties For items that display text content when used (books, scrolls, letters, lore)

## Variables

| | | |
|---|---|---|
| `PagesEditor` | [pages_editor](#var-pages-editor) |  |
| `Array[Dictionary]` | [page_controls](#var-page-controls) |  |
| `Button` | [add_page_button](#var-add-page-button) |  |
| `ItemDefinitionReadable` | [current_item](#var-current-item) |  |
| `bool` | [is_loading](#var-is-loading) | `false` |

## Methods

| | |
|---|---|
| `void` | [load_readable_properties](#method-load-readable-properties)( `readable_item: ItemDefinitionReadable` ) |
| `void` | [copy_readable_properties](#method-copy-readable-properties)( `original: ItemDefinitionReadable, duplicate: ItemDefinitionReadable` ) |
| `Array[Dictionary]` | [validate_readable_properties](#method-validate-readable-properties)() |
| `ItemDefinitionReadable` | [get_current_readable_item](#method-get-current-readable-item)() |
| `void` | [set_readable_item](#method-set-readable-item)( `readable_item: ItemDefinitionReadable` ) |
| `bool` | [is_valid](#method-is-valid)() |
| `Array[Dictionary]` | [get_validation_errors](#method-get-validation-errors)() |

## Signals

### property_changed() {#signal-property-changed}

## Variable descriptions

### PagesEditor pages_editor {#var-pages-editor}

The pages, the editor a readable interaction has too

### Array[Dictionary] page_controls {#var-page-controls}

*No description yet.*

### Button add_page_button {#var-add-page-button}

*No description yet.*

### ItemDefinitionReadable current_item {#var-current-item}

*No description yet.*

### bool is_loading = false {#var-is-loading}

*No description yet.*

## Method descriptions

### void load_readable_properties( readable_item: ItemDefinitionReadable ) {#method-load-readable-properties}

*No description yet.*

### void copy_readable_properties( original: ItemDefinitionReadable, duplicate: ItemDefinitionReadable ) {#method-copy-readable-properties}

*No description yet.*

### Array[Dictionary] validate_readable_properties() {#method-validate-readable-properties}

*No description yet.*

### ItemDefinitionReadable get_current_readable_item() {#method-get-current-readable-item}

*No description yet.*

### void set_readable_item( readable_item: ItemDefinitionReadable ) {#method-set-readable-item}

*No description yet.*

### bool is_valid() {#method-is-valid}

*No description yet.*

### Array[Dictionary] get_validation_errors() {#method-get-validation-errors}

*No description yet.*

