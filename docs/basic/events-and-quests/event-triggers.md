# Event triggers

<!-- generated from the code comments by scripts/event-lists.mjs: change the comments in the code, not this page -->

A **trigger** is the *when* of an [event](/basic/events-and-quests/events) (and of the objectives of a [quest](/basic/events-and-quests/quests)). An event can have several triggers; any one of them can start it. There are 70 kinds, in 19 categories. Choose one with **Add Trigger** in the event editor; its own fields appear below. The class name is the name in the code, and the link goes to the page of the class.

## Conversation

The player is shown a chat of a [conversation](/basic/behaviors/conversations): a quest can wait for it ("hear the story").

| Trigger | What it does |
|---|---|
| [**Conversation Chat**](/advanced/events-and-quests/triggers-conversation/conversation-chat-trigger) (`ConversationChatTrigger`) | Triggers when the player is shown a chat of a conversation ("Talk to the blacksmith": the chat where he asks for the sword) |

## Currency

The player gains or spends a [currency](/basic/items/currency): a quest can count it.

| Trigger | What it does |
|---|---|
| [**Player Currency Changed**](/advanced/events-and-quests/triggers-currency/player-currency-changed-trigger) (`PlayerCurrencyChangedTrigger`) | Triggers when the player gains or spends an amount of a currency. |

## Encounter

An [encounter](/basic/world/encounters) starts or ends a fight.

| Trigger | What it does |
|---|---|
| [**Special Encounter Active State Change**](/advanced/events-and-quests/triggers-encounter/pack-active-state-change-trigger) (`PackActiveStateChangeTrigger`) | Triggers when an encounter is activated or deactivated |
| [**Special Encounter Combat State Change**](/advanced/events-and-quests/triggers-encounter/encounter-combat-state-change-trigger) (`EncounterCombatStateChangeTrigger`) | Triggers when an Encounter changes state (enters combat, exits combat, or is defeated) |

## Entity

An NPC is talked to, or a group of NPCs is killed. Everything else that happens to one is under [Unit](#unit).

| Trigger | What it does |
|---|---|
| [**Entity Group Death**](/advanced/events-and-quests/triggers-entity/entity-death-group-trigger) (`EntityDeathGroupTrigger`) | Triggers when a group of specific unique entities are all killed |
| [**NPC Interaction**](/advanced/events-and-quests/triggers-entity/entity-interact-trigger) (`EntityInteractTrigger`) | Triggers when the player interacts with a specific NPC |

## Faction

A standing with a [faction](/basic/behaviors/factions) changes.

| Trigger | What it does |
|---|---|
| [**Faction Standing Changed**](/advanced/events-and-quests/triggers-faction/faction-standing-changed-trigger) (`FactionStandingChangedTrigger`) | Triggers when standing changes between two factions |
| [**Player Standing Changed**](/advanced/events-and-quests/triggers-faction/player-standing-changed-trigger) (`PlayerStandingChangedTrigger`) | Triggers when the player's standing with a faction changes |

## Input

The player presses a key.

| Trigger | What it does |
|---|---|
| [**Player Input**](/advanced/events-and-quests/triggers-input/player-input-trigger) (`PlayerInputTrigger`) | Triggers when the player uses a specific input action |

## Interactable object

Something happens to a chest, door, switch, ladder, trap or other [interactable](/basic/entities/interactables).

| Trigger | What it does |
|---|---|
| [**Container State Change**](/advanced/events-and-quests/triggers-interactable-object/object-container-state-change-trigger) (`ObjectContainerStateChangeTrigger`) | Triggers when a specific container is opened or closed |
| [**Destructible Object Damaged**](/advanced/events-and-quests/triggers-interactable-object/object-destructible-damaged-trigger) (`ObjectDestructibleDamagedTrigger`) | Triggers when a specific destructible object takes damage |
| [**Destructible Object Destroyed**](/advanced/events-and-quests/triggers-interactable-object/object-destructible-destroyed-trigger) (`ObjectDestructibleDestroyedTrigger`) | Triggers when a specific destructible object is destroyed |
| [**Door State Change**](/advanced/events-and-quests/triggers-interactable-object/object-door-state-change-trigger) (`ObjectDoorStateChangeTrigger`) | Triggers when a specific door changes to a target state |
| [**Object Interaction**](/advanced/events-and-quests/triggers-interactable-object/object-interact-trigger) (`ObjectInteractTrigger`) | Triggers when the player interacts with a specific object |
| [**Ladder Climb Event**](/advanced/events-and-quests/triggers-interactable-object/object-ladder-climb-trigger) (`ObjectLadderClimbTrigger`) | Triggers when an entity interacts with a ladder (starts climbing, finishes, or is interrupted) |
| [**Object Lock State Change**](/advanced/events-and-quests/triggers-interactable-object/object-locked-state-change-trigger) (`ObjectLockedStateChangeTrigger`) | Triggers when a specific object is locked or unlocked |
| [**Switch State Change**](/advanced/events-and-quests/triggers-interactable-object/object-switch-state-change-trigger) (`ObjectSwitchStateChangeTrigger`) | Triggers when a specific switch changes to a target state |
| [**Rabbit Hole Teleportation Event**](/advanced/events-and-quests/triggers-interactable-object/object-teleportation-trigger) (`ObjectTeleportationTrigger`) | Triggers when an entity uses a rabbit hole for teleportation |
| [**Trap Object Triggered**](/advanced/events-and-quests/triggers-interactable-object/object-trap-trigger) (`ObjectTrapTrigger`) | Triggers when a specific trap object is triggered |
| [**Platform Reached a Stop**](/advanced/events-and-quests/triggers-interactable-object/platform-stop-trigger) (`PlatformStopTrigger`) | Triggers when a [platform or lift](/basic/world/platforms) arrives at a stop |
| [**Player Gathered**](/advanced/events-and-quests/triggers-interactable-object/player-gathered-trigger) (`PlayerGatheredTrigger`) | Triggers when the player gathers from a gathering node (a GatherInteraction): any node, or one kind of node, a number of times. |

## Item

The party gains, loses, equips or uses an [item](/basic/items/items).

| Trigger | What it does |
|---|---|
| [**Player Equipment Change**](/advanced/events-and-quests/triggers-item/player-equipment-change-trigger) (`PlayerEquipmentChangeTrigger`) | Triggers when a specific player's equipment changes |
| [**Player Has X Items**](/advanced/events-and-quests/triggers-item/player-has-x-items-trigger) (`PlayerHasXItemsTrigger`) | Triggers when target player(s) have X amount of a specific item |
| [**Player ItemConsumed**](/advanced/events-and-quests/triggers-item/player-item-consumed-trigger) (`PlayerItemConsumedTrigger`) | Triggers when target player(s) consumes an item |
| [**Player ItemReceived**](/advanced/events-and-quests/triggers-item/player-item-received-trigger) (`PlayerItemReceivedTrigger`) | Triggers when target player(s) receives an item |
| [**Player ItemUsed**](/advanced/events-and-quests/triggers-item/player-item-used-trigger) (`PlayerItemUsedTrigger`) | Triggers when target player(s) uses an item |

## Mail

A [letter](/basic/events-and-quests/mail) arrives, is read, or is emptied.

| Trigger | What it does |
|---|---|
| [**Letter arrived**](/advanced/events-and-quests/triggers-mail/letter-arrived-trigger) (`LetterArrivedTrigger`) | A letter arrives in a player's mailbox. **Letter Id**: which letter, `0` = any |
| [**Letter read**](/advanced/events-and-quests/triggers-mail/letter-read-trigger) (`LetterReadTrigger`) | A letter is read for the first time. **Letter Id**: which letter, `0` = any |
| [**Letter taken**](/advanced/events-and-quests/triggers-mail/letter-taken-trigger) (`LetterTakenTrigger`) | The last thing was taken out of a letter. **Letter Id**: which letter, `0` = any |

## Party

The party changes: it grows, shrinks, or someone joins or leaves.

| Trigger | What it does |
|---|---|
| [**Player Added To Party**](/advanced/events-and-quests/triggers-party/player-added-to-party-trigger) (`PlayerAddedToPartyTrigger`) | Triggers when a player is added to the party |
| [**Player Removed From Party**](/advanced/events-and-quests/triggers-party/player-removed-from-party-trigger) (`PlayerRemovedFromPartyTrigger`) | Triggers when a player is removed from the party |

## Player

Something that happens only to player characters. Deaths, damage, abilities and the like are under [Unit](#unit).

| Trigger | What it does |
|---|---|
| [**Player Became Current**](/advanced/events-and-quests/triggers-player/player-became-current-trigger) (`PlayerBecameCurrentTrigger`) | Triggers when a player becomes the current/active player (character switching) |
| [**Player Experience Gained**](/advanced/events-and-quests/triggers-player/player-experience-gained-trigger) (`PlayerExperienceGainedTrigger`) | Triggers when a player gains a specific amount of experience |
| [**Player Level Up**](/advanced/events-and-quests/triggers-player/player-level-up-trigger) (`PlayerLevelUpTrigger`) | Triggers when a player reaches a specific level or levels up |

## Quest

A [quest](/basic/events-and-quests/quests) changes state.

| Trigger | What it does |
|---|---|
| [**Quest State Change**](/advanced/events-and-quests/triggers-quest/quest-state-change-trigger) (`QuestStateChangeTrigger`) | Triggers when a specific quest changes state (activated, completed, or failed) |

## Trigger area

Something enters or leaves a [trigger area](/basic/world/trigger-areas) (a trigger area).

| Trigger | What it does |
|---|---|
| [**Trigger Area Detection Any Entity**](/advanced/events-and-quests/triggers-trigger-area/trigger-area-detection-any-entity-trigger) (`TriggerAreaDetectionAnyEntityTrigger`) | Triggers when any entity enters or exits a detection trigger area |
| [**Trigger Area Detection Faction**](/advanced/events-and-quests/triggers-trigger-area/trigger-area-detection-faction-trigger) (`TriggerAreaDetectionFactionTrigger`) | Triggers when an entity of a specific faction enters or exits a detection trigger area |
| [**Trigger Area Detection Player**](/advanced/events-and-quests/triggers-trigger-area/trigger-area-detection-player-trigger) (`TriggerAreaDetectionPlayerTrigger`) | Triggers when a player-controlled entity enters or exits a detection trigger area |
| [**Trigger Area Detection Unique Entity**](/advanced/events-and-quests/triggers-trigger-area/trigger-area-detection-unique-entity-trigger) (`TriggerAreaDetectionUniqueEntityTrigger`) | Triggers when a specific entity (by unique_id) enters or exits a detection trigger area |

## Zone

The party enters or leaves a [zone](/basic/world/zones).

| Trigger | What it does |
|---|---|
| [**Zone Entered Or Left**](/advanced/events-and-quests/triggers-zone/zone-trigger) (`ZoneTrigger`) | Fires when the party enters a zone, leaves it, or both. A zone counts when the party is in it or in one of its sub-zones. As the trigger of a quest objective it is *Reach the zone* |

## Spawner

Something happens at a [spawner](/basic/world/spawners).

| Trigger | What it does |
|---|---|
| [**Spawner**](/advanced/events-and-quests/triggers-spawner/spawner-trigger) (`SpawnerTrigger`) | Triggers when something happens at a spawner: it makes something, what it made is gone (all the NPCs of a group killed, the object used up, the items taken), or it is switched on or off. A quest objective of "the wolves are cleared" is the second one. |

## Time

A time of day arrives, a timer runs out, the game starts, or the time of the whole game slows down or speeds up.

| Trigger | What it does |
|---|---|
| [**Game Start**](/advanced/events-and-quests/triggers-time/game-start-trigger) (`GameStartTrigger`) | Triggers when the game starts |
| [**Game Time Trigger**](/advanced/events-and-quests/triggers-time/game-time-trigger) (`GameTimeTrigger`) | Triggers when a specific game time is reached |
| [**Timer**](/advanced/events-and-quests/triggers-time/timer-trigger) (`TimerTrigger`) | Triggers after a specific time has elapsed |
| [**Time Scale Changed**](/advanced/events-and-quests/triggers-time/time-scale-changed-trigger) (`TimeScaleChangedTrigger`) | Triggers when a slow motion, a stop or a pause of the whole game starts or ends: a Time Scale action, a Time Scale effect, a hit-stop, a window, the pause. **When**: started, ended or either. **Key**: empty for any, or the Key of a Time Scale action. **Kind**: which kind counts; hit-stops come very often in a fight, so the default, *Any but hit-stops*, leaves them out |

## Unit

Something happens to a **unit**: a player's character, an NPC or a pet. The sentence of each of these triggers in the editor begins with **who** it is about. Its settings are the underlined words of the sentence: click one to change it.

| Who | Whom the trigger means | Chosen next to it |
|---|---|---|
| **Player** (default) | A player of the party | The current player, all players, or a slot |
| **This One** | One NPC placed in a world | That NPC |
| **This Type** | Every NPC of one definition, also one that spawns later | The definition |
| **Anyone** | Every unit: NPCs, pets and the players of the party | none |

The sentence follows your choice. In the table below, `0` means *any* where it says so.

**Any wolf dies:** add **Unit Death**, change who to **This Type** and choose your wolf. Leave the number of times at `1`.

**This guard is hit:** add **Unit Damage Taken**, change who to **This One** and choose the guard you placed. As it stands (at least `0` damage) any hit counts.

| Trigger | When the unit ... |
|---|---|
| [**Unit Ability Cast**](/advanced/events-and-quests/triggers-unit/unit-ability-cast-trigger) (`UnitAbilityCastTrigger`) | Casts an ability: any (`0`), or one you choose |
| [**Unit Basic Attack Cast**](/advanced/events-and-quests/triggers-unit/unit-basic-attack-cast-trigger) (`UnitBasicAttackCastTrigger`) | Has made a number of basic attacks, counted together |
| [**Unit Casting**](/advanced/events-and-quests/triggers-unit/unit-casting-trigger) (`UnitCastingTrigger`) | Starts to cast an ability (`0` = any) |
| [**Unit Combat State Changed**](/advanced/events-and-quests/triggers-unit/unit-combat-state-trigger) (`UnitCombatStateTrigger`) | Enters or leaves combat |
| [**Unit Damage Dealt**](/advanced/events-and-quests/triggers-unit/unit-damage-dealt-trigger) (`UnitDamageDealtTrigger`) | Deals damage. A dodged or immune hit does not count |
| [**Unit Damage Incoming**](/advanced/events-and-quests/triggers-unit/unit-damage-incoming-trigger) (`UnitDamageIncomingTrigger`) | Is about to take damage, before armor, blocks and shields. An amount, and a damage type (`0` = any) |
| [**Unit Damage Mitigated**](/advanced/events-and-quests/triggers-unit/unit-damage-mitigated-trigger) (`UnitDamageMitigatedTrigger`) | Its defenses (armor, block, dodge) take something off a hit. A least amount, and a stat (`0` = any) |
| [**Unit Damage Taken**](/advanced/events-and-quests/triggers-unit/unit-damage-taken-trigger) (`UnitDamageTakenTrigger`) | Takes damage: the amount of one hit, compared with a number |
| [**Unit Death**](/advanced/events-and-quests/triggers-unit/unit-death-trigger) (`UnitDeathTrigger`) | Dies. It can count several deaths ("kill 5 wolves") |
| [**Unit Effect Change**](/advanced/events-and-quests/triggers-unit/unit-effect-trigger) (`UnitEffectTrigger`) | Gains or loses an effect (`0` = any) |
| [**Unit Heal Cast**](/advanced/events-and-quests/triggers-unit/unit-heal-cast-trigger) (`UnitHealCastTrigger`) | Casts a heal |
| [**Unit Healing Received**](/advanced/events-and-quests/triggers-unit/unit-healing-received-trigger) (`UnitHealingReceivedTrigger`) | Receives healing. A least amount, and a pool (`0` = any) |
| [**Unit Health Changed**](/advanced/events-and-quests/triggers-unit/unit-health-changed-trigger) (`UnitHealthChangedTrigger`) | Its health changes to a value, or above or below it |
| [**Unit Interrupted**](/advanced/events-and-quests/triggers-unit/unit-interrupted-trigger) (`UnitInterruptedTrigger`) | A cast of it is interrupted |
| [**Unit Local Time Changed**](/advanced/events-and-quests/triggers-unit/unit-local-time-trigger) (`UnitLocalTimeTrigger`) | Its own time is slowed, sped up, stopped or runs normally again (a Time Dilation, a time zone, your own code). **Change**: *Slowed* (default), *Sped Up*, *Stopped*, *Normal* or *Any*; it fires when the time goes into that state. **Channel**: *Any* (default), *Movement*, *Animation*, *Actions*, *Vfx* or *Timers*. **Count Hit Stops**: off by default, so the short freeze of a hit is left out. The global time scale is *Time Scale Changed* |
| [**Unit Pet Gained**](/advanced/events-and-quests/triggers-unit/unit-pet-gained-trigger) (`UnitPetGainedTrigger`) | Summons a pet (`0` = any) |
| [**Unit Resource Changed**](/advanced/events-and-quests/triggers-unit/unit-resource-changed-trigger) (`UnitResourceChangedTrigger`) | A resource of it changes to a value, or above or below it |
| [**Unit Special Defensive Effect**](/advanced/events-and-quests/triggers-unit/unit-special-defensive-effect-trigger) (`UnitSpecialDefensiveEffectTrigger`) | A defensive trigger of a stat fires for it (dodge, parry, block). A stat, a trigger tag, a least damage prevented |
| [**Unit Special Healing Received**](/advanced/events-and-quests/triggers-unit/unit-special-healing-received-trigger) (`UnitSpecialHealingReceivedTrigger`) | Receives a heal on which a trigger of a stat fired (a critical heal). A stat, a trigger tag, a least amount |
| [**Unit Special Offensive Effect**](/advanced/events-and-quests/triggers-unit/unit-special-offensive-effect-trigger) (`UnitSpecialOffensiveEffectTrigger`) | An offensive trigger of a stat fires for it (a critical hit). A stat, a trigger tag, a least damage |
| [**Unit Stat Changed**](/advanced/events-and-quests/triggers-unit/unit-stat-changed-trigger) (`UnitStatChangedTrigger`) | A stat of it (`0` = any) changes to a value, or above or below it |
| [**Unit Target Changed**](/advanced/events-and-quests/triggers-unit/unit-target-changed-trigger) (`UnitTargetChangedTrigger`) | Takes another target: any or none (`0`), or only one NPC you choose |

::: info Events made with the old triggers
The *Entity ...* and *Player ...* triggers that did the same are no longer in the list. An event, quest or local event that has one goes on working, and takes the new class when you open and save it.
:::

## User interface

A [popup](/basic/events-and-quests/popups) closes.

| Trigger | What it does |
|---|---|
| [**Popup Closed**](/advanced/events-and-quests/triggers-user-interface/popup-closed-trigger) (`PopupClosedTrigger`) | Triggers when a popup is closed (the player read the tutorial, the message was dismissed) |

## Variable

A [global variable](/basic/events-and-quests/global-variables) changes.

| Trigger | What it does |
|---|---|
| [**Global Variable Trigger**](/advanced/events-and-quests/triggers-variable/global-variable-trigger) (`GlobalVariableTrigger`) | Universal trigger for global variable changes |
| [**Local Variable Change Trigger**](/advanced/events-and-quests/triggers-variable/local-variable-change-trigger) (`LocalVariableChangeTrigger`) | Triggers when a specific local variable changes to any new value |
| [**Local Variable Reach Trigger**](/advanced/events-and-quests/triggers-variable/local-variable-reach-trigger) (`LocalVariableReachTrigger`) | Triggers when a local variable reaches or leaves a specific value |

## See also

- [Events](/basic/events-and-quests/events), [Event actions](/basic/events-and-quests/event-actions), [Conditions](/basic/shared-systems/conditions).
