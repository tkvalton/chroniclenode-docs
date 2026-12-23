<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# LettersEditor

**Inherits:** [ResourceEditor](/advanced/editor/base/resource-editor) < [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

The Letters tab (Events &amp; Quests &gt; Letters): the letters the game can send (LetterDefinition, `src/data/letters/<id>.tres`): the subject, the text, who it is from, the paper, what the player can take out of it, how long it stays, and what happens when it is read or emptied. A letter is sent by a Send Letter action of an event, a quest or a conversation; mailboxes and what does not fit in the bag are set in Gameplay Config &gt; General &gt; Mail. See docs/systems/mail.md.

## Variables

| | | |
|---|---|---|
| `EventTypeManager` | [type_manager](#var-type-manager) |  |
| `LetterDefinition` | [current_letter](#var-current-letter) |  |

## Methods

| | |
|---|---|
| `void` | [setup_managers](#method-setup-managers)( `p_resource_manager: ResourceManager, p_dialog_manager: DialogManager` ) |
| `void` | [set_paper](#method-set-paper)( `texture: Texture2D` ) |
| `void` | [rebuild_things](#method-rebuild-things)() |
| `void` | [edit_thing](#method-edit-thing)( `index: int` ) |
| `void` | [set_thing](#method-set-thing)( `thing: Reward, index: int` ) |
| `void` | [delete_letter](#method-delete-letter)( `letter: LetterDefinition` ) |
| `LetterDefinition` | [duplicate_letter](#method-duplicate-letter)( `letter: LetterDefinition` ) |

## Enumerations

### enum ThingMenuItem {#enum-thingmenuitem}

- **EDIT** = `0`
- **REMOVE** = `1`
- **MOVE_UP** = `2`
- **MOVE_DOWN** = `3`

## Variable descriptions

### EventTypeManager type_manager {#var-type-manager}

*No description yet.*

### LetterDefinition current_letter {#var-current-letter}

*No description yet.*

## Method descriptions

### void setup_managers( p_resource_manager: ResourceManager, p_dialog_manager: DialogManager ) {#method-setup-managers}

*Overrides this function of [ResourceEditor](/advanced/editor/base/resource-editor).*

### void set_paper( texture: Texture2D ) {#method-set-paper}

*No description yet.*

### void rebuild_things() {#method-rebuild-things}

*No description yet.*

### void edit_thing( index: int ) {#method-edit-thing}

*No description yet.*

### void set_thing( thing: Reward, index: int ) {#method-set-thing}

Puts a thing in the letter (index -1 = a new one at the end)

### void delete_letter( letter: LetterDefinition ) {#method-delete-letter}

*No description yet.*

### LetterDefinition duplicate_letter( letter: LetterDefinition ) {#method-duplicate-letter}

Makes a copy of a letter with everything in it, and opens it

