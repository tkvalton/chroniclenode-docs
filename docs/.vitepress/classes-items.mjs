// Written by scripts/scan-classes.mjs from the addon: the classes of the Items system.
export const groups = [
  {
    "text": "Item definitions",
    "slug": "item-definitions",
    "classes": [
      {
        "name": "EncumbranceTier",
        "base": "Resource",
        "file": "data_classes/items/encumbrance_tier.gd"
      },
      {
        "name": "InventoryStyle",
        "base": "Resource",
        "file": "data_classes/items/inventory_style.gd"
      },
      {
        "name": "ItemBudget",
        "base": "RefCounted",
        "file": "data_classes/items/item_budget.gd"
      },
      {
        "name": "ItemDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/items/item_definition.gd"
      },
      {
        "name": "ItemDefinitionAmmo",
        "base": "ItemDefinitionEquipment",
        "file": "data_classes/items/item_definition_ammo.gd"
      },
      {
        "name": "ItemDefinitionBag",
        "base": "ItemDefinitionEquipment",
        "file": "data_classes/items/item_definition_bag.gd"
      },
      {
        "name": "ItemDefinitionConsumable",
        "base": "ItemDefinition",
        "file": "data_classes/items/item_definition_consumable.gd"
      },
      {
        "name": "ItemDefinitionEnchantScroll",
        "base": "ItemDefinition",
        "file": "data_classes/items/item_definition_enchant_scroll.gd"
      },
      {
        "name": "ItemDefinitionEquipment",
        "base": "ItemDefinition",
        "file": "data_classes/items/item_definition_equipment.gd"
      },
      {
        "name": "ItemDefinitionEquipmentWeapon",
        "base": "ItemDefinitionEquipment",
        "file": "data_classes/items/item_definition_equipment_weapon.gd"
      },
      {
        "name": "ItemDefinitionMaterial",
        "base": "ItemDefinition",
        "file": "data_classes/items/item_definition_material.gd"
      },
      {
        "name": "ItemDefinitionOnUse",
        "base": "ItemDefinition",
        "file": "data_classes/items/item_definition_on_use.gd"
      },
      {
        "name": "ItemDefinitionQuest",
        "base": "ItemDefinition",
        "file": "data_classes/items/item_definition_quest.gd"
      },
      {
        "name": "ItemDefinitionReadable",
        "base": "ItemDefinition",
        "file": "data_classes/items/item_definition_readable.gd"
      },
      {
        "name": "ItemDefinitionSocketable",
        "base": "ItemDefinition",
        "file": "data_classes/items/item_definition_socketable.gd"
      },
      {
        "name": "LootEntry",
        "base": "Resource",
        "file": "data_classes/items/loot_entry.gd"
      },
      {
        "name": "LootLevelSource",
        "base": "Resource",
        "file": "data_classes/items/loot_level_source.gd"
      },
      {
        "name": "LootRule",
        "base": "Resource",
        "file": "data_classes/items/loot_rule.gd"
      },
      {
        "name": "LootTable",
        "base": "DatabaseResource",
        "file": "data_classes/items/loot_table.gd"
      }
    ]
  },
  {
    "text": "Affixes",
    "slug": "affixes",
    "classes": [
      {
        "name": "Affix",
        "base": "DatabaseResource",
        "file": "data_classes/items/affixes/affix.gd"
      },
      {
        "name": "AffixEffectGrant",
        "base": "Resource",
        "file": "data_classes/items/affixes/affix_effect_grant.gd"
      },
      {
        "name": "AffixStatGrant",
        "base": "Resource",
        "file": "data_classes/items/affixes/affix_stat_grant.gd"
      }
    ]
  },
  {
    "text": "Generation and loot (runtime)",
    "slug": "generation-runtime",
    "classes": [
      {
        "name": "ItemGenerator",
        "base": "RefCounted",
        "file": "runtime_classes/utility/item_generator.gd"
      },
      {
        "name": "LootDispatcher",
        "base": "RefCounted",
        "file": "runtime_classes/utility/loot_dispatcher.gd"
      },
      {
        "name": "LootLevel",
        "base": "RefCounted",
        "file": "runtime_classes/utility/loot_level.gd"
      }
    ]
  },
  {
    "text": "Currency",
    "slug": "currency",
    "classes": [
      {
        "name": "CurrencyDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/items/definitions/currency_definition.gd"
      }
    ]
  },
  {
    "text": "Crafting",
    "slug": "crafting",
    "classes": [
      {
        "name": "CraftingJob",
        "base": "RefCounted",
        "file": "runtime_classes/player/crafting/crafting_job.gd"
      },
      {
        "name": "CraftingManager",
        "base": "Node",
        "file": "runtime_classes/player/crafting_manager.gd"
      },
      {
        "name": "CraftingRecipeDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/crafting/crafting_recipe_definition.gd"
      },
      {
        "name": "CraftSchoolDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/crafting/craft_school_definition.gd"
      },
      {
        "name": "CraftSchoolInstance",
        "base": "RefCounted",
        "file": "runtime_classes/player/crafting/crafting_school_instance.gd"
      }
    ]
  },
  {
    "text": "Vendors",
    "slug": "vendors",
    "classes": [
      {
        "name": "VendorDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/vendor/vendor_defintion.gd"
      },
      {
        "name": "VendorItemStock",
        "base": "Resource",
        "file": "data_classes/vendor/vendor_item_stock.gd"
      }
    ]
  },
  {
    "text": "Trainers",
    "slug": "trainers",
    "classes": [
      {
        "name": "LessonCost",
        "base": "Resource",
        "file": "data_classes/trainer/lesson_cost.gd"
      },
      {
        "name": "ReputationPrice",
        "base": "Resource",
        "file": "data_classes/trainer/reputation_price.gd"
      },
      {
        "name": "TrainerDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/trainer/trainer_definition.gd"
      },
      {
        "name": "TrainerLesson",
        "base": "Resource",
        "file": "data_classes/trainer/trainer_lesson.gd"
      }
    ]
  },
  {
    "text": "Skills: tiers and specializations",
    "slug": "skills",
    "classes": [
      {
        "name": "SkillSpecialization",
        "base": "Resource",
        "file": "data_classes/skills/skill_specialization.gd"
      },
      {
        "name": "SkillTier",
        "base": "Resource",
        "file": "data_classes/skills/skill_tier.gd"
      }
    ]
  },
  {
    "text": "Inventory and equipment (runtime)",
    "slug": "runtime",
    "classes": [
      {
        "name": "BuyBackLists",
        "base": "RefCounted",
        "file": "runtime_classes/world/buy_back_lists.gd"
      },
      {
        "name": "DroppedItem",
        "base": "RigidBody3D",
        "file": "runtime_classes/entity/components/inventory/dropped_item.gd"
      },
      {
        "name": "EquipmentInventoryComponent",
        "base": "RefCounted",
        "file": "runtime_classes/entity/components/inventory/equipment_inventory_component.gd"
      },
      {
        "name": "EquipmentSlotInstance",
        "base": "SlotInstance",
        "file": "runtime_classes/entity/components/inventory/equipment_slot_instance.gd"
      },
      {
        "name": "GearRequirements",
        "base": "RefCounted",
        "file": "runtime_classes/entity/components/inventory/gear_requirements.gd"
      },
      {
        "name": "InventoryComponent",
        "base": "RefCounted",
        "file": "runtime_classes/entity/components/inventory/inventory_component.gd"
      },
      {
        "name": "InventorySlotInstance",
        "base": "SlotInstance",
        "file": "runtime_classes/entity/components/inventory/inventory_slot_instance.gd"
      },
      {
        "name": "ItemInstance",
        "base": "RefCounted",
        "file": "runtime_classes/entity/components/inventory/item_instance.gd"
      },
      {
        "name": "KeptAsideSlotInstance",
        "base": "InventorySlotInstance",
        "file": "runtime_classes/entity/components/inventory/kept_aside_slot_instance.gd"
      },
      {
        "name": "SlotInstance",
        "base": "RefCounted",
        "file": "runtime_classes/entity/components/inventory/slot_instance.gd"
      },
      {
        "name": "VendorInventoryComponent",
        "base": "RefCounted",
        "file": "runtime_classes/entity/components/inventory/vendor_inventory_component.gd"
      }
    ]
  }
]
