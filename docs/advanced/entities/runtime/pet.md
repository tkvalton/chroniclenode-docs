<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# Pet

**Inherits:** [Entity](/advanced/entities/runtime/entity) < [CharacterBody3D](https://docs.godotengine.org/en/stable/classes/class_characterbody3d.html)

Pet represents a summoned creature or Player controlled by an AI. It extends the base Entity class with features specific to temporary summoned entities that follow their creator and support them in combat. Key features:

## Description

- Links to a summoner entity (player, companion, etc.)
- Can follow the summoner automatically
- Has limited duration or lifespan
- Shares targeting with the summoner
- Special summon and despawn effects

## Variables

| | | |
|---|---|---|
| `Entity` | [summoner](#var-summoner) |  |
| `Effect` | [creating_effect](#var-creating-effect) |  |
| `bool` | [follow_stance](#var-follow-stance) | `false` |
| `Timer` | [summon_timer](#var-summon-timer) |  |

## Methods

| | |
|---|---|
| `void` | [initialize_entity](#method-initialize-entity)( `system_hub: GameHost.SystemHub` ) |
| `bool` | [is_immobile](#method-is-immobile)() |
| `void` | [summon_timer_timeout](#method-summon-timer-timeout)() |
| `void` | [summon_finished](#method-summon-finished)() |

## Variable descriptions

### Entity summoner {#var-summoner}

The entity that summoned/owns this pet

### Effect creating_effect {#var-creating-effect}

The effect that created this pet

### bool follow_stance = false {#var-follow-stance}

Whether the pet is set to follow its owner

### Timer summon_timer {#var-summon-timer}

Timer for the initial summon animation/effect

## Method descriptions

### void initialize_entity( system_hub: GameHost.SystemHub ) {#method-initialize-entity}

Called when the node enters the scene tree

### bool is_immobile() {#method-is-immobile}

(a summoned totem or turret stays where it was put)

### void summon_timer_timeout() {#method-summon-timer-timeout}

Called when the summon timer completes

### void summon_finished() {#method-summon-finished}

Handles pet despawn/removal when effect ends or summoner dies

