<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# MailManager

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

The mail (docs/systems/mail.md): the letters of each person, what is on its way to them, and what they read and took. Part of the system hub (`system_hub.mail_manager`).

## Description

A mailbox belongs to a PERSON (EventManager.get_person_id), not to each member of the party: in a single-player game there is one for the whole party, and whoever is in control takes the things. It is saved with the character of that person. A letter that is on its way waits for an hour of the running clock (ChronoManager.total_game_hours), so it comes sooner when time is moved forward.

A window or a key never calls read, take or delete here itself: it asks through PlayerRequests (read_letter, take_from_letter, delete_letter), which check the player.

## Variables

| | | |
|---|---|---|
| `GameHost.SystemHub` | [system_hub](#var-system-hub) |  |

## Methods

| | |
|---|---|
| `void` | [setup](#method-setup)( `p_system_hub: GameHost.SystemHub` ) |
| `int` | [get_person_id](#method-get-person-id)( `player: Entity = null` ) |
| `Player` | [get_player_of](#method-get-player-of)( `person_id: int` ) |
| `MailLetter` | [send](#method-send)( `letter_id: int, player: Player = null, after_hours: float = 0.0, once: bool = false` ) |
| `Array[MailLetter]` | [send_to_players](#method-send-to-players)( `letter_id: int, players: Array[Player], after_hours: float = 0.0, once: bool = false` ) |
| `MailLetter` | [send_rewards](#method-send-rewards)( `rewards: Array[Reward], player: Player, subject_key: String, text_key: String, values: Dictionary = {}, sender_key: String = "", after_hours: float = 0.0` ) |
| `bool` | [mails_blocked_rewards](#method-mails-blocked-rewards)() *static* |
| `MailLetter` | [send_blocked_reward](#method-send-blocked-reward)( `reward: Reward, player: Player` ) |
| `void` | [update](#method-update)() |
| `Array[MailLetter]` | [get_letters](#method-get-letters)( `player: Entity = null` ) |
| `MailLetter` | [get_letter](#method-get-letter)( `player: Entity, letter_id: int` ) |
| `int` | [get_unread_count](#method-get-unread-count)( `player: Entity = null` ) |
| `Array[MailLetter]` | [find_letters](#method-find-letters)( `definition_id: int, person_id: int` ) |
| `bool` | [was_sent](#method-was-sent)( `definition_id: int, person_id: int` ) |
| `String` | [get_use_refusal](#method-get-use-refusal)( `player: Entity, mailbox: Interaction = null` ) |
| `void` | [mark_read](#method-mark-read)( `player: Player, letter: MailLetter` ) |
| `String` | [take](#method-take)( `player: Player, letter: MailLetter, index: int` ) |
| `Dictionary` | [take_all](#method-take-all)( `player: Player, letter: MailLetter` ) |
| `void` | [delete](#method-delete)( `player: Player, letter: MailLetter` ) |
| `void` | [reset_for_new_game](#method-reset-for-new-game)() |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `data: Dictionary` ) |

## Signals

### letter_sent( person_id: int, letter: MailLetter ) {#signal-letter-sent}

A letter was sent to a person: it is on its way (or arrives at once)

### letter_arrived( person_id: int, letter: MailLetter, player: Player ) {#signal-letter-arrived}

A letter arrived in the mailbox of a person. `player`: the character that stands for that person now (null when there is none)

### letter_read( person_id: int, letter: MailLetter, player: Player ) {#signal-letter-read}

A letter was read for the first time

### thing_taken( person_id: int, letter: MailLetter, reward: Reward, player: Player ) {#signal-thing-taken}

One thing was taken out of a letter

### letter_taken( person_id: int, letter: MailLetter, player: Player ) {#signal-letter-taken}

The last thing was taken out of a letter

### mailbox_changed( person_id: int ) {#signal-mailbox-changed}

Anything about the mailbox of a person changed (a letter came, was read, emptied, deleted or its life ended; a game was loaded)

## Constants

- `String` **PANEL_NAME** = `"mailbox"` - The name of the window of the mail (PanelUI.panel_name): a Show UI Panel interaction with this name is a mailbox
- `String` **BLOCKED_SUBJECT** = `"Kept for you" # Localization.key` - What the letter about things that did not fit in the bag says
- `String` **BLOCKED_TEXT** = `"There was no room in your bag, so this was sent to you by mail." # Localizat...`

## Variable descriptions

### GameHost.SystemHub system_hub {#var-system-hub}

*No description yet.*

## Method descriptions

### void setup( p_system_hub: GameHost.SystemHub ) {#method-setup}

*No description yet.*

### int get_person_id( player: Entity = null ) {#method-get-person-id}

The person whose mailbox a player uses (null: the person at this machine)

### Player get_player_of( person_id: int ) {#method-get-player-of}

The character that stands for a person now: the one they control (null when they have none here)

### MailLetter send( letter_id: int, player: Player = null, after_hours: float = 0.0, once: bool = false ) {#method-send}

Sends a letter of the database to the person of a player (null: the person at this machine), at once or after some game hours. `once`: nothing is sent when that person was ever sent this letter before. Gives the letter (null when none was sent)

### Array[MailLetter] send_to_players( letter_id: int, players: Array[Player], after_hours: float = 0.0, once: bool = false ) {#method-send-to-players}

Sends a letter to several players: one letter for each PERSON among them (the members of a single-player party share one mailbox: they get one). What those people share counts once when they take it (Reward.get_shared_key: the reputation of a faction)

### MailLetter send_rewards( rewards: Array[Reward], player: Player, subject_key: String, text_key: String, values: Dictionary = &#123;&#125;, sender_key: String = "", after_hours: float = 0.0 ) {#method-send-rewards}

Sends rewards in a letter the game makes itself: its texts are keys (Localization.key) with values. Gives the letter

### bool mails_blocked_rewards() {#method-mails-blocked-rewards}

Do rewards that do not fit in the bag come by mail (Gameplay Config &gt; General &gt; Mail)?

### MailLetter send_blocked_reward( reward: Reward, player: Player ) {#method-send-blocked-reward}

A reward there is no room for goes to the player's mailbox. Several in a row go in one letter, as long as it was not read and nothing was taken out of it

### void update() {#method-update}

Lets the letters arrive whose hour has come, and takes away those whose life ended

### Array[MailLetter] get_letters( player: Entity = null ) {#method-get-letters}

The letters in the mailbox of a player's person: the unread ones first, then the newest first

### MailLetter get_letter( player: Entity, letter_id: int ) {#method-get-letter}

A letter in the mailbox of a player's person by its number (null when it is not there, or still on its way)

### int get_unread_count( player: Entity = null ) {#method-get-unread-count}

*No description yet.*

### Array[MailLetter] find_letters( definition_id: int, person_id: int ) {#method-find-letters}

Every letter of a definition a person has, those on their way too (0 = of any definition)

### bool was_sent( definition_id: int, person_id: int ) {#method-was-sent}

Was this letter ever sent to the person (also when they deleted it since)?

### String get_use_refusal( player: Entity, mailbox: Interaction = null ) {#method-get-use-refusal}

Why the player cannot use their mail here: a key, "" = they can. `mailbox`: the Show UI Panel interaction they opened it with (null = none)

### void mark_read( player: Player, letter: MailLetter ) {#method-mark-read}

The player read the letter. The first time, its actions run

### String take( player: Player, letter: MailLetter, index: int ) {#method-take}

The player takes one thing out of the letter, all of it or nothing. "" = it was taken, else why not (it stays in the letter)

### Dictionary take_all( player: Player, letter: MailLetter ) {#method-take-all}

The player takes everything there is room for. Gives &#123;"taken": how many, "reason": why the first of the rest stayed ("" = nothing is left)&#125;

### void delete( player: Player, letter: MailLetter ) {#method-delete}

The letter leaves the mailbox, with what is still in it

### void reset_for_new_game() {#method-reset-for-new-game}

The new game remembers nothing of the last one

### Dictionary to_save_data() {#method-to-save-data}

Each person's mailbox, by person id as text (SaveFormat puts it in the part of their character)

### void from_save_data( data: Dictionary ) {#method-from-save-data}

Loads the mailboxes of a save (to_save_data). A save without mail gives empty ones. A letter whose definition is not in the game any more is left out

