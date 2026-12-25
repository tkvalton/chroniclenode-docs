<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EventManager

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

Central coordinator for events, quests, and quest lines. Manages lifecycle, state tracking, and signal-based communication between game systems.

## Description

RESPONSIBILITIES:

- Loads runtime duplicates of events, quests, and quest lines from database
- Coordinates quest line progression through signal-based communication
- Tracks active/completed/failed states for all managed resources
- Manages quest objective signal connections for level transitions
- Handles quest activation, completion, and rewards
- Stores global variables for branching narratives and world state
- Provides save/load functionality for all quest progress

INITIALIZATION: Call initialize(system_hub) once during game setup. This loads all resources as runtime duplicates, sets up signal connections, and initializes global variables.

SIGNAL-BASED COORDINATION: QuestLines emit signals when they need quests activated. EventManager responds by activating quests and providing references back. This loose coupling allows components to be self-managing while EventManager coordinates cross-system communication.

USAGE:

- activate_quest_line(id) / activate_quest(id) to start quests
- EventManager coordinates progression through signal responses
- track_quest(id) / untrack_quest(id) for UI tracking
- get_active_quests() / get_completed_quests() for queries
- to_save_data() / from_save_data() for persistence

## Variables

| | | |
|---|---|---|
| `Dictionary` | [events](#var-events) | `{}` |
| `Array` | [active_events](#var-active-events) | `[]` |
| `Array` | [completed_events](#var-completed-events) | `[]` |
| `Array` | [failed_events](#var-failed-events) | `[]` |
| `Story` | [story](#var-story) | `Story.new()` |
| `Array[Story]` | [stories](#var-stories) | `[]` |
| `Dictionary` | [quest_lines](#var-quest-lines) |  |
| `Dictionary` | [quests](#var-quests) |  |
| `Array` | [active_quest_lines](#var-active-quest-lines) |  |
| `Array` | [active_quests](#var-active-quests) |  |
| `Array` | [completed_quests](#var-completed-quests) |  |
| `Array` | [completed_quest_lines](#var-completed-quest-lines) |  |
| `Dictionary` | [variables](#var-variables) |  |
| `bool` | [game_start_done](#var-game-start-done) | `false` |
| `WorldPhases` | [phases](#var-phases) | `WorldPhases.new()` |
| `Array` | [tracked_quests](#var-tracked-quests) |  |
| `Array` | [popups_seen](#var-popups-seen) |  |

## Methods

| | |
|---|---|
| `void` | [set_phases](#method-set-phases)( `rule: WorldPhases` ) |
| `void` | [initialize](#method-initialize)( `system_hub: GameHost.SystemHub, bind_triggers: bool = true` ) |
| `void` | [setup_all_events](#method-setup-all-events)() |
| `void` | [reset_for_new_game](#method-reset-for-new-game)() |
| `Story` | [get_story_for](#method-get-story-for)( `player: Entity = null` ) |
| `Story` | [get_story](#method-get-story)( `owner_kind: Story.OwnerKind, owner_id: int` ) |
| `Story` | [add_story](#method-add-story)( `owner_kind: Story.OwnerKind, owner_id: int` ) |
| `bool` | [remove_story](#method-remove-story)( `removed: Story` ) |
| `bool` | [is_party_quest](#method-is-party-quest)( `quest: Quest` ) |
| `bool` | [activate_quest_line](#method-activate-quest-line)( `quest_line_id: int, by: Player = null` ) |
| `bool` | [activate_quest](#method-activate-quest)( `quest_id: int, forced: bool = false, by: Player = null` ) |
| `void` | [resume_quest_lines](#method-resume-quest-lines)() |
| `int` | [get_person_id](#method-get-person-id)( `player: Entity = null` ) |
| `int` | [get_local_person_id](#method-get-local-person-id)() |
| `bool` | [track_quest](#method-track-quest)( `quest_id: int, for_player: Player = null` ) |
| `bool` | [untrack_quest](#method-untrack-quest)( `quest_id: int, for_player: Player = null` ) |
| `bool` | [is_quest_tracked](#method-is-quest-tracked)( `quest_id: int, for_player: Player = null` ) |
| `Array[Quest]` | [get_tracked_quests](#method-get-tracked-quests)( `for_player: Player = null` ) |
| `bool` | [force_trigger_event](#method-force-trigger-event)( `event_id: int` ) |
| `bool` | [try_trigger_event](#method-try-trigger-event)( `event_id: int, event_data: Dictionary = {}` ) |
| `Event` | [get_event](#method-get-event)( `event_id: int` ) |
| `bool` | [is_event_completed](#method-is-event-completed)( `event_id: int` ) |
| `bool` | [is_event_active](#method-is-event-active)( `event_id: int` ) |
| `bool` | [is_event_failed](#method-is-event-failed)( `event_id: int` ) |
| `bool` | [can_accept_quest](#method-can-accept-quest)( `quest_id: int, by: Player = null` ) |
| `Array[String]` | [get_quest_requirement_failures](#method-get-quest-requirement-failures)( `quest_id: int, by: Player = null` ) |
| `bool` | [abandon_quest](#method-abandon-quest)( `quest_id: int, by: Player = null` ) |
| `bool` | [complete_quest_objective](#method-complete-quest-objective)( `quest_id: int, objective_id: int, by: Player = null` ) |
| `Array[QuestLine]` | [get_active_quest_lines](#method-get-active-quest-lines)( `for_player: Player = null` ) |
| `Array[Quest]` | [get_active_quests](#method-get-active-quests)( `for_player: Player = null` ) |
| `Array[Dictionary]` | [get_objectives_concerning](#method-get-objectives-concerning)( `target: Variant, for_player: Player = null` ) |
| `Array[Quest]` | [get_completed_quests](#method-get-completed-quests)( `for_player: Player = null` ) |
| `Array[QuestLine]` | [get_completed_quest_lines](#method-get-completed-quest-lines)( `for_player: Player = null` ) |
| `bool` | [has_seen_popup](#method-has-seen-popup)( `popup_id: int, for_player: Player = null` ) |
| `void` | [mark_popup_seen](#method-mark-popup-seen)( `popup_id: int, for_player: Player = null` ) |
| `bool` | [has_quest](#method-has-quest)( `quest_id: int` ) |
| `Quest` | [get_quest](#method-get-quest)( `quest_id: int, for_player: Player = null` ) |
| `QuestLine` | [get_quest_line](#method-get-quest-line)( `quest_line_id: int, for_player: Player = null` ) |
| `QuestLine` | [get_quest_line_for_quest](#method-get-quest-line-for-quest)( `quest_id: int, for_player: Player = null` ) |
| `Variant` | [get_variable](#method-get-variable)( `key: String, default_value: Variant = null, for_player: Player = null` ) |
| `void` | [set_variable](#method-set-variable)( `key: String, value: Variant, for_player: Player = null` ) |
| `bool` | [has_variable](#method-has-variable)( `key: String, for_player: Player = null` ) |
| `void` | [update_objective_signals](#method-update-objective-signals)() |
| `void` | [disconnect_objective_signals](#method-disconnect-objective-signals)() |
| `Dictionary` | [to_save_data](#method-to-save-data)( `include_personal: bool = true` ) |
| `Dictionary` | [get_character_save_data](#method-get-character-save-data)( `person_id: int` ) |
| `void` | [load_character_save_data](#method-load-character-save-data)( `person_id: int, data: Dictionary` ) |
| `void` | [from_save_data](#method-from-save-data)( `save_data: Dictionary` ) |
| `void` | [cleanup_event_triggers](#method-cleanup-event-triggers)() |

## Signals

### event_state_changed( event: Event, new_state: int ) {#signal-event-state-changed}

An event of the world changed its state (Event.EventState): it started, was completed or failed

### variable_changed( key: String, old_value: Variant, new_value: Variant ) {#signal-variable-changed}

Emitted when a variable is set or changed

### variable_removed( key: String, old_value: Variant ) {#signal-variable-removed}

Emitted when a variable is removed

### variables_cleared() {#signal-variables-cleared}

Emitted when all variables are cleared

### conversation_chat_shown( conversation_id: int, chat_id: int, player: Entity ) {#signal-conversation-chat-shown}

Emitted when a chat of a conversation is shown to a player (the conversation starts, or the player goes on to another chat)

### quest_line_activated( quest_line: QuestLine ) {#signal-quest-line-activated}

Emitted when a quest line is activated

### quest_line_completed( quest_line: QuestLine ) {#signal-quest-line-completed}

Emitted when a quest line is completed

### quest_line_failed( quest_line: QuestLine ) {#signal-quest-line-failed}

Emitted when a quest line has failed

### quest_activated( quest: Quest ) {#signal-quest-activated}

Emitted when a quest is activated

### quest_completed( quest: Quest ) {#signal-quest-completed}

Emitted when a quest is completed

### quest_failed( quest: Quest ) {#signal-quest-failed}

Emitted when a quest has failed

### quest_abandoned( quest: Quest ) {#signal-quest-abandoned}

Emitted when the player gives a quest up (not a failure: nothing that waits for a quest to fail is told)

### objective_completed( quest: Quest, objective: QuestObjective ) {#signal-objective-completed}

Emitted when an objective within a quest is completed

### quest_tracking_changed( quest: Quest, is_tracked: bool ) {#signal-quest-tracking-changed}

Emitted when a quest's tracking status changes

### story_added( story: Story ) {#signal-story-added}

Emitted when a story is added (add_story: a game on a server can give a character a story of its own)

### person_tracking_changed( person_id: int, quest: Quest, is_tracked: bool ) {#signal-person-tracking-changed}

Emitted when a person tracks a quest or stops tracking it: any person (quest_tracking_changed is for the person at this machine only, whose tracker shows it)

## Variable descriptions

### Dictionary events =  {#var-events}

int -&gt; Event

### Array active_events = [] {#var-active-events}

The ids of the events that are in progress.

### Array completed_events = [] {#var-completed-events}

The ids of the events that are done.

### Array failed_events = [] {#var-failed-events}

The ids of the events that failed.

### Story story = Story.new() {#var-story}

The party's story: the quests, the quest lines and the variables of the game. Every function that is given no player uses it, and in a single-player or a co-op game there is no other. The lists below (quests, active_quests, variables ...) are this story's

### Array[Story] stories = [] {#var-stories}

Every story of the game, the party's first. A game on a server can give each character one (add_story), and the functions given a player use theirs (get_story_for)

### Dictionary quest_lines {#var-quest-lines}

The quest lines of the party's story by id

### Dictionary quests {#var-quests}

The quests of the party's story by id

### Array active_quest_lines {#var-active-quest-lines}

The ids of the party's quest lines in progress

### Array active_quests {#var-active-quests}

The ids of the party's quests in progress

### Array completed_quests {#var-completed-quests}

The ids of the party's quests that are done

### Array completed_quest_lines {#var-completed-quest-lines}

The ids of the party's quest lines that are done

### Dictionary variables {#var-variables}

The global variables of the party's story

### bool game_start_done = false {#var-game-start-done}

Has the game start been announced in this game? (the game start triggers fire once per game: not when a save is loaded or the world changes)

### WorldPhases phases = WorldPhases.new() {#var-phases}

Who the changes events made to the world are for, and "does this exist for this player?" (B6, D20: WorldPhases). Its records are saved with the world

### Array tracked_quests {#var-tracked-quests}

The quests the person at this machine tracks in the UI

### Array popups_seen {#var-popups-seen}

The popups the person at this machine saw that are shown once only (PopupData.show_once)

## Method descriptions

### void set_phases( rule: WorldPhases ) {#method-set-phases}

Puts a game's own rule of phases in place (a class that extends WorldPhases), keeping the changes kept so far

### void initialize( system_hub: GameHost.SystemHub, bind_triggers: bool = true ) {#method-initialize}

Initialize EventManager with DUPLICATED resources from database This is the primary initialization method - call once at game system setup. `bind_triggers` false: the triggers do not listen yet (the TransitionManager sets them up once the world and the party of a game exist: setup_all_events)

### void setup_all_events() {#method-setup-all-events}

Sets the triggers of every event listening (to the world, the party, the game). They are let go first, so a trigger never listens twice. The TransitionManager calls it once the world and the party exist: in a new game when the party is made, in a load when the saved state is back, and after every map change (finding S3)

### void reset_for_new_game() {#method-reset-for-new-game}

Reset all state for new game (keeps resource instances, resets their state)

### Story get_story_for( player: Entity = null ) {#method-get-story-for}

The story a player's quests, quest lines and variables are in: a story of their own if they have one (add_story; a pet or a companion counts as the player it acts for), else the party's. null or no player: the party's

### Story get_story( owner_kind: Story.OwnerKind, owner_id: int ) {#method-get-story}

The story with this owner, or null

### Story add_story( owner_kind: Story.OwnerKind, owner_id: int ) {#method-add-story}

Adds a story with its own copies of every quest and quest line, and the variables as the database starts them (a story of one character, for a game on a server; Story.OwnerKind). The story there is if this owner has one already

### bool remove_story( removed: Story ) {#method-remove-story}

Removes a story that is not the party's (its quests stop listening to the world). False for the party's story

### bool is_party_quest( quest: Quest ) {#method-is-party-quest}

Is this quest (the object) the party's, shared by its members, and not one character's?

### bool activate_quest_line( quest_line_id: int, by: Player = null ) {#method-activate-quest-line}

Activates a quest line by ID, returns true if successful Note: Quest requirements are checked when activating individual quests. `by`: the player it is for (their story: get_story_for)

### bool activate_quest( quest_id: int, forced: bool = false, by: Player = null ) {#method-activate-quest}

Activates an individual quest by ID, returns true if successful Checks player requirements before activation Automatically activates parent quest line if quest belongs to one `forced` is for the events (the Start quest action): the event decides, so the requirements, the limit of quests, a cooldown and a quest that was done or failed do not stop it `by`: the player who takes it (the quest is for them: they pay its hand-in cost and get its rewards; null = the lead player of the party). It is their story's quest (get_story_for: the party's, unless they have a story of their own)

### void resume_quest_lines() {#method-resume-quest-lines}

After a load, once everybody is back: an update of the game may have put a quest in the step a line stands in, or taken one out. One that was never taken is started as when the step begins, and a line with nothing left to wait for goes on

### int get_person_id( player: Entity = null ) {#method-get-person-id}

The person whose own lists (tracked quests, seen popups) a player's actions use. A person playing on another machine (controlled_remotely) is their character; the person at this machine is the character they had first (get_local_person_id: changing whom they control does not change their lists)

### int get_local_person_id() {#method-get-local-person-id}

The person at this machine: the id of the first member of the party a person here controls (in a single-player game the first member). Kept for the whole game. 0 while there is no party

### bool track_quest( quest_id: int, for_player: Player = null ) {#method-track-quest}

Tracks a quest in the UI, for a player's person (null: the person at this machine)

### bool untrack_quest( quest_id: int, for_player: Player = null ) {#method-untrack-quest}

Stops tracking a quest in the UI, for a player's person (null: the person at this machine)

### bool is_quest_tracked( quest_id: int, for_player: Player = null ) {#method-is-quest-tracked}

Returns whether a quest is currently being tracked (by a player's person; null: the person at this machine)

### Array[Quest] get_tracked_quests( for_player: Player = null ) {#method-get-tracked-quests}

Returns an array of all tracked quests (of a player's person; null: the person at this machine)

### bool force_trigger_event( event_id: int ) {#method-force-trigger-event}

Manually trigger an event (bypasses conditions)

### bool try_trigger_event( event_id: int, event_data: Dictionary = &#123;&#125; ) {#method-try-trigger-event}

Manually trigger an event with condition checking

### Event get_event( event_id: int ) {#method-get-event}

The event with this id, or null.

### bool is_event_completed( event_id: int ) {#method-is-event-completed}

Is the event done?

### bool is_event_active( event_id: int ) {#method-is-event-active}

Is the event in progress?

### bool is_event_failed( event_id: int ) {#method-is-event-failed}

Did the event fail?

### bool can_accept_quest( quest_id: int, by: Player = null ) {#method-can-accept-quest}

Check if a quest can be accepted (by a player; null = the lead player), in their story

### Array[String] get_quest_requirement_failures( quest_id: int, by: Player = null ) {#method-get-quest-requirement-failures}

Get failure messages for why a quest cannot be accepted

### bool abandon_quest( quest_id: int, by: Player = null ) {#method-abandon-quest}

The player gives a quest up (when the quest and the settings allow it): it goes back to the start and can be taken again. False when it cannot be given up

### bool complete_quest_objective( quest_id: int, objective_id: int, by: Player = null ) {#method-complete-quest-objective}

Marks a specific objective as completed for a quest

### Array[QuestLine] get_active_quest_lines( for_player: Player = null ) {#method-get-active-quest-lines}

Returns an array of all active quest lines (of a player's story; null: the party's)

### Array[Quest] get_active_quests( for_player: Player = null ) {#method-get-active-quests}

Returns an array of all active quests (of a player's story; null: the party's)

### Array[Dictionary] get_objectives_concerning( target: Variant, for_player: Player = null ) {#method-get-objectives-concerning}

The active objectives of the active quests that are about this entity or object (kill it, talk to it, open it ...): a list of &#123;quest, objective&#125;. What the tooltip of an entity shows

### Array[Quest] get_completed_quests( for_player: Player = null ) {#method-get-completed-quests}

Returns an array of all completed quests (of a player's story; null: the party's)

### Array[QuestLine] get_completed_quest_lines( for_player: Player = null ) {#method-get-completed-quest-lines}

Returns an array of all completed quest lines (of a player's story; null: the party's)

### bool has_seen_popup( popup_id: int, for_player: Player = null ) {#method-has-seen-popup}

Was this popup shown in this game (to a player's person; null: the person at this machine)? Only popups that are shown once are remembered

### void mark_popup_seen( popup_id: int, for_player: Player = null ) {#method-mark-popup-seen}

Remembers that a popup was shown (a popup that shows once does not show again to that person).

### bool has_quest( quest_id: int ) {#method-has-quest}

Is there a quest with this id?

### Quest get_quest( quest_id: int, for_player: Player = null ) {#method-get-quest}

Get a quest by ID, returns null if not found (a player's story's copy; null: the party's)

### QuestLine get_quest_line( quest_line_id: int, for_player: Player = null ) {#method-get-quest-line}

Get a quest line by ID, returns null if not found (a player's story's copy; null: the party's)

### QuestLine get_quest_line_for_quest( quest_id: int, for_player: Player = null ) {#method-get-quest-line-for-quest}

Find the quest line that contains a specific quest, returns null if not in any quest line

### Variant get_variable( key: String, default_value: Variant = null, for_player: Player = null ) {#method-get-variable}

Get a variable value with optional default (a player's story's; null: the party's)

### void set_variable( key: String, value: Variant, for_player: Player = null ) {#method-set-variable}

Set a variable (runtime only - doesn't save to database), in a player's story (null: the party's)

### bool has_variable( key: String, for_player: Player = null ) {#method-has-variable}

Check if variable exists (in a player's story; null: the party's)

### void update_objective_signals() {#method-update-objective-signals}

Updates signal connections for all active objectives (of every story) Should be called after level loading is complete

### void disconnect_objective_signals() {#method-disconnect-objective-signals}

Disconnects all signal connections for all active objectives (of every story) Should be called before level unloading

### Dictionary to_save_data( include_personal: bool = true ) {#method-to-save-data}

Save the event manager's state: the events (the world's), the stories (each with its owner: Story.to_save_data) and, unless `include_personal` is false, each person's own lists ("personal", by person id; a save that keeps them with each character asks get_character_save_data instead)

### Dictionary get_character_save_data( person_id: int ) {#method-get-character-save-data}

A person's own lists, to keep with their character (person id = the character's id): the quests they track and the popups they saw

### void load_character_save_data( person_id: int, data: Dictionary ) {#method-load-character-save-data}

Loads a person's own lists (get_character_save_data). A tracked quest the story does not have is dropped

### void from_save_data( save_data: Dictionary ) {#method-from-save-data}

Load the event manager's state (to_save_data; a save from before stories has the party's story in its own keys and the lists of the person at that machine beside them). Everything the save does not mention starts over: the game that is loaded may be one that went further than the save

### void cleanup_event_triggers() {#method-cleanup-event-triggers}

Stops the triggers of every event.

