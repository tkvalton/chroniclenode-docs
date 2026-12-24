<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# WorldEvents

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Everything that happens in the world, in one place: connect here to hear it of ANY unit or object, also of those that come later. To follow one unit or object, connect to its own signals: those are where these come from.

## Description

```gdscript
system_hub.world_events.unit_died.connect(func(unit: Entity, killer: Variant) -> void: print(unit.display_name, " died"))
```

A signal of the units that has no place here can be heard of all of them too, see listen_to_units.

The first argument is always who or what it happened to, then what, then by whom (null when nobody did it: an event, a timer, the world). The units are the NPCs, the pets and the players of the active party.

In a co-op game these fire where the rules are: a game that only shows what another one decides (SystemHub.shows_only) tells nothing here.

## Methods

| | |
|---|---|
| `Array[Entity]` | [get_units](#method-get-units)() |
| `Array[InteractableObject]` | [get_objects](#method-get-objects)() |
| `void` | [for_each_unit](#method-for-each-unit)( `callable: Callable` ) |
| `void` | [listen_to_units](#method-listen-to-units)( `signal_name: StringName, listener: Callable` ) |
| `void` | [stop_listening_to_units](#method-stop-listening-to-units)( `signal_name: StringName, listener: Callable` ) |
| `void` | [for_each_object](#method-for-each-object)( `callable: Callable` ) |
| `void` | [follow_registry](#method-follow-registry)( `registry: ObjectRegistry` ) |
| `void` | [follow_party](#method-follow-party)( `party: PartyManager` ) |
| `void` | [follow_unit](#method-follow-unit)( `unit: Entity` ) |
| `void` | [follow_object](#method-follow-object)( `object: InteractableObject` ) |
| `void` | [tell_effect](#method-tell-effect)( `effect: EffectInstance, unit: Variant, gained: bool` ) |
| `void` | [unfollow](#method-unfollow)( `what: Object` ) |

## Signals

### unit_added( unit: Entity ) {#signal-unit-added}

A unit is there: it spawned, the world with it was loaded, or it joined the active party

### unit_removed( unit: Entity ) {#signal-unit-removed}

A unit is gone from the world or from the active party (it may be about to be freed)

### unit_died( unit: Entity, killer: Variant ) {#signal-unit-died}

A unit died. `killer` is the unit or the object (a trap) whose hit it died of, or null. A corpse that a load puts back is not told

### unit_revived( unit: Entity ) {#signal-unit-revived}

A unit came back to life: a resurrection, a respawn. Its health may be set right after

### unit_hit( result: DamageResult ) {#signal-unit-hit}

A hit was resolved, on a unit or an object, with everything about it (see DamageResult). Also one that was dodged or that hit an immunity: ask result.is_hit()

### unit_healed( result: HealingResult ) {#signal-unit-healed}

A heal was resolved (see HealingResult)

### effect_gained( unit: Variant, effect: EffectInstance ) {#signal-effect-gained}

A unit or an object with effects gained an effect. Only a new effect: not for another stack or a refreshed duration, and not for one that a load puts back. The effect is on the unit's list now. For what an effect does (its hits, places and ticks, instant effects, effects of the world) use CombatManager.effect_event

### effect_lost( unit: Variant, effect: EffectInstance ) {#signal-effect-lost}

An effect on a unit or an object ended or was removed. Not when the unit itself leaves the world. (what it did, and why and where it ended: CombatManager.effect_event)

### combat_changed( unit: Entity, in_combat: bool ) {#signal-combat-changed}

A unit entered or left combat

### level_changed( unit: Entity, old_level: int, new_level: int ) {#signal-level-changed}

A unit changed its level, up or down

### faction_changed( unit: Entity ) {#signal-faction-changed}

The faction of a unit changed (a charm, an event, a vehicle that is taken over)

### hostility_changed( unit: Entity, other: Entity, hostile: bool ) {#signal-hostility-changed}

A unit and another one became enemies for now, or stopped being it (a neutral one that is attacked). Told once for each of the two

### stealth_changed( unit: Entity, stealthed: bool ) {#signal-stealth-changed}

A unit went into stealth or came out of it

### mount_changed( unit: Entity, mounted: bool ) {#signal-mount-changed}

A unit got on a mount or a vehicle, or got off

### object_added( object: InteractableObject ) {#signal-object-added}

An object is there: it spawned, or the world with it was loaded

### object_removed( object: InteractableObject ) {#signal-object-removed}

An object is gone from the world (it may be about to be freed)

### object_used( object: InteractableObject, by: Entity ) {#signal-object-used}

Somebody used an object

### object_opened( object: InteractableObject, by: Entity ) {#signal-object-opened}

A door or a container was opened, or closed

### object_closed( object: InteractableObject, by: Entity ) {#signal-object-closed}

### object_switched( object: InteractableObject, state: int, by: Entity ) {#signal-object-switched}

A switch or a light changed its state (SwitchInteraction.SwitchState)

### object_locked( object: InteractableObject, by: Entity ) {#signal-object-locked}

An object was locked, or unlocked

### object_unlocked( object: InteractableObject, by: Entity ) {#signal-object-unlocked}

### trap_triggered( object: InteractableObject, target: Variant ) {#signal-trap-triggered}

A trap fired at a target

### object_destroyed( object: InteractableObject, by: Variant ) {#signal-object-destroyed}

An object was destroyed. `by` is the unit or the object whose hit did it, or null

## Method descriptions

### Array[Entity] get_units() {#method-get-units}

Every unit that is there now

### Array[InteractableObject] get_objects() {#method-get-objects}

Every object that is there now

### void for_each_unit( callable: Callable ) {#method-for-each-unit}

Calls you with every unit there is, and with every one that comes later: to connect to signals of theirs that have no place above. Ends with `unit_added.disconnect(callable)`

### void listen_to_units( signal_name: StringName, listener: Callable ) {#method-listen-to-units}

Hears a signal of every unit there is and of every one that comes later: the listener gets the values of the signal and then the unit.

```gdscript
system_hub.world_events.listen_to_units(&"ability_cast", func(ability: AbilityInstance, target: Variant, unit: Entity) -> void: print(unit.display_name))
```

The units are connected once for a signal, however many listen, and only while somebody does. Ends with stop_listening_to_units

### void stop_listening_to_units( signal_name: StringName, listener: Callable ) {#method-stop-listening-to-units}

Stops what listen_to_units began (the same listener)

### void for_each_object( callable: Callable ) {#method-for-each-object}

The same for the objects. Ends with `object_added.disconnect(callable)`

### void follow_registry( registry: ObjectRegistry ) {#method-follow-registry}

The units and objects of a world, as they come and go

### void follow_party( party: PartyManager ) {#method-follow-party}

The active party: its members are not in the object registry

### void follow_unit( unit: Entity ) {#method-follow-unit}

Follows a unit from now on

### void follow_object( object: InteractableObject ) {#method-follow-object}

Follows an object from now on

### void tell_effect( effect: EffectInstance, unit: Variant, gained: bool ) {#method-tell-effect}

The one way an effect gets into effect_gained and effect_lost

### void unfollow( what: Object ) {#method-unfollow}

Stops following a unit or an object: it left the world or the party

