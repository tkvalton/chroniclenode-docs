<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TimeStyleDebugger

**Inherits:** `EditorDebuggerPlugin`

The editor's side of **Try it** in Types &amp; Groups &gt; Time Styles: sends a time style to the game that runs from the editor (F5, F6, Gameplay Config &gt; Test World) over the editor's debugger connection. The game's ChronoManager listens for it (EngineDebugger capture TimeStyles.TRY_CAPTURE) and plays it as a pulse. The plugin of the toolkit adds one when it starts; `current` is that one.

## Variables

| | | |
|---|---|---|
| `TimeStyleDebugger` | [current](#var-current) |  |

## Methods

| | |
|---|---|
| `int` | [send_try](#method-send-try)( `style: TimeStyle` ) *static* |

## Variable descriptions

### TimeStyleDebugger current {#var-current}

The one the plugin added (null when the toolkit's plugin is not running)

## Method descriptions

### int send_try( style: TimeStyle ) {#method-send-try}

Sends a style to every game that runs from the editor. Returns how many got it (0 = no game runs, or the plugin is not running)

