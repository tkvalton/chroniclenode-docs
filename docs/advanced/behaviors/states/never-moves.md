<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# NeverMoves

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

A character that never leaves its place (NPCDefinition.never_moves): a turret, a totem, a plant that bites. It turns, casts and fights from where it stands. What it does not do is asked here: the navigation takes no order for it, nothing pushes it (unless the NPC says so), a fight looks for enemies it can reach.

## Description

It goes by the definition, so nothing that runs (a cast, a root that ends, a load) can switch it off. NPCs and pets alike: a summoned totem is one too.

## Methods

| | |
|---|---|
| `bool` | [applies_to](#method-applies-to)( `who: Variant` ) *static* |
| `bool` | [holds_against](#method-holds-against)( `who: Variant, source: Variant = null` ) *static* |
| `float` | [get_reach](#method-get-reach)( `who: Entity` ) *static* |
| `bool` | [can_fight](#method-can-fight)( `who: Entity, enemy: Variant` ) *static* |
| `Entity` | [find_enemy](#method-find-enemy)( `who: Entity` ) *static* |
| `bool` | [has_fighting_friend](#method-has-fighting-friend)( `who: Entity` ) *static* |

## Constants

- `float` **LOSE_INTEREST_SECONDS** = `5.0` - This long with nobody in reach, and it leaves the fight (seconds)
- `float` **LOOK_INTERVAL** = `0.5` - How often it looks whether its target is in reach

## Method descriptions

### bool applies_to( who: Variant ) {#method-applies-to}

Does this character never move?

### bool holds_against( who: Variant, source: Variant = null ) {#method-holds-against}

Does it stay where it is although `source` pushes, pulls, throws or swaps it, or water or wind carries it (null)? What it does itself (its own leap, its own teleport) moves it

### float get_reach( who: Entity ) {#method-get-reach}

How far it can harm from where it stands: the longest reach of its basic attack and of its abilities for enemies

### bool can_fight( who: Entity, enemy: Variant ) {#method-can-fight}

Can it fight this one from where it stands: near enough, and in sight?

### Entity find_enemy( who: Entity ) {#method-find-enemy}

The nearest enemy it can fight from where it stands (null: none). Who hides is not seen

### bool has_fighting_friend( who: Entity ) {#method-has-fighting-friend}

Does a friend of its fight go on fighting? One that can walk, or one that stands still too but has its target in reach

