<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SpawnsAhead

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Reads what can appear in a world before it does: what the tables of its spawners can make, and what its NPCs (the actions of their combat scripts, the summons of their abilities), its encounters and its local events can call in; NPCs, objects and items, with the meshes and pictures those name. The files are read on a thread of their own, from the moment the world is loaded; nothing waits for them, so the loading screen does not get longer. Without it the game stands still for a moment (50 to 150 ms) when the first NPC of a kind appears. Gameplay Config &gt; General &gt; Loading &gt; Load Spawns Ahead.

## Variables

| | | |
|---|---|---|
| `Dictionary` | [waiting](#var-waiting) | `{}` |

## Methods

| | |
|---|---|
| `void` | [start](#method-start)( `registry: ObjectRegistry, tree: SceneTree` ) |
| `Array[Array]` | [records_of](#method-records-of)( `spawners: Array[Spawner]` ) *static* |
| `Array[Array]` | [records_called_in](#method-records-called-in)( `registry: ObjectRegistry` ) *static* |

## Variable descriptions

### Dictionary waiting =  {#var-waiting}

The records that are being read: &#123;file: [type, id]&#125;

## Method descriptions

### void start( registry: ObjectRegistry, tree: SceneTree ) {#method-start}

Starts reading for the world of this registry. The tree gives the frames in which finished files are taken over

### Array[Array] records_of( spawners: Array[Spawner] ) {#method-records-of}

What the tables of these spawners can make, tables in tables too: [[type, id], ...], each once

### Array[Array] records_called_in( registry: ObjectRegistry ) {#method-records-called-in}

What the NPCs, the encounters and the local events of the world can call in: [[type, id], ...], each once. Everything looked at is in memory already

