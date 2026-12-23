<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# DatabaseResource

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [AbilityDefinition](/advanced/abilities-and-effects/abilities/ability-definition), [Affix](/advanced/items/affixes/affix), [ArmorClassDefinition](/advanced/equipment-definitions/definitions/armor-class-definition), [Conversation](/advanced/behaviors/conversations/conversation), [CraftSchoolDefinition](/advanced/items/crafting/craft-school-definition), [CraftingRecipeDefinition](/advanced/items/crafting/crafting-recipe-definition), [CurrencyDefinition](/advanced/items/currency/currency-definition), [DamageTypeDefinition](/advanced/entity-stats/definitions/damage-type-definition), [DynamicMusic](/advanced/world/audio-profiles/dynamic-music), [Effect](/advanced/abilities-and-effects/effects-base/effect), [EmoteDefinition](/advanced/game-settings/chat/emote-definition), [EntityDefinition](/advanced/entities/definitions/entity-definition), [EntityTagDefinition](/advanced/entity-stats/definitions/entity-tag-definition), [EnvironmentConfig](/advanced/world/world-configs/environment-config), [EquipmentSlotDefinition](/advanced/equipment-definitions/definitions/equipment-slot-definition), [EquipmentTypeDefinition](/advanced/equipment-definitions/definitions/equipment-type-definition), [Event](/advanced/events-and-quests/events/event), [FactionDefinition](/advanced/behaviors/factions/faction-definition), [GlobalVariable](/advanced/events-and-quests/events/global-variable), [GroupDefinition](/advanced/shared-systems/groups/group-definition), [GrowthProfile](/advanced/entity-stats/stats-and-pools/growth-profile), [ImmunityDefinition](/advanced/entity-stats/definitions/immunity-definition), [InteractableDefinition](/advanced/entities/definitions/interactable-definition), [ItemDefinition](/advanced/items/item-definitions/item-definition), [LetterDefinition](/advanced/events-and-quests/mail/letter-definition), [LootTable](/advanced/items/item-definitions/loot-table), [ModularBehaviorScript](/advanced/behaviors/behavior-scripts/modular-behavior-script), [ModularCombatScript](/advanced/behaviors/combat-scripts/modular-combat-script), [MountDefinition](/advanced/entities/mounts/mount-definition), [PlayerClassDefinition](/advanced/entities/definitions/player-class-definition), [PoolDefinition](/advanced/entity-stats/stats-and-pools/pool-definition), [PopupData](/advanced/events-and-quests/popups/popup-data), [ProficiencyDefinition](/advanced/entity-stats/definitions/proficiency-definition), [Quality](/advanced/equipment-definitions/definitions/quality), [QuestLine](/advanced/events-and-quests/events/quest-line), [Quest](/advanced/events-and-quests/events/quest), [RandomStyle](/advanced/shared-systems/random-styles/random-style), [SchoolTypeDefinition](/advanced/entity-stats/definitions/school-type-definition), [SetBonusDefinition](/advanced/equipment-definitions/definitions/set-bonus-definition), [ShelterProfile](/advanced/world/world-data/shelter-profile), [SkillPointPool](/advanced/abilities-and-effects/skill-trees/skill-point-pool), [SkillTree](/advanced/abilities-and-effects/skill-trees/skill-tree), [SkyConfig](/advanced/world/world-configs/sky-config), [SocketDefinition](/advanced/equipment-definitions/definitions/socket-definition), [SoundAlbum](/advanced/world/audio-profiles/sound-album), [SpawnTableDefinition](/advanced/world/spawning/spawn-table-definition), [StatDefinition](/advanced/entity-stats/stats-and-pools/stat-definition), [StatGroupDefinition](/advanced/entity-stats/definitions/stat-group-definition), [StatusEffectDefinition](/advanced/entity-stats/definitions/status-effect-definition), [SunConfig](/advanced/world/world-configs/sun-config), [TimeConfig](/advanced/world/world-configs/time-config), [TimeStyle](/advanced/shared-systems/time-styles/time-style), [TrainerDefinition](/advanced/items/trainers/trainer-definition), [TriggerAreaData](/advanced/world/world-data/trigger-area-data), [TriggerTagDefinition](/advanced/entity-stats/triggers/trigger-tag-definition), [UITagDefinition](/advanced/entities/definitions/ui-tag-definition), [UniqueEncounterData](/advanced/world/world-data/unique-encounter-data), [UniqueEntityData](/advanced/world/world-data/unique-entity-data), [UniqueInteractableData](/advanced/world/world-data/unique-interactable-data), [UniqueSpawnerData](/advanced/world/world-data/unique-spawner-data), [VendorDefinition](/advanced/items/vendors/vendor-definition), [WeaponClassDefinition](/advanced/equipment-definitions/definitions/weapon-class-definition), [WeaponProfile](/advanced/assets/animation-map/weapon-profile), [WeatherConfig](/advanced/world/world-configs/weather-config), [WeatherTable](/advanced/world/world-data/weather-table), [WorldData](/advanced/world/world-data/world-data), [ZoneDefinition](/advanced/world/world-data/zone-definition)

The base of everything the database stores. A DatabaseResource has an id, a name, an icon and a description; the id is what other resources use to refer to it.

## Description

Every resource of the REGISTRY of the Database extends this class: abilities, effects, NPCs, items, quests, factions, stats, vendors, popups and so on. It is saved as the file `<id>.tres` in the folder of its type under `res://src/data/`.

## Properties

| | | |
|---|---|---|
| `int` | [id](#prop-id) |  |
| `String` | [display_name](#prop-display-name) | `""` |
| `CompressedTexture2D` | [icon](#prop-icon) |  |
| `String` | [description](#prop-description) | `""` |

## Property descriptions

### int id {#prop-id}

Unique identifier for this entity

### String display_name = "" {#prop-display-name}

Display name shown in UI and nameplates. Reading it gives the translation when the game is played in another language (see Localization); the editor and saves read the stored text

### CompressedTexture2D icon {#prop-icon}

Icon displayed in UI elements

### String description = "" {#prop-description}

Optional description or background. Reading it gives the translation when the game is played in another language (see Localization)

