<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EditorMessages

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The windows the editor answers with. An error is a window that also stays in the Output; several at once are lines of one window, never a pile. A Validate answers with a window when there is something to look at, and with a quiet line when there is nothing. See QuietLine for the rest.

## Methods

| | |
|---|---|
| `void` | [error](#method-error)( `from: Node, message: String` ) *static* |
| `void` | [validation](#method-validation)( `from: Node, name: String, findings: Array` ) *static* |

## Method descriptions

### void error( from: Node, message: String ) {#method-error}

Every error a page sends (the editor connects the pages to this)

### void validation( from: Node, name: String, findings: Array ) {#method-validation}

The answer to Validate. `name` is what was looked at, `findings` one line each

