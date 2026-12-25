<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TimeZoneEffect

**Inherits:** [AreaEffect](/advanced/abilities-and-effects/effects-area/area-effect) < [CollisionEffect](/advanced/abilities-and-effects/effects-base/collision-effect) < [CompositeEffect](/advanced/abilities-and-effects/effects-composite/composite-effect) < [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

TimeZoneEffect is a PLACE WHERE TIME RUNS AT ANOTHER SPEED for what is in it, slower or faster (2026-12-14): the entities, their animations, their buffs and cooldowns, the projectiles that fly through it and the effects that play in it. It is an area effect: its shape, follow, offset, duration, VFX, children and filter are the ones of every area effect. While it lasts:

## Description

- **Entities** in it (as its filter says: everyone, enemies, allies, and *Spares the originator* for "everyone but the caster", a Chronosphere) get a source of their LocalTime with the key `zone:<instance id>:<count>`: they move, animate, cast and attack at the factor, the effects on them play at it and their effects' durations and ticks and their cooldowns count at it (paused at 0). They go back to normal speed when they leave or the zone ends. With other sources (a Time Dilation, another zone) the slowest slow times the fastest haste counts (LocalTimeBlend).
- **Projectiles** fly at the factor of the zones they are in now (one made in the zone flies at its own speed once it is out). At 0 they hang in the air and go on when the zone ends. Whose projectiles: the filter, asked about the one who shot them.
- **Effects that play in it** (VFX on no entity and no projectile) play at the factor.
- The zone's own duration is world time (it never follows the time it changes).
- The factor goes from 0 (stopped) to 3 (a haste of time, LocalTime.MAX_FACTOR).

The zone's look is the VFX you give it (VFX on applied): the zone does not change its own VFX. It needs a duration (or to be persistent): an immediate area does its children once and has no time to change. A map change, a load and the way back to the menu end every zone (LocalTime.clear_zones), and the effect that made it with it (left running, it would be saved, and the load of that save would make the zone again). Gameplay Config &gt; General &gt; Time &gt; Local time effects off: the zone changes no one's time and is in no list; it still plays as an area (its look, its children).

## Properties

| | | |
|---|---|---|
| `float` | [time_factor](#prop-time-factor) | `0.3` |
| `bool` | [spares_originator](#prop-spares-originator) | `false` |
| `float` | [ease_in](#prop-ease-in) | `0.0` |
| `float` | [ease_out](#prop-ease-out) | `0.0` |
| `bool` | [affects_movement](#prop-affects-movement) | `true` |
| `bool` | [affects_animation](#prop-affects-animation) | `true` |
| `bool` | [affects_actions](#prop-affects-actions) | `true` |
| `bool` | [affects_vfx](#prop-affects-vfx) | `true` |
| `bool` | [affects_timers](#prop-affects-timers) | `true` |
| `bool` | [affects_projectiles](#prop-affects-projectiles) | `true` |
| `bool` | [affects_effects_in_zone](#prop-affects-effects-in-zone) | `true` |

## Methods

| | |
|---|---|
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `void` | [tick](#method-tick)( `_effect_instance: EffectInstance` ) |
| `void` | [restore_after_load](#method-restore-after-load)( `effect_instance: EffectInstance` ) |
| `bool` | [contains_point](#method-contains-point)( `effect_instance: EffectInstance, point: Vector3` ) |
| `bool` | [accepts_projectile_of](#method-accepts-projectile-of)( `effect_instance: EffectInstance, shooter: Variant` ) |
| `int` | [get_channels](#method-get-channels)() |
| `bool` | [can_follow_local_time](#method-can-follow-local-time)() |
| `StringName` | [zone_key](#method-zone-key)( `effect_instance: EffectInstance` ) |
| `Array` | [get_affected_entities](#method-get-affected-entities)( `effect_instance: EffectInstance` ) |
| `void` | [on_apply_finished](#method-on-apply-finished)( `effect_instance: EffectInstance` ) |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `String` | [get_editor_description](#method-get-editor-description)() |
| `Array[Dictionary]` | [validate](#method-validate)() |

## Constants

- `String` **KEY_PREFIX** = `"zone:"` - The prefix of the zone's key (and of the sources it gives): "zone:&lt;instance id&gt;:&lt;count&gt;" (the count keeps a zone that eases out apart from a new one of the same pooled instance)
- `String` **ZONE_STATE** = `"time_zone"` - The key of the instance's custom data that holds the zone's state: &#123;"zone": LocalTime.Zone, "maker": the originator, "transform": Transform3D, "entities": [], "vfx": [], "tween": Tween&#125;. One dictionary that the zone's callables and its ease out hold, so the end of an ease out still finds what it slowed after the effect instance was cleaned up (EffectInstance.cleanup empties its custom data right after the end)
- `float` **ZONE_POLL_INTERVAL** = `0.1` - How often the zone looks at who is in it (seconds of game time; an area effect looks every 0.5 s)

## Property descriptions

*Time Zone*

### float time_factor = 0.3 {#prop-time-factor}

How fast time runs in the zone: 0.5 is half speed, 0 stops everything in it in its pose, 2 is twice as fast (a haste of time, at most 3)

### bool spares_originator = false {#prop-spares-originator}

Everyone but the one who made the zone (the caster moves on while the rest stand still): with Affected Targets All, it is "everyone except the caster"

### float ease_in = 0.0 {#prop-ease-in}

Seconds (game time) over which time changes when the zone appears (0: at once)

### float ease_out = 0.0 {#prop-ease-out}

Seconds (game time) over which time goes back to normal speed when the zone ends (0: at once)

### bool affects_movement = true {#prop-affects-movement}

Changes the movement of the entities in it (walking, falling, knockbacks, turning)

### bool affects_animation = true {#prop-affects-animation}

Changes the animations of the entities in it

### bool affects_actions = true {#prop-affects-actions}

Changes the actions of the entities in it (casts, channels, the swing timer, timed uses)

### bool affects_vfx = true {#prop-affects-vfx}

Changes the visual effects on the entities in it

### bool affects_timers = true {#prop-affects-timers}

Changes the durations and ticks of the effects on the entities in it (buffs, damage and heals over time; those with Follows local time) and their cooldowns

### bool affects_projectiles = true {#prop-affects-projectiles}

Changes the projectiles that fly through it (whose: the filter, asked about the shooter)

### bool affects_effects_in_zone = true {#prop-affects-effects-in-zone}

Changes the visual effects that play in it on no entity (an explosion, a ground effect)

## Method descriptions

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

Starts the zone (a tick of a periodic effect does not start it again)

### void tick( _effect_instance: EffectInstance ) {#method-tick}

A tick or another application changes nothing: the zone is there

### void restore_after_load( effect_instance: EffectInstance ) {#method-restore-after-load}

A load makes the zone again: what is saved of it is only that it was there

### bool contains_point( effect_instance: EffectInstance, point: Vector3 ) {#method-contains-point}

Is a point in the zone now?

### bool accepts_projectile_of( effect_instance: EffectInstance, shooter: Variant ) {#method-accepts-projectile-of}

Does the zone change the projectiles of `shooter`? The filter of the zone, asked about the shooter (All: everyone's, but the originator's when it is spared)

### int get_channels() {#method-get-channels}

The channels it changes on the entities in it (a mask of LocalTime.Channel)

### bool can_follow_local_time() {#method-can-follow-local-time}

The zone's own duration is world time: it does not follow the time it changes (a stop at 0 would never end)

### StringName zone_key( effect_instance: EffectInstance ) {#method-zone-key}

The key of the zone and of the sources it gives ("zone:&lt;instance id&gt;:&lt;count&gt;"; empty when the instance has no zone)

### Array get_affected_entities( effect_instance: EffectInstance ) {#method-get-affected-entities}

The entities whose time the zone changes now

### void on_apply_finished( effect_instance: EffectInstance ) {#method-on-apply-finished}

The zone's duration ran out

### String get_effect_description() {#method-get-effect-description}

The text of the effect for tooltips, with its values filled in.

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does (with a warning when the local time effects are off).

### Array[Dictionary] validate() {#method-validate}

Validation

