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
| `void` | [set_weapons_hidden](#method-set-weapons-hidden)( `reason: StringName, hidden: bool` ) |
| `void` | [initialize_rig](#method-initialize-rig)( `owner_node: Node3D` ) |
| `void` | [look_at_object](#method-look-at-object)( `object: Node3D, speed: int = Entity.FaceTargetSpeed.INSTANT` ) |
| `void` | [apply_equipment](#method-apply-equipment)( `equipment: ItemInstance, slot_definition: EquipmentSlotDefinition = null, is_equipping: bool = true` ) |
| `EntityAnimationPlayer` | [setup_entity_animation_player](#method-setup-entity-animation-player)() |
| `void` | [set_head_tracking_target](#method-set-head-tracking-target)( `target: Node3D = null, transition_duration: float = 0.5` ) |
| `Array[MeshInstance3D]` | [material_target_meshes](#method-material-target-meshes)( `target: int, item: Object = null` ) |
| `int` | [item_weapon_slot](#method-item-weapon-slot)( `item: Object` ) |
| `bool` | [apply_vfx_material_effect](#method-apply-vfx-material-effect)( `selection: VFXSelectionMaterial, _timer: Timer = null` ) |
| `bool` | [cleanup_vfx_material_effect](#method-cleanup-vfx-material-effect)( `selection: VFXSelectionMaterial` ) |
| `bool` | [has_foot_points](#method-has-foot-points)() |
| `Node3D` | [get_attachment_point_node](#method-get-attachment-point-node)( `location: VFXSelection.VfxLocation` ) |
| `void` | [sync_true_pose](#method-sync-true-pose)() |
| `void` | [hold_look](#method-hold-look)( `scale: float` ) |
| `void` | [let_go_look](#method-let-go-look)( `at_once: bool = false` ) |
| `bool` | [is_look_held](#method-is-look-held)() |
| `bool` | [look_skips_step](#method-look-skips-step)() |
| `LookHoldModifier` | [get_look_hold](#method-get-look-hold)() |
| `Node3D` | [get_drawn_point_node](#method-get-drawn-point-node)( `location: VFXSelection.VfxLocation` ) |
| `void` | [set_skeleton_invisible](#method-set-skeleton-invisible)() |
| `void` | [set_skeleton_visible](#method-set-skeleton-visible)() |

## Constants

- `StringName` **LOOK_HOLD_NAME** = `&"LookHold"` - The name of the look hold on the skeleton (hold_look)
- `float` **FRONT_HEIGHT** = `1.3` - The height of the stand-in markers of a model with neither its Front or Behind point nor a Chest point (their reach: SkeletonPoints.front_reach)

## Variable descriptions

### GeneralSkeleton skeleton_3d {#var-skeleton-3d}

The skeleton of the model of the entity.

## Method descriptions

### void set_weapons_hidden( reason: StringName, hidden: bool ) {#method-set-weapons-hidden}

Puts the weapons out of sight for a reason, or lets that reason go: they show again when none is left. A look alone, they stay equipped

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

### bool has_foot_points() {#method-has-foot-points}

Has the model a point on each foot (Feet then plays one copy on each)? *(from [RigComponent](/advanced/assets/rig/rig-component))*

### Node3D get_attachment_point_node( location: VFXSelection.VfxLocation ) {#method-get-attachment-point-node}

The node of a point of the model (where a visual effect attaches, where a projectile starts, the chest a homing shot flies to), at the TRUE pose: what the game reads must not depend on a look. A look hold (a hit-stop of Only the look) holds the drawn pose, and the nodes on the bones follow the drawing: this puts them on the true pose first (sync_true_pose). Something only drawn that reads a point every frame (a beam that follows a hand) asks get_drawn_point_node

### void sync_true_pose() {#method-sync-true-pose}

The game reads the true pose. During a look hold (hold_look) the model sits where it is drawn (its body held in place and facing) and the nodes on the bones (the points, the weapons) where the bones are drawn: this puts the model back on the true body and each node on the true pose of its bone now (the next drawing puts them back on the drawn ones). Nothing when there is no look hold

### void hold_look( scale: float ) {#method-hold-look}

Holds what is drawn of the model (its pose, its place and facing, and the weapons and points on it) at `scale`: 0 = it stands still, 1 = it moves as the animation and the body do. The animation, its timers, the true pose and the entity's body go on: only the drawing waits (LookHoldModifier). The rig itself (the rings and decals under the entity, effects on its base) stays on the body. A rider or a ridden mount holds only its pose, so the rider stays on its seat. A second call changes the scale of the same hold

### void let_go_look( at_once: bool = false ) {#method-let-go-look}

Lets go of the look hold: the drawn pose glides back to the true pose (LookHoldModifier.FADE_TIME), or is back at once with `at_once`

### bool is_look_held() {#method-is-look-held}

Is the drawing of the model held now (false while it glides back)? Its drawn feet stand still or move slowly meanwhile (look_skips_step)

### bool look_skips_step() {#method-look-skips-step}

Is a step made now skipped because the look is held (Entity._play_motion_sound)? At a look scale of 0 every one; above it the share the drawn legs do not make (LookHoldModifier.step_through: at 0.25 three in four are skipped). Asking counts the step

### LookHoldModifier get_look_hold() {#method-get-look-hold}

The look hold on the skeleton (holding or gliding back), or null

### Node3D get_drawn_point_node( location: VFXSelection.VfxLocation ) {#method-get-drawn-point-node}

The node of a point of the model as it is drawn now, during a look hold too (for what is only drawn: get_attachment_point_node for anything the game decides)

### void set_skeleton_invisible() {#method-set-skeleton-invisible}

Hides the model.

### void set_skeleton_visible() {#method-set-skeleton-visible}

Shows the model.

