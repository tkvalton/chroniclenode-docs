<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TelegraphArea

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What an ability is about to hit, for the telegraph that warns of it (VFXSelectionTelegraph, Size: Match Ability). It asks the area effect itself where its shape will be (the same functions the hit uses: CollisionEffect._get_collision_shape and _get_collision_transform) and gives the outline that shape cuts out of the ground. The telegraph asks again each frame, so it turns with the caster and goes with a target that moves, as the hit will.

## Variables

| | | |
|---|---|---|
| `Effect` | [effect](#var-effect) |  |
| `Array` | [chain](#var-chain) | `[]` |
| `Variant` | [originator](#var-originator) |  |
| `Variant` | [target](#var-target) |  |
| `EffectInstance` | [parent](#var-parent) |  |
| `Callable` | [record](#var-record) |  |

## Methods

| | |
|---|---|
| `Dictionary` | [find](#method-find)( `effects: Array` ) *static* |
| `TelegraphArea` | [of_ability](#method-of-ability)( `ability: AbilityInstance, on: Variant` ) *static* |
| `TelegraphArea` | [of_delay](#method-of-delay)( `waiting: EffectInstance` ) *static* |
| `TelegraphArea` | [of_step](#method-of-step)( `ability: AbilityInstance, step: AbilityStep, on: Variant, use_record: CastRecord` ) *static* |
| `Dictionary` | [find_after_step](#method-find-after-step)( `active: ActiveAbilityDefinition, step: AbilityStep` ) *static* |
| `Dictionary` | [find_in_ability](#method-find-in-ability)( `active: ActiveAbilityDefinition` ) *static* |
| `Dictionary` | [find_in_children](#method-find-in-children)( `composite: CompositeEffect` ) *static* |
| `Vector2` | [size_of](#method-size-of)( `of: Effect` ) *static* |
| `Dictionary` | [compare](#method-compare)( `telegraph: VFXSelectionTelegraph, found: Dictionary` ) *static* |
| `TelegraphArea` | [at](#method-at)( `point: Variant` ) |
| `bool` | [is_valid](#method-is-valid)() |
| `Dictionary` | [now](#method-now)( `context: Node3D` ) |
| `PackedVector2Array` | [lines_of](#method-lines-of)( `shape: Shape3D, where: Transform3D` ) *static* |
| `PackedVector3Array` | [points_of](#method-points-of)( `shape: Shape3D` ) *static* |

## Constants

- `float` **BODY_HEIGHT** = `1.8` - How far up from the ground a shape is looked for that does not touch the ground (a sphere at the height of the chest): the height of a body
- `int` **MOST_LINES** = `128` - The most lines an outline has (as in the shader)
- `int` **ROUND** = `64`

## Variable descriptions

### Effect effect {#var-effect}

The area effect or the shot

### Array chain = [] {#var-chain}

The effects from the one that is applied down to `effect` (one that applies to its caster moves everything below it to the caster)

### Variant originator {#var-originator}

*No description yet.*

### Variant target {#var-target}

*No description yet.*

### EffectInstance parent {#var-parent}

The effect that will apply it, or null

### Callable record {#var-record}

Gives the CastRecord as it is now (the way the person aims), or not valid

## Method descriptions

### Dictionary find( effects: Array ) {#method-find}

The one area a list of effects hits: &#123;"effect": the area effect or shot or null, "chain": the effects down to it, "why": why there is none ("" when there is one)&#125;

### TelegraphArea of_ability( ability: AbilityInstance, on: Variant ) {#method-of-ability}

What the effects of an ability will hit when its cast is over (its effects on use, else those of its steps)

### TelegraphArea of_delay( waiting: EffectInstance ) {#method-of-delay}

What the child effects of a delayed effect will hit

### TelegraphArea of_step( ability: AbilityInstance, step: AbilityStep, on: Variant, use_record: CastRecord ) {#method-of-step}

What the steps after a Show step will hit, at the place it is shown: the next step that applies an area

### Dictionary find_after_step( active: ActiveAbilityDefinition, step: AbilityStep ) {#method-find-after-step}

*No description yet.*

### Dictionary find_in_ability( active: ActiveAbilityDefinition ) {#method-find-in-ability}

What the effects on use hit, else those of the steps, as they are written in the ability

### Dictionary find_in_children( composite: CompositeEffect ) {#method-find-in-children}

*No description yet.*

### Vector2 size_of( of: Effect ) {#method-size-of}

How wide and how long an area is on the ground, in meters. Zero: it does not reach the ground

### Dictionary compare( telegraph: VFXSelectionTelegraph, found: Dictionary ) {#method-compare}

What the editor says under a telegraph: &#123;"text": String, "wrong": bool&#125;. `found`: what is hit (find)

### TelegraphArea at( point: Variant ) {#method-at}

The same area at another point

### bool is_valid() {#method-is-valid}

*No description yet.*

### Dictionary now( context: Node3D ) {#method-now}

Where the area is now: &#123;"place": Vector3 on the ground, "yaw": float, "outline": the lines around it (from, to, from, to ...; meters from the place, x to its right and y behind it)&#125;. Empty: nothing to show

### PackedVector2Array lines_of( shape: Shape3D, where: Transform3D ) {#method-lines-of}

The lines around what a shape covers of the ground (the plane y = 0 of `where`). A shape that does not reach the ground: the lowest height at which a body there would meet it

### PackedVector3Array points_of( shape: Shape3D ) {#method-points-of}

The corners of a shape (a round one: enough of them)

