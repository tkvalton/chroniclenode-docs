<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EffectTraps

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Settings of an effect or an ability that fit together and still do nothing in the game. EffectWarnings asks here. Each says something only when it is sure: what the rest of the data does with a record comes from its files (EffectUsers), and as long as those are not read yet, nothing is said about it

## Methods

| | |
|---|---|
| `Array[String]` | [of_effect](#method-of-effect)( `effect: Effect` ) *static* |
| `Array[String]` | [of_ability](#method-of-ability)( `ability: AbilityDefinition` ) *static* |

## Constants

- `Array[int]` **SHARES** = `[` - The calculations of a Stat Modifier that take a share of the stat: of a stat that is 0 they give nothing
- `Array[String]` **ASKS_FOR_EFFECT** = `[` - Scripts that name an effect and only ask about it or take it away
- `Array[String]` **GIVES_EFFECT** = `["child_effects", "else_effects"]` - Properties that give an effect to somebody although their script asks about one too (the groups)
- `Array[String]` **READS_STAT** = `[` - Scripts that name a stat and only read it
- `Array[String]` **READS_STAT_KEYS** = `["excluded_stats", "template_fixed_stats"]`
- `Array[String]` **GIVES_ABILITY** = `[` - Properties that give an ability to somebody or let them use it, and do not ask whether it was used or is known
- `String` **TOOLKIT** = `"res://addons/chroniclenode/"`
- `Dictionary[String, Array]` **PERCENT_FIELDS** = `{` - The fields of effects that hold a percentage from 0 to 100 (in some others 1 is all of it: those are not here)
- `int` **MANY_STACKS** = `10` - So many stacks make something of a small share

## Method descriptions

### Array[String] of_effect( effect: Effect ) {#method-of-effect}

*No description yet.*

### Array[String] of_ability( ability: AbilityDefinition ) {#method-of-ability}

*No description yet.*

