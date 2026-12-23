<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# LetterDefinition

**Inherits:** [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

A letter the game can send (Events &amp; Quests &gt; Letters). Its name is the SUBJECT and its description is the TEXT the player reads. It can carry things to take (any reward), and start actions when it is read and when everything in it was taken. A *Send Letter* action (of an event, a quest or a conversation) sends it, at once or some hours later; the MailManager keeps each person's letters.

## Properties

| | | |
|---|---|---|
| `int` | [sender_npc_id](#prop-sender-npc-id) | `0` |
| `String` | [sender_name](#prop-sender-name) | `""` |
| `Texture2D` | [paper](#prop-paper) |  |
| `Array[Reward]` | [things](#prop-things) | `[]` |
| `Array[EventAction]` | [on_read_actions](#prop-on-read-actions) | `[]` |
| `Array[EventAction]` | [on_taken_actions](#prop-on-taken-actions) | `[]` |
| `float` | [life_hours](#prop-life-hours) | `0.0` |

## Methods

| | |
|---|---|
| `String` | [get_sender](#method-get-sender)() |
| `Array[Dictionary]` | [validate](#method-validate)() |

## Property descriptions

### int sender_npc_id = 0 {#prop-sender-npc-id}

The NPC who sent it: the letter shows the NPC's name (0 = nobody of the database; write a name instead)

### String sender_name = "" {#prop-sender-name}

A written sender ("The Harbour Guild"). It wins over the NPC. Reading it gives the translation when the game is played in another language

### Texture2D paper {#prop-paper}

The picture behind the text of the open letter (null = the paper of the window)

### Array[Reward] things = [] {#prop-things}

What the player can take out of the letter. What does not fit in the bag stays in the letter

### Array[EventAction] on_read_actions = [] {#prop-on-read-actions}

What happens the first time a player reads the letter

### Array[EventAction] on_taken_actions = [] {#prop-on-taken-actions}

What happens when the last thing in the letter was taken (never for a letter that carries nothing)

### float life_hours = 0.0 {#prop-life-hours}

How long the letter stays in the mailbox after it arrived, in game hours. Then it is gone, with what is still in it. 0 = it stays

## Method descriptions

### String get_sender() {#method-get-sender}

Who the letter is from, as the player reads it ("" = it does not say)

### Array[Dictionary] validate() {#method-validate}

Checks the settings of the letter. Gives the problems found (empty when it is fine)

