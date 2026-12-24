// Written by scripts/scan-classes.mjs from the addon: the classes of the Entities system.
export const groups = [
  {
    "text": "Definitions",
    "slug": "definitions",
    "classes": [
      {
        "name": "ActionBarLayoutEntry",
        "base": "Resource",
        "file": "data_classes/entity/action_bar_layout_entry.gd"
      },
      {
        "name": "CharacterDefinition",
        "base": "EntityDefinition",
        "file": "data_classes/entity/character_definition.gd"
      },
      {
        "name": "CustomCharacterDefinition",
        "base": "CharacterDefinition",
        "file": "data_classes/entity/custom_character_definition.gd"
      },
      {
        "name": "EntityDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/entity/entity_definition.gd"
      },
      {
        "name": "InteractableDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/entity/interactable_object_definition.gd"
      },
      {
        "name": "MovementVFXSet",
        "base": "Resource",
        "file": "data_classes/entity/movement_vfx_set.gd"
      },
      {
        "name": "NPCDefinition",
        "base": "EntityDefinition",
        "file": "data_classes/entity/npc_definition.gd"
      },
      {
        "name": "PlayerClassDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/entity/player_class_definition.gd"
      },
      {
        "name": "QuestGiverVFXSet",
        "base": "Resource",
        "file": "data_classes/entity/quest_giver_vfx_set.gd"
      },
      {
        "name": "TemplateBaseline",
        "base": "Resource",
        "file": "data_classes/entity/template_baseline.gd"
      },
      {
        "name": "UITagDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/entity/ui_tag_definition.gd"
      }
    ]
  },
  {
    "text": "Interactions",
    "slug": "interactions",
    "classes": [
      {
        "name": "ContainerInteraction",
        "base": "InteractableObjectInteraction",
        "file": "data_classes/interactions/interactable_objects/container_interaction.gd"
      },
      {
        "name": "ConversationInteraction",
        "base": "Interaction",
        "file": "data_classes/interactions/common_interactions/conversation_interaction.gd"
      },
      {
        "name": "CraftingInteraction",
        "base": "Interaction",
        "file": "data_classes/interactions/common_interactions/crafting_interaction.gd"
      },
      {
        "name": "DoorInteraction",
        "base": "InteractableObjectInteraction",
        "file": "data_classes/interactions/interactable_objects/door_interaction.gd"
      },
      {
        "name": "EntityInteraction",
        "base": "Interaction",
        "file": "data_classes/interactions/entity_interaction.gd"
      },
      {
        "name": "GatherInteraction",
        "base": "InteractableObjectInteraction",
        "file": "data_classes/interactions/interactable_objects/gather_interaction.gd"
      },
      {
        "name": "GrantQuestInteraction",
        "base": "Interaction",
        "file": "data_classes/interactions/common_interactions/grant_quest_interaction.gd"
      },
      {
        "name": "InteractableObjectInteraction",
        "base": "Interaction",
        "file": "data_classes/interactions/interactable_object_interaction.gd"
      },
      {
        "name": "Interaction",
        "base": "Resource",
        "file": "data_classes/interactions/interaction.gd"
      },
      {
        "name": "JoinPartyInteraction",
        "base": "EntityInteraction",
        "file": "data_classes/interactions/entity_interaction/join_party_interaction.gd"
      },
      {
        "name": "LadderInteraction",
        "base": "InteractableObjectInteraction",
        "file": "data_classes/interactions/interactable_objects/ladder_interaction.gd"
      },
      {
        "name": "LightInteraction",
        "base": "SwitchInteraction",
        "file": "data_classes/interactions/interactable_objects/light_interaction.gd"
      },
      {
        "name": "LootInteraction",
        "base": "EntityInteraction",
        "file": "data_classes/interactions/entity_interaction/loot_interaction.gd"
      },
      {
        "name": "MountInteraction",
        "base": "EntityInteraction",
        "file": "data_classes/interactions/entity_interaction/mount_interaction.gd"
      },
      {
        "name": "RabbitHoleInteraction",
        "base": "InteractableObjectInteraction",
        "file": "data_classes/interactions/interactable_objects/rabbit_hole_interaction.gd"
      },
      {
        "name": "ReadableInteraction",
        "base": "InteractableObjectInteraction",
        "file": "data_classes/interactions/interactable_objects/readable_behavior.gd"
      },
      {
        "name": "ShowUIPanelInteraction",
        "base": "Interaction",
        "file": "data_classes/interactions/common_interactions/show_ui_panel_interaction.gd"
      },
      {
        "name": "SpeakInteraction",
        "base": "Interaction",
        "file": "data_classes/interactions/common_interactions/speak_interaction.gd"
      },
      {
        "name": "SwitchInteraction",
        "base": "InteractableObjectInteraction",
        "file": "data_classes/interactions/interactable_objects/switch_interaction.gd"
      },
      {
        "name": "TrainerInteraction",
        "base": "Interaction",
        "file": "data_classes/interactions/common_interactions/trainer_interaction.gd"
      },
      {
        "name": "TrapInteraction",
        "base": "InteractableObjectInteraction",
        "file": "data_classes/interactions/interactable_objects/trap_interaction.gd"
      },
      {
        "name": "VendorInteraction",
        "base": "Interaction",
        "file": "data_classes/interactions/common_interactions/vendor_interaction.gd"
      }
    ]
  },
  {
    "text": "Mounts",
    "slug": "mounts",
    "classes": [
      {
        "name": "DriveLogic",
        "base": "Resource",
        "file": "data_classes/mount/drive_logic/drive_logic.gd"
      },
      {
        "name": "DriverSeat",
        "base": "Seat",
        "file": "data_classes/mount/seats/driver_seat.gd"
      },
      {
        "name": "DriverSeatAI",
        "base": "SeatAI",
        "file": "data_classes/mount/seat_ai/driver_seat_ai.gd"
      },
      {
        "name": "GroundDriveLogic",
        "base": "DriveLogic",
        "file": "data_classes/mount/ground_drive_logic.gd"
      },
      {
        "name": "HorseDriveLogic",
        "base": "GroundDriveLogic",
        "file": "data_classes/mount/drive_logic/horse_drive_logic.gd"
      },
      {
        "name": "MountClasses",
        "base": "RefCounted",
        "file": "data_classes/mount/mount_classes.gd"
      },
      {
        "name": "MountDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/mount/mount_definition.gd"
      },
      {
        "name": "PassengerSeat",
        "base": "Seat",
        "file": "data_classes/mount/seats/passenger_seat.gd"
      },
      {
        "name": "Seat",
        "base": "Resource",
        "file": "data_classes/mount/seats/seat.gd"
      },
      {
        "name": "SeatAbilitySlot",
        "base": "Resource",
        "file": "data_classes/mount/seats/seat_ability_slot.gd"
      },
      {
        "name": "SeatAI",
        "base": "Resource",
        "file": "data_classes/mount/seat_ai/seat_ai.gd"
      },
      {
        "name": "TurretSeat",
        "base": "Seat",
        "file": "data_classes/mount/seats/turret_seat.gd"
      },
      {
        "name": "TurretSeatAI",
        "base": "SeatAI",
        "file": "data_classes/mount/seat_ai/turret_seat_ai.gd"
      },
      {
        "name": "VehicleDriveLogic",
        "base": "DriveLogic",
        "file": "data_classes/mount/drive_logic/vehicle_drive_logic.gd"
      },
      {
        "name": "WalkDriveLogic",
        "base": "DriveLogic",
        "file": "data_classes/mount/drive_logic/walk_drive_logic.gd"
      },
      {
        "name": "WheeledDriveLogic",
        "base": "GroundDriveLogic",
        "file": "data_classes/mount/drive_logic/wheeled_drive_logic.gd"
      }
    ]
  },
  {
    "text": "Entities (runtime)",
    "slug": "runtime",
    "classes": [
      {
        "name": "ActionBarSlotData",
        "base": "RefCounted",
        "file": "runtime_classes/player/action_bar_slot_data.gd"
      },
      {
        "name": "DynamicFollowerSystem",
        "base": "RefCounted",
        "file": "runtime_classes/entity/components/dynamic_follower_system.gd"
      },
      {
        "name": "Entity",
        "base": "CharacterBody3D",
        "file": "runtime_classes/entity/entity.gd"
      },
      {
        "name": "EntityComponentMediator",
        "base": "RefCounted",
        "file": "runtime_classes/entity/components/entity_component_mediator.gd"
      },
      {
        "name": "EntityComponentRegistry",
        "base": "UnitComponents",
        "file": "runtime_classes/entity/components/entity_component_registry.gd"
      },
      {
        "name": "EntityTemplates",
        "base": "RefCounted",
        "file": "runtime_classes/entity/entity_templates.gd"
      },
      {
        "name": "FallDamage",
        "base": "RefCounted",
        "file": "runtime_classes/entity/fall_damage.gd"
      },
      {
        "name": "FlightControl",
        "base": "RefCounted",
        "file": "runtime_classes/entity/flight_control.gd"
      },
      {
        "name": "FormationSystem",
        "base": "Resource",
        "file": "runtime_classes/player/formation_system.gd"
      },
      {
        "name": "InteractableObject",
        "base": "StaticBody3D",
        "file": "runtime_classes/entity/interactable_object.gd"
      },
      {
        "name": "MountCrew",
        "base": "Node",
        "file": "runtime_classes/entity/mount_crew.gd"
      },
      {
        "name": "MountSession",
        "base": "Node",
        "file": "runtime_classes/entity/mount_session.gd"
      },
      {
        "name": "MovementClaim",
        "base": "RefCounted",
        "file": "runtime_classes/entity/movement_claim.gd"
      },
      {
        "name": "MovementLooks",
        "base": "Node",
        "file": "runtime_classes/entity/components/movement_looks.gd"
      },
      {
        "name": "NPC",
        "base": "Entity",
        "file": "runtime_classes/entity/npc.gd"
      },
      {
        "name": "NpcLevels",
        "base": "RefCounted",
        "file": "runtime_classes/entity/npc_levels.gd"
      },
      {
        "name": "ObjectComponents",
        "base": "UnitComponents",
        "file": "runtime_classes/entity/components/object_components.gd"
      },
      {
        "name": "PartyBags",
        "base": "RefCounted",
        "file": "runtime_classes/player/party_bags.gd"
      },
      {
        "name": "PartyManager",
        "base": "Node3D",
        "file": "runtime_classes/player/party_manager.gd"
      },
      {
        "name": "Pet",
        "base": "Entity",
        "file": "runtime_classes/entity/pet.gd"
      },
      {
        "name": "PetManagerComponent",
        "base": "RefCounted",
        "file": "runtime_classes/entity/components/pet_manager_component.gd"
      },
      {
        "name": "Player",
        "base": "Entity",
        "file": "runtime_classes/entity/player.gd"
      },
      {
        "name": "UnitComponents",
        "base": "RefCounted",
        "file": "runtime_classes/entity/components/unit_components.gd"
      },
      {
        "name": "Units",
        "base": "RefCounted",
        "file": "runtime_classes/entity/units.gd"
      },
      {
        "name": "VehicleBody",
        "base": "AnimatableBody3D",
        "file": "runtime_classes/entity/vehicle_body.gd"
      },
      {
        "name": "VehicleWheels",
        "base": "Node",
        "file": "runtime_classes/entity/vehicle_wheels.gd"
      }
    ]
  }
]
