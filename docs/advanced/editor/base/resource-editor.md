<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ResourceEditor

**Inherits:** [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

**Inherited by:** [AbilityEditor](/advanced/editor/abilities/ability-editor), [AffixesEditor](/advanced/editor/items/affixes-editor), [ArmorClassDefinitionEditor](/advanced/editor/equipment-definitions/armor-class-definition-editor), [CharacterEditor](/advanced/editor/entities/character-editor), [ConfigEditorBase](/advanced/editor/world/config-editor-base), [ConversationEditor](/advanced/editor/behavior/conversation-editor), [CraftSchoolEditor](/advanced/editor/items/craft-school-editor), [CraftingRecipeEditor](/advanced/editor/items/crafting-recipe-editor), [CurrencyDefinitionEditor](/advanced/editor/items/currency-definition-editor), [EffectEditor](/advanced/editor/abilities/effect-editor), [EmotesEditor](/advanced/editor/entities/emotes-editor), [EquipmentSlotDefinitionEditor](/advanced/editor/equipment-definitions/equipment-slot-definition-editor), [EquipmentTypeDefinitionEditor](/advanced/editor/equipment-definitions/equipment-type-definition-editor), [EventEditor](/advanced/editor/events/event-editor), [FactionEditor](/advanced/editor/behavior/faction-editor), [GrowthProfilesEditor](/advanced/editor/stats/growth-profiles-editor), [ImmunityDefinitionsEditor](/advanced/editor/stats/immunity-definitions-editor), [InteractableDefinitionEditor](/advanced/editor/entities/interactable-definition-editor), [ItemEditor](/advanced/editor/items/item-editor), [LettersEditor](/advanced/editor/events/letters-editor), [LootTableEditor](/advanced/editor/items/loot-table-editor), [ModularBehaviorScriptEditor](/advanced/editor/behavior/modular-behavior-script-editor), [ModularCombatScriptEditor](/advanced/editor/behavior/modular-combat-script-editor), [MountEditor](/advanced/editor/entities/mount-editor), [NpcEditor](/advanced/editor/entities/npc-editor), [PlayerClassEditor](/advanced/editor/entities/player-class-editor), [PoolStatsEditor](/advanced/editor/stats/pool-stats-editor), [ProficienciesEditor](/advanced/editor/stats/proficiencies-editor), [QualityEditor](/advanced/editor/equipment-definitions/quality-editor), [QuestEditor](/advanced/editor/events/quest-editor), [QuestLineEditor](/advanced/editor/events/quest-line-editor), [SetBonusDefinitionEditor](/advanced/editor/equipment-definitions/set-bonus-definition-editor), [SkillTreeEditor](/advanced/editor/abilities/skill-tree-editor), [SocketDefinitionEditor](/advanced/editor/equipment-definitions/socket-definition-editor), [SpawnTablesEditor](/advanced/editor/world/spawn-tables-editor), [StatEditor](/advanced/editor/stats/stat-editor), [StatGroupsEditor](/advanced/editor/stats/stat-groups-editor), [StatusEffectsEditor](/advanced/editor/stats/status-effects-editor), [TerrainTextureEditor](/advanced/editor/world/terrain-texture-editor), [TrainerEditor](/advanced/editor/items/trainer-editor), [TriggerTagsEditor](/advanced/editor/stats/trigger-tags-editor), [VendorEditor](/advanced/editor/items/vendor-editor), [WeaponClassDefinitionEditor](/advanced/editor/equipment-definitions/weapon-class-definition-editor)

Base resource editor - handles common functionality for all resource types

## Variables

| | | |
|---|---|---|
| `ResourceManager` | [resource_manager](#var-resource-manager) |  |
| `DialogManager` | [dialog_manager](#var-dialog-manager) |  |
| `Resource` | [current_resource](#var-current-resource) |  |
| `bool` | [is_loading](#var-is-loading) | `false` |
| `bool` | [form_only](#var-form-only) | `false` |
| `Label` | [empty_note](#var-empty-note) |  |
| `String` | [resource_type](#var-resource-type) | `""` |
| `String` | [create_dialog_title](#var-create-dialog-title) | `"Create Resource"` |
| `String` | [delete_confirmation_type](#var-delete-confirmation-type) | `"resource"` |
| `ResourceHistory` | [history](#var-history) | `null` |
| `WarningsStrip` | [warnings_strip](#var-warnings-strip) | `null` |
| `Label` | [same_name_note](#var-same-name-note) | `null` |
| `PackedStringArray` | [saved_late](#var-saved-late) | `[]` |

## Methods

| | |
|---|---|
| `void` | [setup_managers](#method-setup-managers)( `p_resource_manager: ResourceManager, p_dialog_manager: DialogManager` ) |
| `void` | [reload_if_changed](#method-reload-if-changed)() |
| `void` | [mark_resource_modified](#method-mark-resource-modified)() |
| `void` | [save_what_is_left](#method-save-what-is-left)() |
| `Resource` | [get_current_resource](#method-get-current-resource)() |
| `void` | [refresh_files_list](#method-refresh-files-list)() |
| `void` | [focus_search](#method-focus-search)() |

## Signals

### show_info_dialog( title: String, message: String ) {#signal-show-info-dialog}

### show_error_dialog( message: String ) {#signal-show-error-dialog}

### resource_saved( resource: Resource ) {#signal-resource-saved}

The open resource was saved after a change (what else shows it can look again)

## Constants

- `const` **ITEM_DELETE** = `105`
- `const` **ITEM_DUPLICATE** = `106`
- `const` **ITEM_COPY_PATH** = `200`
- `Dictionary[String, String]` **NEW_NAMES** = `{` - What the New button makes, in words (where the name of the resource type is not what a person says, it is listed here)
- `int` **MAX_LISTED_USERS** = `10` - How many of the files that use a resource are named in the window that asks before deleting it
- `StringName` **GROUP** = `&"chronicle_resource_editors"` - The group of all these editors: the plugin has them save before a game starts and when Godot saves

## Variable descriptions

### ResourceManager resource_manager {#var-resource-manager}

*No description yet.*

### DialogManager dialog_manager {#var-dialog-manager}

*No description yet.*

### Resource current_resource {#var-current-resource}

*No description yet.*

### bool is_loading = false {#var-is-loading}

*No description yet.*

### bool form_only = false {#var-form-only}

A form inside another editor: no list of files of its own, what it shows is chosen from outside (set before setup_managers)

### Label empty_note {#var-empty-note}

Where the fields go when nothing is chosen: what to do

### String resource_type = "" {#var-resource-type}

*No description yet.*

### String create_dialog_title = "Create Resource" {#var-create-dialog-title}

*No description yet.*

### String delete_confirmation_type = "resource" {#var-delete-confirmation-type}

*No description yet.*

### ResourceHistory history = null {#var-history}

Godot's undo for what this editor changes: every save of the open resource is a step. An editor that writes the open resource itself (not through _on_resource_modified) calls history.changed after it

### WarningsStrip warnings_strip = null {#var-warnings-strip}

The strip at the top of the form, made when there is first something to say

### Label same_name_note = null {#var-same-name-note}

Under the name field: another record of this kind is called the same, and which. Records are picked by name from lists, two alike look the same there. It is allowed (two bandits may well share a name): a line to read, nothing is stopped

### PackedStringArray saved_late = [] {#var-saved-late}

What was saved only when its editor was left: "Editor: file: properties". Each one is a control that does not save its change itself. The tests read it

## Method descriptions

### void setup_managers( p_resource_manager: ResourceManager, p_dialog_manager: DialogManager ) {#method-setup-managers}

*No description yet.*

### void reload_if_changed() {#method-reload-if-changed}

*No description yet.*

### void mark_resource_modified() {#method-mark-resource-modified}

*No description yet.*

### void save_what_is_left() {#method-save-what-is-left}

The open resource is left (another one is opened, the tab changes, the editor or Godot closes, a game starts): a change that no control has saved is saved now, as a step that can be taken back. A resource nobody changed is left alone

### Resource get_current_resource() {#method-get-current-resource}

*No description yet.*

### void refresh_files_list() {#method-refresh-files-list}

*No description yet.*

### void focus_search() {#method-focus-search}

*No description yet.*

