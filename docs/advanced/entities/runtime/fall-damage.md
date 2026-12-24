<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# FallDamage

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

How deep one entity falls, and what that costs it (Gameplay Config &gt; Falling; off by default). An entity gets one (`Entity.fall`) when it first leaves the ground while falling hurts. The height is the one between the highest point of the fall and the ground. Water, a flight, a ladder, a ride and being put somewhere end a fall without harm.

## Variables

| | | |
|---|---|---|
| `Entity` | [entity](#var-entity) |  |
| `float` | [top](#var-top) | `-INF` |
| `bool` | [from_flight](#var-from-flight) | `false` |
| `float` | [saved_top](#var-saved-top) | `-INF` |

## Methods

| | |
|---|---|
| `bool` | [counts_for](#method-counts-for)( `who: Entity` ) *static* |
| `float` | [share_of](#method-share-of)( `height: float` ) *static* |
| `void` | [update](#method-update)() |

## Signals

### hurt( height: float, damage: float ) {#signal-hurt}

The entity landed after a fall that hurt: how deep it was, and what it took

## Variable descriptions

### Entity entity {#var-entity}

*No description yet.*

### float top = -INF {#var-top}

The highest point of the fall (world y). -INF = it does not fall

### bool from_flight = false {#var-from-flight}

The fall began with the end of a flight

### float saved_top = -INF {#var-saved-top}

The highest point of a fall a save was made in, until the entity is in the world again

## Method descriptions

### bool counts_for( who: Entity ) {#method-counts-for}

Is this entity hurt by falls?

### float share_of( height: float ) {#method-share-of}

The share of the full health a fall of this height takes

### void update() {#method-update}

Every physics step, after the entity has moved

