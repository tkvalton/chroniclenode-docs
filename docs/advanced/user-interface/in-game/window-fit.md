<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WindowFit

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Keeps a panel of the interface inside the window of the game. A panel that is bigger than the window is drawn smaller, just so much that it fits; one that stands over an edge is moved in. With more room (a bigger window, a smaller interface scale) it gets its size and its place back.

## Description

`watch` once for a panel: it is fitted again whenever it is shown, its content changes its size or the window changes. `wanted` gives the scale the panel would like (the interface scale of the player); it is never drawn bigger than that. A place the player dragged a panel to is kept as long as it is inside.

## Methods

| | |
|---|---|
| `void` | [watch](#method-watch)( `panel: Control, wanted: Callable = Callable()` ) *static* |
| `void` | [keep_apart](#method-keep-apart)( `panel: Control, open: Callable` ) *static* |
| `void` | [arrange](#method-arrange)( `panels: Array[Control]` ) *static* |
| `Rect2` | [drawn](#method-drawn)( `panel: Control` ) *static* |
| `void` | [fit](#method-fit)( `panel: Control` ) *static* |
| `void` | [move_in](#method-move-in)( `panel: Control, drawn_at: Rect2, room: Vector2` ) *static* |
| `Vector2` | [shift_into](#method-shift-into)( `drawn_at: Rect2, room: Vector2` ) *static* |
| `Rect2` | [box_of](#method-box-of)( `panel: Control` ) *static* |
| `void` | [take_back](#method-take-back)( `panel: Control` ) *static* |

## Constants

- `StringName` **MOVED_META** = `&"window_fit_moved"` - The meta of a panel that was moved in: &#123;"before": its offsets until then, "after": the ones that left it with&#125;
- `StringName` **WANTED_META** = `&"window_fit_wanted"` - The meta of a panel that is watched: the Callable that gives its scale
- `StringName` **NEIGHBOURS_META** = `&"window_fit_neighbours"` - The meta of a panel that shares the screen with others: the Callable that gives the ones that are open now
- `float` **GAP** = `8.0` - What stays free between two panels that stand beside each other, in pixels
- `StringName` **GROUP** = `&"window_fit"` - The group of the panels that are watched

## Method descriptions

### void watch( panel: Control, wanted: Callable = Callable() ) {#method-watch}

Fits the panel now and from now on. `wanted` returns a float (the scale it would like); without one that is 1

### void keep_apart( panel: Control, open: Callable ) {#method-keep-apart}

Panels that can be open at the same time stand beside each other: where two overlap they move apart, just so far as needed, and where the window has no room for both they get smaller. `open` returns the ones that are open now (Array[Control]). Alone again, a panel has its size and its place back. Call it after `watch`

### void arrange( panels: Array[Control] ) {#method-arrange}

Fits all these panels and moves them apart

### Rect2 drawn( panel: Control ) {#method-drawn}

Where the panel is on the screen

### void fit( panel: Control ) {#method-fit}

Fits the panel now

### void move_in( panel: Control, drawn_at: Rect2, room: Vector2 ) {#method-move-in}

Moves a panel that stands over an edge of the window in; `take_back` puts it back. `drawn_at` is where it is on the screen

### Vector2 shift_into( drawn_at: Rect2, room: Vector2 ) {#method-shift-into}

How far something has to move to stand inside the window

### Rect2 box_of( panel: Control ) {#method-box-of}

What the panel takes, in its own coordinates: its size, or for a holder that is no container the boxes it holds

### void take_back( panel: Control ) {#method-take-back}

Puts a panel that was moved in back where it was, unless the player dragged it since

