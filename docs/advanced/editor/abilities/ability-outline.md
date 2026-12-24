<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# AbilityOutline

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

The outline of one ability: how it is used, who it hits, its effects with their children, the uses of a combo and the tiers of a power-up as branches with effects of their own, and the steps of the list ("Then, step by step"). What is selected in it is what the page shows beside it. The buttons and the menu change the branches and the lists of effects, those inside other effects too.

## Variables

| | | |
|---|---|---|
| `AbilityDefinition` | [ability](#var-ability) | `null` |
| `DialogManager` | [dialog_manager](#var-dialog-manager) | `null` |
| `Variant` | [history](#var-history) | `ResourceHistory.new()` |
| `Tree` | [tree](#var-tree) |  |
| `Button` | [add_button](#var-add-button) |  |
| `Button` | [new_button](#var-new-button) |  |
| `Button` | [remove_button](#var-remove-button) |  |
| `Button` | [up_button](#var-up-button) |  |
| `Button` | [down_button](#var-down-button) |  |
| `Button` | [add_branch_button](#var-add-branch-button) |  |
| `Button` | [add_step_button](#var-add-step-button) |  |
| `PopupMenu` | [step_menu](#var-step-menu) |  |
| `Button` | [duplicate_button](#var-duplicate-button) |  |
| `PopupMenu` | [menu](#var-menu) |  |

## Methods

| | |
|---|---|
| `void` | [setup](#method-setup)( `p_dialog_manager: DialogManager` ) |
| `void` | [show_ability](#method-show-ability)( `shown: AbilityDefinition` ) |
| `void` | [rebuild](#method-rebuild)() |
| `Dictionary` | [selected](#method-selected)() |
| `void` | [deselect](#method-deselect)() |
| `void` | [select_kind](#method-select-kind)( `kind: String` ) |
| `bool` | [select_effect](#method-select-effect)( `effect: Effect` ) |
| `bool` | [open_resource](#method-open-resource)( `resource: Resource` ) |
| `void` | [show_step_menu](#method-show-step-menu)() |
| `void` | [add_step](#method-add-step)( `kind: Script` ) |
| `void` | [add_branch](#method-add-branch)() |
| `void` | [duplicate_selected](#method-duplicate-selected)() |
| `void` | [add_existing](#method-add-existing)() |
| `void` | [add_new](#method-add-new)() |
| `void` | [add_new_child](#method-add-new-child)( `is_else: bool` ) |
| `void` | [remove_selected](#method-remove-selected)() |
| `void` | [move_selected](#method-move-selected)( `by: int` ) |
| `String` | [copy_text](#method-copy-text)() |
| `void` | [copy_selected](#method-copy-selected)() |
| `void` | [move_selected_to_list](#method-move-selected-to-list)() |
| `void` | [show_menu](#method-show-menu)() |

## Signals

### row_selected( row: Dictionary ) {#signal-row-selected}

A row was selected: &#123;"type", "key"&#125;, with "list", "index", "id" and "effect" for an effect, and "branch" (its place) for a use, tier or step of the list. A negative id: the effect lives in the ability

### ability_changed() {#signal-ability-changed}

A list, use, tier or step of the ability changed: the editor saves the ability

### effect_saved( effect: Effect ) {#signal-effect-saved}

A list inside an effect changed, and the effect is saved already

### open_requested( effect: Effect ) {#signal-open-requested}

An effect is to be opened in the effect editor

## Constants

- `int` **MENU_ADD** = `0`
- `int` **MENU_NEW** = `1`
- `int` **MENU_ADD_CHILD** = `2`
- `int` **MENU_NEW_CHILD** = `3`
- `int` **MENU_ADD_ELSE** = `4`
- `int` **MENU_NEW_ELSE** = `5`
- `int` **MENU_OPEN** = `6`
- `int` **MENU_COPY** = `7`
- `int` **MENU_REMOVE** = `8`
- `int` **MENU_UP** = `9`
- `int` **MENU_DOWN** = `10`
- `int` **MENU_ADD_BRANCH** = `11`
- `int` **MENU_DUPLICATE** = `12`
- `int` **MENU_TO_LIST** = `13`
- `int` **MENU_ADD_STEP** = `14`
- `String` **TO_LIST_TEXT** = `"Move to Effects List"`
- `int` **ICON_SIZE** = `20`
- `String` **ROOT_KEY** = `"ability"` - The key of the row of the ability itself

## Variable descriptions

### AbilityDefinition ability = null {#var-ability}

*No description yet.*

### DialogManager dialog_manager = null {#var-dialog-manager}

*No description yet.*

### history = ResourceHistory.new() {#var-history}

Undo for the lists that are inside effects (the lists of the ability are the ability editor's)

### Tree tree {#var-tree}

*No description yet.*

### Button add_button {#var-add-button}

*No description yet.*

### Button new_button {#var-new-button}

*No description yet.*

### Button remove_button {#var-remove-button}

*No description yet.*

### Button up_button {#var-up-button}

*No description yet.*

### Button down_button {#var-down-button}

*No description yet.*

### Button add_branch_button {#var-add-branch-button}

*No description yet.*

### Button add_step_button {#var-add-step-button}

*No description yet.*

### PopupMenu step_menu {#var-step-menu}

*No description yet.*

### Button duplicate_button {#var-duplicate-button}

*No description yet.*

### PopupMenu menu {#var-menu}

*No description yet.*

## Method descriptions

### void setup( p_dialog_manager: DialogManager ) {#method-setup}

*No description yet.*

### void show_ability( shown: AbilityDefinition ) {#method-show-ability}

*No description yet.*

### void rebuild() {#method-rebuild}

Builds the rows again and selects what was selected

### Dictionary selected() {#method-selected}

The data of the selected row

### void deselect() {#method-deselect}

Selects nothing, and stays so

### void select_kind( kind: String ) {#method-select-kind}

Selects the row of a key: "ability", "use", "target", "requirements", "ranks", "step#0", "tier#-1"

### bool select_effect( effect: Effect ) {#method-select-effect}

Selects a row of this effect, one inside what is selected first. False when the outline has none

### bool open_resource( resource: Resource ) {#method-open-resource}

New Effect... asks to open what it made: it is here, so it is selected. (Anything else goes to its own editor)

### void show_step_menu() {#method-show-step-menu}

The menu of the kinds of steps, a project's own too

### void add_step( kind: Script ) {#method-add-step}

A new step of a kind at the end of the list

### void add_branch() {#method-add-branch}

*No description yet.*

### void duplicate_selected() {#method-duplicate-selected}

*No description yet.*

### void add_existing() {#method-add-existing}

*No description yet.*

### void add_new() {#method-add-new}

*No description yet.*

### void add_new_child( is_else: bool ) {#method-add-new-child}

A child of the selected composite effect (or an else effect of a conditional one)

### void remove_selected() {#method-remove-selected}

*No description yet.*

### void move_selected( by: int ) {#method-move-selected}

*No description yet.*

### String copy_text() {#method-copy-text}

"Make a Copy for This Ability" (for a child of an effect: for that effect, which may be shared itself)

### void copy_selected() {#method-copy-selected}

The selected place gets a copy of its own; whatever else uses the effect keeps the old one

### void move_selected_to_list() {#method-move-selected-to-list}

The selected effect that lives in the ability gets a file of its own

### void show_menu() {#method-show-menu}

The menu of the selected row

