<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# QuestLogQuestObjectiveLabel

**Inherits:** [HBoxContainer](https://docs.godotengine.org/en/stable/classes/class_hboxcontainer.html)

One objective in the quest log: an icon, its text, its progress and a mark when it is complete.

## Methods

| | |
|---|---|
| `void` | [set_objective_text](#method-set-objective-text)( `objective_title: String, progress: String` ) |
| `void` | [set_completed](#method-set-completed)( `compelted: bool` ) |
| `void` | [set_followed](#method-set-followed)( `followed: bool` ) |
| `bool` | [is_followed](#method-is-followed)() |

## Method descriptions

### void set_objective_text( objective_title: String, progress: String ) {#method-set-objective-text}

Sets the text and the progress of the objective.

### void set_completed( compelted: bool ) {#method-set-completed}

Grays the objective out and marks it done.

### void set_followed( followed: bool ) {#method-set-followed}

Shows or hides the mark of the objective followed on the map (World map M4; a small icon made in code before the text)

### bool is_followed() {#method-is-followed}

Is the mark of the followed objective shown?

