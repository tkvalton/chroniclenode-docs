<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SaveSoon

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

Writes what was changed in the editors a moment later. Every write of a file makes Godot build its FileSystem dock again, half a second in a project of some thousand files, and the editor stands still meanwhile: so the record in memory is always the new one, and only its file waits until nobody types, ticks or drags. Everything that waits is written together (one stop, not one for each file).

## Description

An editor calls `ask` after a change. `now` is for whoever needs the files: another record or page is opened, a game starts, Godot saves or closes, a search reads the files. A text field that is left and the window losing the focus are seen here.

## Variables

| | | |
|---|---|---|
| `float` | [rest](#var-rest) | `0.6 if Engine.is_editor_hint() else 0.0` |
| `float` | [longest](#var-longest) | `4.0` |

## Methods

| | |
|---|---|
| `void` | [ask](#method-ask)( `resource: Resource, page: Control = null, path: String = ""` ) *static* |
| `bool` | [waits](#method-waits)() *static* |
| `void` | [now](#method-now)() *static* |
| `void` | [when_written](#method-when-written)( `ready: Callable` ) *static* |
| `void` | [stop](#method-stop)() *static* |

## Variable descriptions

### float rest = 0.6 if Engine.is_editor_hint() else 0.0 {#var-rest}

How long nothing may happen before the files are written. 0 = at once (a run without the editor: a test that looks at the wait sets it)

### float longest = 4.0 {#var-longest}

So long at most, however long somebody goes on typing

## Method descriptions

### void ask( resource: Resource, page: Control = null, path: String = "" ) {#method-ask}

The file of `resource` is written soon. `page` is the editor it was changed in: when it is hidden or closed the file is written at once

### bool waits() {#method-waits}

*No description yet.*

### void now() {#method-now}

Writes everything that waits

### void when_written( ready: Callable ) {#method-when-written}

Calls `ready` when nothing waits: for what reads the files and shows it, such as "Used by"

### void stop() {#method-stop}

The toolkit is switched off

