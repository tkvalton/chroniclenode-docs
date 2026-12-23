<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SendLetterAction

**Inherits:** [PlayerEventAction](/advanced/events-and-quests/bases/player-event-action) < [EventAction](/advanced/events-and-quests/bases/event-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Sends a letter (Events &amp; Quests &gt; Letters) to the mailbox of a player's person, at once or some game hours later. The members of a single-player party share one mailbox: All Players sends it once

## Properties

| | | |
|---|---|---|
| `int` | [letter_id](#prop-letter-id) | `0` |
| `float` | [after_hours](#prop-after-hours) | `0.0` |
| `bool` | [once_only](#prop-once-only) | `false` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_player_function_description](#method-get-player-function-description)() |
| `bool` | [execute_on_players](#method-execute-on-players)( `players: Array[Player]` ) |

## Property descriptions

### int letter_id = 0 {#prop-letter-id}

The letter

### float after_hours = 0.0 {#prop-after-hours}

How many game hours it is on its way (0 = it arrives at once). Moving time forward brings it sooner

### bool once_only = false {#prop-once-only}

Send it only when this person was never sent this letter before

## Method descriptions

### String get_display_name() {#method-get-display-name}

Return the display name of this Action *(from [EventAction](/advanced/events-and-quests/bases/event-action))*

### String get_player_function_description() {#method-get-player-function-description}

Get template description for child classes to extend *(from [PlayerEventAction](/advanced/events-and-quests/bases/player-event-action))*

### bool execute_on_players( players: Array[Player] ) {#method-execute-on-players}

Override this in child classes to implement player-specific action logic @param players: Array of target players to execute the action on @return: true if action succeeded, false if it failed *(from [PlayerEventAction](/advanced/events-and-quests/bases/player-event-action))*

