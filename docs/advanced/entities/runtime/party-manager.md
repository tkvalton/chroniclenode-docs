<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PartyManager

**Inherits:** [Node3D](https://docs.godotengine.org/en/stable/classes/class_node3d.html)

PartyManager manages the physical containers and setup for the player party system.

## Description

Key features:

- Creates physical containers for players
- Handles party inventory setup
- Manages the reserve (recruited companions waiting outside the active party)
- Switching between party members and the AI companions the others become
- Integrates cleanly with new PartyManager
- Supports flexible party sizes

## Variables

| | | |
|---|---|---|
| `int` | [max_party_slots](#var-max-party-slots) | `4` |
| `Player` | [current_player](#var-current-player) |  |
| `Array[Player]` | [reserve_players](#var-reserve-players) | `[]` |
| `Array[Player]` | [players](#var-players) | `[]` |
| `int` | [max_party_size](#var-max-party-size) | `4` |
| `Array[CharacterDefinition]` | [party_composition](#var-party-composition) | `[]` |
| `CustomCharacterDefinition` | [custom_player_start_definition](#var-custom-player-start-definition) | `null` |
| `int` | [next_player_unique_id](#var-next-player-unique-id) | `1` |
| `int` | [party_id](#var-party-id) | `0` |
| `bool` | [players_in_combat](#var-players-in-combat) | `false` |
| `PlayerController` | [player_controller](#var-player-controller) |  |
| `CameraController` | [camera_controller](#var-camera-controller) |  |
| `CraftingManager` | [crafting_manager](#var-crafting-manager) |  |
| `SkillHolders` | [skill_holders](#var-skill-holders) |  |
| `InventoryComponent` | [shared_bag](#var-shared-bag) | `null` |
| `InventoryComponent` | [shared_wallet](#var-shared-wallet) | `null` |
| `WorldContainer` | [world_container](#var-world-container) |  |

## Methods

| | |
|---|---|
| `InventoryComponent` | [make_member_inventory](#method-make-member-inventory)( `own: InventoryComponent` ) |
| `void` | [reset_shared_inventory](#method-reset-shared-inventory)() |
| `bool` | [setup_initial_party](#method-setup-initial-party)( `system_hub: GameHost.SystemHub, loading_screen: LoadingScreen = null` ) |
| `bool` | [create_players_from_party_composition](#method-create-players-from-party-composition)( `system_hub: GameHost.SystemHub, p_party_composition: Array[CharacterDefinition], loading_screen: LoadingScreen = null` ) |
| `Player` | [create_player_from_character](#method-create-player-from-character)( `system_hub: GameHost.SystemHub, character_def: CharacterDefinition` ) |
| `int` | [new_character_id](#method-new-character-id)() |
| `int` | [get_party_id](#method-get-party-id)() |
| `int` | [new_party_id](#method-new-party-id)() *static* |
| `int` | [get_party_id_of](#method-get-party-id-of)( `unit: Node` ) |
| `bool` | [add_player](#method-add-player)( `player: Player` ) |
| `bool` | [remove_player](#method-remove-player)( `player: Player` ) |
| `void` | [clear_all_players](#method-clear-all-players)() |
| `void` | [set_current_player](#method-set-current-player)( `player: Player` ) |
| `Player` | [get_current_player](#method-get-current-player)() |
| `Array[Player]` | [get_human_players](#method-get-human-players)() |
| `Player` | [get_lead_player](#method-get-lead-player)() |
| `Player` | [get_leader_of](#method-get-leader-of)( `member: Player` ) |
| `Player` | [get_responsible_player](#method-get-responsible-player)( `unit: Variant` ) |
| `Node3D` | [get_current_player_target](#method-get-current-player-target)() |
| `String` | [get_switch_denial](#method-get-switch-denial)( `player: Player` ) |
| `bool` | [can_switch_to](#method-can-switch-to)( `player: Player` ) |
| `bool` | [try_switch_to](#method-try-switch-to)( `player: Player` ) |
| `bool` | [switch_to_next](#method-switch-to-next)( `step: int = 1` ) |
| `bool` | [is_party_in_combat](#method-is-party-in-combat)() |
| `int` | [get_max_reserve_size](#method-get-max-reserve-size)() |
| `bool` | [is_reserve_full](#method-is-reserve-full)() |
| `bool` | [can_recruit](#method-can-recruit)() |
| `RecruitResult` | [recruit_player](#method-recruit-player)( `player: Player` ) |
| `void` | [add_to_reserve](#method-add-to-reserve)( `player: Player` ) |
| `bool` | [move_to_reserve](#method-move-to-reserve)( `player: Player, ignore_limits: bool = false` ) |
| `bool` | [move_to_party](#method-move-to-party)( `player: Player` ) |
| `bool` | [swap_with_reserve](#method-swap-with-reserve)( `party_member: Player, reserve_member: Player` ) |
| `void` | [set_max_party_size](#method-set-max-party-size)( `new_size: int` ) |
| `bool` | [has_companion_of_definition](#method-has-companion-of-definition)( `character_definition_id: int` ) |
| `Array[Player]` | [get_all_companions](#method-get-all-companions)() |
| `bool` | [is_coop](#method-is-coop)() |
| `void` | [force_game_over](#method-force-game-over)() |
| `Player` | [get_main_character](#method-get-main-character)() |
| `bool` | [is_party_wiped](#method-is-party-wiped)() |
| `void` | [handle_party_wipe](#method-handle-party-wipe)() |
| `bool` | [has_respawn_offer](#method-has-respawn-offer)( `member: Player` ) |
| `bool` | [take_respawn](#method-take-respawn)( `member: Player` ) |
| `void` | [respawn_player](#method-respawn-player)( `player: Player, respawn_point: Marker3D` ) |
| `void` | [respawn_party_at_checkpoint](#method-respawn-party-at-checkpoint)() |
| `int` | [get_party_size](#method-get-party-size)() |
| `Array[Player]` | [get_party_members](#method-get-party-members)() |
| `bool` | [is_party_full](#method-is-party-full)() |
| `Player` | [get_player](#method-get-player)( `index: int` ) |
| `Player` | [get_player_by_unique_id](#method-get-player-by-unique-id)( `unique_id: int` ) |
| `Player` | [get_member_by_unique_id](#method-get-member-by-unique-id)( `unique_id: int` ) |
| `bool` | [is_party_empty](#method-is-party-empty)() |
| `void` | [set_custom_player_definition](#method-set-custom-player-definition)( `definition: CustomCharacterDefinition` ) |
| `void` | [clear_custom_player_definition](#method-clear-custom-player-definition)() |
| `bool` | [has_custom_player_definition](#method-has-custom-player-definition)() |
| `void` | [grant_party_experience](#method-grant-party-experience)( `amount: int, source: Node3D = null, fought: Array = []` ) |
| `Dictionary` | [to_save_data](#method-to-save-data)() |

## Signals

### player_added( player: Player, slot_index: int ) {#signal-player-added}

Signal emitted when a new player is added to party

### player_removed( player: Player, slot_index: int ) {#signal-player-removed}

Signal emitted when a player is removed from party

### party_setup_complete( players: Array[Player] ) {#signal-party-setup-complete}

Signal emitted when party setup is complete

### party_cleared() {#signal-party-cleared}

Signal emitted when party is cleared

### new_current_player( companion: Player ) {#signal-new-current-player}

Signal emitted when the current player changes

### switch_denied( player: Player, reason: String ) {#signal-switch-denied}

Signal emitted when the player could not switch to a member (the reason is a short sentence for the UI)

### reserve_changed() {#signal-reserve-changed}

Signal emitted when a member enters or leaves the reserve

### reserve_member_dismissed( player: Player ) {#signal-reserve-member-dismissed}

A companion of the reserve is dismissed (sent before it is freed; player_removed was sent when it left the active party)

### party_levels_changed() {#signal-party-levels-changed}

Signal emitted when a member of the party levels up (the level the NPCs scale to may have changed)

### game_over_triggered( death_behavior: GameplayConfig.DeathBehavior, dead_player: Player ) {#signal-game-over-triggered}

Death System Signals Signal emitted when game over is triggered (for UI to respond)

### respawn_requested( player: Player, respawn_point: Marker3D ) {#signal-respawn-requested}

Signal emitted when respawn is requested

### party_combat_changed( in_combat: bool ) {#signal-party-combat-changed}

The party entered or left a fight (a member is in combat or none is): the combat music follows it

## Enumerations

### enum RecruitResult {#enum-recruitresult}

Where a recruit ended up

- **REFUSED** = `0`
- **PARTY** = `1`
- **RESERVE** = `2`

## Constants

- `int` **CHARACTER_ID_MIN** = `1000000000000` - The range of a character's id (new_character_id): far above the slots 1, 2, 3 of older saves, and below 2^53, the largest whole number a save (JSON) keeps exactly
- `int` **CHARACTER_ID_MAX** = `9007199254740991`

## Variable descriptions

### int max_party_slots = 4 {#var-max-party-slots}

Maximum number of party slots (the size of the active party, from the Gameplay Config)

### Player current_player {#var-current-player}

The Player currently being controlled by the user

### Array[Player] reserve_players = [] {#var-reserve-players}

Companions the user has outside of the active party: they are recruited, wait out of the world and gain reserve experience

### Array[Player] players = [] {#var-players}

Array of all players in the party

### int max_party_size = 4 {#var-max-party-size}

Maximum number of players in the active party (from the Gameplay Config, an event can change it)

### Array[CharacterDefinition] party_composition = [] {#var-party-composition}

Party composition data for new game setup (array of CharacterDefinitions)

### CustomCharacterDefinition custom_player_start_definition = null {#var-custom-player-start-definition}

Custom player definition from character creation (used as first party member)

### int next_player_unique_id = 1 {#var-next-player-unique-id}

Counted up for each character made (kept in the save). Characters no longer take their id from it: see new_character_id

### int party_id = 0 {#var-party-id}

The id of the party (multiplayer audit B7): random, made with a new game and kept in the save ("party_id"). The party's story is owned by it (Story.owner_id); a game with several parties (on a server) tells them apart by it. 0 until the party has one: get_party_id makes it

### bool players_in_combat = false {#var-players-in-combat}

Combat status flag

### PlayerController player_controller {#var-player-controller}

The player controller

### CameraController camera_controller {#var-camera-controller}

The player camera

### CraftingManager crafting_manager {#var-crafting-manager}

CraftingManager system ref

### SkillHolders skill_holders {#var-skill-holders}

The skill trees and points that are not a character's: the professions and the factions

### InventoryComponent shared_bag = null {#var-shared-bag}

The bag the whole party uses (GameplayConfig.inventory_sharing = shared currency and bag), or null

### InventoryComponent shared_wallet = null {#var-shared-wallet}

The purse the whole party uses (shared currency), or null

### WorldContainer world_container {#var-world-container}

WorldContainer system ref

## Method descriptions

### InventoryComponent make_member_inventory( own: InventoryComponent ) {#method-make-member-inventory}

The inventory a new party member (or a member that waits in the reserve) uses: its own, with the shared purse, or the one bag of the party

### void reset_shared_inventory() {#method-reset-shared-inventory}

Empties the shared bag and purse (a new game)

### bool setup_initial_party( system_hub: GameHost.SystemHub, loading_screen: LoadingScreen = null ) {#method-setup-initial-party}

Setup initial party based on character creation settings This is the main entry point for party setup that handles both custom character creation and default party composition flows

### bool create_players_from_party_composition( system_hub: GameHost.SystemHub, p_party_composition: Array[CharacterDefinition], loading_screen: LoadingScreen = null ) {#method-create-players-from-party-composition}

Create players from party composition array of CharacterDefinitions

### Player create_player_from_character( system_hub: GameHost.SystemHub, character_def: CharacterDefinition ) {#method-create-player-from-character}

Create a Player from a CharacterDefinition

### int new_character_id() {#method-new-character-id}

A new id for a character: random, so characters made on different machines (two players who join one game) never share one, and none of the members and companions there are now has it. A character keeps it for good: it is saved with it (to_save_data's "player_slot"), and its professions, its place in the save and, in a game several players share, the player it belongs to are found by it. Older saves keep their slots 1, 2, 3

### int get_party_id() {#method-get-party-id}

The id of this party (party_id), made now if it has none yet

### int new_party_id() {#method-new-party-id}

A new id for a party: random, in the range of the characters' (new_character_id), so parties made on different machines or servers never share one

### int get_party_id_of( unit: Node ) {#method-get-party-id-of}

The party a unit belongs to (B7): this party's id for a member or a companion in reserve, or for a pet of one; 0 for anyone else (an NPC, or a player of another party on a server, which a game with several parties answers for itself)

### bool add_player( player: Player ) {#method-add-player}

Add a player to the party

### bool remove_player( player: Player ) {#method-remove-player}

Remove a player from the party or from the reserve (a dismissed companion is gone for good)

### void clear_all_players() {#method-clear-all-players}

Clear all players from the party and the reserve

### void set_current_player( player: Player ) {#method-set-current-player}

Set the current player (the one being controlled). This is the raw call (setup, loading, the death of the player in control): the switch the player asks for goes through try_switch_to, which obeys the gameplay options

### Player get_current_player() {#method-get-current-player}

Get the current player: the member this machine controls (for the screen, the camera and the UI). Gameplay asks get_human_players, get_lead_player, get_leader_of or get_responsible_player instead

### Array[Player] get_human_players() {#method-get-human-players}

The members a person controls: the one this machine controls and, in co-op, the other players' characters (Entity.controlled_remotely). In a single-player game only the one in control

### Player get_lead_player() {#method-get-lead-player}

The player a rule falls back on when nobody in particular caused something (an event started by a timer, a quest nobody handed in): the main character when a person controls it, else the first member a person controls. In a single-player game the one in control. null when no person controls a member

### Player get_leader_of( member: Player ) {#method-get-leader-of}

The member a party member goes with: a member a person controls leads itself; an AI companion follows the nearest living member a person controls (in a single-player game the one in control). null when no living member is controlled by a person

### Player get_responsible_player( unit: Variant ) {#method-get-responsible-player}

Who answers for this unit: the member a person controls behind it. A pet or a summoned object answers through its summoner (CombatManager.owner_of_summon), an AI companion through the member it goes with (get_leader_of), a player character outside the party for itself. null for anything else (an NPC, nothing). Rewards and "who set this off" use it

### Node3D get_current_player_target() {#method-get-current-player-target}

The target of the current player.

### String get_switch_denial( player: Player ) {#method-get-switch-denial}

Why the player cannot take over this member right now ("" = it can)

### bool can_switch_to( player: Player ) {#method-can-switch-to}

Can the player take over this member right now (the gameplay options allow it)?

### bool try_switch_to( player: Player ) {#method-try-switch-to}

The player takes over a party member (the former one becomes a companion). False (and switch_denied) if the options or the state forbid it

### bool switch_to_next( step: int = 1 ) {#method-switch-to-next}

Take over the next (step 1) or the previous (step -1) member that can be taken over

### bool is_party_in_combat() {#method-is-party-in-combat}

Is any member of the party in a fight?

### int get_max_reserve_size() {#method-get-max-reserve-size}

How many companions can wait in the reserve

### bool is_reserve_full() {#method-is-reserve-full}

Is the reserve full?

### bool can_recruit() {#method-can-recruit}

Is there room for one more recruit (in the party or in the reserve)?

### RecruitResult recruit_player( player: Player ) {#method-recruit-player}

A new companion joins: the party if there is room, else the reserve, else it is turned down (the caller keeps the player then)

### void add_to_reserve( player: Player ) {#method-add-to-reserve}

Put a player that is not yet in the party straight into the reserve

### bool move_to_reserve( player: Player, ignore_limits: bool = false ) {#method-move-to-reserve}

A party member waits in the reserve (it leaves the world; the party keeps at least one member)

### bool move_to_party( player: Player ) {#method-move-to-party}

A companion from the reserve joins the party (next to the member the player controls)

### bool swap_with_reserve( party_member: Player, reserve_member: Player ) {#method-swap-with-reserve}

A party member and a companion of the reserve change places

### void set_max_party_size( new_size: int ) {#method-set-max-party-size}

Change the size of the active party at run time: members beyond the new size wait in the reserve (nobody is lost; the reserve limit only applies to new recruits)

### bool has_companion_of_definition( character_definition_id: int ) {#method-has-companion-of-definition}

Is a companion made from this character definition already here (in the party or the reserve)?

### Array[Player] get_all_companions() {#method-get-all-companions}

Every companion the player has (the party and the reserve)

### bool is_coop() {#method-is-coop}

Is this a co-op game: two people or more control members of the party (a single-player game has one)

### void force_game_over() {#method-force-game-over}

Ends the game now (a quest that ends the game when it fails, an event): the game over, whatever the death behaviour of the settings says

### Player get_main_character() {#method-get-main-character}

The main character: the member in slot 0 of the party (its death ends the game with the game over and permadeath behaviours; it cannot be put in the reserve). null when the project has no main character (Gameplay Config: Has main character off, with character switching allowed): any member can wait in the reserve and only the death of the whole party ends the game

### bool is_party_wiped() {#method-is-party-wiped}

Is the whole party dead (a party wipe)? False when there is no party. The game is not saved then (SystemHub.always_save_block_reason)

### void handle_party_wipe() {#method-handle-party-wipe}

What a party wipe in play does (the respawn prompt or the game over of the death behaviour), for a party that is all dead without a death now: a save made after a wipe was loaded. Does nothing while a member lives

### bool has_respawn_offer( member: Player ) {#method-has-respawn-offer}

Was this member offered a respawn they have not taken yet (and are they still down: a member revived by someone has no respawn to take)?

### bool take_respawn( member: Player ) {#method-take-respawn}

The member takes the respawn they were offered, at its point. False with no offer

### void respawn_player( player: Player, respawn_point: Marker3D ) {#method-respawn-player}

Respawn a player at a specific location

### void respawn_party_at_checkpoint() {#method-respawn-party-at-checkpoint}

Respawn entire party (for party wipe scenarios or reload)

### int get_party_size() {#method-get-party-size}

Get number of players in party

### Array[Player] get_party_members() {#method-get-party-members}

Get all party members

### bool is_party_full() {#method-is-party-full}

Check if party is full

### Player get_player( index: int ) {#method-get-player}

Get player by index (0-based)

### Player get_player_by_unique_id( unique_id: int ) {#method-get-player-by-unique-id}

Get player by their unique ID (slot number)

### Player get_member_by_unique_id( unique_id: int ) {#method-get-member-by-unique-id}

The member of the party with this unique id, also one in the reserve (null when none)

### bool is_party_empty() {#method-is-party-empty}

Check if party is empty

### void set_custom_player_definition( definition: CustomCharacterDefinition ) {#method-set-custom-player-definition}

Set the custom player definition for the next game start Call this from character creation UI before starting a new game

### void clear_custom_player_definition() {#method-clear-custom-player-definition}

Clear the custom player definition

### bool has_custom_player_definition() {#method-has-custom-player-definition}

Check if a custom player definition is set

### void grant_party_experience( amount: int, source: Node3D = null, fought: Array = [] ) {#method-grant-party-experience}

Grant experience: the party gets all of it, the companions in the reserve a share of it (when the reserve experience is on) Gives experience to the party. For a kill (`source`: the NPC, `fought`: the members in the fight with it) the members the party's experience rule names get it (Gameplay Config: everyone, those near the NPC, those who fought); with no source (a zone found) every member does. The reserve gets its share either way

### Dictionary to_save_data() {#method-to-save-data}

Save PartyManager state including all party members

