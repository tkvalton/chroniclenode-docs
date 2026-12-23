<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ConversationActionSendLetter

**Inherits:** [ConversationAction](/advanced/behaviors/conversations/conversation-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Sends a letter (Events &amp; Quests &gt; Letters) to the mailbox of the player who talks, at once or some game hours later

## Properties

| | | |
|---|---|---|
| `int` | [letter_id](#prop-letter-id) | `0` |
| `float` | [after_hours](#prop-after-hours) | `0.0` |
| `bool` | [once_only](#prop-once-only) | `false` |

## Methods

| | |
|---|---|
| `void` | [execute](#method-execute)( `player: Entity, _conversation_instance: ConversationInstance` ) |
| `Array[Dictionary]` | [validate](#method-validate)() |
| `String` | [get_description](#method-get-description)() |

## Property descriptions

### int letter_id = 0 {#prop-letter-id}

The letter

### float after_hours = 0.0 {#prop-after-hours}

How many game hours it is on its way (0 = it arrives at once)

### bool once_only = false {#prop-once-only}

Send it only when this person was never sent this letter before

## Method descriptions

### void execute( player: Entity, _conversation_instance: ConversationInstance ) {#method-execute}

Runs the action in the conversation.

### Array[Dictionary] validate() {#method-validate}

Checks the settings of the action. Gives the problems found (empty when it is fine).

### String get_description() {#method-get-description}

A short text about what the action does, for the editor.

