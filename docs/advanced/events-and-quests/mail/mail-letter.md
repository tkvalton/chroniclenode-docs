<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MailLetter

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

One letter of one person: in their mailbox, or still on its way. A letter of the database points at its LetterDefinition by id and only keeps what happened to it (read, taken, when it comes and goes). A letter made by the game (what did not fit in the bag) has no definition: it keeps its own texts, as keys with values, and its own things.

## Description

A thing is a dictionary with a `kind`. The kinds of today are rewards. A letter from another player (co-op, later) can add kinds of its own (a real item, money): a kind this version does not know is kept as it is and cannot be taken.

## Variables

| | | |
|---|---|---|
| `int` | [id](#var-id) | `0` |
| `int` | [definition_id](#var-definition-id) | `0` |
| `int` | [batch](#var-batch) | `0` |
| `float` | [arrives_at](#var-arrives-at) | `0.0` |
| `float` | [expires_at](#var-expires-at) | `0.0` |
| `bool` | [arrived](#var-arrived) | `false` |
| `bool` | [read](#var-read) | `false` |
| `Array[int]` | [taken](#var-taken) | `[]` |
| `String` | [sender_key](#var-sender-key) | `""` |
| `String` | [subject_key](#var-subject-key) | `""` |
| `String` | [text_key](#var-text-key) | `""` |
| `Dictionary` | [values](#var-values) | `{}` |
| `Array[Dictionary]` | [own_things](#var-own-things) | `[]` |

## Methods

| | |
|---|---|
| `LetterDefinition` | [get_definition](#method-get-definition)() |
| `String` | [get_sender](#method-get-sender)() |
| `String` | [get_subject](#method-get-subject)() |
| `String` | [get_text](#method-get-text)() |
| `Texture2D` | [get_paper](#method-get-paper)() |
| `Array[Dictionary]` | [get_things](#method-get-things)() |
| `Array[Dictionary]` | [get_things_left](#method-get-things-left)() |
| `bool` | [holds_things](#method-holds-things)() |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `MailLetter` | [from_save_data](#method-from-save-data)( `data: Dictionary` ) *static* |

## Constants

- `String` **REWARD** = `"reward"` - A thing that is a reward: &#123;"kind", "reward": Reward&#125;. Saved as &#123;"kind", "data": SaveValues.encode_resource&#125;

## Variable descriptions

### int id = 0 {#var-id}

The number of the letter, unique in the game (MailManager gives it)

### int definition_id = 0 {#var-definition-id}

The LetterDefinition (0 = a letter made by the game)

### int batch = 0 {#var-batch}

Letters sent together to several people have the same number: what those people share counts once (Reward.get_shared_key). 0 = sent to one

### float arrives_at = 0.0 {#var-arrives-at}

The game hour (ChronoManager.total_game_hours) it arrives, or arrived

### float expires_at = 0.0 {#var-expires-at}

The game hour it is gone (0 = it stays). Set when it arrives

### bool arrived = false {#var-arrived}

*No description yet.*

### bool read = false {#var-read}

*No description yet.*

### Array[int] taken = [] {#var-taken}

The numbers of the things that were taken

### String sender_key = "" {#var-sender-key}

The texts of a letter without a definition: keys (Localization.key) and the values of their &#123;holes&#125;

### String subject_key = "" {#var-subject-key}

*No description yet.*

### String text_key = "" {#var-text-key}

*No description yet.*

### Dictionary values =  {#var-values}

*No description yet.*

### Array[Dictionary] own_things = [] {#var-own-things}

The things of a letter without a definition

## Method descriptions

### LetterDefinition get_definition() {#method-get-definition}

The definition of the letter (null for one made by the game)

### String get_sender() {#method-get-sender}

Who it is from, in the language of the player

### String get_subject() {#method-get-subject}

*No description yet.*

### String get_text() {#method-get-text}

*No description yet.*

### Texture2D get_paper() {#method-get-paper}

*No description yet.*

### Array[Dictionary] get_things() {#method-get-things}

Everything the letter came with: &#123;"index", "kind", "reward" (null for a kind that is not a reward), "taken"&#125;

### Array[Dictionary] get_things_left() {#method-get-things-left}

The things that are still in it

### bool holds_things() {#method-holds-things}

*No description yet.*

### Dictionary to_save_data() {#method-to-save-data}

*No description yet.*

### MailLetter from_save_data( data: Dictionary ) {#method-from-save-data}

The letter of a save (null when it cannot be shown any more: its definition is not in the game now)

