# Event actions

<!-- generated from the code comments by scripts/event-lists.mjs: change the comments in the code, not this page -->

An **action** is the *do* of an [event](/basic/events-and-quests/events). An event runs its actions **in order, and each one finishes before the next one starts**: a Wait action really waits, and a Popup action can wait until the popup is closed. An action that cannot do what it was asked (a quest that cannot start, an object that does not exist) **fails**, and so does its event. There are 119 kinds, in 18 categories. Choose one with **Add Action** in the event editor.

## Audio

Play or stop music, ambience and sounds.

| Action | What it does |
|---|---|
| [**Play Sfx At Position**](/advanced/events-and-quests/actions-audio/play-sfx-at-position-action) (`PlaySFXAtPositionAction`) | Play a sound effect at a 3D position |
| [**Play Sfx Global**](/advanced/events-and-quests/actions-audio/play-sfx-global-action) (`PlaySFXGlobalAction`) | Play a sound effect globally (2D audio): any sound, the [interface sounds](/basic/audio/sound-library#interface-sounds) too |
| **Play Voice Line** ([`PlayVoiceLineAction`](/advanced/events-and-quests/actions-audio/play-voice-line-action)) | Speak a [voice line](/basic/game-settings/localization#voice-lines-in-other-languages) on the Voice channel, with its subtitle. **Place** chooses where it is heard from: the **Narrator** (from nowhere, 2D: a voice over, a cutscene), an **Entity** (its unique id; the line follows it) or a **Position** of the world (3D). Can wait until the line is over |
| [**Spawn Sound**](/advanced/events-and-quests/actions-audio/spawn-sound-action) (`SpawnSoundAction`) | Spawn a [3D sound](/basic/world/3d-sounds#from-an-event) at a position, a marker, an entity or an interactable; it can loop and be stopped |
| [**Stop Sound**](/advanced/events-and-quests/actions-audio/stop-sound-action) (`StopSoundAction`) | Fade out and remove a sound spawned under a name |
| [**Set Ambient Track**](/advanced/events-and-quests/actions-audio/set-ambient-track-action) (`SetAmbientTrackAction`) | Play, stop, fade or clear an ambient track: the event layer of the [sound layers](/basic/world/sound-layers) |
| [**Set Music Track**](/advanced/events-and-quests/actions-audio/set-music-track-action) (`SetMusicTrackAction`) | Play, stop, fade or clear a music track: the event layer of the [sound layers](/basic/world/sound-layers) |
| [**Set Music State**](/advanced/events-and-quests/actions-audio/set-music-state-action) (`SetMusicStateAction`) | Change the state of the [Dynamic Music](/basic/audio/dynamic-music) that plays (or start one in that state) |
| [**Set Music Intensity**](/advanced/events-and-quests/actions-audio/set-music-intensity-action) (`SetMusicIntensityAction`) | Set the intensity (0 to 1) of the Dynamic Music that plays: its layers fade in and out |
| [**Play Stinger**](/advanced/events-and-quests/actions-audio/play-stinger-action) (`PlayStingerAction`) | Play a stinger of a Dynamic Music over the music |

## Encounter

Change what an [encounter](/basic/world/encounters) is doing.

| Action | What it does |
|---|---|
| [**Change Encounter Behavior**](/advanced/events-and-quests/actions-encounter/change-encounter-behavior-action) (`ChangeEncounterBehaviorAction`) | Dynamically change a Encounter's formation and behavior |
| [**Kill All Encounter Entities Action**](/advanced/events-and-quests/actions-encounter/kill-all-encounter-entities-action) (`KillAllEncounterEntitiesAction`) | Kill all entities in a Encounter |
| [**Set Encounter State Action**](/advanced/events-and-quests/actions-encounter/set-pack-active-state-action) (`SetPackActiveStateAction`) | Activate or deactivate an encounter (it hides and stops its members while it is off) |
| [**Force Encounter Combat Action**](/advanced/events-and-quests/actions-encounter/force-encounter-combat-action) (`ForceEncounterCombatAction`) | Force a Encounter into or out of combat |

## Entity

Spawn, move, activate, heal, kill, or change the behavior of NPCs.

| Action | What it does |
|---|---|
| [**Grant Effect To Entity**](/advanced/events-and-quests/actions-entity/grant-effect-to-entity-action) (`GrantEffectToEntityAction`) | Grant an effect to a specific entity |
| [**Kill Entity Action**](/advanced/events-and-quests/actions-entity/kill-entity-action) (`KillEntityAction`) | Instantly kill a specific entity |
| [**Remove All Effects From Entity**](/advanced/events-and-quests/actions-entity/remove-all-effects-from-entity-action) (`RemoveAllEffectsFromEntityAction`) | Remove all effects from a specific entity. What worn gear keeps stays, unless the effect has **Dispellable on gear** |
| [**Remove Effect From Entity Action**](/advanced/events-and-quests/actions-entity/remove-effect-from-entity-action) (`RemoveEffectFromEntityAction`) | Remove an effect from a specific entity |
| [**Set Entity Active**](/advanced/events-and-quests/actions-entity/set-entity-active-state-action) (`SetEntityActiveStateAction`) | Activate or deactivate an entity. An NPC that is deactivated in a fight leaves it, alive: nobody gets experience or loot for it, and the fight ends when it was the last enemy |
| [**Set Entity Behavior**](/advanced/events-and-quests/actions-entity/set-entity-behavior-script-action) (`SetEntityBehaviorScriptAction`) | Change an entity's behavior script at runtime |
| [**Set Entity Combat Script**](/advanced/events-and-quests/actions-entity/set-entity-combat-script-action) (`SetEntityCombatScriptAction`) | Change an entity's combat script at runtime |
| [**Set Entity Faction**](/advanced/events-and-quests/actions-entity/set-entity-faction-action) (`SetEntityFactionAction`) | Change the faction of a specific placed NPC, so it can turn friendly or hostile in the middle of a story |
| [**Mount Entity**](/advanced/events-and-quests/actions-entity/mount-entity-action) (`MountEntityAction`) | Put a placed NPC on a placed mount or vehicle, on the seat you give or the first free one. See [Mounts](/basic/entities/mounts#event-actions-for-mounts) |
| [**Dismount Entity**](/advanced/events-and-quests/actions-entity/dismount-entity-action) (`DismountEntityAction`) | Get a placed NPC off what it rides |
| [**Set Vehicle Hijackable**](/advanced/events-and-quests/actions-entity/set-vehicle-hijackable-action) (`SetVehicleHijackableAction`) | Open or close a vehicle to being hijacked, for a story step |
| [**Set Entity Position**](/advanced/events-and-quests/actions-entity/set-entity-position-action) (`SetEntityPositionAction`) | Teleport/move an entity to a specific position |
| [**Say or Emote**](/advanced/events-and-quests/actions-entity/say-action) (`SayAction`) | Makes an NPC say a line, or describes something with no speaker ("The ground rumbles."): see [Chat > Lines](/basic/game-settings/chat#lines). Click the line in the sentence to write it: its text, emote, animation, sound, language and audience are set in a small window |
| [**Spawn Entity**](/advanced/events-and-quests/actions-entity/spawn-entity-action) (`SpawnEntityAction`) | Spawn a new entity (NPC) at a specific position |

## Environment

Change the weather and the time, sun, sky and environment configs, and spawn visual and world effects.

| Action | What it does |
|---|---|
| [**Create Vfx**](/advanced/events-and-quests/actions-environment/create-vfx-action) (`CreateVFXAction`) | Spawn a VFX at a specific position or on a target |
| [**Set Environment Config**](/advanced/events-and-quests/actions-environment/set-environment-config-action) (`SetEnvironmentConfigAction`) | Change the environment configuration at runtime, at once or blended over seconds (fog, light, sun, color grade, camera, wind slide to the new look), held for a time or until cleared. See [Changing a look over time](/basic/world/world-configs#changing-a-look-over-time) |
| [**Set Sky Config**](/advanced/events-and-quests/actions-environment/set-sky-config-action) (`SetSkyConfigAction`) | Change the sky configuration at runtime, at once or blended over seconds |
| [**Clear Environment Look**](/advanced/events-and-quests/actions-environment/clear-environment-look-action) (`ClearEnvironmentLookAction`) | Ends the sky and/or the environment an event set: the look of the zone the party is in (or of the world) comes back over the blend seconds. See [Changing a look over time](/basic/world/world-configs#changing-a-look-over-time) |
| [**Set Sun Config**](/advanced/events-and-quests/actions-environment/set-sun-config-action) (`SetSunConfigAction`) | Change the path of the sun at runtime (where it stands and when it rises and sets; how it looks is the Environment config) |
| [**Set Time Config**](/advanced/events-and-quests/actions-environment/set-time-config-action) (`SetTimeConfigAction`) | Change the time configuration at runtime |
| [**Set Weather**](/advanced/events-and-quests/actions-environment/set-weather-action) (`SetWeatherAction`) | Change the current map's weather at runtime: for the whole world, or only for the zone the party is in (**Scope**). It stays until released |
| [**Release Weather**](/advanced/events-and-quests/actions-environment/release-weather-action) (`ReleaseWeatherAction`) | Take away the weather that Set Weather set (for the world, for the current zone, or all), so the zones and the world decide again. See [Weather tables](/basic/world/weather-tables#events) |
| [**Set Weather Intensity**](/advanced/events-and-quests/actions-environment/set-weather-intensity-action) (`SetWeatherIntensityAction`) | Make the weather that is on lighter or heavier over some seconds, without bringing another one |
| [**Time Scale**](/advanced/events-and-quests/actions-environment/time-scale-action) (`TimeScaleAction`) | Slows or stops the time of the whole game from an event: a cutscene beat, a boss intro. See [Time](/basic/game-settings/gameplay-config#time) |
| [**Spawn Environmental Effect**](/advanced/events-and-quests/actions-environment/spawn-world-effect-action) (`SpawnWorldEffectAction`) | Spawn a world effect at a specific position World effects are environment-based and don't have a specific caster |

## General

Wait, branch (If and Switch), change world, play cutscenes and cinematics, move the camera, grant rewards, end the game.

| Action | What it does |
|---|---|
| [**Run Event**](/advanced/events-and-quests/actions-general/run-event-action) (`RunEventAction`) | Runs another event (a global one): the link from a local event to the story. Goes on at once or waits until it is over |
| [**Run Local Event**](/advanced/events-and-quests/actions-general/run-local-event-action) (`RunLocalEventAction`) | Runs, switches on or off, or resets a [local event](/basic/events-and-quests/local-events) of the world the party is in |
| [**Await Action**](/advanced/events-and-quests/actions-general/await-action) (`AwaitAction`) | A simple action that introduces a delay in the action execution sequence. |
| [**Camera Manipulate**](/advanced/events-and-quests/actions-general/manipulate-camera-action) (`ManipulateCameraAction`) | Manipulate the game camera through the CameraController. |
| [**Change World Action**](/advanced/events-and-quests/actions-general/change-world-action) (`ChangeWorldAction`) | Action for changing the current map while preserving game session state. |
| [**Cinematic**](/advanced/events-and-quests/actions-general/cinematic-action) (`CinematicAction`) | Play or stop a video cinematic |
| [**Cutscene**](/advanced/events-and-quests/actions-general/cutscene-action) (`CutsceneAction`) | Play or stop an in-game cutscene |
| [**Force Game Over**](/advanced/events-and-quests/actions-general/force-game-over-action) (`ForceGameOverAction`) | Ends the game now: the game over screen, whatever the death behavior of the gameplay settings says |
| [**Grant Reward**](/advanced/events-and-quests/actions-general/grant-reward-action) (`GrantRewardAction`) | Grant a reward to the current player |
| [**If**](/advanced/events-and-quests/actions-general/if-action) (`IfAction`) | A conditional action that only executes its child actions if all conditions are met. |
| [**Switch**](/advanced/events-and-quests/actions-general/switch-action) (`SwitchAction`) | A multi-branch conditional action that executes different sets of actions based on which condition is met first. |

## Interactable objects

Open, close, lock, unlock, switch, repair, break or spawn doors, chests, switches and destructibles.

| Action | What it does |
|---|---|
| [**Add Items To Container**](/advanced/events-and-quests/actions-interactable-objects/add-items-to-interactable-action) (`AddItemsToInteractableAction`) | Add items to a container's inventory |
| [**Clear Container**](/advanced/events-and-quests/actions-interactable-objects/clear-container-action) (`ClearContainerAction`) | Empty all items and currency from a container |
| [**Control Door**](/advanced/events-and-quests/actions-interactable-objects/control-door-action) (`ControlDoorAction`) | Open or close a door |
| [**Destructable Damage**](/advanced/events-and-quests/actions-interactable-objects/damage-interactable-action) (`DamageInteractableAction`) | Deal damage to a destructible object |
| [**Destructable Destroy**](/advanced/events-and-quests/actions-interactable-objects/destroy-interactable-action) (`DestroyInteractableAction`) | Instantly destroy an object, also one without health |
| [**Destructable Repair**](/advanced/events-and-quests/actions-interactable-objects/repair-interactable-action) (`RepairInteractableAction`) | Repair/heal a destructible object |
| [**Force Teleport Entity**](/advanced/events-and-quests/actions-interactable-objects/force-teleport-entity-action) (`ForceTeleportEntityAction`) | Force an entity to teleport through a rabbit hole programmatically |
| [**Grant Effect To Interactable**](/advanced/events-and-quests/actions-interactable-objects/grant-effect-to-interactable-action) (`GrantEffectToInteractableAction`) | Grant an effect to a specific interactable object |
| [**Lock Interactable**](/advanced/events-and-quests/actions-interactable-objects/lock-object-action) (`LockObjectAction`) | Lock or unlock an interactable object |
| [**Remove All Effects From Interactable**](/advanced/events-and-quests/actions-interactable-objects/remove-all-effects-from-interactable-action) (`RemoveAllEffectsFromInteractableAction`) | Remove all effects from an interactable object |
| [**Remove Effect From Interactable**](/advanced/events-and-quests/actions-interactable-objects/remove-effect-from-interactable-action) (`RemoveEffectFromInteractableAction`) | Remove a specific effect from an interactable object |
| [**Remove Items From Container**](/advanced/events-and-quests/actions-interactable-objects/remove-items-from-container-action) (`RemoveItemsFromContainerAction`) | Remove items from a container's inventory |
| [**Move Platform**](/advanced/events-and-quests/actions-general/move-platform-action) (`MovePlatformAction`) | Send a [platform or lift](/basic/world/platforms) to a stop, or switch it on or off |
| [**Set Interactable Position**](/advanced/events-and-quests/actions-interactable-objects/set-interactable-position-action) (`SetInteractablePositionAction`) | Teleport/move an interactable to a specific position |
| [**Set Rabbit Hole Destination**](/advanced/events-and-quests/actions-interactable-objects/set-rabbit-hole-destination-action) (`SetRabbitHoleDestinationAction`) | Change a rabbit hole's destination at runtime |
| [**Set Rabbit Hole State**](/advanced/events-and-quests/actions-interactable-objects/set-rabbit-hole-state-action) (`SetRabbitHoleStateAction`) | Set a rabbit hole's state (ACTIVE/DISABLED/BROKEN) |
| [**Set Switch State**](/advanced/events-and-quests/actions-interactable-objects/set-switch-state-action) (`SetSwitchStateAction`) | Set a switch or light to a specific state (ON/OFF/BROKEN) |
| [**Set Trap State**](/advanced/events-and-quests/actions-interactable-objects/set-trap-state-action) (`SetTrapStateAction`) | Set a trap to ARMED state (ready to trigger) |
| [**Spawn Interactable**](/advanced/events-and-quests/actions-interactable-objects/spawn-interactable-action) (`SpawnInteractableAction`) | Spawn a new dynamic interactable at a specific position |
| [**Swap Object For NPC**](/advanced/events-and-quests/actions-interactable-objects/swap-object-for-npc-action) (`SwapObjectForNPCAction`) | Put an NPC in the place of a placed object (a chest that is a mimic), or the object back ([below](#swap-object-for-npc)) |
| [**Toggle Switch**](/advanced/events-and-quests/actions-interactable-objects/toggle-switch-action) (`ToggleSwitchAction`) | Toggle a switch between ON and OFF states |

### Swap Object For NPC

| Field | What it does |
|---|---|
| **Swap** | **Object For NPC**: the object goes, the NPC comes. **Back**: the NPC goes, the object comes back as it was |
| **Interactable Unique Id** | The placed object. The objects of a spawner cannot be named |
| **Entity Id** | The NPC that takes its place |
| **Loot** | **Goes To NPC**: what the object holds is on the body when the NPC dies. **Stays In Object**: it is there again when the object comes back |
| **Attacks Opener** | The NPC goes for the one who has the object open, else whoever set the event off, when it can attack them |

- The NPC stands in the place and with the facing of the object; that is also its home. The object is not removed: it is hidden with its collision, prompt, map marker and sounds, cannot be used or harmed, and keeps its state.
- The swap happens after what set the event off has finished.
- A save, or leaving the world, keeps the object away. When the world did not keep the living NPC, the object is back in its place.
- **Back** takes a living NPC away without loot or experience; the body of a killed one stays. After the NPC is killed the object stays away until an action puts it back.

The [Local Events](/basic/events-and-quests/local-events) tab has the recipe *A chest is a mimic*.

## Interactions

Change the [interaction](/basic/entities/npcs) of an NPC or an object.

| Action | What it does |
|---|---|
| [**Set Conversation Response State**](/advanced/events-and-quests/actions-interactions/set-conversation-response-state-action) (`SetConversationResponseStateAction`) | Set the active state of a conversation response |
| [**Set Conversation Starting Chat**](/advanced/events-and-quests/actions-interactions/set-conversation-starting-chat-action) (`SetConversationStartingChatAction`) | Set which chat a conversation starts from on next interaction |
| [**Set Primary Interaction**](/advanced/events-and-quests/actions-interactions/set-primary-interaction-action) (`SetPrimaryInteractionAction`) | Set interaction |
| [**Set Response By Tag**](/advanced/events-and-quests/actions-interactions/set-responses-by-tag-action) (`SetResponsesByTagAction`) | Enable/disable all responses with a specific tag |

## Items

Put items on the ground.

| Action | What it does |
|---|---|
| [**Drop Item**](/advanced/events-and-quests/actions-items/drop-item-action) (`DropItemAction`) | Puts an item (or a pile of a currency) on the ground as a [dropped item](/basic/items/dropped-items): at a position, where an NPC stands or where the player stands. *Launch* throws it up so it falls and bounces; off, it is put down. It fails when dropped items are switched off |

### Drop Item

Fields: **Item** and **Quantity** (and **Item level** for a [generated item](/basic/items/item-generation)), or **Currency** and **Currency amount**; **Place** (*Position*, *At entity* with the unique id of the NPC, or *At player*); **Drop position**; **Launch**. Use it for a quest reward left on a table, a key that falls from the ceiling, coins that spill from a chest.

## Mail

Send a [letter](/basic/events-and-quests/mail).

| Action | What it does |
|---|---|
| [**Send Letter**](/advanced/events-and-quests/actions-mail/send-letter-action) (`SendLetterAction`) | Sends a letter to a player's mailbox, at once or some game hours later (**Letter Id**, **After Hours**, **Once Only**). See [Sending a letter](/basic/events-and-quests/mail#sending-a-letter) |

## Map

Add places to the map of the player, or take them off, when [discovery](/basic/world/world-map#discovery) is on; put waypoints on the map and choose what the player follows ([quests and routes](/basic/world/world-map#quests-and-routes)); send the party to a travel point, open the travel map, unlock travel points and routes ([fast travel](/basic/world/world-map#fast-travel)); change the overlays of the map: who holds a zone, events on the map ([overlays](/basic/world/world-map#overlays)).

| Action | What it does |
|---|---|
| [**Add To Map**](/advanced/events-and-quests/actions-map/add-to-map-action) (`AddToMapAction`) | Adds a place to the player's map (M3, discovery): "the old hermit tells you of the hidden lake", "the guard marks the bandit camp on your map". |
| [**Fast Travel**](/advanced/events-and-quests/actions-map/fast-travel-action) (`FastTravelAction`) | Travel through events: "the ferryman takes you across", "the scroll of recall". **Travel to a point** (a travel point by its Marker Id and world; free and without the rules unless **Check rules** and **Pay cost** are ticked; **Wait for arrival** holds the event until the party is there), **Open the travel map** (the world map in travel mode: a flight master), **Unlock a point** / **Forget a point**, **Unlock a route** / **Lock a route** (by its route id). In the local event palette: *Then > Fast travel to a travel point*. |
| [**Map Overlay**](/advanced/events-and-quests/actions-map/map-overlay-action) (`MapOverlayAction`) | Changes the [overlays](/basic/world/world-map#overlays) of the world map: "the orcs take the pass" (**Set zone faction**: the zone is shaded as theirs on the territory overlay; **Clear zone faction** gives the zone its own back), "a dragon attacks the harbor" (**Show event**: a marker of the kind Events with a pulsing ring at a place, under an **Event key**, until **Hide event** with that key). What it changes is saved with the game, the same for every player. The **Label** is translated like the text of a popup. |
| [**Map Tracking**](/advanced/events-and-quests/actions-map/map-tracking-action) (`MapTrackingAction`) | Points the player somewhere: "the guard marks the gate on your map", "follow the courier". **Set a waypoint** (a place, or a placed MapMarker by its Marker Id, which gives its name; **Follow** makes it what the player follows), **Remove waypoints** (of a world, or all), **Track an objective** (quest and objective; 0 = the hand-in), **Stop tracking**. Does nothing but complete when waypoints or super-tracking are off. In the local event palette: *Then > Put a waypoint on the map*. |

## Party

Change the size of the party, or add and remove companions.

| Action | What it does |
|---|---|
| [**Add Player To Party**](/advanced/events-and-quests/actions-party/add-player-to-party-action) (`AddPlayerToPartyAction`) | Add a player to the party from a CharacterDefinition |
| [**Change Party Size**](/advanced/events-and-quests/actions-party/change-party-size-action) (`ChangePartySizeAction`) | Change the maximum party size (members beyond a smaller size wait in the reserve) |
| [**Remove Player From Party**](/advanced/events-and-quests/actions-party/remove-player-from-party-action) (`RemovePlayerFromPartyAction`) | Remove a player from the party |

## Player

Grant or remove effects, move or kill the player characters, change their combat script.

| Action | What it does |
|---|---|
| [**Change Inventory Size**](/advanced/events-and-quests/actions-player/change-inventory-size-action) (`ChangeInventorySizeAction`) | Action that makes the bag of player(s) bigger (or smaller) for good: more slots, more carry capacity. |
| [**Grant Effect To Player**](/advanced/events-and-quests/actions-player/grant-effect-to-player-action) (`GrantEffectToPlayerAction`) | Grant an effect to player(s) |
| [**Kill Player**](/advanced/events-and-quests/actions-player/kill-player-action) (`KillPlayerAction`) | Kill player(s) (trigger death state) |
| [**Remove All Effects From Player**](/advanced/events-and-quests/actions-player/remove-all-effects-from-player-action) (`RemoveAllEffectsFromPlayerAction`) | Remove all effects from player(s). What worn gear keeps stays, unless the effect has **Dispellable on gear** |
| [**Remove Effect From Player**](/advanced/events-and-quests/actions-player/remove-effect-from-player-action) (`RemoveEffectFromPlayerAction`) | Remove a specific effect from player(s) |
| [**Repair Equipment**](/advanced/events-and-quests/actions-player/repair-equipment-action) (`RepairEquipmentAction`) | Repairs the worn equipment of player(s) by a share of its maximum durability (100 % = fully). Needs [durability](/basic/items/durability) on |
| [**Set Action Bar Slot**](/advanced/events-and-quests/actions-player/set-action-bar-slot-action) (`SetActionBarSlotAction`) | Action that puts an ability on a slot of the action bar of player(s), empties a slot, or locks and unlocks it. |
| [**Set Player Combat Script**](/advanced/events-and-quests/actions-player/set-player-combat-script-action) (`SetPlayerCombatScriptAction`) | Change player(s) combat script at runtime |
| [**Set Player Position**](/advanced/events-and-quests/actions-player/set-player-position-action) (`SetPlayerPositionAction`) | Teleport/move player(s) to a specific position |
| [**Take Currency**](/advanced/events-and-quests/actions-player/take-currency-action) (`TakeCurrencyAction`) | Action that takes currency from player(s): a fee, a bribe, the meat a quest asks for when a currency stands for it. |
| [**Take Items**](/advanced/events-and-quests/actions-player/take-items-action) (`TakeItemsAction`) | Action that takes items out of the bag of player(s): a toll, a payment, items handed over to an NPC. |

## Quest

Start, finish, fail or give up [quests](/basic/events-and-quests/quests) and quest lines, and complete their objectives.

| Action | What it does |
|---|---|
| [**Abandon Quest**](/advanced/events-and-quests/actions-quest/abandon-quest-action) (`AbandonQuestAction`) | Takes a quest off the player as if they had given it up (the quest goes back to the start and can be taken again; it is not a failure). |
| [**Activate Quest**](/advanced/events-and-quests/actions-quest/activate-quest-action) (`ActivateQuestAction`) | Starts a quest. The event decides: requirements, cooldown and a quest done before do not stop it (see [Events](/basic/events-and-quests/events)). |
| [**Activate Quest Line**](/advanced/events-and-quests/actions-quest/activate-quest-line-action) (`ActivateQuestLineAction`) | Starts a quest line (its first step). |
| [**Complete Quest**](/advanced/events-and-quests/actions-quest/complete-quest-action) (`CompleteQuestAction`) | Completes a quest at once, whatever its objectives (and gives its rewards); a quest that is not running is started first. |
| [**Complete Quest Objective**](/advanced/events-and-quests/actions-quest/complete-quest-objective-action) (`CompleteQuestObjectiveAction`) | Completes one objective of a running quest (for an objective that nothing in the world measures: "talk to the king" decided by an event). |
| [**Fail Quest**](/advanced/events-and-quests/actions-quest/fail-quest-action) (`FailQuestAction`) | Fails a running quest (the deadline passed, the one to protect died). |
| [**Fail Quest Objective**](/advanced/events-and-quests/actions-quest/fail-quest-objective-action) (`FailQuestObjectiveAction`) | Fails one objective of a running quest. |

## Ground weather

Change how the ground looks in the weather.

| Action | What it does |
|---|---|
| [**Camera Shake**](/advanced/events-and-quests/actions-environment/camera-shake-action) (`CameraShakeAction`) | Shakes the camera of the player: amount, duration, and optionally a position and a radius so it is weaker the farther the camera is. See [Camera effects](/basic/world/camera-effects) |
| [**Screen Look**](/advanced/events-and-quests/actions-environment/screen-look-action) (`ScreenLookAction`) | Sets a named look of the screen (tint, vignette, blur, gray, color fringes, grain, field of view kick), for a time or until another Screen Look action clears it by name. See [Camera effects](/basic/world/camera-effects) |
| [**Set Ground Weather**](/advanced/events-and-quests/actions-environment/set-ground-weather-action) (`SetGroundWeatherAction`) | Changes how the terrain looks in the weather: how wet the ground is, how much snow lies on it, and its tint. The levels can be set once or held until released. See [Ground weather](/basic/world/ground-weather). |
| [**Set Season**](/advanced/events-and-quests/actions-environment/set-season-action) (`SetSeasonAction`) | Changes the season of the world, at once or over some seconds. The ground takes the tint of the season. See [The season](/basic/world/ground-weather#the-season). |

## Spawner

Switch a [spawner](/basic/world/spawners) on or off, make it start over, or roll a [spawn table](/basic/entities/spawn-tables) at a place.

| Action | What it does |
|---|---|
| [**Reset Spawner**](/advanced/events-and-quests/actions-spawner/reset-spawner-action) (`ResetSpawnerAction`) | Makes a spawner start over: what it made is taken away (or left standing and forgotten), every place is empty and the spawner rolls its table again at its next look, without waiting for a respawn time. |
| [**Set Spawner Active**](/advanced/events-and-quests/actions-spawner/set-spawner-active-action) (`SetSpawnerActiveAction`) | Switches a spawner on or off. A spawner that is off makes nothing new (what it made stays); switching it on lets it work again. |
| [**Spawn From Table**](/advanced/events-and-quests/actions-spawner/spawn-from-table-action) (`SpawnFromTableAction`) | Rolls a spawn table and makes what comes up at a place, once: an ambush from the bushes, a pack that runs out of the cave when a lever is pulled, loot that drops from the ceiling. |

## Time

Skip ahead to a time of day, or advance the clock.

| Action | What it does |
|---|---|
| [**Time Advance Time**](/advanced/events-and-quests/actions-time/advance-time-action) (`AdvanceTimeAction`) | Advance the game time by a specified number of minutes using ChronoManager |
| [**Time Set Time Of Day**](/advanced/events-and-quests/actions-time/set-time-of-day-action) (`SetTimeOfDayAction`) | Set the game time of day using ChronoManager with formatted string |

## User interface

Show or hide a [popup](/basic/events-and-quests/popups).

| Action | What it does |
|---|---|
| [**Popup**](/advanced/events-and-quests/actions-user-interface/popup-action) (`PopupAction`) | Shows or hides a popup (a scene built on PopupUI: a tutorial, a message, a toast, an achievement). |

## Variable

Set, change and read [global variables](/basic/events-and-quests/global-variables) and the variables of the event.

| Action | What it does |
|---|---|
| [**Global Variable Modify**](/advanced/events-and-quests/actions-variable/modify-global-variable-action) (`ModifyGlobalVariableAction`) | Modify a global variable (numeric operations and string manipulation) |
| [**Global Variable Set**](/advanced/events-and-quests/actions-variable/set-global-variable-action) (`SetGlobalVariableAction`) | Set a global variable to a specific value |
| [**Local Variable Manipulate Float**](/advanced/events-and-quests/actions-variable/manipulate-local-float-variable-action) (`ManipulateLocalFloatVariableAction`) | Manipulate a local float variable |
| [**Local Variable Manipulate Int**](/advanced/events-and-quests/actions-variable/manipulate-local-int-variable-action) (`ManipulateLocalIntVariableAction`) | Manipulate a local integer variable |
| [**Local Variable Manipulate String**](/advanced/events-and-quests/actions-variable/manipulate-local-string-variable-action) (`ManipulateLocalStringVariableAction`) | Manipulate a local string variable |
| [**Local Variable Set Bool**](/advanced/events-and-quests/actions-variable/set-local-bool-variable-action) (`SetLocalBoolVariableAction`) | Set a local boolean variable to a specific value |
| [**Local Variable Set Float**](/advanced/events-and-quests/actions-variable/set-local-float-variable-action) (`SetLocalFloatVariableAction`) | Set a local float variable to a specific value |
| [**Local Variable Set Int**](/advanced/events-and-quests/actions-variable/set-local-int-variable-action) (`SetLocalIntVariableAction`) | Set a local integer variable to a specific value |
| [**Local Variable Set String**](/advanced/events-and-quests/actions-variable/set-local-string-variable-action) (`SetLocalStringVariableAction`) | Set a local string variable to a specific value |
| [**Local Variable Toggle Bool**](/advanced/events-and-quests/actions-variable/toggle-local-variable-action) (`ToggleLocalVariableAction`) | Toggle a local boolean variable |

## See also

- [Events](/basic/events-and-quests/events), [Event triggers](/basic/events-and-quests/event-triggers), [Conditions](/basic/shared-systems/conditions).
