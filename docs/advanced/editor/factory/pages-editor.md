<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PagesEditor

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

The pages of a readable thing (a book, a sign): a text box for each with Remove and arrows to move it, Add Page, and a preview with the BBCode applied. Used for readable items (ItemReadableEditor) and readable interactions (InteractionEditor, InteractionSelectionDialog). The owner saves what `pages_changed` gives: a new list every time, never the one it was shown (the translations follow their page, Localization.moved_keys)

## Variables

| | | |
|---|---|---|
| `Button` | [add_page_button](#var-add-page-button) |  |
| `Label` | [pages_count_label](#var-pages-count-label) |  |
| `SpinBox` | [preview_page_spin_box](#var-preview-page-spin-box) |  |
| `RichTextLabel` | [preview_text_label](#var-preview-text-label) |  |
| `Array[Dictionary]` | [page_controls](#var-page-controls) | `[]` |

## Methods

| | |
|---|---|
| `void` | [show_pages](#method-show-pages)( `pages: Array` ) |
| `Array[String]` | [get_pages](#method-get-pages)() |

## Signals

### pages_changed( pages: Array[String] ) {#signal-pages-changed}

## Variable descriptions

### Button add_page_button {#var-add-page-button}

*No description yet.*

### Label pages_count_label {#var-pages-count-label}

*No description yet.*

### SpinBox preview_page_spin_box {#var-preview-page-spin-box}

*No description yet.*

### RichTextLabel preview_text_label {#var-preview-text-label}

*No description yet.*

### Array[Dictionary] page_controls = [] {#var-page-controls}

One per page, in order: "container", "page_label", "text_edit", "move_up_button", "move_down_button", "remove_button"

## Method descriptions

### void show_pages( pages: Array ) {#method-show-pages}

Shows these pages (the list is only read)

### Array[String] get_pages() {#method-get-pages}

The pages as they are on screen, as a new list

