# Factions

<Shot name="factions-editor" caption="The Factions editor (Behaviors > Factions)." />

A **faction** is a side. Every NPC belongs to one (or to none), the party belongs to the **Player** faction, and the factions decide who fights whom: who attacks on sight, who defends their friends, who ignores everyone. A faction also tracks **reputation**: how much another faction likes it, which can change who is an enemy.

## The built-in factions

| Faction | What it is |
|---|---|
| **Player** | The party. Always on the same side as itself |
| **Environmental** | Nature and scenery: traps, hazards, destructible objects. It is **neutral to everyone** and is never an enemy, but it can always be targeted |

The demo adds **Friendly** (allied with the Player, hostile to Hostile) and **Hostile** (hostile to the Player and to Friendly). Make as many as your world has.

## Fields

| Field | What it does |
|---|---|
| **Name**, **Description**, **Icon** | What the player reads in the [reputation window](#the-reputation-window) |
| **Color** | Colors the figure shown for a faction **without an icon** in the reputation window, and the faction's territory on the [world map](/basic/world/world-map) where territories are drawn in faction colors. White by default |
| **Show in the reputation window** | Off: the faction is never listed there (a hidden faction). Its reputation counts all the same. On by default |
| **Faction standings** (*Add Reputation Level*) | The ranks of reputation, see below |
| **Faction relationships** (*Refresh List*) | A line for every other faction: how this faction treats it by default |

## Relationships

For every other faction, this faction has a default relationship: **Hostile**, **Neutral** or **Friendly** (a name that is not one of these, such as *Allied*, counts as friendly). The relationship is read **from the point of view of this faction**: Hostile may be hostile to the Player and the Player may still be neutral to Hostile if you set it that way. Normally you set both sides.

How two factions are compared:

| Question | Answer |
|---|---|
| Is a faction hostile to **itself**? | Never. Members of the same faction are friends |
| Is anything hostile to **Environmental**? | Never. Environmental is neutral to all |
| Otherwise | **Hostile** when the listed relationship **or** the [reputation standing](#reputation) says Hostile. **Friendly** when one of them says Friendly. Hostile is looked at first |
| Can it **target** the other as an enemy? | When it is hostile to it **or not friendly** to it. A neutral can be attacked |

What the relationships do in play:

| Relationship | Effect |
|---|---|
| **Hostile** | An NPC attacks on sight when the other is within its sight range (it **pulls**). An area effect that "hits enemies" hits it |
| **Neutral** | No one attacks first. A neutral NPC that is attacked fights back, and is neutral again when the fight ends. Area effects that "hit neutrals" decide for themselves |
| **Friendly** | They help each other. A friendly NPC will not be damaged by "enemies only" effects, and heals and buffs can target it |

An NPC with **no faction** acts as a neutral creature.

## Reputation

Reputation is a number a faction keeps **for each other faction**. The party gains and loses it with [rewards](/basic/shared-systems/rewards) (a [quest](/basic/events-and-quests/quests) that makes the Thieves' Guild like you more) and your own scripts.

The **Faction standings** are the ranks along the number.

**Whose levels name a standing:** the ones of the faction the standing is **with**. A standing between the player and the Guild is named by the Guild's levels, whichever of the two asks. A faction without levels of its own uses those of the **Player** faction. So give a faction its levels where its own names belong ("Initiate", "Sworn"), and the common ones to the Player faction.

| Field of a standing | What it does |
|---|---|
| **Level name** | Revered, Honored, Neutral, Unfriendly, Hostile |
| **Min reputation** | The standing begins at this number. The levels are sorted by it. A standing lasts until the next one begins |
| **Description** | For your own reputation window |
| **Color**, **Icon** | Shown round the name of the level in the [entity tooltip](/basic/user-interface/tooltips#the-entity-tooltip) and in the chat line of a new standing. White and no icon show nothing extra |
| **Relationship** | Hostile, Neutral or Friendly: what this standing means for the fight |

A standing can **add** an enemy or a friend, but it does not take away what the relationship list says: a faction listed as Hostile to the Player stays an enemy whatever the reputation, and one listed as Friendly stays a friend until a Hostile standing. For a faction whose reputation shall decide, set the relationship to **Neutral** and let the standings say the rest: drop low enough with the Guild and its guards attack.

When the standing changes, the chat says so and names the new level (*Your standing with the Guild is now Honored.*).

The Environmental faction keeps no reputation.

### The rewards and the requirement

| Where | What it does |
|---|---|
| **Faction Reputation** [reward](/basic/shared-systems/rewards) | Adds (or, with a negative number, takes away) reputation with a faction |
| **Faction Standing** reward | Sets the reputation to the start of a standing by its name |
| **Faction** [requirement](/basic/shared-systems/requirements) | Needs a minimum reputation or a named standing with a faction: "Honored with the Guild" |

## The reputation window

The player sees where they stand in the **Reputation** window. It opens from its button on the [mini menu](/basic/game-settings/panel-keys#the-mini-menu), or with **panel key 6**, which has **no key** until you or the player give it one.

| Part | What it shows |
|---|---|
| The list (left) | The factions the party has met, by name: icon, name, the level in its color and a bar to the next level with the numbers |
| The chosen faction (right) | Its description, the description of the level, and the next level with how much reputation is still missing |

- The numbers are the reputation itself, not the part since the last level, the same numbers that requirements and prices ask for.
- A faction that is an enemy or a friend by its relationship list is shown as that. Such an enemy has no next level, because reputation does not change it. The [entity tooltip](/basic/user-interface/tooltips#the-entity-tooltip) names it the same way.
- **Player** and **Environmental** are not listed, nor a faction with **Show in the reputation window** off.
- The arrow keys and the directional pad go through the list.

### When a faction counts as met

A faction is met when a character of the party **targets** one of its members, **talks to** or **uses** one, or is **attacked** by one, and also the first time the reputation with it changes. A member that only stands in sight does not count. Meeting writes a reputation of 0, which changes nothing between the two, and it is saved and shared by the party like any reputation.

### A window of your own

The window is added in a game that has a faction to list, when the in-game scene has none. To replace it, add a [panel](/basic/user-interface/ui-panels) with the **Panel name** `reputation` to `UIPanels`. If another panel already has number 6, the window gets no number, so no key and no mini menu button.

## Skill trees

The **Skill Trees** section of the faction editor lists the [skill trees](/basic/abilities-and-effects/skill-trees) of the faction: a tree for the Mages Guild, a tree of favors. A tree opens once the party has [**met**](#when-a-faction-counts-as-met) the faction (the lock reads *Meet ... first*) and spends the points of **faction pools** (**Points belong to**: *The party*). Use the tree rules (a requirement on the standing, say) to open it later. Factions belong to the party for now.

## Where a faction is chosen

- **NPC**: the *Faction* field of the [NPC definition](/basic/entities/npcs), and the override of a placed NPC.
- **Summoned things**: a pet or a summoned object takes the faction of its summoner.
- **Abilities and effects** ask the faction relationship when they decide who counts as an enemy, an ally or a neutral.
- **Encounters** and **traps** with a relationship filter use it too.

## See also

- [NPCs](/basic/entities/npcs), [Combat Scripts](/basic/behaviors/combat-scripts), [Targeting](/basic/abilities-and-effects/targeting)
- [Behaviors: how they are built](/advanced/behaviors/) (Advanced)
