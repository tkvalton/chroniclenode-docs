<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TransitionManager

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

TransitionManager - Clean state machine for game state transitions Handles three primary states: MainMenu, CharacterCreation, MainGame Manages world persistence, system cleanup, and loading orchestration

## Variables

| | | |
|---|---|---|
| `GameState` | [current_state](#var-current-state) | `GameState.MAIN_MENU` |
| `GameState` | [previous_state](#var-previous-state) | `GameState.MAIN_MENU` |
| `bool` | [is_transitioning](#var-is-transitioning) | `false` |
| `RuntimeMode` | [current_runtime_mode](#var-current-runtime-mode) | `RuntimeMode.NORMAL_GAME` |
| `bool` | [vfx_initialized](#var-vfx-initialized) | `false` |
| `bool` | [quest_system_initialized](#var-quest-system-initialized) | `false` |
| `bool` | [faction_manager_initialized](#var-faction-manager-initialized) | `false` |
| `bool` | [game_systems_initialized](#var-game-systems-initialized) | `false` |
| `WorldData` | [current_world_data](#var-current-world-data) | `null` |
| `bool` | [is_transitioning_map](#var-is-transitioning-map) | `false` |
| `Array[SetupStep]` | [setup_steps](#var-setup-steps) | `[]` |
| `int` | [current_setup_step](#var-current-setup-step) | `0` |
| `float` | [setup_progress](#var-setup-progress) | `0.0` |
| `Node` | [test_scene_detected](#var-test-scene-detected) | `null` |
| `String` | [original_main_scene](#var-original-main-scene) | `""` |
| `GameHost.SystemHub` | [system_hub](#var-system-hub) |  |

## Methods

| | |
|---|---|
| `void` | [initialize_to_main_menu](#method-initialize-to-main-menu)( `splash_screen: SplashScreen = null` ) |
| `void` | [transition_to_character_creation](#method-transition-to-character-creation)() |
| `void` | [start_new_game](#method-start-new-game)( `custom_character_def: CustomCharacterDefinition = null` ) |
| `void` | [load_saved_game](#method-load-saved-game)( `save_file_name: String, from_backup: bool = false` ) |
| `void` | [return_to_main_menu](#method-return-to-main-menu)() |
| `void` | [transition_to_world](#method-transition-to-world)( `world_data: WorldData, spawn_override: Dictionary = {}` ) |
| `void` | [perform_full_cleanup](#method-perform-full-cleanup)() |
| `void` | [initialize_core_game_systems](#method-initialize-core-game-systems)() |
| `void` | [close_loading_screen](#method-close-loading-screen)() |
| `void` | [transition_to_map_by_id](#method-transition-to-map-by-id)( `map_id: int, spawn_override: Dictionary = {}` ) |
| `void` | [transition_via_rabbit_hole](#method-transition-via-rabbit-hole)( `target_world_id: int, rabbit_hole_id: int` ) |
| `void` | [transition_to_exact_position](#method-transition-to-exact-position)( `map_id: int, position: Vector3, rotation: Vector3 = Vector3.ZERO` ) |
| `bool` | [is_map_transition_in_progress](#method-is-map-transition-in-progress)() |

## Signals

### load_refused( save_file_name: String, reason: String ) {#signal-load-refused}

A save was not loaded: it is missing, damaged, not a save, its world is gone, or a load or a map change was under way. The running game (or the menu) goes on. `reason` is the key of a text (SaveLoadUtil.LOAD_FAILED_...): show it with Localization.t. The player is told already

## Enumerations

### enum GameState {#enum-gamestate}

The part of the game that is on: main menu, character creation or the game itself.

- **MAIN_MENU** = `0`
- **CHARACTER_CREATION** = `1`
- **MAIN_GAME** = `2`

### enum RuntimeMode {#enum-runtimemode}

How the game runs: as a normal game, or as a world test started from the editor.

- **NORMAL_GAME** = `0`
- **EDITOR_WORLD_TEST** = `1`

### enum SetupStep {#enum-setupstep}

The steps of loading a game, in order (core systems, world, party, NPCs, systems, audio, then the steps of a saved game).

- **INITIALIZE_CORE_SYSTEMS** = `0`
- **INITIALIZE_WORLD** = `1`
- **SETUP_NEW_GAME_PARTY** = `2`
- **LOAD_NON_PLAYER_CHARACTERS** = `3`
- **SETUP_NPCS** = `4`
- **SETUP_GAME_SYSTEMS** = `5`
- **START_AUDIO** = `6`
- **CREATE_PLAYERS_FROM_SAVE** = `7`
- **RESTORE_SAVED_STATE** = `8`

## Constants

- `StringName` **LOADING_TIME_KEY** = `&"loading"` - The key of the Pause request that holds the world while the loading screen of a load is up (TimeScale)

## Variable descriptions

### GameState current_state = GameState.MAIN_MENU {#var-current-state}

The part of the game that is on now.

### GameState previous_state = GameState.MAIN_MENU {#var-previous-state}

The part of the game that was on before.

### bool is_transitioning = false {#var-is-transitioning}

True while the game moves from one part to another.

### RuntimeMode current_runtime_mode = RuntimeMode.NORMAL_GAME {#var-current-runtime-mode}

How the game runs now.

### bool vfx_initialized = false {#var-vfx-initialized}

True once the visual effects are ready.

### bool quest_system_initialized = false {#var-quest-system-initialized}

True once the quest system is ready.

### bool faction_manager_initialized = false {#var-faction-manager-initialized}

True once the faction manager is ready.

### bool game_systems_initialized = false {#var-game-systems-initialized}

True once the game systems are ready.

### WorldData current_world_data = null {#var-current-world-data}

The world that is loaded now.

### bool is_transitioning_map = false {#var-is-transitioning-map}

True while the player moves from one map to another.

### Array[SetupStep] setup_steps = [] {#var-setup-steps}

The steps left to load the game, in order.

### int current_setup_step = 0 {#var-current-setup-step}

The step of the loading that runs now.

### float setup_progress = 0.0 {#var-setup-progress}

How far the loading is (0 to 1), shown by the loading screen.

### Node test_scene_detected = null {#var-test-scene-detected}

The scene being tested, when the game was started from a scene in the editor.

### String original_main_scene = "" {#var-original-main-scene}

The main scene of the project, kept while a test scene runs.

### GameHost.SystemHub system_hub {#var-system-hub}

The hub of the game systems.

## Method descriptions

### void initialize_to_main_menu( splash_screen: SplashScreen = null ) {#method-initialize-to-main-menu}

Initialize game on first launch (to main menu)

### void transition_to_character_creation() {#method-transition-to-character-creation}

Transition to character creation from main menu

### void start_new_game( custom_character_def: CustomCharacterDefinition = null ) {#method-start-new-game}

Start new game (from main menu or character creation)

### void load_saved_game( save_file_name: String, from_backup: bool = false ) {#method-load-saved-game}

Loads a save, from the main menu or in a game. The save is read and checked first (SaveLoadUtil.read_save_checked): one that cannot be loaded leaves the running game (or the menu) as it is, sends load_refused and tells the player why, with a button that loads the backup copy when the save has a good one (finding S4). `from_backup`: load the backup copy (&lt;name&gt;.json.bak). Nothing starts while a load, a new game or a map change runs (finding S26)

### void return_to_main_menu() {#method-return-to-main-menu}

Return to main menu from any state

### void transition_to_world( world_data: WorldData, spawn_override: Dictionary = &#123;&#125; ) {#method-transition-to-world}

Transition between worlds (only valid in MainGame state)

### void perform_full_cleanup() {#method-perform-full-cleanup}

Complete cleanup when exiting MainGame or loading a save This is the master cleanup function that orchestrates all system resets

### void initialize_core_game_systems() {#method-initialize-core-game-systems}

Initialize core game systems that must be ready before entity creation

### void close_loading_screen() {#method-close-loading-screen}

The loading screen has shown its last step and goes, behind a fade to black (nothing to wait for without a presentation or a loading screen, G9). The caller fades back in

### void transition_to_map_by_id( map_id: int, spawn_override: Dictionary = &#123;&#125; ) {#method-transition-to-map-by-id}

Transition to map by ID with optional spawn override

### void transition_via_rabbit_hole( target_world_id: int, rabbit_hole_id: int ) {#method-transition-via-rabbit-hole}

Convenience method for rabbit hole transitions

### void transition_to_exact_position( map_id: int, position: Vector3, rotation: Vector3 = Vector3.ZERO ) {#method-transition-to-exact-position}

Convenience method for exact positioning (cutscenes, etc.)

### bool is_map_transition_in_progress() {#method-is-map-transition-in-progress}

Check if map transition is currently in progress

