<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PoissonDiskPlacement

**Inherits:** [PlacementStyle](/advanced/shared-systems/random-styles/placement-style) < [RandomStyle](/advanced/shared-systems/random-styles/random-style) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Points that keep a minimum spacing from the other points of their batch (Poisson-disk sampling by dart throwing): each point tries a number of places and takes the first that is far enough from the others. When the circle is too full for that, it takes the place that is farthest from the others, so the caller always gets its points. On its own (`next_point`, a spawner) the style remembers the last points it placed.

## Description

State: &#123;"placed": the points of the batch&#125;.

## Properties

| | | |
|---|---|---|
| `float` | [min_spacing](#prop-min-spacing) | `1.5` |
| `int` | [attempts](#prop-attempts) | `30` |
| `int` | [memory](#prop-memory) | `32` |

## Methods

| | |
|---|---|
| `String` | [get_style_name](#method-get-style-name)() |
| `String` | [get_style_description](#method-get-style-description)() |
| `Dictionary` | [make_state](#method-make-state)() |
| `void` | [begin_batch](#method-begin-batch)( `state: Dictionary` ) |
| `Array[Vector3]` | [points](#method-points)( `rng: RandomStream, count: int, radius: float, state: Dictionary` ) |
| `Vector3` | [next_point](#method-next-point)( `rng: RandomStream, radius: float, state: Dictionary` ) |
| `String` | [describe](#method-describe)() |
| `Dictionary` | [get_field_descriptions](#method-get-field-descriptions)() |

## Property descriptions

### float min_spacing = 1.5 {#prop-min-spacing}

The least distance between two points of a batch (meters)

### int attempts = 30 {#prop-attempts}

Places each point tries before it settles for the one farthest from the others

### int memory = 32 {#prop-memory}

Points remembered when they are placed one at a time (a spawner): the spacing is kept from these

## Method descriptions

### String get_style_name() {#method-get-style-name}

The name of the style in the editor's lists ("True PRD") *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### String get_style_description() {#method-get-style-description}

One line about what the style does (shown under the field) *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### Dictionary make_state() {#method-make-state}

A new state for one user: a plain Dictionary (so it can be saved later). A style without memory returns &#123;&#125;. The rolls must also work with a state that is empty or was made by another style (read it with state.get(key, default)) *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### void begin_batch( state: Dictionary ) {#method-begin-batch}

Starts a new batch (a style that keeps its points apart forgets the earlier ones) *(from [PlacementStyle](/advanced/shared-systems/random-styles/placement-style))*

### Array[Vector3] points( rng: RandomStream, count: int, radius: float, state: Dictionary ) {#method-points}

A batch of `count` points inside a circle of `radius` (a new batch: what an earlier batch placed is forgotten) *(from [PlacementStyle](/advanced/shared-systems/random-styles/placement-style))*

### Vector3 next_point( rng: RandomStream, radius: float, state: Dictionary ) {#method-next-point}

One more point of the batch that is going on *(from [PlacementStyle](/advanced/shared-systems/random-styles/placement-style))*

### String describe() {#method-describe}

A short text of the style and its settings, for summaries and the event editor ("Pity timer: +5 % a failure, up to 100 %") *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

### Dictionary get_field_descriptions() {#method-get-field-descriptions}

The tooltips of the settings: &#123;variable name: sentence&#125; *(from [RandomStyle](/advanced/shared-systems/random-styles/random-style))*

