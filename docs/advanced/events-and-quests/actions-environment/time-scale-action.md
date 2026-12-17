<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TimeScaleAction

**Inherits:** [EventAction](/advanced/events-and-quests/bases/event-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Slows or stops the time of the whole game from an event: a cutscene beat, a boss intro, the moment a bridge falls. It makes a **Story** request of the time scale (the ChronoManager's TimeScale) with a time style (a preset of Types &amp; Groups &gt; Time Styles, or a style of its own) under a key, so a later action can release it. See docs/systems/time-scale-plan.md (5.3).

## Description

Commands:

- **Slow**: holds time at the style's scale for *For* seconds (0 = until it is released). By default it holds off gameplay: while it lives, effects (bullet time)

and hit-stops do not count, so a crit does not cut into the cutscene's slow motion.

- **Pulse**: a short slow motion that ends by itself (the style's hold, or *For* when it is set). It does not hold off gameplay by default.
- **Release**: ends the request of the key (it eases back over its own ease out).
- **Release all from events**: ends every request an event made.

*Counts in*: play time (real seconds that stop while the game is paused: the default) or game time (seconds of the slowed world). *Wait until it ends*: the event's next action starts only when the request has ended (a Slow with no time ends only when something releases it).

*Saved*: a save keeps the requests of events (TimeScale.to_save_data), a timed one with the time it has left and one with no time until something releases it. After a load the event goes on where it was: an action that was waiting (Wait until it ends) waits on its restored request instead of asking again, and a later Release still ends it. A map change and the way back to the main menu clear them.

## Properties

| | | |
|---|---|---|
| `Command` | [command](#prop-command) | `Command.SLOW` |
| `TimeStyle` | [style](#prop-style) |  |
| `float` | [seconds](#prop-seconds) | `0.0` |
| `CountsIn` | [counts_in](#prop-counts-in) | `CountsIn.PLAY_TIME` |
| `String` | [key](#prop-key) | `"story"` |
| `bool` | [wait_until_it_ends](#prop-wait-until-it-ends) | `false` |
| `HoldsOff` | [holds_off_gameplay](#prop-holds-off-gameplay) | `HoldsOff.BY_COMMAND` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |
| `StringName` | [request_key](#method-request-key)() |
| `TimeStyle` | [get_style](#method-get-style)() |
| `bool` | [holds_off](#method-holds-off)() |
| `void` | [resume](#method-resume)() |
| `void` | [cleanup](#method-cleanup)() |
| `bool` | [is_waiting](#method-is-waiting)() |
| `Dictionary` | [get_style_default](#method-get-style-default)( `property: StringName` ) |

## Enumerations

### enum Command {#enum-command}

What the action does

- **SLOW** = `0` - Hold time at the style's scale (for some seconds, or until it is released)
- **PULSE** = `1` - A short slow motion that ends by itself
- **RELEASE** = `2` - End the request of the key
- **RELEASE_ALL** = `3` - End every request an event made

### enum CountsIn {#enum-countsin}

The clock the seconds and the eases count in

- **PLAY_TIME** = `0` - Real seconds that stop while the game is paused (the default)
- **GAME_TIME** = `1` - Seconds of the slowed world (a slow of 2 s at 0.5 lasts 4 real seconds)

### enum HoldsOff {#enum-holdsoff}

Whether effects and hit-stops count while the request lives

- **BY_COMMAND** = `0` - Slow holds them off, Pulse does not
- **YES** = `1` - Effects (bullet time) and hit-stops do not count while it lives
- **NO** = `2` - They count: the slowest request wins

## Constants

- `String` **KEY_PREFIX** = `"event:"` - The prefix of the keys of the requests made by events ("event:&lt;key&gt;")

## Property descriptions

### Command command = Command.SLOW {#prop-command}

Slow, Pulse, Release or Release all from events

### TimeStyle style {#prop-style}

How slow and how it eases: a preset of Types &amp; Groups &gt; Time Styles, or a style of its own. None = the shipped preset Dramatic, or the same numbers built in when the preset was deleted

### float seconds = 0.0 {#prop-seconds}

Seconds it lasts after its ease in. Slow: 0 = until it is released. Pulse: 0 = the style's hold

### CountsIn counts_in = CountsIn.PLAY_TIME {#prop-counts-in}

Play time (real seconds that stop in the pause) or game time (seconds of the slowed world)

### String key = "story" {#prop-key}

The name of the request, so a later action can release it ("intro", "boss_rage")

### bool wait_until_it_ends = false {#prop-wait-until-it-ends}

The event's next action starts only when the request has ended

### HoldsOff holds_off_gameplay = HoldsOff.BY_COMMAND {#prop-holds-off-gameplay}

Effects and hit-stops do not count while it lives: by command (Slow yes, Pulse no), yes or no

## Method descriptions

### String get_display_name() {#method-get-display-name}

Return the display name of this Action

### String get_function_description() {#method-get-function-description}

Return a description of this action with parameter placeholders

### StringName request_key() {#method-request-key}

The key of the request: "event:&lt;key&gt;"

### TimeStyle get_style() {#method-get-style}

The style the action uses: its own, else the shipped Dramatic

### bool holds_off() {#method-holds-off}

Does the request hold off gameplay (effects and hit-stops)?

### void resume() {#method-resume}

Runs again after a load (the Event does this for the action that was running): a Slow or Pulse whose request was put back (TimeScale.from_save_data) waits on it; with none (a save from before requests were saved) it asks again

### void cleanup() {#method-cleanup}

Stops waiting (the event was stopped or reset): the request itself stays until it ends or is released

### bool is_waiting() {#method-is-waiting}

Is the action waiting for its request to end?

### Dictionary get_style_default( property: StringName ) {#method-get-style-default}

What Default is for the style field: the shipped Dramatic

