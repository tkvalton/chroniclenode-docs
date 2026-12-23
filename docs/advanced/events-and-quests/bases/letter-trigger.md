<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# LetterTrigger

**Inherits:** [EventTrigger](/advanced/events-and-quests/bases/event-trigger) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [LetterArrivedTrigger](/advanced/events-and-quests/triggers-mail/letter-arrived-trigger), [LetterReadTrigger](/advanced/events-and-quests/triggers-mail/letter-read-trigger), [LetterTakenTrigger](/advanced/events-and-quests/triggers-mail/letter-taken-trigger)

The base of the triggers about a letter (arrived, read, taken). A child says which signal of the MailManager it listens to

## Properties

| | | |
|---|---|---|
| `int` | [letter_id](#prop-letter-id) | `0` |

## Methods

| | |
|---|---|
| `void` | [setup](#method-setup)() |
| `void` | [cleanup](#method-cleanup)() |
| `bool` | [is_triggered](#method-is-triggered)( `event_data: Dictionary` ) |

## Property descriptions

### int letter_id = 0 {#prop-letter-id}

The letter (0 = any letter of the database)

## Method descriptions

### void setup() {#method-setup}

Set up any listeners or connections needed by this trigger *(from [EventTrigger](/advanced/events-and-quests/bases/event-trigger))*

### void cleanup() {#method-cleanup}

Clean up any listeners or connections *(from [EventTrigger](/advanced/events-and-quests/bases/event-trigger))*

### bool is_triggered( event_data: Dictionary ) {#method-is-triggered}

Check if this trigger is currently active *(from [EventTrigger](/advanced/events-and-quests/bases/event-trigger))*

