<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# HasLetterCondition

**Inherits:** [EntityCondition](/advanced/shared-systems/condition-bases/entity-condition) < [Condition](/advanced/shared-systems/condition-bases/condition) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Checks the mailbox of a player's person: has it a letter (in some state), or was it ever sent there?

## Properties

| | | |
|---|---|---|
| `int` | [letter_id](#prop-letter-id) | `0` |
| `LetterState` | [letter_state](#prop-letter-state) | `LetterState.IN_THE_MAILBOX` |
| `bool` | [invert_check](#prop-invert-check) | `false` |

## Methods

| | |
|---|---|
| `bool` | [evaluate_entity](#method-evaluate-entity)( `entity: Entity` ) |
| `String` | [get_entity_description](#method-get-entity-description)() |
| `String` | [get_entity_function_description](#method-get-entity-function-description)() |

## Enumerations

### enum LetterState {#enum-letterstate}

What about the letter

- **IN_THE_MAILBOX** = `0` - It arrived and was not deleted
- **UNREAD** = `1` - It is in the mailbox and was not read yet
- **READ** = `2` - It is in the mailbox and was read
- **HOLDS_THINGS** = `3` - It is in the mailbox and something in it was not taken yet
- **ON_ITS_WAY** = `4` - It was sent and did not arrive yet
- **EVER_SENT** = `5` - It was sent at some time, whatever happened to it since

## Property descriptions

### int letter_id = 0 {#prop-letter-id}

The letter (0 = any letter)

### LetterState letter_state = LetterState.IN_THE_MAILBOX {#prop-letter-state}

What must be true of it

### bool invert_check = false {#prop-invert-check}

The condition is met when this is NOT so

## Method descriptions

### bool evaluate_entity( entity: Entity ) {#method-evaluate-entity}

Override this in subclasses to implement entity-specific evaluation @param entity: The target entity to evaluate @return: true if condition is met for this entity *(from [EntityCondition](/advanced/shared-systems/condition-bases/entity-condition))*

### String get_entity_description() {#method-get-entity-description}

Override this in subclasses to describe the specific entity condition *(from [EntityCondition](/advanced/shared-systems/condition-bases/entity-condition))*

### String get_entity_function_description() {#method-get-entity-function-description}

Override this in subclasses to provide template for inline editing *(from [EntityCondition](/advanced/shared-systems/condition-bases/entity-condition))*

