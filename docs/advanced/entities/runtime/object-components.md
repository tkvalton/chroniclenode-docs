<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ObjectComponents

**Inherits:** [UnitComponents](/advanced/entities/runtime/unit-components) < [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The parts of an object (InteractableObject): always a rig and sounds, stats and effects when it can be a target, and a bag

## Methods

| | |
|---|---|
| `void` | [setup](#method-setup)( `system_hub: GameHost.SystemHub, object: InteractableObject` ) |
| `InteractableRigComponent` | [rig](#method-rig)() |

## Method descriptions

### void setup( system_hub: GameHost.SystemHub, object: InteractableObject ) {#method-setup}

Makes the parts of the object. The rig comes first: the other parts and the object itself read from it

### InteractableRigComponent rig() {#method-rig}

The model of the object and its points

