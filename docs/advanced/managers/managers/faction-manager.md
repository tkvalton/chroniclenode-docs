<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# FactionManager

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

FactionManager - Global singleton that orchestrates faction relationships Delegates logic to FactionDefinition instances and handles synchronization between factions Each faction manages its own runtime reputation; manager ensures both sides stay in sync

## Variables

| | | |
|---|---|---|
| `Dictionary` | [all_factions](#var-all-factions) | `{}  # faction_id -> FactionDefinition` |
| `int` | [player_faction_id](#var-player-faction-id) | `Database.ID_PLAYER_FACTION` |

## Methods

| | |
|---|---|
| `void` | [load_all_factions](#method-load-all-factions)() |
| `FactionDefinition` | [get_faction](#method-get-faction)( `faction_id: int` ) |
| `bool` | [has_faction](#method-has-faction)( `faction_id: int` ) |
| `FactionDefinition` | [get_environmental_faction](#method-get-environmental-faction)() |
| `FactionDefinition` | [get_player_faction](#method-get-player-faction)() |
| `bool` | [set_player_faction](#method-set-player-faction)( `faction_id: int = Database.ID_PLAYER_FACTION` ) |
| `int` | [get_player_faction_id](#method-get-player-faction-id)() |
| `bool` | [add_reputation](#method-add-reputation)( `faction_a_id: int, faction_b_id: int, amount: int` ) |
| `bool` | [set_reputation](#method-set-reputation)( `faction_a_id: int, faction_b_id: int, amount: int` ) |
| `int` | [get_reputation](#method-get-reputation)( `faction_a_id: int, faction_b_id: int` ) |
| `ReputationLevel` | [get_standing_level](#method-get-standing-level)( `faction_a_id: int, faction_b_id: int` ) |
| `String` | [get_standing_name](#method-get-standing-name)( `faction_a_id: int, faction_b_id: int` ) |
| `String` | [get_predefined_relationship](#method-get-predefined-relationship)( `faction_a_id: int, faction_b_id: int` ) |
| `bool` | [are_factions_hostile](#method-are-factions-hostile)( `faction_a_id: int, faction_b_id: int` ) |
| `bool` | [are_factions_friendly](#method-are-factions-friendly)( `faction_a_id: int, faction_b_id: int` ) |
| `bool` | [are_factions_neutral](#method-are-factions-neutral)( `faction_a_id: int, faction_b_id: int` ) |
| `bool` | [is_player_hostile_with](#method-is-player-hostile-with)( `other_faction_id: int` ) |
| `bool` | [is_player_friendly_with](#method-is-player-friendly-with)( `other_faction_id: int` ) |
| `bool` | [is_player_neutral_with](#method-is-player-neutral-with)( `other_faction_id: int` ) |
| `bool` | [can_target_as_enemy](#method-can-target-as-enemy)( `faction_a_id: int, faction_b_id: int` ) |
| `bool` | [add_player_reputation](#method-add-player-reputation)( `other_faction_id: int, amount: int` ) |
| `bool` | [set_player_reputation](#method-set-player-reputation)( `other_faction_id: int, amount: int` ) |
| `int` | [get_player_reputation](#method-get-player-reputation)( `other_faction_id: int` ) |
| `Dictionary` | [get_player_reputation_table](#method-get-player-reputation-table)() |
| `void` | [load_player_reputation](#method-load-player-reputation)( `table: Dictionary` ) |
| `ReputationLevel` | [get_player_standing_level](#method-get-player-standing-level)( `other_faction_id: int` ) |
| `String` | [get_player_standing_name](#method-get-player-standing-name)( `other_faction_id: int` ) |
| `bool` | [has_met](#method-has-met)( `faction_id: int` ) |
| `bool` | [meet](#method-meet)( `faction_id: int` ) |
| `void` | [follow_party](#method-follow-party)( `party: PartyManager, requests: PlayerRequests, world_events: WorldEvents` ) |
| `Array[FactionDefinition]` | [get_listed_factions](#method-get-listed-factions)() |
| `Dictionary` | [describe_player_standing](#method-describe-player-standing)( `faction_id: int` ) |
| `void` | [refresh_all_data](#method-refresh-all-data)() |
| `void` | [clear_all_reputation](#method-clear-all-reputation)() |
| `void` | [initialize_starting_reputation](#method-initialize-starting-reputation)( `starting_reputation: Dictionary = {}` ) |
| `void` | [reset_to_defaults](#method-reset-to-defaults)( `starting_reputation: Dictionary = {}` ) |
| `Dictionary` | [to_save_data](#method-to-save-data)() |
| `void` | [from_save_data](#method-from-save-data)( `save_data: Dictionary` ) |

## Signals

### faction_standing_changed( faction_a_id: int, faction_b_id: int, old_standing: String, new_standing: String ) {#signal-faction-standing-changed}

Emitted when faction standing changes between two factions (after synchronization)

### player_standing_changed( other_faction_id: int, old_standing: String, new_standing: String ) {#signal-player-standing-changed}

Emitted when player's standing with another faction changes

### player_reputation_changed( other_faction_id: int, old_reputation: int, new_reputation: int ) {#signal-player-reputation-changed}

Emitted once for every change of the player's reputation with another faction, also within one standing

### player_faction_met( faction_id: int ) {#signal-player-faction-met}

Emitted when the party meets a faction before it had any reputation with it (see `meet`). A first change of the reputation makes it met too, and tells player_reputation_changed

## Variable descriptions

### Dictionary all_factions =   # faction_id -&gt; FactionDefinition {#var-all-factions}

All factions cached for fast access (runtime duplicates with their own reputation data)

### int player_faction_id = Database.ID_PLAYER_FACTION {#var-player-faction-id}

Player's faction ID (set by game/PlayerClassDefinition)

## Method descriptions

### void load_all_factions() {#method-load-all-factions}

Load all factions into memory as RUNTIME DUPLICATES and connect signals

### FactionDefinition get_faction( faction_id: int ) {#method-get-faction}

Get faction by ID (fast cached access)

### bool has_faction( faction_id: int ) {#method-has-faction}

Check if faction exists

### FactionDefinition get_environmental_faction() {#method-get-environmental-faction}

Get environmental faction (convenience method)

### FactionDefinition get_player_faction() {#method-get-player-faction}

Get player faction (convenience method)

### bool set_player_faction( faction_id: int = Database.ID_PLAYER_FACTION ) {#method-set-player-faction}

Set the player's faction (defaults to built-in player faction)

### int get_player_faction_id() {#method-get-player-faction-id}

Get player faction ID

### bool add_reputation( faction_a_id: int, faction_b_id: int, amount: int ) {#method-add-reputation}

Add reputation between two factions (syncs both automatically via signal)

### bool set_reputation( faction_a_id: int, faction_b_id: int, amount: int ) {#method-set-reputation}

Set reputation between two factions (syncs both automatically via signal)

### int get_reputation( faction_a_id: int, faction_b_id: int ) {#method-get-reputation}

Get reputation between two factions

### ReputationLevel get_standing_level( faction_a_id: int, faction_b_id: int ) {#method-get-standing-level}

Get current standing level between two factions

### String get_standing_name( faction_a_id: int, faction_b_id: int ) {#method-get-standing-name}

Get standing name between two factions

### String get_predefined_relationship( faction_a_id: int, faction_b_id: int ) {#method-get-predefined-relationship}

Get predefined relationship from faction A to faction B (static)

### bool are_factions_hostile( faction_a_id: int, faction_b_id: int ) {#method-are-factions-hostile}

Check if two factions are hostile (delegates to faction)

### bool are_factions_friendly( faction_a_id: int, faction_b_id: int ) {#method-are-factions-friendly}

Check if two factions are friendly (delegates to faction)

### bool are_factions_neutral( faction_a_id: int, faction_b_id: int ) {#method-are-factions-neutral}

Check if two factions are neutral (delegates to faction)

### bool is_player_hostile_with( other_faction_id: int ) {#method-is-player-hostile-with}

Check if player is hostile with a faction

### bool is_player_friendly_with( other_faction_id: int ) {#method-is-player-friendly-with}

Check if player is friendly with a faction

### bool is_player_neutral_with( other_faction_id: int ) {#method-is-player-neutral-with}

Check if player is neutral with a faction

### bool can_target_as_enemy( faction_a_id: int, faction_b_id: int ) {#method-can-target-as-enemy}

Check if faction A can target faction B as an enemy (delegates to faction)

### bool add_player_reputation( other_faction_id: int, amount: int ) {#method-add-player-reputation}

Add reputation for player's faction with another faction

### bool set_player_reputation( other_faction_id: int, amount: int ) {#method-set-player-reputation}

Set reputation for player's faction with another faction

### int get_player_reputation( other_faction_id: int ) {#method-get-player-reputation}

Get reputation for player's faction with another faction

### Dictionary get_player_reputation_table() {#method-get-player-reputation-table}

The player faction's standing with every other faction (faction id -&gt; reputation). The party's story saves it (Story.reputation: the party shares it, D13)

### void load_player_reputation( table: Dictionary ) {#method-load-player-reputation}

Sets the player faction's standing with the other factions (a loaded story: Story.reputation), on both sides and with no signals, as a load does. A faction the game no longer has is skipped

### ReputationLevel get_player_standing_level( other_faction_id: int ) {#method-get-player-standing-level}

Get player's standing with another faction

### String get_player_standing_name( other_faction_id: int ) {#method-get-player-standing-name}

Get player's standing name with another faction

### bool has_met( faction_id: int ) {#method-has-met}

Has the party met this faction? It has as soon as there is a reputation with it, be it 0: that is saved with the reputation itself and belongs to the party as that does

### bool meet( faction_id: int ) {#method-meet}

The party meets a faction: from now on it has a reputation with it, 0 at first, which changes nothing between the two. False when it knew it already, and for the player's own faction and the one of the environment

### void follow_party( party: PartyManager, requests: PlayerRequests, world_events: WorldEvents ) {#method-follow-party}

The party meets the faction of whoever one of its characters targets or uses, and of whoever starts a fight with it. (Who only stands somewhere in sight is not met yet)

### Array[FactionDefinition] get_listed_factions() {#method-get-listed-factions}

The factions the reputation window lists: those the party has met and that may be shown (FactionDefinition.show_in_reputation_window), by name

### Dictionary describe_player_standing( faction_id: int ) {#method-describe-player-standing}

Where the player stands with a faction, for showing it: &#123;"reputation", "level" (null below the lowest), "next" (the next level, null when there is none), "progress" (the way to it, 0 to 1)&#125;. A faction that is an enemy or a friend by its relationships is shown as that, as it acts, while its reputation alone says less; an enemy like that stays one whatever the reputation, so it has no next level

### void refresh_all_data() {#method-refresh-all-data}

Refresh all faction data from database

### void clear_all_reputation() {#method-clear-all-reputation}

Clear all reputation data (for new game)

### void initialize_starting_reputation( starting_reputation: Dictionary = &#123;&#125; ) {#method-initialize-starting-reputation}

Initialize starting reputation for new games

### void reset_to_defaults( starting_reputation: Dictionary = &#123;&#125; ) {#method-reset-to-defaults}

Reset to defaults (convenience method for new game - combines clear + initialize)

### Dictionary to_save_data() {#method-to-save-data}

Save faction reputation data

### void from_save_data( save_data: Dictionary ) {#method-from-save-data}

Load faction reputation data

