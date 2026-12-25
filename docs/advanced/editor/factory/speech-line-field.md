<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SpeechLineField

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

The fields of a spoken line (SpeechLine) in the window of what holds it: a Say task, a Say action of a fight. The line is edited on a copy: get_line() gives the line that was put in as long as nothing was changed, else the copy, which keeps the key of its translations. The text is always the one the developer wrote, not a translation of it.

## Variables

| | | |
|---|---|---|
| `Dictionary` | [fields](#var-fields) | `{}` |
| `DialogManager` | [dialog_manager](#var-dialog-manager) |  |

## Methods

| | |
|---|---|
| `SpeechLine` | [get_line](#method-get-line)() |
| `void` | [set_line](#method-set-line)( `line: SpeechLine` ) |

## Signals

### line_changed() {#signal-line-changed}

Something was changed: get_line() is another line now

## Constants

- `float` **LABEL_WIDTH** = `150.0`

## Variable descriptions

### Dictionary fields =  {#var-fields}

setting -&gt; its control

### DialogManager dialog_manager {#var-dialog-manager}

*No description yet.*

## Method descriptions

### SpeechLine get_line() {#method-get-line}

The line as it is now: null when there was none and nobody typed anything

### void set_line( line: SpeechLine ) {#method-set-line}

*No description yet.*

