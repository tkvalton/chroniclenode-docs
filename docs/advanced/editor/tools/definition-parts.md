<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# DefinitionParts

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The parts the toolkit knows that live inside a definition: a specialization (of a proficiency or a profession), a node of a skill tree and a response (of the conversation of a placed NPC or object). They are registered in PropertySelectorRegistry, which says how a project registers its own. Each source gets the values of the settings it needs and gives &#123;"owner", "parts": [&#123;"id", "name"&#125;]&#125;, or &#123;"choose": what to choose first&#125;.

## Methods

| | |
|---|---|
| `void` | [register_all](#method-register-all)() *static* |

## Constants

- `int` **LINE_LENGTH** = `48`

## Method descriptions

### void register_all() {#method-register-all}

*No description yet.*

