<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# Requirement

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [RequirementAbilityRank](/advanced/shared-systems/requirements/requirement-ability-rank), [RequirementEquipmentSlot](/advanced/shared-systems/requirements/requirement-equipment-slot), [RequirementFaction](/advanced/shared-systems/requirements/requirement-faction), [RequirementKnowsAbility](/advanced/shared-systems/requirements/requirement-knows-ability), [RequirementKnowsRecipe](/advanced/shared-systems/requirements/requirement-knows-recipe), [RequirementLevel](/advanced/shared-systems/requirements/requirement-level), [RequirementPlayerClassDefinition](/advanced/shared-systems/requirements/requirement-player-class-definition), [RequirementProfession](/advanced/shared-systems/requirements/requirement-profession), [RequirementProficiency](/advanced/shared-systems/requirements/requirement-proficiency), [RequirementResponseSeen](/advanced/shared-systems/requirements/requirement-response-seen), [RequirementSkillNode](/advanced/shared-systems/requirements/requirement-skill-node), [RequirementSkillTier](/advanced/shared-systems/requirements/requirement-skill-tier), [RequirementSkillTreePoints](/advanced/shared-systems/requirements/requirement-skill-tree-points), [RequirementSpecialization](/advanced/shared-systems/requirements/requirement-specialization), [RequirementStat](/advanced/shared-systems/requirements/requirement-stat), [RequirementWeapon](/advanced/shared-systems/requirements/requirement-weapon)

Base class for all requirement types in the game. Requirements determine whether an entity can use an item, ability, or access content. Pure validation logic - no side effects.

## Methods

| | |
|---|---|
| `bool` | [check](#method-check)( `entity: Entity` ) |
| `bool` | [check_in_context](#method-check-in-context)( `entity: Entity, _context: Dictionary` ) |
| `String` | [get_failure_message_in_context](#method-get-failure-message-in-context)( `entity: Entity, _context: Dictionary` ) |
| `String` | [get_summary_in_context](#method-get-summary-in-context)( `_context: Dictionary` ) |
| `String` | [get_failure_message](#method-get-failure-message)( `entity: Entity` ) |
| `String` | [get_summary](#method-get-summary)() |
| `Array[Dictionary]` | [validate](#method-validate)() |
| `String` | [stat_change](#method-stat-change)( `stat_id: int` ) *static* |
| `Array[String]` | [get_watched_changes](#method-get-watched-changes)() |
| `void` | [connect_to_entity_signals](#method-connect-to-entity-signals)( `entity: Entity` ) |
| `void` | [disconnect_from_entity_signals](#method-disconnect-from-entity-signals)( `entity: Entity` ) |

## Signals

### requirement_state_changed( requirement: Requirement, entity: Entity ) {#signal-requirement-state-changed}

Signal emitted when the requirement's state may have changed for an entity Passive abilities can connect to this to reactively check if they should activate/deactivate

## Constants

- `String` **CHANGE_ANY** = `"any"` - The kinds of change to a character that get_watched_changes can name
- `String` **CHANGE_LEVEL** = `"level"` - The level, up or down
- `String` **CHANGE_CLASS** = `"class"` - The class of a player
- `String` **CHANGE_FACTION** = `"faction"` - The reputation of the character's faction with another
- `String` **CHANGE_PROFICIENCY** = `"proficiency"` - A proficiency level, tier or specialization
- `String` **CHANGE_PROFESSION** = `"profession"` - A profession: learned, its level, tier or specialization
- `String` **CHANGE_RECIPE** = `"recipe"` - A recipe learned or forgotten
- `String` **CHANGE_SKILL_TREE** = `"skill_tree"` - A node of a skill tree unlocked, refunded or changed
- `String` **CHANGE_ABILITY** = `"ability"` - An ability learned or forgotten, or its rank
- `String` **CHANGE_EQUIPMENT** = `"equipment"` - What is worn
- `String` **CHANGE_STAT_PREFIX** = `"stat:"` - One stat: "stat:" and its id (stat_change gives it)

## Method descriptions

### bool check( entity: Entity ) {#method-check}

Check if the entity meets this requirement Returns true if requirement is satisfied, false otherwise

### bool check_in_context( entity: Entity, _context: Dictionary ) {#method-check-in-context}

The same checks with extra facts about what the requirement guards: &#123;"item_level": int&#125; for an item. Most requirements do not need them and give the plain answer

### String get_failure_message_in_context( entity: Entity, _context: Dictionary ) {#method-get-failure-message-in-context}

The reason shown when the requirement fails, with the context (a rank, a level). The plain message by default.

### String get_summary_in_context( _context: Dictionary ) {#method-get-summary-in-context}

The text of the requirement for the tooltip, with the context. The plain summary by default.

### String get_failure_message( entity: Entity ) {#method-get-failure-message}

Get the failure message with entity-specific context

### String get_summary() {#method-get-summary}

Get a summary of this requirement for tooltips/UI

### Array[Dictionary] validate() {#method-validate}

Configuration problems of this requirement, as a list of &#123;"type", "message", "severity"&#125; ("warning" or "error"). An empty list is fine. Types override it to point out settings that make them useless. RequirementChecker.validate_requirements collects them for the editor

### String stat_change( stat_id: int ) {#method-stat-change}

The change of one stat, as get_watched_changes names it

### Array[String] get_watched_changes() {#method-get-watched-changes}

What changes to a character can change the answer of this requirement (the CHANGE_ kinds; one stat is stat_change(id)). An empty list: nothing can change it. The rule that switches off worn gear whose requirements are no longer met (GearRequirements) asks an item again only when one of these changes, so a requirement that asks about something else says so here. The default, CHANGE_ANY, is asked again on every change

### void connect_to_entity_signals( entity: Entity ) {#method-connect-to-entity-signals}

Connect to entity signals to monitor for requirement state changes Override in subclasses to connect to specific signals

### void disconnect_from_entity_signals( entity: Entity ) {#method-disconnect-from-entity-signals}

Disconnect from entity signals Override in subclasses to clean up specific signal connections

