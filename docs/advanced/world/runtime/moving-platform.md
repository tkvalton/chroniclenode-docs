<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MovingPlatform

**Inherits:** `AnimatableBody3D`

A platform or a lift: it moves between stops and carries who stands on it. Give it a CollisionShape3D and a look; its first stop is where it stands, each Marker3D under it is the next one. It lives in the MovingPlatforms container of the world scene.

## Description

It carries by itself, in every physics step: characters who stand still, are stunned or are dead and items that lie on it come along too (the engine carries only a body that makes a step of its own). So its body tells the engine no speed. Who jumps on it is taken along sideways while over it. Somebody in its way (under it, beside it, or between it and a roof): it goes back to the stop it came from, waits there and tries again. Nobody is crushed. It runs on game time, also while the ground round it is not loaded. The registry saves where it is on its way (ObjectRegistry.register_platform).

## Properties

| | | |
|---|---|---|
| `int` | [platform_id](#prop-platform-id) | `0` |
| `String` | [platform_name](#prop-platform-name) | `"Platform"` |
| `Starts` | [starts](#prop-starts) | `Starts.BY_ITSELF` |
| `Way` | [way](#prop-way) | `Way.THERE_AND_BACK` |
| `float` | [speed](#prop-speed) | `2.0` |
| `float` | [wait_seconds](#prop-wait-seconds) | `2.0` |
| `bool` | [enabled](#prop-enabled) | `true` |
| `bool` | [npcs_use](#prop-npcs-use) | `true` |
| `bool` | [npcs_send](#prop-npcs-send) | `true` |

## Variables

| | | |
|---|---|---|
| `Array[Vector3]` | [stops](#var-stops) | `[]` |
| `int` | [at_stop](#var-at-stop) | `0` |
| `int` | [to_stop](#var-to-stop) | `-1` |

## Methods

| | |
|---|---|
| `bool` | [is_moving_floor](#method-is-moving-floor)( `floor_body: Object` ) *static* |
| `bool` | [has_ridden_since](#method-has-ridden-since)( `who: Entity, msec: int` ) *static* |
| `void` | [read_stops](#method-read-stops)() |
| `bool` | [is_on_its_way](#method-is-on-its-way)() |
| `Array[CollisionObject3D]` | [get_riders](#method-get-riders)() |
| `bool` | [go_to](#method-go-to)( `stop: int` ) |
| `bool` | [go_on](#method-go-on)() |
| `void` | [set_enabled](#method-set-enabled)( `value: bool` ) |
| `void` | [hold](#method-hold)() |
| `bool` | [is_waiting](#method-is-waiting)() |
| `bool` | [leads_to](#method-leads-to)( `from: int, to: int` ) |
| `float` | [seconds_between](#method-seconds-between)( `from: int, to: int` ) |
| `float` | [seconds_for_all](#method-seconds-for-all)() |
| `Array[Player]` | [players_on](#method-players-on)( `one: CollisionObject3D` ) *static* |
| `bool` | [carries](#method-carries)( `who: Entity` ) |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `data: Dictionary` ) |
| `Array[MovingPlatform]` | [all_in](#method-all-in)( `scene_root: Node` ) *static* |
| `void` | [ensure_id](#method-ensure-id)() |

## Signals

### reached_stop( platform: MovingPlatform, stop: int ) {#signal-reached-stop}

### set_off( platform: MovingPlatform, to_stop: int ) {#signal-set-off}

## Enumerations

### enum Starts {#enum-starts}

What sets it off

- **BY_ITSELF** = `0` - It is always on its way
- **STEPPED_ON** = `1` - When a character of the party stands on it
- **TOLD** = `2` - Only the action Move Platform

### enum Way {#enum-way}

Where it goes after the last stop

- **THERE_AND_BACK** = `0` - Back over the same stops
- **ROUND** = `1` - On to the first stop
- **ONCE** = `2` - It stays there

## Constants

- `Array[int]` **RIDER_LAYERS** = `[`
- `float` **REACH** = `0.12` - How far over the top somebody still stands on it
- `float` **JUMP_REACH** = `4.0` - Up to this height over it a rider who jumped is taken along sideways
- `float` **BLOCKED_WAIT** = `2.0` - How long it waits at the stop it had to go back to, when it has no wait of its own

## Property descriptions

### int platform_id = 0 {#prop-platform-id}

The number that names this platform in its world (the saves, the action and the trigger use it). Given when the node is made

### String platform_name = "Platform" {#prop-platform-name}

*No description yet.*

### Starts starts = Starts.BY_ITSELF {#prop-starts}

*No description yet.*

### Way way = Way.THERE_AND_BACK {#prop-way}

*No description yet.*

### float speed = 2.0 {#prop-speed}

*No description yet.*

### float wait_seconds = 2.0 {#prop-wait-seconds}

How long it stands at each stop

### bool enabled = true {#prop-enabled}

*No description yet.*

### bool npcs_use = true {#prop-npcs-use}

NPCs, enemies and companions whose way leads over it take it by themselves. A stop without ground beside it that they can walk on is left out

### bool npcs_send = true {#prop-npcs-send}

They may send it to where they are, and to where they go (one that goes by itself is not sent). Never while a person who plays stands on it

## Variable descriptions

### Array[Vector3] stops = [] {#var-stops}

The stops in the world, read when the game starts

### int at_stop = 0 {#var-at-stop}

The stop it left last, or stands at

### int to_stop = -1 {#var-to-stop}

The stop it is on its way to; -1 = it stands

## Method descriptions

### bool is_moving_floor( floor_body: Object ) {#method-is-moving-floor}

Does this floor move? (For whoever wants to rest on it: a character on such a floor is carried without making a step)

### bool has_ridden_since( who: Entity, msec: int ) {#method-has-ridden-since}

Has it been carried since then (game time in msec), and is it off the platform again?

### void read_stops() {#method-read-stops}

*No description yet.*

### bool is_on_its_way() {#method-is-on-its-way}

*No description yet.*

### Array[CollisionObject3D] get_riders() {#method-get-riders}

Who and what is on it now

### bool go_to( stop: int ) {#method-go-to}

Sends it to a stop, over the ones between. False when there is no such stop, or it is there

### bool go_on() {#method-go-on}

Sends it to the stop that is next

### void set_enabled( value: bool ) {#method-set-enabled}

*No description yet.*

### void hold() {#method-hold}

It stands here a moment longer (somebody steps on or off)

### bool is_waiting() {#method-is-waiting}

Does it stand and wait before it goes on?

### bool leads_to( from: int, to: int ) {#method-leads-to}

Does it ever get from one stop to the other?

### float seconds_between( from: int, to: int ) {#method-seconds-between}

How long it needs from one stop to another over the ones between, with its waiting (seconds)

### float seconds_for_all() {#method-seconds-for-all}

There and back over all its stops (seconds)

### Array[Player] players_on( one: CollisionObject3D ) {#method-players-on}

The characters of the party that come along with a rider: itself, or who sits on it (a horse, a cart)

### bool carries( who: Entity ) {#method-carries}

Is somebody on it? (Also before it has looked for its riders: after a load)

### Dictionary to_save_data() {#method-to-save-data}

*No description yet.*

### void from_save_data( data: Dictionary ) {#method-from-save-data}

*No description yet.*

### Array[MovingPlatform] all_in( scene_root: Node ) {#method-all-in}

*No description yet.*

### void ensure_id() {#method-ensure-id}

Gives it a number no other platform of the scene has

