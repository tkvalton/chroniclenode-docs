# Platforms and lifts

A **platform** moves between stops and carries who stands on it: a lift in a tower, a ferry, a stone block over a chasm.

## Placing one

Pick **Platform or lift** under **Volumes** in the [placement tool](/basic/world/add-object) and click where it starts. It comes with a box to stand on and a marker, **Stop 1**, above it:

1. Move the marker **Stop 1** to where the platform goes.
2. For more stops, add more `Marker3D` nodes under the platform. The first stop is where the platform stands, each marker is the next one.
3. Its look is a plain box. Put your own mesh in its place, and keep the collision shape fitting it.

Its settings are in the [Unique Object panel](/basic/world/unique-object-tool).

| Field | What it does | Default |
|---|---|---|
| **Name** | The name it is picked by | Platform |
| **Starts** | **By Itself** (always on its way), **Stepped On** (when a character of the party stands on it) or **Told** (only the action *Move Platform*) | By Itself |
| **Way** | What it does after the last stop: **There And Back**, **Round** (on to the first stop) or **Once** (it stays there) | There And Back |
| **Speed** | Meters per second | `2` |
| **Wait** | How long it stands at each stop, in seconds | `2` |

## With events

| | |
|---|---|
| Action [**Move Platform**](/advanced/events-and-quests/actions-general/move-platform-action) | To the next stop, to a stop by its number (`0` is where it stands in the scene, `1` the first marker), switch on, or switch off (it stands where it is) |
| Trigger [**Platform Reached a Stop**](/advanced/events-and-quests/triggers-interactable-object/platform-stop-trigger) | When it arrives at a stop: one stop, or any |

A lever that calls a lift is a [switch](/basic/entities/interaction-types#switch-and-light) with an event: trigger *Object Switch State Change*, action *Move Platform*.

## In the game

- Whoever is on it is carried, also who rests, is stunned or is dead, and so are items that lie on it.
- When somebody is in its way (under it, beside it, or between it and a roof), it goes back to the stop it came from, waits and tries again. Nobody is crushed.
- No path leads over a lift. A companion who cannot follow is put next to its leader a few seconds after the ride.
- Where it is on its way is saved.

## Limits

NPCs do not take a lift by themselves, a platform does not turn, its ways are straight lines, and you see it move only in the running game. The navigation bake leaves platforms out.

## See also

- [`MovingPlatform`](/advanced/world/runtime/moving-platform)
