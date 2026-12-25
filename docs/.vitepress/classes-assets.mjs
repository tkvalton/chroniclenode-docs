// Written by scripts/scan-classes.mjs from the addon: the classes of the Assets system.
export const groups = [
  {
    "text": "Selections: animation",
    "slug": "selections-animation",
    "classes": [
      {
        "name": "AnimationSelection",
        "base": "Resource",
        "file": "data_classes/selections/animation/animation_selection.gd"
      },
      {
        "name": "AnimationSelectionAbility",
        "base": "AnimationSelection",
        "file": "data_classes/selections/animation/animation_selection_ability.gd"
      },
      {
        "name": "AnimationSelectionSocial",
        "base": "AnimationSelection",
        "file": "data_classes/selections/animation/animation_selection_social.gd"
      },
      {
        "name": "AnimationSelectionStatusEffect",
        "base": "AnimationSelection",
        "file": "data_classes/selections/animation/animation_selection_status_effect.gd"
      }
    ]
  },
  {
    "text": "Selections: sound effects",
    "slug": "selections-sfx",
    "classes": [
      {
        "name": "CastingSFXSelection",
        "base": "SFXSelection",
        "file": "data_classes/selections/sfx/sfx_selection_casting.gd"
      },
      {
        "name": "CastSFXSelection",
        "base": "SFXSelection",
        "file": "data_classes/selections/sfx/sfx_selection_cast.gd"
      },
      {
        "name": "EntityVoiceSFXSelection",
        "base": "SFXSelection",
        "file": "data_classes/selections/sfx/sfx_selection_entity_voice.gd"
      },
      {
        "name": "EnvironmentalSFXSelection",
        "base": "SFXSelection",
        "file": "data_classes/selections/sfx/sfx_selection_enviromental.gd"
      },
      {
        "name": "ImpactSFXSelection",
        "base": "SFXSelection",
        "file": "data_classes/selections/sfx/sfx_selection_impact.gd"
      },
      {
        "name": "InteractableSFXSelection",
        "base": "SFXSelection",
        "file": "data_classes/selections/sfx/sfx_selection_interactable.gd"
      },
      {
        "name": "LoopSFXSelection",
        "base": "SFXSelection",
        "file": "data_classes/selections/sfx/sfx_selection_loop.gd"
      },
      {
        "name": "MotionSFXSelection",
        "base": "SFXSelection",
        "file": "data_classes/selections/sfx/sfx_selection_motion.gd"
      },
      {
        "name": "SFXSelection",
        "base": "Resource",
        "file": "data_classes/selections/sfx/sfx_selection.gd"
      },
      {
        "name": "ShootSFXSelection",
        "base": "SFXSelection",
        "file": "data_classes/selections/sfx/sfx_selection_shoot.gd"
      },
      {
        "name": "SpawnSFXSelection",
        "base": "SFXSelection",
        "file": "data_classes/selections/sfx/sfx_selection_spawn.gd"
      },
      {
        "name": "StatusEffectSFXSelection",
        "base": "SFXSelection",
        "file": "data_classes/selections/sfx/sfx_selection_status_effect.gd"
      },
      {
        "name": "UISFXSelection",
        "base": "SFXSelection",
        "file": "data_classes/selections/sfx/sfx_selection_ui.gd"
      },
      {
        "name": "VoicelineSFXSelection",
        "base": "SFXSelection",
        "file": "data_classes/selections/sfx/sfx_selection_voiceline.gd"
      }
    ]
  },
  {
    "text": "Selections: VFX",
    "slug": "selections-vfx",
    "classes": [
      {
        "name": "VFXMoveDefaults",
        "base": "RefCounted",
        "file": "data_classes/selections/vfx/vfx_move_defaults.gd"
      },
      {
        "name": "VFXSelection",
        "base": "Resource",
        "file": "data_classes/selections/vfx/vfx_selection.gd"
      },
      {
        "name": "VFXSelectionBeam",
        "base": "VFXSelection",
        "file": "data_classes/selections/vfx/vfx_selection_beam.gd"
      },
      {
        "name": "VFXSelectionEnchant",
        "base": "VFXSelection",
        "file": "data_classes/selections/vfx/vfx_selection_enchant.gd"
      },
      {
        "name": "VFXSelectionLoop",
        "base": "VFXSelection",
        "file": "data_classes/selections/vfx/vfx_selection_loop.gd"
      },
      {
        "name": "VFXSelectionMaterial",
        "base": "VFXSelection",
        "file": "data_classes/selections/vfx/vfx_selection_material.gd"
      },
      {
        "name": "VFXSelectionOneShot",
        "base": "VFXSelection",
        "file": "data_classes/selections/vfx/vfx_selection_one_shot.gd"
      },
      {
        "name": "VFXSelectionPath",
        "base": "VFXSelection",
        "file": "data_classes/selections/vfx/vfx_selection_path.gd"
      },
      {
        "name": "VFXSelectionTelegraph",
        "base": "VFXSelection",
        "file": "data_classes/selections/vfx/vfx_selection_telegraph.gd"
      },
      {
        "name": "VFXSelectionTransformation",
        "base": "VFXSelection",
        "file": "data_classes/selections/vfx/vfx_selection_transformation.gd"
      },
      {
        "name": "VFXSelectionWeather",
        "base": "VFXSelection",
        "file": "data_classes/selections/vfx/vfx_selection_weather.gd"
      }
    ]
  },
  {
    "text": "Animation map",
    "slug": "animation-map",
    "classes": [
      {
        "name": "AnimationCoreMap",
        "base": "Resource",
        "file": "data_classes/entity/animations/animation_core_map.gd"
      },
      {
        "name": "WeaponProfile",
        "base": "DatabaseResource",
        "file": "data_classes/entity/animations/weapon_profile.gd"
      }
    ]
  },
  {
    "text": "Meshes",
    "slug": "meshes",
    "classes": [
      {
        "name": "MeshSettings",
        "base": "Resource",
        "file": "data_classes/meshes/mesh_settings.gd"
      },
      {
        "name": "MeshSource",
        "base": "RefCounted",
        "file": "runtime_classes/utility/mesh_source.gd"
      }
    ]
  },
  {
    "text": "VFX (runtime)",
    "slug": "vfx",
    "classes": [
      {
        "name": "FigureMask",
        "base": "Node",
        "file": "runtime_classes/vfx/figure_mask.gd"
      },
      {
        "name": "MaterialLayers",
        "base": "RefCounted",
        "file": "runtime_classes/vfx/material_layers.gd"
      },
      {
        "name": "QuestGiverLooks",
        "base": "Node",
        "file": "runtime_classes/vfx/quest_giver_looks.gd"
      },
      {
        "name": "TelegraphArea",
        "base": "RefCounted",
        "file": "runtime_classes/vfx/telegraph_area.gd"
      },
      {
        "name": "VFX",
        "base": "Node3D",
        "file": "runtime_classes/vfx/vfx.gd"
      },
      {
        "name": "VFXEnchant",
        "base": "VFXLoop",
        "file": "runtime_classes/vfx/vfx_enchant.gd"
      },
      {
        "name": "VFXFade",
        "base": "RefCounted",
        "file": "runtime_classes/vfx/vfx_fade.gd"
      },
      {
        "name": "VFXLoop",
        "base": "VFX",
        "file": "runtime_classes/vfx/vfx_loop.gd"
      },
      {
        "name": "VFXManager",
        "base": "Node",
        "file": "runtime_classes/vfx/vfx_manager.gd"
      },
      {
        "name": "VFXMaterial",
        "base": "RefCounted",
        "file": "runtime_classes/vfx/vfx_material.gd"
      },
      {
        "name": "VFXOneShot",
        "base": "VFX",
        "file": "runtime_classes/vfx/vfx_one_shot.gd"
      },
      {
        "name": "VFXPointToPointBeam",
        "base": "VFX",
        "file": "runtime_classes/vfx/vfx_point_to_point_beam.gd"
      },
      {
        "name": "VFXPointToPointPath",
        "base": "VFX",
        "file": "runtime_classes/vfx/vfx_point_to_point_path.gd"
      },
      {
        "name": "VFXProjectileMesh",
        "base": "RefCounted",
        "file": "runtime_classes/vfx/vfx_projectile_mesh.gd"
      },
      {
        "name": "VFXTelegraph",
        "base": "VFX",
        "file": "runtime_classes/vfx/vfx_telegraph.gd"
      },
      {
        "name": "VFXTimeFactor",
        "base": "RefCounted",
        "file": "runtime_classes/vfx/vfx_time_factor.gd"
      },
      {
        "name": "VFXTint",
        "base": "RefCounted",
        "file": "runtime_classes/vfx/vfx_tint.gd"
      },
      {
        "name": "VFXTransformation",
        "base": "RefCounted",
        "file": "runtime_classes/vfx/vfx_transformation.gd"
      },
      {
        "name": "VFXWeather",
        "base": "VFXLoop",
        "file": "runtime_classes/vfx/vfx_weather.gd"
      }
    ]
  },
  {
    "text": "Rig and bodies",
    "slug": "rig",
    "classes": [
      {
        "name": "AnimationResolver",
        "base": "RefCounted",
        "file": "runtime_classes/entity/components/rig/animation_managers/animation_resolver.gd"
      },
      {
        "name": "AudioComponent",
        "base": "Node3D",
        "file": "runtime_classes/entity/components/audio_component.gd"
      },
      {
        "name": "CorpseTilt",
        "base": "Node3D",
        "file": "runtime_classes/entity/components/rig/corpse_tilt.gd"
      },
      {
        "name": "CustomSkeleton",
        "base": "ModularSkeleton",
        "file": "runtime_classes/entity/components/rig/bodies/custom_skeleton.gd"
      },
      {
        "name": "EntityAnimationPlayer",
        "base": "AnimationPlayer",
        "file": "runtime_classes/entity/components/rig/animation_managers/entity_animation_player.gd"
      },
      {
        "name": "EntityRigComponent",
        "base": "RigComponent",
        "file": "runtime_classes/entity/components/rig/entity_rig_component.gd"
      },
      {
        "name": "ExtendedSkinService",
        "base": "RefCounted",
        "file": "runtime_classes/utility/extended_skin_service.gd"
      },
      {
        "name": "GeneralSkeleton",
        "base": "Skeleton3D",
        "file": "runtime_classes/entity/components/rig/bodies/general_skeleton.gd"
      },
      {
        "name": "InteractableRigComponent",
        "base": "RigComponent",
        "file": "runtime_classes/entity/components/rig/interactable_rig_component.gd"
      },
      {
        "name": "InteractableScene",
        "base": "Node3D",
        "file": "runtime_classes/entity/components/rig/bodies/interactable_body.gd"
      },
      {
        "name": "LookHoldModifier",
        "base": "SkeletonModifier3D",
        "file": "runtime_classes/entity/components/rig/look_hold_modifier.gd"
      },
      {
        "name": "ModularSkeleton",
        "base": "GeneralSkeleton",
        "file": "runtime_classes/entity/components/rig/bodies/modular_skeleton.gd"
      },
      {
        "name": "RigComponent",
        "base": "Node3D",
        "file": "runtime_classes/entity/components/rig/rig_component.gd"
      }
    ]
  }
]
