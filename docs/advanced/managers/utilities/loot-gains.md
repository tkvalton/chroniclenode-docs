<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# LootGains

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Whose loot gains count for the drops of a loot rule: the amount (loot quantity), the quality (magic find), and the item level when it comes from the receiver. The one who gets the loot (the killer, the one who opens it), or the party's average or its highest, so the magic find of a support player counts too. Each loot rule can choose (LootRule.gains_from); the project default is Gameplay Config &gt; Item Generation (loot_gains_from). A LootGains stands in for the looter where a table asks for gains: it answers modify_gain and modify_gain_int like an entity.

## Variables

| | | |
|---|---|---|
| `Array[Player]` | [members](#var-members) | `[]` |
| `bool` | [highest](#var-highest) | `false` |

## Methods

| | |
|---|---|
| `LootGains` | [of_party](#method-of-party)( `rule: LootRule, hub: Variant, config: GameplayConfig` ) *static* |
| `float` | [modify_gain](#method-modify-gain)( `channel: String, amount: float` ) |
| `int` | [modify_gain_int](#method-modify-gain-int)( `channel: String, amount: int, probabilistic: bool = false` ) |
| `int` | [get_level](#method-get-level)() |

## Enumerations

### enum From {#enum-from}

Whose gains count

- **RECEIVER** = `0` - The one who gets the loot: the killer, or the one who opens it first
- **PARTY_AVERAGE** = `1` - The average of the party's members
- **PARTY_HIGHEST** = `2` - The best of the party's members, for each gain on its own

## Variable descriptions

### Array[Player] members = [] {#var-members}

The members whose gains count

### bool highest = false {#var-highest}

The best of them (on) or their average (off)

## Method descriptions

### LootGains of_party( rule: LootRule, hub: Variant, config: GameplayConfig ) {#method-of-party}

The gains of the party for a rule, or null when the receiver's own count: the rule (or the project) says so, there is no party, or nobody gets the loot yet (On Initialize) or it goes straight to the bag of one player (On Gathered)

### float modify_gain( channel: String, amount: float ) {#method-modify-gain}

An amount after the gains of the members on a channel (GainChannels)

### int modify_gain_int( channel: String, amount: int, probabilistic: bool = false ) {#method-modify-gain-int}

modify_gain for whole numbers; `probabilistic` turns a fraction into a chance of one more

### int get_level() {#method-get-level}

The level that counts as the receiver's

