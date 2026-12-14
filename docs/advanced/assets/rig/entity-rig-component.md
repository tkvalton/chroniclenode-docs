<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# EntityRigComponent

**Inherits:** [RigComponent](/advanced/assets/rig/rig-component) < [Node3D](https://docs.godotengine.org/en/stable/classes/class_node3d.html)

EntityRigComponent manages visual representation and effects for entities. Extends RigComponent with entity-specific skeleton, equipment, and animation logic. Works with any skeleton type (GeneralSkeleton or ModularSkeleton).

## Variables

| | | |
|---|---|---|
| `GeneralSkeleton` | [skeleton_3d](#var-skeleton-3d) |  |

## Methods

| | |
|---|---|
| `void` | [initialize_rig](#method-initialize-rig)( `owner_node: Node3D` ) |
| `void` | [look_at_object](#method-look-at-object)( `object: Node3D, speed: int = Entity.FaceTargetSpeed.INSTANT` ) |
| `void` | [apply_equipment](#method-apply-equipment)( `equipment: ItemInstance, slot_definition: EquipmentSlotDefinition = null, is_equipping: bool = true` ) |
| `EntityAnimationPlayer` | [setup_entity_animation_player](#method-setup-entity-animation-player)() |
| `void` | [set_head_tracking_target](#method-set-head-tracking-target)( `target: Node3D = null, transition_duration: float = 0.5` ) |
| `Array[MeshInstance3D]` | [material_target_meshes](#method-material-target-meshes)( `target: int, item: Object = null` ) |
| `int` | [item_weapon_slot](#method-item-weapon-slot)( `item: Object` ) |
| `bool` | [apply_vfx_material_effect](#method-apply-vfx-material-effect)( `selection: VFXSelectionMaterial, _timer: Timer = null` ) |
| `bool` | [cleanup_vfx_material_effect](#method-cleanup-vfx-material-effect)( `selection: VFXSelectionMaterial` ) |
| `Node3D` | [get_attachment_point_node](#method-get-attachment-point-node)( `location: VFXSelection.VfxLocation` ) |
| `void` | [set_skeleton_invisible](#method-set-skeleton-invisible)() |
| `void` | [set_skeleton_visible](#method-set-skeleton-visible)() |

## Constants

- `float` **FRONT_HEIGHT** = `1.3` - The height of the stand-in markers of a model with neither its Front or Behind point nor a Chest point (their reach: SkeletonPoints.front_reach)

## Variable descriptions

### GeneralSkeleton skeleton_3d {#var-skeleton-3d}

The skeleton of the model of the entity.

## Method descriptions

### void initialize_rig( owner_node: Node3D ) {#method-initialize-rig}

Builds the rig of the entity: its model, equipment and animation player.

### void look_at_object( object: Node3D, speed: int = Entity.FaceTargetSpeed.INSTANT ) {#method-look-at-object}

Turns the head of the entity toward a node, at a speed.

### void apply_equipment( equipment: ItemInstance, slot_definition: EquipmentSlotDefinition = null, is_equipping: bool = true ) {#method-apply-equipment}

Main equipment interface — handles ALL visual processing

### EntityAnimationPlayer setup_entity_animation_player() {#method-setup-entity-animation-player}

Makes the animation player of the entity.

### void set_head_tracking_target( target: Node3D = null, transition_duration: float = 0.5 ) {#method-set-head-tracking-target}

Makes the head follow a node (or nothing), blending over some seconds.

### Array[MeshInstance3D] material_target_meshes( target: int, item: Object = null ) {#method-material-target-meshes}

The meshes a material effect goes on, by its target: the body, both weapons, a hand, or the hand the enchanted `item` is in (its slot's mesh slot)

### int item_weapon_slot( item: Object ) {#method-item-weapon-slot}

The weapon slot the item is shown in (the mesh slot of the equipment slot it is in; the main hand when it is not equipped)

### bool apply_vfx_material_effect( selection: VFXSelectionMaterial, _timer: Timer = null ) {#method-apply-vfx-material-effect}

Puts a material effect on the model (a layer keyed by the selection; VFXMaterial puts its own layers on through material_target_meshes). False when nothing was there to take it.

### bool cleanup_vfx_material_effect( selection: VFXSelectionMaterial ) {#method-cleanup-vfx-material-effect}

Takes a material effect off the model (only its layer).

### Node3D get_attachment_point_node( location: VFXSelection.VfxLocation ) {#method-get-attachment-point-node}

The node of the model where a visual effect attaches.

### void set_skeleton_invisible() {#method-set-skeleton-invisible}

Hides the model.

### void set_skeleton_visible() {#method-set-skeleton-visible}

Shows the model.

