<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MailMarkUI

**Inherits:** [HUDUIElement](/advanced/user-interface/hud/hudui-element) < [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

The mark of unread letters on the HUD: a mailbox with the number of them, hidden when there are none. The interface makes one under the mini map when the HUD of the scene has none; put this script on a Control of your own HUD to place it yourself. Where letters can be read anywhere (Gameplay Config &gt; General &gt; Mail) a click opens the mail.

## Methods

| | |
|---|---|
| `void` | [initialize_ui](#method-initialize-ui)( `p_system_hub: GameHost.SystemHub` ) |
| `int` | [get_count](#method-get-count)() |
| `void` | [refresh](#method-refresh)() |

## Signals

### panel_toggle_requested( panel_name: String ) {#signal-panel-toggle-requested}

Asks the interface to open or close the panel of this name

## Method descriptions

### void initialize_ui( p_system_hub: GameHost.SystemHub ) {#method-initialize-ui}

Sets the part up with the hub of the game systems: connects the signals it listens to and fills it. *(from [HUDUIElement](/advanced/user-interface/hud/hudui-element))*

### int get_count() {#method-get-count}

How many letters the person at this machine did not read yet

### void refresh() {#method-refresh}

*No description yet.*

