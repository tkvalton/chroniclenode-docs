<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EventAction

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [AbandonQuestAction](/advanced/events-and-quests/actions-quest/abandon-quest-action), [ActivateQuestAction](/advanced/events-and-quests/actions-quest/activate-quest-action), [ActivateQuestLineAction](/advanced/events-and-quests/actions-quest/activate-quest-line-action), [AddItemsToInteractableAction](/advanced/events-and-quests/actions-interactable-objects/add-items-to-interactable-action), [AddPlayerToPartyAction](/advanced/events-and-quests/actions-party/add-player-to-party-action), [AddToMapAction](/advanced/events-and-quests/actions-map/add-to-map-action), [AdvanceTimeAction](/advanced/events-and-quests/actions-time/advance-time-action), [AwaitAction](/advanced/events-and-quests/actions-general/await-action), [CameraShakeAction](/advanced/events-and-quests/actions-environment/camera-shake-action), [ChangeEncounterBehaviorAction](/advanced/events-and-quests/actions-encounter/change-encounter-behavior-action), [ChangePartySizeAction](/advanced/events-and-quests/actions-party/change-party-size-action), [ChangeWorldAction](/advanced/events-and-quests/actions-general/change-world-action), [CinematicAction](/advanced/events-and-quests/actions-general/cinematic-action), [ClearContainerAction](/advanced/events-and-quests/actions-interactable-objects/clear-container-action), [ClearEnvironmentLookAction](/advanced/events-and-quests/actions-environment/clear-environment-look-action), [CompleteQuestAction](/advanced/events-and-quests/actions-quest/complete-quest-action), [CompleteQuestObjectiveAction](/advanced/events-and-quests/actions-quest/complete-quest-objective-action), [ControlDoorAction](/advanced/events-and-quests/actions-interactable-objects/control-door-action), [CreateVFXAction](/advanced/events-and-quests/actions-environment/create-vfx-action), [CutsceneAction](/advanced/events-and-quests/actions-general/cutscene-action), [DamageInteractableAction](/advanced/events-and-quests/actions-interactable-objects/damage-interactable-action), [DestroyInteractableAction](/advanced/events-and-quests/actions-interactable-objects/destroy-interactable-action), [DismountEntityAction](/advanced/events-and-quests/actions-entity/dismount-entity-action), [DropItemAction](/advanced/events-and-quests/actions-items/drop-item-action), [FailQuestAction](/advanced/events-and-quests/actions-quest/fail-quest-action), [FailQuestObjectiveAction](/advanced/events-and-quests/actions-quest/fail-quest-objective-action), [FastTravelAction](/advanced/events-and-quests/actions-map/fast-travel-action), [ForceEncounterCombatAction](/advanced/events-and-quests/actions-encounter/force-encounter-combat-action), [ForceGameOverAction](/advanced/events-and-quests/actions-general/force-game-over-action), [ForceTeleportEntityAction](/advanced/events-and-quests/actions-interactable-objects/force-teleport-entity-action), [GrantEffectToEntityAction](/advanced/events-and-quests/actions-entity/grant-effect-to-entity-action), [GrantEffectToInteractableAction](/advanced/events-and-quests/actions-interactable-objects/grant-effect-to-interactable-action), [GrantRewardAction](/advanced/events-and-quests/actions-general/grant-reward-action), [IfAction](/advanced/events-and-quests/actions-general/if-action), [KillAllEncounterEntitiesAction](/advanced/events-and-quests/actions-encounter/kill-all-encounter-entities-action), [KillEntityAction](/advanced/events-and-quests/actions-entity/kill-entity-action), [LockObjectAction](/advanced/events-and-quests/actions-interactable-objects/lock-object-action), [ManipulateCameraAction](/advanced/events-and-quests/actions-general/manipulate-camera-action), [ManipulateLocalFloatVariableAction](/advanced/events-and-quests/actions-variable/manipulate-local-float-variable-action), [ManipulateLocalIntVariableAction](/advanced/events-and-quests/actions-variable/manipulate-local-int-variable-action), [ManipulateLocalStringVariableAction](/advanced/events-and-quests/actions-variable/manipulate-local-string-variable-action), [MapOverlayAction](/advanced/events-and-quests/actions-map/map-overlay-action), [MapTrackingAction](/advanced/events-and-quests/actions-map/map-tracking-action), [ModifyGlobalVariableAction](/advanced/events-and-quests/actions-variable/modify-global-variable-action), [MountEntityAction](/advanced/events-and-quests/actions-entity/mount-entity-action), [MovePlatformAction](/advanced/events-and-quests/actions-general/move-platform-action), [PlaySFXAtPositionAction](/advanced/events-and-quests/actions-audio/play-sfx-at-position-action), [PlaySFXGlobalAction](/advanced/events-and-quests/actions-audio/play-sfx-global-action), [PlayStingerAction](/advanced/events-and-quests/actions-audio/play-stinger-action), [PlayVoiceLineAction](/advanced/events-and-quests/actions-audio/play-voice-line-action), [PlayerEventAction](/advanced/events-and-quests/bases/player-event-action), [PopupAction](/advanced/events-and-quests/actions-user-interface/popup-action), [ReleaseWeatherAction](/advanced/events-and-quests/actions-environment/release-weather-action), [RemoveAllEffectsFromEntityAction](/advanced/events-and-quests/actions-entity/remove-all-effects-from-entity-action), [RemoveAllEffectsFromInteractableAction](/advanced/events-and-quests/actions-interactable-objects/remove-all-effects-from-interactable-action), [RemoveEffectFromEntityAction](/advanced/events-and-quests/actions-entity/remove-effect-from-entity-action), [RemoveEffectFromInteractableAction](/advanced/events-and-quests/actions-interactable-objects/remove-effect-from-interactable-action), [RemoveItemsFromContainerAction](/advanced/events-and-quests/actions-interactable-objects/remove-items-from-container-action), [RemovePlayerFromPartyAction](/advanced/events-and-quests/actions-party/remove-player-from-party-action), [RepairInteractableAction](/advanced/events-and-quests/actions-interactable-objects/repair-interactable-action), [ResetSpawnerAction](/advanced/events-and-quests/actions-spawner/reset-spawner-action), [RunEventAction](/advanced/events-and-quests/actions-general/run-event-action), [RunLocalEventAction](/advanced/events-and-quests/actions-general/run-local-event-action), [SayAction](/advanced/events-and-quests/actions-entity/say-action), [ScreenLookAction](/advanced/events-and-quests/actions-environment/screen-look-action), [SetAmbientTrackAction](/advanced/events-and-quests/actions-audio/set-ambient-track-action), [SetConversationResponseStateAction](/advanced/events-and-quests/actions-interactions/set-conversation-response-state-action), [SetConversationStartingChatAction](/advanced/events-and-quests/actions-interactions/set-conversation-starting-chat-action), [SetEntityActiveStateAction](/advanced/events-and-quests/actions-entity/set-entity-active-state-action), [SetEntityBehaviorScriptAction](/advanced/events-and-quests/actions-entity/set-entity-behavior-script-action), [SetEntityCombatScriptAction](/advanced/events-and-quests/actions-entity/set-entity-combat-script-action), [SetEntityFactionAction](/advanced/events-and-quests/actions-entity/set-entity-faction-action), [SetEntityPositionAction](/advanced/events-and-quests/actions-entity/set-entity-position-action), [SetEnvironmentConfigAction](/advanced/events-and-quests/actions-environment/set-environment-config-action), [SetGlobalVariableAction](/advanced/events-and-quests/actions-variable/set-global-variable-action), [SetGroundWeatherAction](/advanced/events-and-quests/actions-environment/set-ground-weather-action), [SetInteractablePositionAction](/advanced/events-and-quests/actions-interactable-objects/set-interactable-position-action), [SetLocalBoolVariableAction](/advanced/events-and-quests/actions-variable/set-local-bool-variable-action), [SetLocalFloatVariableAction](/advanced/events-and-quests/actions-variable/set-local-float-variable-action), [SetLocalIntVariableAction](/advanced/events-and-quests/actions-variable/set-local-int-variable-action), [SetLocalStringVariableAction](/advanced/events-and-quests/actions-variable/set-local-string-variable-action), [SetMusicIntensityAction](/advanced/events-and-quests/actions-audio/set-music-intensity-action), [SetMusicStateAction](/advanced/events-and-quests/actions-audio/set-music-state-action), [SetMusicTrackAction](/advanced/events-and-quests/actions-audio/set-music-track-action), [SetPackActiveStateAction](/advanced/events-and-quests/actions-encounter/set-pack-active-state-action), [SetPrimaryInteractionAction](/advanced/events-and-quests/actions-interactions/set-primary-interaction-action), [SetRabbitHoleDestinationAction](/advanced/events-and-quests/actions-interactable-objects/set-rabbit-hole-destination-action), [SetRabbitHoleStateAction](/advanced/events-and-quests/actions-interactable-objects/set-rabbit-hole-state-action), [SetResponsesByTagAction](/advanced/events-and-quests/actions-interactions/set-responses-by-tag-action), [SetSeasonAction](/advanced/events-and-quests/actions-environment/set-season-action), [SetSkyConfigAction](/advanced/events-and-quests/actions-environment/set-sky-config-action), [SetSpawnerActiveAction](/advanced/events-and-quests/actions-spawner/set-spawner-active-action), [SetSunConfigAction](/advanced/events-and-quests/actions-environment/set-sun-config-action), [SetSwitchStateAction](/advanced/events-and-quests/actions-interactable-objects/set-switch-state-action), [SetTimeConfigAction](/advanced/events-and-quests/actions-environment/set-time-config-action), [SetTimeOfDayAction](/advanced/events-and-quests/actions-time/set-time-of-day-action), [SetTrapStateAction](/advanced/events-and-quests/actions-interactable-objects/set-trap-state-action), [SetVehicleHijackableAction](/advanced/events-and-quests/actions-entity/set-vehicle-hijackable-action), [SetWeatherAction](/advanced/events-and-quests/actions-environment/set-weather-action), [SetWeatherIntensityAction](/advanced/events-and-quests/actions-environment/set-weather-intensity-action), [SpawnEntityAction](/advanced/events-and-quests/actions-entity/spawn-entity-action), [SpawnFromTableAction](/advanced/events-and-quests/actions-spawner/spawn-from-table-action), [SpawnInteractableAction](/advanced/events-and-quests/actions-interactable-objects/spawn-interactable-action), [SpawnSoundAction](/advanced/events-and-quests/actions-audio/spawn-sound-action), [SpawnWorldEffectAction](/advanced/events-and-quests/actions-environment/spawn-world-effect-action), [StopSoundAction](/advanced/events-and-quests/actions-audio/stop-sound-action), [SwapObjectForNPCAction](/advanced/events-and-quests/actions-interactable-objects/swap-object-for-npc-action), [SwitchAction](/advanced/events-and-quests/actions-general/switch-action), [TimeScaleAction](/advanced/events-and-quests/actions-environment/time-scale-action), [ToggleLocalVariableAction](/advanced/events-and-quests/actions-variable/toggle-local-variable-action), [ToggleSwitchAction](/advanced/events-and-quests/actions-interactable-objects/toggle-switch-action)

Base class for all event actions. Actions define behaviors that can be triggered as part of an event. This is an abstract class that should be extended by specific action types.

## Properties

| | | |
|---|---|---|
| `Audience` | [applies_to](#prop-applies-to) | `Audience.EVERYONE` |

## Variables

| | | |
|---|---|---|
| `EventActionState` | [state](#var-state) | `EventActionState.NOT_STARTED` |
| `GameHost.SystemHub` | [system_hub](#var-system-hub) |  |
| `Player` | [instigator](#var-instigator) | `null` |

## Methods

| | |
|---|---|
| `void` | [set_system_hub](#method-set-system-hub)( `p_system_hub: GameHost.SystemHub` ) |
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [name_from_file](#method-name-from-file)( `script_path: String` ) *static* |
| `String` | [get_function_description](#method-get-function-description)() |
| `Player` | [get_instigator](#method-get-instigator)() |
| `bool` | [changes_world](#method-changes-world)() |
| `Array[String]` | [get_changed_ids](#method-get-changed-ids)() |
| `bool` | [is_presentation](#method-is-presentation)() |
| `void` | [start](#method-start)() |
| `void` | [cleanup](#method-cleanup)() |
| `void` | [complete](#method-complete)() |
| `void` | [force_complete](#method-force-complete)() |
| `void` | [fail](#method-fail)( `reason: String = ""` ) |
| `void` | [reset](#method-reset)() |
| `bool` | [is_completed](#method-is-completed)() |
| `Dictionary` | [save](#method-save)() |
| `void` | [load_data](#method-load-data)( `data: Dictionary` ) |
| `void` | [resume](#method-resume)() |

## Signals

### event_action_completed( action: EventAction ) {#signal-event-action-completed}

Signal emitted when the action completes

### event_action_failed( action: EventAction ) {#signal-event-action-failed}

Signal emitted when the action fails

### event_action_state_changed( action: EventAction, new_state: int ) {#signal-event-action-state-changed}

Signal emitted when the action state changes

## Enumerations

### enum EventActionState {#enum-eventactionstate}

Possible states for an action

- **NOT_STARTED** = `0` - Action hasn't been triggered yet
- **IN_PROGRESS** = `1` - Action is currently running
- **COMPLETED** = `2` - Action has successfully completed
- **FAILED** = `3` - Action has failed to complete

### enum Audience {#enum-audience}

Who a change an action makes to the world is for (multiplayer audit D20, B6)

- **EVERYONE** = `0` - The world's, for everyone (as always)
- **PARTY** = `1` - For the party of whoever set it off
- **PLAYER** = `2` - For whoever set it off alone

## Constants

- `Array[String]` **WORLD_TARGET_KEYS** = `["entity_unique_id", "interactable_unique_id", "encounter_id", "spawner_id", ...` - The settings of an action that name what in the world it changes (get_changed_ids): the actions that have one change the world (changes_world)

## Property descriptions

### Audience applies_to = Audience.EVERYONE {#prop-applies-to}

Who the change this action makes to the world is for. Shown on the actions that change the world (changes_world). In a single-player or a co-op game the change is everyone's whatever this says; it is kept with the change (EventManager.phases: WorldPhases), so a game on a server can show it only to them

## Variable descriptions

### EventActionState state = EventActionState.NOT_STARTED {#var-state}

Current state of the action

### GameHost.SystemHub system_hub {#var-system-hub}

GameHost access for action flexability

### Player instigator = null {#var-instigator}

The player who set off what runs this action: given before it starts by its event (Event.get_instigator), its quest or quest line (who took it or handed it in) and by an If or Switch action to the actions inside. null when nobody did. See get_instigator

## Method descriptions

### void set_system_hub( p_system_hub: GameHost.SystemHub ) {#method-set-system-hub}

Gives the action the hub of the game systems.

### String get_display_name() {#method-get-display-name}

Return the display name of this Action

### String name_from_file( script_path: String ) {#method-name-from-file}

The name of an action, condition or trigger whose script gives itself none: its file's name in words, without its kind. The lists of an event use it too, so a warning and a list say the same

### String get_function_description() {#method-get-function-description}

Return a description of this action with parameter placeholders

### Player get_instigator() {#method-get-instigator}

The player this action is for when it names no one: who set it off, else the lead player of the party (PartyManager.get_lead_player: in a single-player game the one in control). null without a party

### bool changes_world() {#method-changes-world}

Does this action change the world (open a door, hide an NPC, start an encounter ...)? Those show "Applies To" and keep who their change is for. An action that names a placed entity or object, an encounter or a spawner does; one that changes the world another way says so itself

### Array[String] get_changed_ids() {#method-get-changed-ids}

What in the world this action changes, as "setting=id" (its settings of WORLD_TARGET_KEYS and the definitions it spawns): kept with a change that is not for everyone, so a game on a server knows what to show or hide

### bool is_presentation() {#method-is-presentation}

Does this action only show or sound something (a cutscene, a video, a sound, a popup, a camera shake, a screen look, a VFX)? Without a presentation (SystemHub.presentation: a server) it finishes at once, and when it fails the event goes on: a missing cutscene does not stop a quest (G9, N22)

### void start() {#method-start}

Start the action

### void cleanup() {#method-cleanup}

Clean up resources

### void complete() {#method-complete}

Complete the action

### void force_complete() {#method-force-complete}

Force-complete the action

### void fail( reason: String = "" ) {#method-fail}

Fail the action. The reason is written to the Godot output as a warning, so a developer can see why an event stopped

### void reset() {#method-reset}

Reset the action to its initial state

### bool is_completed() {#method-is-completed}

Check if the action is completed

### Dictionary save() {#method-save}

Save action state to a dictionary

### void load_data( data: Dictionary ) {#method-load-data}

Load action state from a dictionary

### void resume() {#method-resume}

Run an action that was in progress when the game was saved again from its start (the Event does this after it has loaded all its actions)

