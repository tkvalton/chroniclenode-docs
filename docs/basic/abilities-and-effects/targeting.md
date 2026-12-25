# Targeting

An active ability has a **targeting strategy**: the rule that decides who or what the ability can be aimed at, how far away, and whether the game can pick the target for you. You choose it in the **Abilities** editor: select the row **Who it hits** in the ability's outline and use the **Strategy Type** drop-down. Each strategy shows its own settings below the drop-down.

## The strategies

<Shot name="targeting-strategy-dropdown" caption="Choosing the targeting strategy." />

| Strategy | The ability targets | Typical use |
|---|---|---|
| **Self** | The caster, always | A buff, a self-heal, a transformation |
| **No** | Nothing in particular (no target). It happens around the caster or in the world | An area attack around you, a global effect |
| **Enemy** | A hostile entity, or a destructible object that can be targeted | An attack, a curse |
| **Ally** | A friendly entity, a party member, or (if allowed) yourself | A heal, a blessing |
| **Any Entity** | Any entity or targetable object, friend or foe. It does not check [factions](/basic/behaviors/factions) | A spell that works on everyone |
| **Point** | A point on the ground | A ground-targeted area spell, a teleport |
| **Multi Point** | Several points, picked one after another | A wall of fire, a line attack |
| **Aimed** | Whatever the user is aiming at, or the point the aim hits | A bow, a gun, a thrown weapon. See [Aiming](/basic/abilities-and-effects/aiming) |

An effect of a ground-targeted ability stays on the character it hit, like any other; only areas and projectiles, which have a place of their own, stay in the world.

Enemy and Ally use the factions you set up in the **Behaviors** category: a target is an enemy when its faction is hostile to the caster's.

## Settings shared by the strategies

<Shot name="targeting-enemy-settings" caption="The shared settings of the Enemy strategy." />

Every strategy has these. A strategy ignores the ones that make no sense for it (a Self ability needs no range).

### Choosing a target

| Field | What it does | Default |
|---|---|---|
| **Has Auto Target** | The game can pick a target for the ability when none is selected, such as the nearest enemy | on |
| **Requires Targeting Input** | The player must choose the target by hand, and the automatic pick is turned off | off |
| **Can Target Dead** | Dead entities are valid targets. Turn it on for a resurrection | off |
| **Max Range** | The farthest distance from the caster a target can be. `0` means unlimited: any click counts, and the automatic pick takes the caster's own target at any distance but never searches the whole world for the nearest one (with nothing targeted, the player clicks). Range bonuses and penalties (an *Ability Range* effect) count for the click, the automatic pick, the ring and the walk to an enemy. Penalties take a range no lower than 1 m; a range you set below 1 m yourself is kept as you wrote it | `3` |
| **Requires Line Of Sight** | The caster must be able to see the target | on |
| **Target Collision Layer** | Which faction relationship counts as a valid target: **Hostile**, **Neutral** or **Friendly** | Hostile |
| **Target Collision Radius** | A radius around the target point used to find entities. `0` means a single point | `0` |

### The targeting marker

A marker is a picture shown on the ground or on the target while the player is choosing.

| Field | What it does | Default |
|---|---|---|
| **Has Marker** | Show a targeting marker | off |
| **Marker Location** | Where it is placed: at the **Mouse** or on the **User** | Mouse |
| **Marker Texture** | The picture. The choices come from *Ability Target Textures* in the [Gameplay Config](/basic/game-settings/gameplay-config) | none |
| **Marker Is Friendly** | Draws the marker in the style used for friendly targets | off |
| **Marker X**, **Marker Z** | Moves the marker sideways from its location | `0` |
| **Marker Offset** | An extra offset applied to the marker | `0` |

While an ability with a marker is aimed, a marker at the **Mouse** follows the ground under the pointer and marks the characters under it, and a ring round the user shows the ability's **Max Range** (drawn with the *Max distance circle marker* of the [Gameplay Config](/basic/game-settings/gameplay-config); no ring when that is empty or the range is `0`). Both go away however the aim ends: the ability used, the same key again, Escape, a right click, another key. They are only a look: the ability works the same without them.

With the marker on the **User**, an area effect of the ability lands **where the marker sits**: on the user, or **Marker Offset** meters away in the direction of the pointer. An area made where a projectile or a shot hits stays where it hit.

## Settings of one strategy

### Ally

| Field | What it does | Default |
|---|---|---|
| **Can Target Self** | The caster can aim the ability at themselves | on |

### Point

| Field | What it does | Default |
|---|---|---|
| **Fixed Point** | If set, the ability always targets this point, measured from the caster, and the player does not choose. Use it for an effect that always lands, say, two meters in front | not set |

### Multi Point

| Field | What it does | Default |
|---|---|---|
| **Points Expected** | How many points the player picks before the ability goes off | `2` |
| **Fixed Points** | If set, the ability uses these points, measured from the caster, instead of asking the player | none |

An area effect of the ability is made **once at each point**: three points give three areas.

Every use asks for all its points again. Escape, a right click or another ability's key cancels the pick, and nothing of it is kept for the next use.

## What happens when the target is not valid

Before an ability starts, the targeting strategy checks the target. If it is not valid (wrong faction, dead, out of range, out of sight) and the strategy has **Has Auto Target**, the game tries to pick a valid one. For an out-of-range target it does not pick another, it tells the player. If there is no valid target the ability does not start and the player gets a message, and nothing is spent.

## See also

- [Using an ability](/basic/abilities-and-effects/using-an-ability)
- [Aiming](/basic/abilities-and-effects/aiming)
- [Abilities](/basic/abilities-and-effects/abilities)
