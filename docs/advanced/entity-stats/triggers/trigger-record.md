<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TriggerRecord

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

One trigger (dodge, block, critical strike ...) that fired during a calculation phase of a hit.

## Description

Carries what every consumer of a DamageResult / HealingResult needs: the tag that procs and modifiers filter on, what kind of trigger it was, and the presentation data authored on the trigger (animation, floating text, combat log phrase). See docs/systems/entity-stats.md, section 17.

## Variables

| | | |
|---|---|---|
| `int` | [stat_id](#var-stat-id) | `0` |
| `String` | [stat_name](#var-stat-name) | `""` |
| `String` | [tag](#var-tag) | `""` |
| `Kind` | [kind](#var-kind) | `Kind.NONE` |
| `String` | [animation](#var-animation) | `""` |
| `String` | [message](#var-message) | `""` |
| `String` | [phrase](#var-phrase) | `""` |
| `float` | [magnitude](#var-magnitude) | `0.0` |
| `int` | [application](#var-application) | `0` |
| `int` | [application_priority](#var-application-priority) | `0` |
| `String` | [slot_name](#var-slot-name) | `""` |
| `bool` | [has_voice](#var-has-voice) | `false` |
| `bool` | [has_animation](#var-has-animation) | `false` |
| `bool` | [animation_by_weapon](#var-animation-by-weapon) | `false` |
| `PackedStringArray` | [slot_chain](#var-slot-chain) | `PackedStringArray()` |
| `SFXSelection` | [sound](#var-sound) |  |
| `TimeStyle` | [hit_stop](#var-hit-stop) |  |
| `int` | [hit_stop_where](#var-hit-stop-where) | `0` |

## Methods

| | |
|---|---|
| `TriggerRecord` | [create](#method-create)( `p_stat_id: int, p_stat_name: String, p_tag: String, p_kind: Kind = Kind.NONE, p_animation: String = "", p_message: String = "", p_phrase: String = "", p_magnitude: float = 0.0` ) *static* |
| `bool` | [is_avoid](#method-is-avoid)() |
| `bool` | [is_mitigate](#method-is-mitigate)() |
| `bool` | [is_boost](#method-is-boost)() |

## Enumerations

### enum Kind {#enum-kind}

The options of kind: none, avoid, mitigate, boost.

- **NONE** = `0` - Tag only: sets the tag for paired modifiers, no outcome of its own
- **AVOID** = `1` - Avoids the hit completely (dodge, parry)
- **MITIGATE** = `2` - Reduces the hit through paired modifiers (block)
- **BOOST** = `3` - Increases the hit through paired modifiers (critical strike)

## Variable descriptions

### int stat_id = 0 {#var-stat-id}

Id of the stat that owns the trigger

### String stat_name = "" {#var-stat-name}

The stat whose trigger fired.

### String tag = "" {#var-tag}

The word modifiers require and procs filter on, e.g. "dodge"

### Kind kind = Kind.NONE {#var-kind}

What kind of trigger it was (dodge, block, critical ...).

### String animation = "" {#var-animation}

Animation authored on the trigger: "", "Hit", "Dodge" or "Block"

### String message = "" {#var-message}

Floating text authored on the trigger

### String phrase = "" {#var-phrase}

Combat log phrase template (&#123;attacker&#125; &#123;target&#125; &#123;ability&#125; &#123;damage&#125;); empty = the default for the kind

### float magnitude = 0.0 {#var-magnitude}

What the tag carries (critical strike: the multiplier in percent, multistrike: the extra hits). See TriggerTagDefinition

### int application = 0 {#var-application}

How the magnitude changes the number in the phase where the tag fired (TriggerTagDefinition.Application, 0 = it does not)

### int application_priority = 0 {#var-application-priority}

Where in the modifier order that happens (higher first, like a modifier's processing priority)

### String slot_name = "" {#var-slot-name}

The slot of the trigger (TriggerTagDefinition.get_slot_name), "" for a trigger that has none

### bool has_voice = false {#var-has-voice}

The creature makes the voice call of the slot when it fires

### bool has_animation = false {#var-has-animation}

The creature plays the animation of the slot when it fires, and the slots to try (the slot, then the ones it falls back to)

### bool animation_by_weapon = false {#var-animation-by-weapon}

*No description yet.*

### PackedStringArray slot_chain = PackedStringArray() {#var-slot-chain}

*No description yet.*

### SFXSelection sound {#var-sound}

A sound played at the target when it fires

### TimeStyle hit_stop {#var-hit-stop}

The hit-stop the hit gives when it fires (null = none) and what it freezes (TriggerTagDefinition.HitStopWhere, 0 = as the Gameplay Config says)

### int hit_stop_where = 0 {#var-hit-stop-where}

*No description yet.*

## Method descriptions

### TriggerRecord create( p_stat_id: int, p_stat_name: String, p_tag: String, p_kind: Kind = Kind.NONE, p_animation: String = "", p_message: String = "", p_phrase: String = "", p_magnitude: float = 0.0 ) {#method-create}

A record of a trigger that fired: the stat that rolled it (0 when it was forced), the tag, the kind, the animation and message to show, the combat log phrase and the magnitude

### bool is_avoid() {#method-is-avoid}

Is this an avoid trigger (dodge, parry)?

### bool is_mitigate() {#method-is-mitigate}

Is this a mitigate trigger (block)?

### bool is_boost() {#method-is-boost}

Is this a boost trigger (critical strike)?

