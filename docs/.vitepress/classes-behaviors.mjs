// Written by scripts/scan-classes.mjs from the addon: the classes of the Behaviors system.
export const groups = [
  {
    "text": "Factions",
    "slug": "factions",
    "classes": [
      {
        "name": "FactionDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/factions/faction_definition.gd"
      },
      {
        "name": "ReputationLevel",
        "base": "Resource",
        "file": "data_classes/factions/reputation_level.gd"
      }
    ]
  },
  {
    "text": "Behavior scripts",
    "slug": "behavior-scripts",
    "classes": [
      {
        "name": "BehaviorReaction",
        "base": "Resource",
        "file": "data_classes/entity/behavior_states/behavior_reaction.gd"
      },
      {
        "name": "ModularBehaviorScript",
        "base": "DatabaseResource",
        "file": "data_classes/entity/behavior_states/modular_behavior_script.gd"
      },
      {
        "name": "OrderedSchedule",
        "base": "TaskSchedule",
        "file": "data_classes/entity/behavior_states/schedules/ordered_schedule.gd"
      },
      {
        "name": "PrioritySchedule",
        "base": "TaskSchedule",
        "file": "data_classes/entity/behavior_states/schedules/priority_schedule.gd"
      },
      {
        "name": "TaskSchedule",
        "base": "Resource",
        "file": "data_classes/entity/behavior_states/schedules/task_schedule.gd"
      },
      {
        "name": "WanderSchedule",
        "base": "OrderedSchedule",
        "file": "data_classes/entity/behavior_states/schedules/wander_schedule.gd"
      }
    ]
  },
  {
    "text": "Behavior tasks",
    "slug": "tasks",
    "classes": [
      {
        "name": "BehaviorTask",
        "base": "Resource",
        "file": "data_classes/entity/behavior_states/tasks/behavior_task.gd"
      },
      {
        "name": "ConsumeItemTask",
        "base": "BehaviorTask",
        "file": "data_classes/entity/behavior_states/tasks/types/consume_item_task.gd"
      },
      {
        "name": "CreateItemTask",
        "base": "BehaviorTask",
        "file": "data_classes/entity/behavior_states/tasks/types/create_item_task.gd"
      },
      {
        "name": "DropItemTask",
        "base": "BehaviorTask",
        "file": "data_classes/entity/behavior_states/tasks/types/drop_item_task.gd"
      },
      {
        "name": "EquipItemTask",
        "base": "BehaviorTask",
        "file": "data_classes/entity/behavior_states/tasks/types/equip_item_task.gd"
      },
      {
        "name": "FollowEntityTask",
        "base": "BehaviorTask",
        "file": "data_classes/entity/behavior_states/tasks/types/follow_entity_task.gd"
      },
      {
        "name": "IdleTask",
        "base": "BehaviorTask",
        "file": "data_classes/entity/behavior_states/tasks/types/idle_task.gd"
      },
      {
        "name": "InteractWithObjectTask",
        "base": "BehaviorTask",
        "file": "data_classes/entity/behavior_states/tasks/types/interact_with_object_task.gd"
      },
      {
        "name": "MoveToPointTask",
        "base": "BehaviorTask",
        "file": "data_classes/entity/behavior_states/tasks/types/move_to_point_task.gd"
      },
      {
        "name": "OpenContainerTask",
        "base": "BehaviorTask",
        "file": "data_classes/entity/behavior_states/tasks/types/open_container_task.gd"
      },
      {
        "name": "PatrolTask",
        "base": "BehaviorTask",
        "file": "data_classes/entity/behavior_states/tasks/types/patrol_task.gd"
      },
      {
        "name": "PerformAnimationTask",
        "base": "BehaviorTask",
        "file": "data_classes/entity/behavior_states/tasks/types/perform_animation_task.gd"
      },
      {
        "name": "SayTask",
        "base": "BehaviorTask",
        "file": "data_classes/entity/behavior_states/tasks/types/say_task.gd"
      },
      {
        "name": "SetMetadataTask",
        "base": "BehaviorTask",
        "file": "data_classes/entity/behavior_states/tasks/types/set_metadata_task.gd"
      },
      {
        "name": "UseAbilityAtPointTask",
        "base": "BehaviorTask",
        "file": "data_classes/entity/behavior_states/tasks/types/use_ability_at_point_task.gd"
      },
      {
        "name": "UseAbilityTask",
        "base": "BehaviorTask",
        "file": "data_classes/entity/behavior_states/tasks/types/use_ability_task.gd"
      },
      {
        "name": "UseLadderTask",
        "base": "BehaviorTask",
        "file": "data_classes/entity/behavior_states/tasks/types/use_ladder_task.gd"
      },
      {
        "name": "UseRabbitHoleTask",
        "base": "BehaviorTask",
        "file": "data_classes/entity/behavior_states/tasks/types/use_rabbit_hole_task.gd"
      },
      {
        "name": "WanderTask",
        "base": "BehaviorTask",
        "file": "data_classes/entity/behavior_states/tasks/types/wander_task.gd"
      }
    ]
  },
  {
    "text": "Combat scripts",
    "slug": "combat-scripts",
    "classes": [
      {
        "name": "AttackStateLogic",
        "base": "Resource",
        "file": "data_classes/entity/behavior_states/attack_state_logic/attack_state_logic.gd"
      },
      {
        "name": "BossPhase",
        "base": "Resource",
        "file": "data_classes/entity/behavior_states/phase_system/boss_phase.gd"
      },
      {
        "name": "CombatReaction",
        "base": "Resource",
        "file": "data_classes/entity/behavior_states/combat_reaction.gd"
      },
      {
        "name": "CompanionAttackLogic",
        "base": "AttackStateLogic",
        "file": "data_classes/entity/behavior_states/attack_state_logic/companion_attack_logic.gd"
      },
      {
        "name": "ModularCombatScript",
        "base": "DatabaseResource",
        "file": "data_classes/entity/behavior_states/modular_combat_script.gd"
      },
      {
        "name": "PhaseSystem",
        "base": "Resource",
        "file": "data_classes/entity/behavior_states/phase_system/phase_system.gd"
      },
      {
        "name": "PhaseTransition",
        "base": "Resource",
        "file": "data_classes/entity/behavior_states/phase_system/phase_transition.gd"
      },
      {
        "name": "PriorityAttackLogic",
        "base": "AttackStateLogic",
        "file": "data_classes/entity/behavior_states/attack_state_logic/priority_attack_logic.gd"
      },
      {
        "name": "SimpleAttackLogic",
        "base": "AttackStateLogic",
        "file": "data_classes/entity/behavior_states/attack_state_logic/simple_attack_logic.gd"
      },
      {
        "name": "TacticalAttackLogic",
        "base": "AttackStateLogic",
        "file": "data_classes/entity/behavior_states/attack_state_logic/tactical_attack_logic.gd"
      },
      {
        "name": "TimelineAttackLogic",
        "base": "AttackStateLogic",
        "file": "data_classes/entity/behavior_states/attack_state_logic/timeline_attack_logic.gd"
      }
    ]
  },
  {
    "text": "Combat actions",
    "slug": "combat-actions",
    "classes": [
      {
        "name": "ActivateQuestCombatAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/activate_quest_combat_action.gd"
      },
      {
        "name": "CallForHelpAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/call_for_help_action.gd"
      },
      {
        "name": "ClearTargetAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/clear_target_action.gd"
      },
      {
        "name": "CombatAction",
        "base": "Resource",
        "file": "data_classes/entity/behavior_states/combat_actions/combat_action.gd"
      },
      {
        "name": "CombatActionRunner",
        "base": "RefCounted",
        "file": "data_classes/entity/behavior_states/combat_actions/combat_action_runner.gd"
      },
      {
        "name": "ComboAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/combo_action.gd"
      },
      {
        "name": "DelayAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/delay_action.gd"
      },
      {
        "name": "FaceTargetAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/face_target_action.gd"
      },
      {
        "name": "KeepDistanceAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/keep_distance_action.gd"
      },
      {
        "name": "MoveToAllyPositionAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/move_to_ally_position_action.gd"
      },
      {
        "name": "MoveToPointAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/move_to_point_action.gd"
      },
      {
        "name": "PlayStingerCombatAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/play_stinger_combat_action.gd"
      },
      {
        "name": "RetreatAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/retreat_action.gd"
      },
      {
        "name": "SayCombatAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/say_action.gd"
      },
      {
        "name": "SetMusicIntensityCombatAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/set_music_intensity_combat_action.gd"
      },
      {
        "name": "SetMusicStateCombatAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/set_music_state_combat_action.gd"
      },
      {
        "name": "SpawnInteractableCombatAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/spawn_interactable_action.gd"
      },
      {
        "name": "SpawnNPCCombatAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/spawn_npc_action.gd"
      },
      {
        "name": "SpawnWorldEffectCombatAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/spawn_world_effect_action.gd"
      },
      {
        "name": "StrafeAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/strafe_action.gd"
      },
      {
        "name": "SwitchToAllyAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/switch_to_ally_action.gd"
      },
      {
        "name": "SwitchToEnemyAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/switch_to_enemy_action.gd"
      },
      {
        "name": "SwitchToHighestThreatAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/switch_to_highest_threat_action.gd"
      },
      {
        "name": "TriggerEventCombatAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/trigger_event_combat_action.gd"
      },
      {
        "name": "UseAbilityAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/use_ability_action.gd"
      },
      {
        "name": "UseAbilityAtPointAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/use_ability_at_point_action.gd"
      },
      {
        "name": "WaitForConditionAction",
        "base": "CombatAction",
        "file": "data_classes/entity/behavior_states/combat_actions/types/wait_for_condition_action.gd"
      }
    ]
  },
  {
    "text": "Conversations",
    "slug": "conversations",
    "classes": [
      {
        "name": "Conversation",
        "base": "DatabaseResource",
        "file": "data_classes/conversation/conversation.gd"
      },
      {
        "name": "ConversationAction",
        "base": "Resource",
        "file": "data_classes/conversation/conversation_action/conversation_action.gd"
      },
      {
        "name": "ConversationActionEndChat",
        "base": "ConversationAction",
        "file": "data_classes/conversation/conversation_action/conversation_end_chat.gd"
      },
      {
        "name": "ConversationActionGrantReward",
        "base": "ConversationAction",
        "file": "data_classes/conversation/conversation_action/conversation_grant_reward.gd"
      },
      {
        "name": "ConversationActionNewInteraction",
        "base": "ConversationAction",
        "file": "data_classes/conversation/conversation_action/conversation_trigger_new_interaction.gd"
      },
      {
        "name": "ConversationActionProceedToChat",
        "base": "ConversationAction",
        "file": "data_classes/conversation/conversation_action/conversation_proceed_to_chat.gd"
      },
      {
        "name": "ConversationActionProceedToDiceRoll",
        "base": "ConversationAction",
        "file": "data_classes/conversation/conversation_action/conversation_action_porceed_to_dice_roll.gd"
      },
      {
        "name": "ConversationActionSendLetter",
        "base": "ConversationAction",
        "file": "data_classes/conversation/conversation_action/conversation_send_letter.gd"
      },
      {
        "name": "ConversationActionSetResponseState",
        "base": "ConversationAction",
        "file": "data_classes/conversation/conversation_action/conversation_set_response_state.gd"
      },
      {
        "name": "ConversationActionSetStartingChat",
        "base": "ConversationAction",
        "file": "data_classes/conversation/conversation_action/conversation_action_set_starting_chat.gd"
      },
      {
        "name": "ConversationChat",
        "base": "Resource",
        "file": "data_classes/conversation/conversation_chat.gd"
      },
      {
        "name": "ConversationDiceRoll",
        "base": "Resource",
        "file": "data_classes/conversation/conversation_dice_roll.gd"
      },
      {
        "name": "ConversationInstance",
        "base": "RefCounted",
        "file": "runtime_classes/conversation/conversation_instance.gd"
      },
      {
        "name": "ConversationMemory",
        "base": "RefCounted",
        "file": "runtime_classes/conversation/conversation_memory.gd"
      },
      {
        "name": "ConversationResponse",
        "base": "Resource",
        "file": "data_classes/conversation/conversation_response.gd"
      }
    ]
  },
  {
    "text": "States (runtime)",
    "slug": "states",
    "classes": [
      {
        "name": "ActionState",
        "base": "Resource",
        "file": "runtime_classes/entity/components/states/action_states/action_state.gd"
      },
      {
        "name": "AttackingState",
        "base": "ActionState",
        "file": "runtime_classes/entity/components/states/action_states/state_attacking.gd"
      },
      {
        "name": "ChasingState",
        "base": "ActionState",
        "file": "runtime_classes/entity/components/states/action_states/state_chasing.gd"
      },
      {
        "name": "ClimbingState",
        "base": "MovementState",
        "file": "runtime_classes/entity/components/states/movement_states/state_climbing.gd"
      },
      {
        "name": "DeadState",
        "base": "ActionState",
        "file": "runtime_classes/entity/components/states/action_states/state_dead.gd"
      },
      {
        "name": "DirectionalMovementState",
        "base": "MovementState",
        "file": "runtime_classes/entity/components/states/movement_states/state_directional_movement.gd"
      },
      {
        "name": "DisorientedState",
        "base": "ActionState",
        "file": "runtime_classes/entity/components/states/action_states/state_disoriented.gd"
      },
      {
        "name": "DoorWay",
        "base": "Node3D",
        "file": "runtime_classes/entity/door_way.gd"
      },
      {
        "name": "EntityStateComponent",
        "base": "RefCounted",
        "file": "runtime_classes/entity/components/states/entity_state_component.gd"
      },
      {
        "name": "FallingState",
        "base": "MovementState",
        "file": "runtime_classes/entity/components/states/movement_states/state_falling.gd"
      },
      {
        "name": "FleeState",
        "base": "ActionState",
        "file": "runtime_classes/entity/components/states/action_states/state_flee.gd"
      },
      {
        "name": "FollowingState",
        "base": "ActionState",
        "file": "runtime_classes/entity/components/states/action_states/state_following.gd"
      },
      {
        "name": "IdleState",
        "base": "MovementState",
        "file": "runtime_classes/entity/components/states/movement_states/state_idle.gd"
      },
      {
        "name": "IdleTurningState",
        "base": "MovementState",
        "file": "runtime_classes/entity/components/states/movement_states/state_idle_turning.gd"
      },
      {
        "name": "InactiveState",
        "base": "ActionState",
        "file": "runtime_classes/entity/components/states/action_states/state_inactive.gd"
      },
      {
        "name": "IncapacitatedState",
        "base": "ActionState",
        "file": "runtime_classes/entity/components/states/action_states/state_incapacitated.gd"
      },
      {
        "name": "Leash",
        "base": "RefCounted",
        "file": "runtime_classes/entity/components/states/leash.gd"
      },
      {
        "name": "MovementData",
        "base": "RefCounted",
        "file": "runtime_classes/entity/components/states/movement_data.gd"
      },
      {
        "name": "MovementState",
        "base": "RefCounted",
        "file": "runtime_classes/entity/components/states/movement_states/state_movement.gd"
      },
      {
        "name": "MovementStateComponent",
        "base": "RefCounted",
        "file": "runtime_classes/entity/components/states/movement_state_manager.gd"
      },
      {
        "name": "MovingState",
        "base": "MovementState",
        "file": "runtime_classes/entity/components/states/movement_states/state_moving.gd"
      },
      {
        "name": "NavigationController",
        "base": "NavigationAgent3D",
        "file": "runtime_classes/entity/components/states/navigation_controller.gd"
      },
      {
        "name": "NeverMoves",
        "base": "RefCounted",
        "file": "runtime_classes/entity/components/states/never_moves.gd"
      },
      {
        "name": "PlayerCommandState",
        "base": "ActionState",
        "file": "runtime_classes/entity/components/states/action_states/state_player_command.gd"
      },
      {
        "name": "StepClimb",
        "base": "RefCounted",
        "file": "runtime_classes/entity/step_climb.gd"
      },
      {
        "name": "TargetSearchState",
        "base": "ActionState",
        "file": "runtime_classes/entity/components/states/action_states/state_target_search.gd"
      }
    ]
  }
]
