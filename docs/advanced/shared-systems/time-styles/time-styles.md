<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TimeStyles

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The presets of the time styles (the database type `time_style`, `src/data/time_styles/<id>.tres`, the tab Types &amp; Groups &gt; Time Styles) and what the fields and the tab need of them: the list, the shipped presets by id, inline copies, the data that uses a preset (Used by), the default style of a user with no style, and what "Try it" sends to the game. See docs/systems/time-scale-plan.md (section 6).

## Methods

| | |
|---|---|
| `bool` | [is_preset](#method-is-preset)( `style: Resource` ) *static* |
| `Array[TimeStyle]` | [presets](#method-presets)() *static* |
| `TimeStyle` | [get_preset](#method-get-preset)( `id: int` ) *static* |
| `TimeStyle` | [create_preset](#method-create-preset)( `preset_name: String` ) *static* |
| `TimeStyle` | [inline_copy](#method-inline-copy)( `style: TimeStyle` ) *static* |
| `TimeStyle` | [shipped](#method-shipped)( `id: int` ) *static* |
| `TimeStyle` | [built_in](#method-built-in)( `id: int` ) *static* |
| `String` | [shipped_name](#method-shipped-name)( `id: int` ) *static* |
| `TimeStyle` | [while_open_style](#method-while-open-style)( `style: TimeStyle` ) *static* |
| `Dictionary` | [while_open_default](#method-while-open-default)() *static* |
| `String` | [while_open_text](#method-while-open-text)( `mode: WhileOpen, style: TimeStyle` ) *static* |
| `Array[String]` | [users_of](#method-users-of)( `preset: TimeStyle` ) *static* |
| `Dictionary` | [try_options](#method-try-options)( `style: TimeStyle` ) *static* |
| `bool` | [play_try](#method-play-try)( `time_scale: TimeScale, options: Dictionary` ) *static* |

## Enumerations

### enum WhileOpen {#enum-whileopen}

Time while open: what a window (PanelUI) or a popup (PopupUI) does to time while it is on the screen

- **RUNS** = `0` - The world goes on as if nothing were open
- **SLOW** = `1` - The world slows to a time style (an Interface request of the time scale)
- **STOP** = `2` - The world stops and gameplay input is off, as in the pause menu (a Pause request)

## Constants

- `String` **DATABASE_TYPE** = `"time_style"` - The database type of the presets
- `int` **HIT_STOP_LIGHT_ID** = `5320001` - The presets that ship with the toolkit (section 6 of the plan). A user with no style falls back on one of them by id, else on the same numbers built in
- `int` **HIT_STOP_HEAVY_ID** = `5320002`
- `int` **KILL_ID** = `5320003`
- `int` **BULLET_TIME_ID** = `5320004`
- `int` **DRAMATIC_ID** = `5320005`
- `int` **INVENTORY_SLOW_ID** = `5320006`
- `int` **MENU_SLOW_ID** = `5320007`
- `int` **PLAYER_DEATH_ID** = `5320008`
- `Dictionary` **SHIPPED** = `{` - The shipped presets: id -&gt; &#123;"name", "scale", "hold", "ease_in", "ease_out", "sounds"&#125; and, when not the default, "muffle", "player_speed", "player_speed_covers_actions", "music_volume" (the numbers a missing preset is built with). Section 6 of the plan: only Bullet time is muffled; no preset changes the player speed or the music
- `int` **WHILE_OPEN_ID** = `INVENTORY_SLOW_ID` - The preset a window or a popup on Slow uses with no style of its own
- `StringName` **TRY_KEY** = `&"try_time_style"` - The key of the request "Try it" makes in the game
- `float` **TRY_SECONDS** = `2.0` - How long "Try it" holds a style that has no hold of its own (seconds of play time), before its ease out
- `String` **TRY_CAPTURE** = `"chroniclenode_time"` - The name of the debugger capture of the game that receives "Try it" (the editor sends "&lt;capture&gt;:try_style")
- `String` **TRY_MESSAGE** = `"try_style"`

## Method descriptions

### bool is_preset( style: Resource ) {#method-is-preset}

Is this style a preset of the database (its own file), not an inline style?

### Array[TimeStyle] presets() {#method-presets}

The presets, by name

### TimeStyle get_preset( id: int ) {#method-get-preset}

A preset by id (null when there is none)

### TimeStyle create_preset( preset_name: String ) {#method-create-preset}

Makes and saves a preset (null when it cannot be made)

### TimeStyle inline_copy( style: TimeStyle ) {#method-inline-copy}

A copy of a style to hold inline (a preset's copy loses its id, so it is not a preset)

### TimeStyle shipped( id: int ) {#method-shipped}

A shipped preset by id; when it was deleted (or the database has no such file), a style with the same numbers, made here (not saved)

### TimeStyle built_in( id: int ) {#method-built-in}

A style with the numbers of a shipped preset (null for an id that is not one)

### String shipped_name( id: int ) {#method-shipped-name}

The name of a shipped preset ("Bullet time"), for the Default of a field

### TimeStyle while_open_style( style: TimeStyle ) {#method-while-open-style}

The style a window or a popup on Slow uses: its own, else the shipped preset Inventory slow

### Dictionary while_open_default() {#method-while-open-default}

What Default means for the slow style of a window or a popup (&#123;"name", "text"&#125;, for the TimeStyleField)

### String while_open_text( mode: WhileOpen, style: TimeStyle ) {#method-while-open-text}

What a Time while open does, in a few words ("" for Runs): "stops time", "slows time (Inventory slow)"

### Array[String] users_of( preset: TimeStyle ) {#method-users-of}

Where a preset is used: one line per data file that refers to it ("Effect 1128977: Bloodfury"). Reads the files of src/data as text (a reference to the preset's file or uid), the same way the random style presets are found

### Dictionary try_options( style: TimeStyle ) {#method-try-options}

What "Try it" asks the game for: the fields of a request (TimeScale.pulse options) from a style. A style with no hold of its own is held for TRY_SECONDS

### bool play_try( time_scale: TimeScale, options: Dictionary ) {#method-play-try}

Plays a style tried from the editor in a running game (the ChronoManager's debugger capture calls it): a Story pulse with the key TRY_KEY, so a second try replaces the first. False when there is no time scale

