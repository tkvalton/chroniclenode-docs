<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TimeScaleExtras

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What a time style does besides the scale: the party's speed in slow motion, the muffle of the world's sounds and the volume of the music. The TimeScale works the values out from its requests (get_player_time_factor, get_muffle, get_music_volume); the ChronoManager holds one of these (`chrono_manager.extras`) and puts them on the game. Phase 5 of the time scale (2026-12-16): see docs/systems/time-scale-plan.md, "Built (phase 5: player speed, muffle and music)".

## Description

**Player speed in slow motion.** Every character of the party (`party_manager.players`: in co-op, every player's character; never only "the current player") gets a source of local time, PLAYER_SPEED_KEY, on the Movement and Animation channels at the factor of the time scale: it moves and animates at max(scale, player speed) of normal while the world crawls; its own sounds (footsteps, casts; never its voice) too, as every entity's own sounds follow its local time (SfxPlayerPool.own_sound_factor: 0.6 here). Its casts, cooldowns, effects and actions stay on game time, and so does the animation of an ability (its cast, channel or swing: EntityAnimationPlayer.get_ability_time_ratio), so it keeps to its cast. The party is looked at again every frame while it lasts, so a member who joins, a character who respawns and the party on a new map get it too; a member who leaves, dies or goes to the reserve loses it. With the style's *Player speed also covers casts and attacks* (TimeStyle.player_speed_covers_actions, 2026-12-17) the source also takes the Actions and Timers channels (PLAYER_SPEED_ACTION_CHANNELS): casts, channels, the swing timer, cooldowns and the global cooldown follow it through local time, and the animation of an ability plays at its own speed (its ratio stays 1). It is part of a style of the global time scale, not a local time effect: Gameplay Config's Local time effects switch does not turn it off (the switch of the request's kind does: a kind that is off makes no request). **Pets, summons and mounts** (2026-12-16): what a living member brings along gets the same source (sped_with): the pets it owns (PetManagerComponent's `active_pets`: every summoned creature is a Pet) and their own pets in turn, and the creature or vehicle it rides (Entity.get_mount), so the horse does not crawl under a rider at the player speed. A pet summoned during the slow motion gets it on the next frame; a pet dismissed or dead, a ride that ends, and the pets of a member who leaves, goes to the reserve or dies (they are dismissed with it) lose it. A summoned object (an InteractableObject: a totem, a trap) has no local time and stays with the world.

**Muffle.** A low-pass filter (AudioEffectLowPassFilter) on each bus of `muffle_buses` (SFX and Ambience), added while a style muffles and taken off when it is back to 0. 1 cuts above MUFFLE_FULL_HZ; the cutoff moves evenly in octaves. Music, Voice and UI are never muffled.

**Music volume.** An amplifier (AudioEffectAmplify) on `music_bus` (Music), taken off at 1. The music players (crossfades, Dynamic Music and its stinger duck, the pause menu's music) and the bus volume the player chose in the settings are never touched: this is an offset on top of them. While the pause menu's music plays (in any pause style: set_menu_music) the duck is lifted over TimeScale.PAUSE_SOUND_FADE real seconds and comes back the same way when the menu closes, so that music plays at its own volume. The muffle stays: it is the world's (under Full pause the world's sounds are paused anyway). When the menu's music does not play (Keep running with Gameplay Config's pause_menu_music_keep_running off) the duck stays too: the game's music goes on.

**Buses.** A bus that is missing is warned about once and left out. The effects are put after any the bus has (an audio zone's, AudioProfileStack); each owner takes off only its own.

## Variables

| | | |
|---|---|---|
| `Array[StringName]` | [muffle_buses](#var-muffle-buses) | `[&"SFX", &"Ambience"]` |
| `StringName` | [music_bus](#var-music-bus) | `&"Music"` |

## Methods

| | |
|---|---|
| `void` | [apply_party](#method-apply-party)( `players: Array, factor: float, covers_actions: bool = false` ) |
| `Array` | [sped_with](#method-sped-with)( `member: Entity` ) *static* |
| `bool` | [has_sped](#method-has-sped)() |
| `bool` | [covers_actions](#method-covers-actions)() |
| `Array` | [get_sped](#method-get-sped)() |
| `void` | [set_muffle](#method-set-muffle)( `muffle: float` ) |
| `void` | [set_music_volume](#method-set-music-volume)( `volume: float` ) |
| `void` | [set_menu_music](#method-set-menu-music)( `on: bool` ) |
| `void` | [advance](#method-advance)( `real_delta: float` ) |
| `float` | [get_menu_music_lift](#method-get-menu-music-lift)() |
| `float` | [get_applied_music_volume](#method-get-applied-music-volume)() |
| `float` | [muffle_cutoff](#method-muffle-cutoff)( `muffle: float` ) *static* |
| `float` | [music_volume_db](#method-music-volume-db)( `volume: float` ) *static* |
| `AudioEffectLowPassFilter` | [get_filter](#method-get-filter)( `bus: StringName` ) |
| `AudioEffectAmplify` | [get_amplifier](#method-get-amplifier)() |
| `void` | [clear](#method-clear)() |

## Constants

- `StringName` **PLAYER_SPEED_KEY** = `&"player_speed"` - The key of the party's source of local time
- `int` **PLAYER_SPEED_CHANNELS** = `LocalTime.Channel.MOVEMENT | LocalTime.Channel.ANIMATION` - The channels the player speed changes: movement and animation only (decision 14 of the plan)
- `int` **PLAYER_SPEED_ACTION_CHANNELS** = `LocalTime.Channel.ACTIONS | LocalTime.Channel.TIMERS` - The channels it adds when the style's player speed also covers casts and attacks: the casts, channels and swing timer (Actions) and the cooldowns (Timers)
- `float` **NO_FILTER_HZ** = `20500.0` - The cutoff of the low-pass at a muffle of 0 (lets everything through; the filter is taken off there anyway)
- `float` **MUFFLE_FULL_HZ** = `800.0` - The cutoff of the low-pass at a muffle of 1 (a strong muffle, as through a wall)
- `float` **SILENT_DB** = `-80.0` - The quietest the amplifier goes (a music volume of 0)

## Variable descriptions

### Array[StringName] muffle_buses = [&amp;"SFX", &amp;"Ambience"] {#var-muffle-buses}

The buses the muffle is put on (the toolkit's names, AudioBusUtility.REQUIRED_BUSES). A coder may change the list before a style muffles

### StringName music_bus = &amp;"Music" {#var-music-bus}

The bus the music volume is put on

## Method descriptions

### void apply_party( players: Array, factor: float, covers_actions: bool = false ) {#method-apply-party}

Gives every living character of `players` the source PLAYER_SPEED_KEY at `factor` (1 = none: the source is taken away from all), and takes it from those that hold it but are not in the list any more (left the party, went to the reserve) or are dead. `covers_actions`: the source also takes the Actions and Timers channels (casts and cooldowns). Cheap when nothing is sped up; the ChronoManager calls it when the factor changes and every frame while it is not 1

### Array sped_with( member: Entity ) {#method-sped-with}

A party member and what it brings along at its speed: the creature or vehicle it rides and the pets it owns, and their pets in turn (a living pet in the tree, once each; see the top of the class)

### bool has_sped() {#method-has-sped}

Does any character hold the player speed now (so it must be taken away when the factor is back to 1)?

### bool covers_actions() {#method-covers-actions}

Does the party's source cover its casts and attacks now (the Actions and Timers channels)?

### Array get_sped() {#method-get-sped}

The characters that hold the player speed now (with their pets and mounts)

### void set_muffle( muffle: float ) {#method-set-muffle}

Muffles the sounds of the world (0 = not at all, 1 = strongest): a low-pass on each bus of muffle_buses, taken off at 0

### void set_music_volume( volume: float ) {#method-set-music-volume}

Sets the volume of the music (1 = untouched): an amplifier on music_bus, taken off at 1 (lifted while the pause menu's music plays: set_menu_music)

### void set_menu_music( on: bool ) {#method-set-menu-music}

The pause menu's music plays (on) or not (the ChronoManager says so every frame): while it plays the music duck is lifted, so it plays at its own volume. The lift moves over TimeScale.PAUSE_SOUND_FADE real seconds (advance)

### void advance( real_delta: float ) {#method-advance}

Moves the lift of the music duck on by a real delta (the ChronoManager calls it every frame)

### float get_menu_music_lift() {#method-get-menu-music-lift}

How far the music duck is lifted for the pause menu's music now (0 = not at all, 1 = fully)

### float get_applied_music_volume() {#method-get-applied-music-volume}

The volume the music bus is at now (1 = untouched): the styles' music volume, lifted while the pause menu's music plays

### float muffle_cutoff( muffle: float ) {#method-muffle-cutoff}

The cutoff of the low-pass for a muffle (0 to 1): from NO_FILTER_HZ to MUFFLE_FULL_HZ, evenly in octaves (0.6 is about 2.9 kHz)

### float music_volume_db( volume: float ) {#method-music-volume-db}

The amplifier's dB for a music volume (0 to 1): 0.5 is about -6 dB, 0 is SILENT_DB

### AudioEffectLowPassFilter get_filter( bus: StringName ) {#method-get-filter}

The low-pass this put on a bus (null when there is none: no muffle now, or the bus is missing)

### AudioEffectAmplify get_amplifier() {#method-get-amplifier}

The amplifier this put on the music bus (null when the music is untouched)

### void clear() {#method-clear}

Takes everything away at once: the effects on the buses and the party's source (the ChronoManager leaves the tree)

