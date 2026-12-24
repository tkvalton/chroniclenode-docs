<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# VehicleBody

**Inherits:** `AnimatableBody3D`

Put this in the model of a vehicle to make its bodywork solid: people and creatures do not walk through it, also while it is parked. Give it one CollisionShape3D (a box as long and as wide as the bodywork, its bottom above the highest step the vehicle climbs). The capsule of the entity is only its middle.

## Description

It is on the layer of the moveable objects, which characters are stopped by and the camera and projectiles are not. It lies along the ground the vehicle stands on. That a vehicle stops for people in its way is the work of its drive logic (WheeledDriveLogic).

## Methods

| | |
|---|---|
| `Array[RID]` | [rids_of](#method-rids-of)( `entity: Entity` ) *static* |
| `float` | [half_width_of](#method-half-width-of)( `entity: Entity` ) *static* |

## Method descriptions

### Array[RID] rids_of( entity: Entity ) {#method-rids-of}

The bodies of a vehicle, for a ray or a shape that must not see the vehicle itself: its capsule, and its bodywork when it has one

### float half_width_of( entity: Entity ) {#method-half-width-of}

How far from its middle the bodywork of an entity reaches to the side (0 without a VehicleBody)

