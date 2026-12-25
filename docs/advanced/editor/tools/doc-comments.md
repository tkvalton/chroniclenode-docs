<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# DocComments

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The "##" lines over the exported settings of a script, as tooltips. An export written on one line (`@export var x`) counts as one written over two.

## Methods

| | |
|---|---|
| `Dictionary` | [of](#method-of)( `script: GDScript` ) *static* |
| `void` | [tip_rows](#method-tip-rows)( `root: Node, tips: Dictionary` ) *static* |

## Method descriptions

### Dictionary of( script: GDScript ) {#method-of}

&#123;setting name: its comment&#125;

### void tip_rows( root: Node, tips: Dictionary ) {#method-tip-rows}

Gives the tooltips of a table &#123;label text: tip&#125; to the rows of a form made in code, the label and every control beside it. A row that has one keeps its own

