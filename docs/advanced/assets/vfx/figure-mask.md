<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# FigureMask

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

Keeps a telegraph on the ground: while one is shown, the meshes of the figures near it (characters, NPCs, pets, mounts, corpses, what they hold, dropped items) are drawn a second time with a shader that only marks their pixels (the stencil), and the telegraph leaves the marked pixels out. The meshes themselves are not touched, so nothing here gets in the way of glows, fades or outlines on them. No telegraph: nothing is drawn. One node for all telegraphs, under the root of the game.

## Methods

| | |
|---|---|
| `void` | [keep_off_figures](#method-keep-off-figures)( `telegraph: Node3D` ) *static* |
| `void` | [drop](#method-drop)( `telegraph: Node3D` ) *static* |
| `int` | [count](#method-count)() *static* |

## Constants

- `Shader` **MASK_SHADER** = `preload("res://addons/chroniclenode/assets/shaders/figure_mask.gdshader")`
- `float` **REACH** = `6.0` - A figure counts when its place is this much outside of a telegraph (a mount or a boss reaches far)
- `float` **LOOK_EVERY** = `0.2` - How often it is looked up who is near, and what they wear, in seconds

## Method descriptions

### void keep_off_figures( telegraph: Node3D ) {#method-keep-off-figures}

`telegraph` is shown from now on, until it leaves the world or drop() is called

### void drop( telegraph: Node3D ) {#method-drop}

*No description yet.*

### int count() {#method-count}

How many meshes are marked now (for a test)

