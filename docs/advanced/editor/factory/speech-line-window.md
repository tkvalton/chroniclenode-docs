<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SpeechLineWindow

**Inherits:** `AcceptDialog`

A small window for a spoken line (SpeechLineField), for an editor that writes a setting as a link in a sentence: the Say action of an event. The line is edited on a copy, so Cancel leaves it as it was.

## Variables

| | | |
|---|---|---|
| `SpeechLineField` | [field](#var-field) |  |

## Methods

| | |
|---|---|
| `SpeechLineWindow` | [open](#method-open)( `parent: Node, line: SpeechLine, dialog_manager: DialogManager, done: Callable` ) *static* |
| `String` | [describe](#method-describe)( `line: SpeechLine` ) *static* |

## Variable descriptions

### SpeechLineField field {#var-field}

*No description yet.*

## Method descriptions

### SpeechLineWindow open( parent: Node, line: SpeechLine, dialog_manager: DialogManager, done: Callable ) {#method-open}

Opens the window above `parent`. `done` gets the line when OK is pressed (null: there was none, and nothing was typed)

### String describe( line: SpeechLine ) {#method-describe}

The line in a sentence: its words, or the emote it does

