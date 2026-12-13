<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# StatSuccessChance

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The success chance of an effect that a stat of its originator can raise: the lockpick (EffectUnlockInteractable) and the pickpocket (AccessEntityInventoryEffect) share it. The effect holds `base_success_chance` (0 to 1), `base_success_chance_style` (its chance style, kept per picker in `_success_states`), `use_stat_modifier`, `stat_id` and `stat_per_percent` (how many points of the stat are one percentage point; 0 or less = the stat adds nothing).

## Methods

| | |
|---|---|
| `float` | [chance_of](#method-chance-of)( `effect: Effect, originator: Object` ) *static* |
| `float` | [stat_bonus](#method-stat-bonus)( `stat_value: float, stat_per_percent: float` ) *static* |
| `bool` | [roll](#method-roll)( `effect: Effect, effect_instance: EffectInstance` ) *static* |
| `String` | [stat_name](#method-stat-name)( `stat_id: int` ) *static* |
| `String` | [description](#method-description)( `effect: Effect` ) *static* |
| `Array[Dictionary]` | [validate](#method-validate)( `effect: Effect, action: String` ) *static* |

## Method descriptions

### float chance_of( effect: Effect, originator: Object ) {#method-chance-of}

The chance of an attempt, 0 to 1: the base, plus 1 % for every `stat_per_percent` points of the originator's stat

### float stat_bonus( stat_value: float, stat_per_percent: float ) {#method-stat-bonus}

The chance (0 to 1) `stat_value` points add: 1 % for every `stat_per_percent` points; nothing when `stat_per_percent` is 0 or less (it used to divide by 0)

### bool roll( effect: Effect, effect_instance: EffectInstance ) {#method-roll}

Rolls an attempt on the combat stream: the effect's success chance style with the picker's state (none: exactly rng.chance, as before)

### String stat_name( stat_id: int ) {#method-stat-name}

The name of the stat for the texts ("Stat 12" when it is not in the database)

### String description( effect: Effect ) {#method-description}

The chance part of the effect's description: " (25% base + Lockpicking/10)", " (25% chance)" or "" for a certain success

### Array[Dictionary] validate( effect: Effect, action: String ) {#method-validate}

The checks of the chance settings (`action`: "unlock", "access" for the messages)

