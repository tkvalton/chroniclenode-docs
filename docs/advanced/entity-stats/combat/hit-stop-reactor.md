<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# HitStopReactor

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

HIT-STOPS: the short freeze that makes a hit feel heavy. It listens to CombatManager.damage_pipeline_completed and, for a hit that counts, plays a time style (Types &amp; Groups &gt; Time Styles). The CombatManager makes it (`combat_manager.hit_stop`). See docs/systems/time-scale-plan.md, 5.2 and Built (phase 3).

## Description

**What makes one.** The trigger tags of the hit that have a Hit-stop (TriggerTagDefinition: critical strike, parry, any tag of yours), a kill, a heavy hit, the player being hurt badly (Gameplay Config &gt; Combat &gt; Hit-stop) and the damage effect's own Hit-stop (DamageEffect.hit_stop_mode on Style, when the hit landed). When a hit gives several, the longest plays. A damage effect with Hit-stop mode on None makes none at all. A tag of the attacker counts when the hit landed (a critical strike that was dodged stops nothing). The ticks of a damage over time and reflected damage never make one: a hit of a ticking effect, and also a hit that a ticking effect gives through its child effects (a poison cloud, an aura that ticks).

**Whose hits.** The player's hits, the player's hits and hurts (the default), or any hit near the camera. With the first two a trigger tag counts only when the player made it happen: its own critical strike, or (with hurts) its own parry, block or dodge; an NPC's critical strike on the player freezes only when the hit is heavy. Near the camera every tag counts. A player's character is one that a person controls now (a companion of the party is not). "Near the camera" is for the whole world only: a hit-stop of the fighters holds characters, so it measures from the nearest member of the party instead, which is the same on every machine of an online game.

**Where.** *Whole world*: a Hit-stop request of the global time scale, key "hitstop" (one at a time, with the minimum gap: TimeScale). *Only the fighters*: the attacker's and the target's own time (LocalTime) at the style's scale, on the Movement, Animation and VFX channels; their casts, swing timers, buffs and cooldowns go on, and so does the world. Each fighter has one at a time under a key of its own ("hitstop:&lt;number&gt;"): a new one replaces it only if it would end later, and none starts within the minimum gap of its last one. *Only the look*: only what this screen shows of the attacker and the target stands still: the drawing of their pose and of their body, in place and facing (a rider or a ridden mount: only its pose; EntityRigComponent.hold_look, a LookHoldModifier on the skeleton), and the effects that run in their time (VFX.set_time_factor), at the style's scale for its hold; their steps are silent meanwhile (jumps, landings and their casts are heard); then the drawn model glides back to the true one. It changes no LocalTime, no time scale, no animation and no body: they go on moving, turning, casting and fighting, every timer runs as before, their rings, nameplates and the camera stay on the body, and what the game reads of the model (a point, a weapon, a seat) is the true one (EntityRigComponent.sync_true_pose). Whole world and Only the fighters are for single-player games; Only the look is the one for online games (multiplayer choice C4: there it is to run only on the screen of the player who landed the hit). One at a time and the gap work as for the fighters. A trigger tag and a damage effect can choose their own Where.

All count in play time and follow the player's setting Hit-stop (Settings &gt; Camera and Screen: it scales the hold, 0 = off), the switches of Gameplay Config &gt; General &gt; Time (Hit-stop slows time for the whole world, Local time effects for the fighters; Only the look changes no time, so no switch turns it off) and a Story request that holds off gameplay. It only reacts: the damage, the death and the rewards are done before it hears of the hit, and it needs no UI.

From code: `system_hub.combat_manager.hit_stop.play(style, GameplayConfig.HitStopWhere.ONLY_THE_FIGHTERS, attacker, target)`.

## Variables

| | | |
|---|---|---|
| `GameHost.SystemHub` | [system_hub](#var-system-hub) |  |

## Methods

| | |
|---|---|
| `void` | [on_damage](#method-on-damage)( `result: DamageResult` ) |
| `Dictionary` | [choose](#method-choose)( `result: DamageResult` ) |
| `DamageEffect` | [damage_effect_of](#method-damage-effect-of)( `result: DamageResult` ) *static* |
| `bool` | [is_tick](#method-is-tick)( `effect: EffectInstance` ) *static* |
| `bool` | [play](#method-play)( `style: TimeStyle, where: GameplayConfig.HitStopWhere, attacker: Variant = null, target: Variant = null` ) |
| `bool` | [is_where_enabled](#method-is-where-enabled)( `where: GameplayConfig.HitStopWhere` ) *static* |
| `float` | [player_strength](#method-player-strength)() *static* |
| `float` | [hold_of](#method-hold-of)( `style: TimeStyle` ) *static* |
| `float` | [seconds_of](#method-seconds-of)( `style: TimeStyle` ) *static* |
| `void` | [step](#method-step)( `seconds: float` ) |
| `void` | [clear](#method-clear)() |
| `bool` | [is_frozen](#method-is-frozen)( `entity: Entity` ) |
| `bool` | [is_look_held](#method-is-look-held)( `entity: Entity` ) |

## Constants

- `StringName` **WORLD_KEY** = `&"hitstop"` - The key of the whole world's request
- `String` **LOCAL_KEY_PREFIX** = `"hitstop:"` - The prefix of the keys of the fighters' sources ("hitstop:&lt;number&gt;")
- `int` **LOCAL_CHANNELS** = `LocalTime.Channel.MOVEMENT | LocalTime.Channel.ANIMATION | LocalTime.Channel.VFX` - What a fighter's hit-stop freezes: not its actions (a cast, the swing timer) and not its timers (buffs, cooldowns)
- `String` **LOOK_KEY_PREFIX** = `"hitstop_look:"` - The prefix of the keys of a look hold on the effects of a fighter ("hitstop_look:&lt;number&gt;", a source of each effect's own time, not of the fighter's)
- `int` **MAX_PARENT_DEPTH** = `16` - How many parent effects up a hit is looked at to know whether a ticking effect gave it

## Variable descriptions

### GameHost.SystemHub system_hub {#var-system-hub}

The hub of the game systems

## Method descriptions

### void on_damage( result: DamageResult ) {#method-on-damage}

A hit was resolved: plays the hit-stop it gives, if any

### Dictionary choose( result: DamageResult ) {#method-choose}

The hit-stop a hit gives: &#123;"style": TimeStyle, "where": GameplayConfig.HitStopWhere&#125;, the longest of its trigger tags, the kill, the heavy hit, the player hurt badly and the damage effect's own; &#123;&#125; when there is none (also for any hit of a damage effect with Hit-stop mode on None). One whose Where is turned off in Gameplay Config &gt; General &gt; Time does not count

### DamageEffect damage_effect_of( result: DamageResult ) {#method-damage-effect-of}

The damage effect that dealt a hit (null for damage from code, or from something else)

### bool is_tick( effect: EffectInstance ) {#method-is-tick}

Is a hit of this effect a tick of a damage over time: the effect ticks, or a ticking effect gave it as one of its children (a poison cloud, an aura that ticks: their damage is an immediate effect of its own on each tick)?

### bool play( style: TimeStyle, where: GameplayConfig.HitStopWhere, attacker: Variant = null, target: Variant = null ) {#method-play}

Plays a hit-stop with a time style, on the whole world, only on the fighters or only on their look (the attacker and the target; either may be null or no entity). False when none started: the player's setting is 0, the switch of its kind is off, a Story request holds off gameplay, or a longer one or the minimum gap is in the way

### bool is_where_enabled( where: GameplayConfig.HitStopWhere ) {#method-is-where-enabled}

Is a Where turned on in Gameplay Config &gt; General &gt; Time (Hit-stop slows time for the whole world, Local time effects for the fighters)? Only the look changes no time: no switch there turns it off (Hit-stop On and the player's setting do)

### float player_strength() {#method-player-strength}

The player's setting Hit-stop (0 = off, 1 = as the game made it). It belongs to this machine, which suits Only the look (a look of this screen). With Only the fighters it decides how long a fighter is held, so in an online game the machine that decides the movement would have to decide it too

### float hold_of( style: TimeStyle ) {#method-hold-of}

The seconds a style stays at its scale as a hit-stop (one with no hold of its own: TimeScale.PULSE_DEFAULT_HOLD)

### float seconds_of( style: TimeStyle ) {#method-seconds-of}

How long a style lasts as a hit-stop, with its eases (the longest one of a hit plays)

### void step( seconds: float ) {#method-step}

Moves the hit-stops of the fighters and the look holds on by seconds of play time (_process calls it each frame while there are any; a test may call it with its own numbers)

### void clear() {#method-clear}

Ends every hit-stop of the fighters and every look hold at once (a map change, a load, the way back to the main menu: GameHost.SystemHub.reset_time)

### bool is_frozen( entity: Entity ) {#method-is-frozen}

Is this fighter in a hit-stop of its own now?

### bool is_look_held( entity: Entity ) {#method-is-look-held}

Is the look of this fighter held now (Only the look)?

