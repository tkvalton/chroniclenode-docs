<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# GearGifts

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The effects a piece of gear gives its wearer: the one way they are started, remembered and taken back. An item has one (its own effects, its enchants, the bonus of full sockets), a gem has its own (it takes along what is left when it moves to another item), and the equipment of a unit has one for its set and armor class bonuses. Each gift has a key ("gem", "enchant:12").

## Description

Two gifts of the same stacking effect share one EffectInstance. It knows its givers (EffectInstance.givers): a gift that goes takes only its own stacks along, and the effect ends with the last one.

A gift that comes off keeps what of it was used (Effect.get_spent: the cooldown of a proc, what is gone of a shield, the uses), and goes on with that when it comes back. The time that passes counts for a cooldown. One that was used up stays used up. A death, or an effect that ran out by itself, forgets it: the next one is fresh. An item saves it. (Only of the effect itself, not of the effects it starts in turn)

## Variables

| | | |
|---|---|---|
| `Dictionary` | [running](#var-running) | `{}` |
| `Dictionary` | [kept](#var-kept) | `{}` |

## Methods

| | |
|---|---|
| `EffectInstance` | [give](#method-give)( `effect: Effect, wearer: Entity, owner: Object, key: String, manager: CombatManager` ) |
| `void` | [take_back](#method-take-back)( `key: String` ) |
| `void` | [take_back_all](#method-take-back-all)( `prefix: String` ) |
| `bool` | [runs](#method-runs)( `key: String` ) |
| `void` | [forget](#method-forget)( `key: String = ""` ) |
| `void` | [on_ended](#method-on-ended)( `key: String, instance: EffectInstance, reason: EffectInstance.EndReason` ) |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `data: Dictionary` ) |

## Variable descriptions

### Dictionary running =  {#var-running}

What runs now: key -&gt; EffectInstance

### Dictionary kept =  {#var-kept}

What is kept of the gifts that do not run: key -&gt; &#123;"effect": id, "at": game time, and either "used_up" or what Effect.get_spent said&#125;

## Method descriptions

### EffectInstance give( effect: Effect, wearer: Entity, owner: Object, key: String, manager: CombatManager ) {#method-give}

Starts an effect on the wearer. `owner` is what the effect belongs to (the item, the set bonus, the armor class). Gives back the instance that runs now, which is the one of another giver when the effect stacked with it; null when the gift is used up. An effect that is over at once, or was refused, comes back as it is and is not remembered

### void take_back( key: String ) {#method-take-back}

Takes a gift back: its stacks go, the effect goes with the last giver. What of it was used is kept

### void take_back_all( prefix: String ) {#method-take-back-all}

Takes back every gift whose key starts with `prefix`

### bool runs( key: String ) {#method-runs}

Does this gift run? (An effect that ended went back to the pool and may run for something else)

### void forget( key: String = "" ) {#method-forget}

The next time the gift is fresh ("": all of them)

### void on_ended( key: String, instance: EffectInstance, reason: EffectInstance.EndReason ) {#method-on-ended}

The effect ended by itself (EffectInstance tells every giver)

### Dictionary to_save_data() {#method-to-save-data}

What a save keeps: what is kept, and what is used of what runs now

### void from_save_data( data: Dictionary ) {#method-from-save-data}

*No description yet.*

