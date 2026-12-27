# Interactable Scenes

An **interactable scene** is the look and the physics of a chest, a door, a switch or a barrel. **Entity Assets > Interactable Scenes** lists the scenes of `res://src/data/meshes/interactable_models/` and lets you set the **markers** of the selected one in a large 3D view. Interactables choose one as their [Object model scene](/basic/entities/interactables).

The skeletons of creatures and characters are in the [Skeletons](/basic/entity-assets/skeletons) tab.

## The tab

| Part | What it does |
|---|---|
| **The list** (left) | Every scene with a small picture, a **Search** box and **Refresh**. **Create Interactable** is under it |
| **The line** over the right side | The name and file of the selected scene, and **Open in Editor** |
| **The Points tool** | The markers of the scene: a list on the left, the scene in a 3D view on the right |

## The markers

| Marker | Used by |
|---|---|
| **Chest** | Effects on the object: every effect location except Base, Feet and Overhead goes here |
| **Overhead** | Effects above the object |
| **Nameplate** | The name over an object that has stats (see [Nameplates](/basic/user-interface/nameplates)) |

A marker is a `Marker3D` on the scene, named by the scene's **Body Mark**, **Top Mark** and **Nameplate Marker** settings. If a setting is empty, the game looks for a marker by name (`ChestMarker`, `OverheadMarker`, `NameplateMarker`). A marker the scene lacks says **missing**; **Add missing points** makes it (Chest in the middle of the object, Overhead and Nameplate above it), sets the setting to it and saves the scene.

Pick a marker in the list or click its dot in the view, then **hold an arrow** of the move gizmo and drag to move it along that axis (Ctrl: steps of a centimeter). **Position** and **Turn** type it in; **Reset** puts it back where it starts. **Effect** plays a loop effect on it to judge it. Every change is saved into the scene at once. The tool works the same as in [Skeletons](/basic/entity-assets/skeletons#the-points-tool), without bones.

## Create Interactable

**Create Interactable** makes a scene with:

- a `StaticBody3D` and a `CollisionShape3D` (a box to start with) for collision and for being hit;
- an `AnimationPlayer`. When you save the scene, its animation names are written into it, so the editors can offer *open*, *close*, *damaged* and so on;
- the markers of effects.

It is saved to `res://src/data/meshes/interactable_models/`, selected, and opened in the editor. Put your meshes under the root, resize the collision and add animations. Any `CollisionShape3D` in the scene counts as collision.

## A door from a mesh

**Door from a mesh...** turns any door model into a working door:

1. Choose the mesh or scene. It is used as it is, never changed.
2. Check the **opening angle**, which way it **opens**, the **time to open** and the **hinge**: the origin of the mesh, or its left or right edge as seen from the front.
3. Leave **Ready to place** on to get the interactable with a Door interaction too. The door is then under the **Interactables** button of the placement tool.

It opens, closes, blocks the way when shut, can be locked and is used by NPCs like any other door. The front of a door is its +Z side (+X for a mesh that is wide along Z).

### All doors of a house at once

A house scene can say where its doors hang. Select such a house in a world, and a bar over the 3D view shows **Put the doors in** and how many are in already. The button hangs a working door at every doorway that has none, as one step of Undo. Press it again after you moved the house: it brings the doors along.

To prepare a house of your own, put a **Marker3D** at the hinge of each doorway inside its scene and give it metadata:

| Metadata | What it says |
|---|---|
| `door` | The path of the scene of the door leaf |
| `door_opens` | Optional: how far the leaf turns when it opens, in radians. Minus turns it the other way |

A door made from that leaf must be in the database: make it with **Door from a mesh...** and leave **Ready to place** on.

## A container from a scene

**Container from a scene...** makes a chest or a cupboard out of a scene whose lid, doors or drawers are loose parts:

1. Save your scene **shut**, its front to +Z, and name the loose parts `Lid`, `Door`, `DoorLeft`, `DoorRight`, `Drawer1`, `Drawer2` and so on. The origin of a lid or a door is at its hinge.
2. Choose the scene. Every part that was found has a row: untick what should stay shut, and set how far it opens.
3. Leave **Ready to place** on to get the interactable with a Container interaction too. It is then under the **Interactables** button of the placement tool.

Your scene is used as it is, never changed. The new container is empty: give it [loot rules](/basic/items/loot-rules) to fill it. Leave some room behind a rounded lid, or it opens into the wall.

## Clips the objects play

A scene can bring clips that show what the object does. All of these are optional, and a missing one is simply not played:

| Object | Clips | When |
|---|---|---|
| Crafting bench | `work`, `idle` | `work` runs for as long as something started at this bench is being made (let it loop), then `idle` |
| Trap | `trigger`, `armed`, `disabled` | It strikes, it is ready again, it no longer works |
| Mailbox | `mail`, `no_mail` | Whether the player has unread mail |
| Readable | `use` | Each time somebody opens it, such as a page that turns. It must not loop |
| Gathering node | `grow` | It grows back while a player is near. Its other clips are picked on the interactable |
| Rabbit hole | `idle`, `disabled`, `broken` | Its state |
| Switch, lamp | `switch_on`, `switch_off`, `broken`, `locked` | Its state, and trying it while it is locked |

When a world appears or a game is loaded, each object shows its state at once: nothing swings or flashes. A clip that does not loop stays in its last pose.

**Where a lamp's light stands:** put a marker called `LightPoint` in its scene. Without one, the light stands at the origin of the object.

## See also

- [Interactables](/basic/entities/interactables) for choosing a scene.
- [Skeletons](/basic/entity-assets/skeletons) for the points of creatures and characters.
