// Written by scripts/scan-classes.mjs from the addon: the classes of the Equipment Definitions system.
export const groups = [
  {
    "text": "Definitions",
    "slug": "definitions",
    "classes": [
      {
        "name": "ArmorClassBonus",
        "base": "Resource",
        "file": "data_classes/items/definitions/armor_class_bonus.gd"
      },
      {
        "name": "ArmorClassDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/items/definitions/armor_class_definition.gd"
      },
      {
        "name": "EquipmentSlotDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/items/definitions/equipment_slot_definition.gd"
      },
      {
        "name": "EquipmentTypeDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/items/definitions/equipment_type_definition.gd"
      },
      {
        "name": "Quality",
        "base": "DatabaseResource",
        "file": "data_classes/items/definitions/quality_definition.gd"
      },
      {
        "name": "QualityRule",
        "base": "Resource",
        "file": "data_classes/items/definitions/quality_rule.gd"
      },
      {
        "name": "SetBonusDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/items/definitions/set_bonus_definition.gd"
      },
      {
        "name": "SocketDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/items/definitions/socketable_slot_definition.gd"
      },
      {
        "name": "WeaponClassDefinition",
        "base": "DatabaseResource",
        "file": "data_classes/items/definitions/weapon_class_definition.gd"
      },
      {
        "name": "WeaponTypeDefinition",
        "base": "EquipmentTypeDefinition",
        "file": "data_classes/items/definitions/weapon_type_definition.gd"
      }
    ]
  }
]
