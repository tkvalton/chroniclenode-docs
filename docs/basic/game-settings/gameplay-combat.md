# Gameplay Config: Combat

The **Combat** category of the [Gameplay Config](/basic/game-settings/gameplay-config). The rules of misses are on [Hit Rules](/basic/game-settings/hit-rules).

| Field | What it does | Default |
|---|---|---|
| **Combat style** | Real-time or turn-based (turn-based is not built yet) | Real-time |
| **Draw weapons in combat** | Creatures play the unsheathe clip of their [weapon profile](/basic/entity-assets/weapon-profiles) when a fight starts and the sheathe clip when it ends. A model with resting places carries the weapon on hip or back [until then](/basic/entity-assets/weapon-profiles#drawing-and-putting-away). Off: the weapon is simply in hand | Off |

### Death & Revival

| Field | What it does | Default |
|---|---|---|
| **Death behavior** | Game over, respawn at a checkpoint, or permadeath | Respawn at checkpoint |
| **Death currency losses** | The **money** a player loses on death: a list of rules, each for one currency (or every currency) with a way to work the amount out: a **percentage** of what is held, an **amount** lost, or the amount that is **kept** (what is above it is lost). A rule can make the money **lie on the ground as coins** ([Dropped items](/basic/items/dropped-items)). Rules apply one after the other | none |
| **Death experience penalty** | The share of experience lost on death (in percent) | `0 %` |
| **Co-op death rule** | Co-op only (two people or more in the party; a single-player game is not changed). **Respawn alone**: the one who falls is offered the respawn at once. **Wait for a revive**: they stay down until someone revives them, and are offered the respawn only when the whole party has fallen. In co-op the death of one person never ends the game: with *Game over* and *Permadeath* only the whole party falling does | Respawn alone |
| **Death item loss** | What happens to the **items in the bag** of a player who dies: **Keep** them, **Drop** them on the ground around the body ([Dropped items](/basic/items/dropped-items#where-items-come-from)), or **Destroy** them | Keep |
| **Death equipment loss** | The same for the **equipment the player wears**: Keep, Drop (taken off and dropped around the body) or Destroy | Keep |
| **Death durability loss** | The share of its maximum durability that every worn piece loses on death (`25 %` = a quarter). Needs [durability](/basic/items/durability) on | `0 %` |
| **Death item loss chance** | The share of the stacks in the bag and of the pieces of equipment that are lost (`100 %` = all of them, `25 %` = about a quarter). Key items are never lost | `100 %` |
| **Death item loss chance style** | How that chance is rolled for each stack and piece, a [chance style](/basic/types-and-groups/random-styles): none = each on its own; a *Streak breaker* = a player is not spared for too many deaths in a row. Each character keeps its own | none |

### Threat

| Field | What it does | Default |
|---|---|---|
| **Use threat system** | On: enemies attack whoever has made the most [threat](/basic/keywords#threat). Off: they attack the nearest of the entities fighting them (a Taunt still forces a target). Turn it off for a game with no tank and healer roles | on |
| **Threat switch percent** | An enemy leaves its target for someone else only when they have more than this percentage of its target's threat. `100`: as soon as they have more. `110` to `130` stops an enemy from turning back and forth between two characters who do about the same damage. A taunt always turns it at once | `100` |
| **Heal threat multiplier** | Healing makes threat on the enemies fighting the healed entity: this share of the healing done | `0.5` |
| **Damage threat multiplier** | A multiplier on the threat a hit makes (damage effects have their own on top) | `1` |
| **Leash Distance** | How far an enemy follows, in meters from the place where it joined the fight. Farther than that, or with a target it cannot get to for 10 seconds, it gives up: it walks back, cannot be hurt or pulled on its way, and is healthy again. `0` = enemies never give up. A [combat script](/basic/behaviors/combat-scripts#fields) can have its own | `40` |

### Damage Results

| Field | What it does | Default |
|---|---|---|
| **Threat basis** | Which number of a hit makes threat: the raw number, after the attacker's modifiers, after the defender's modifiers (shields included), or only what reached health | After the defender's modifiers |
| **Leech basis**, **Reflect basis** | The same choice for life leech and for damage reflection | Health only |
| **Max reflect chain** | How many reactions deep a hit may be and still be reflected. `1`: a reflection is never reflected again | `1` |
| **Max effect depth** | How many effects may start inside each other (a proc that applies an effect that procs ...). Past it the next effect is refused with a warning, so a loop of effects cannot freeze the game. Normal chains are 3 to 5 deep | `16` |
| **Zero damage counts as a hit** | A hit that armor or block reduced to 0 still triggers on-hit effects and shows "0" | on |
| **Minimum damage** | The smallest damage a landed hit can end with. `0` = armor can reduce a hit to nothing | `0` |
| **Round damage** | Round the final damage to whole numbers | off |
| **Weapon damage style** | How a weapon hit's damage spreads between the weapon's least and most damage, a [value style](/basic/types-and-groups/random-styles): none = every amount as likely; *Bell curve* = mostly the middle; *Dice*. Each entity keeps its own | none |

### Combat log

How much of a fight is recorded and what happens to the record. What the player sees is chosen by the [chat box](/basic/game-settings/chat#combat); this is what the game records at all.

| Field | What it does | Default |
|---|---|---|
| **Combat log detail** | **Off**: nothing. **Critical**: deaths, critical hits and kills. **Normal**: damage, healing, avoids, casts, effects gained and lost. **Detailed**: also every effect, pool, cooldown and target change. **Debug**: also movement and the decisions of the AI, for designing and debugging a fight | Normal |
| **Combat log keep** | What happens to the record of a fight when it ends. **Discard**: it is thrown away and a summary line stays in the chat. **Last fights**: the last N are kept. **Play session**: every fight until the game is closed | Discard |
| **Combat log keep fights** | For *Last fights*: how many | 5 |
| **Combat log events per fight** | The most events one fight records; the oldest are dropped past it | 2000 |

What each level records is listed in [Chat > What is recorded at each level](/basic/game-settings/chat#what-is-recorded-at-each-level). Detailed and Debug can write a lot (a fight of many NPCs at Debug): keep the level at Normal for a release and use the *Combat log events per fight* limit.

### Pools

| Field | What it does | Default |
|---|---|---|
| **Capacity change rule** | What happens to the current value of a [pool](/basic/entity-stats/pool) when its maximum changes from equipment, buffs or stats: keep the percentage, add the gain, keep the current value, or fill it | Keep the percentage |
| **Level up capacity rule** | The same, for a maximum that grows on a level-up of a **player character**. An NPC that changes level always keeps its percentage | Add the gain |

### Hit-stop

A **hit-stop** is a very short freeze at the moment a hit lands. It makes a hit feel heavy: a critical strike, a kill, a big blow. It only changes time for a moment; the damage and the rewards are the same.

| Field | What it does | Default |
|---|---|---|
| **On** | Hits may make hit-stops | on |
| **Whose hits** | **The player's hits**, **the player's hits and hurts** (also the heavy hits the player takes, and the player's own parry, block or dodge), or **any hit near the camera**. See [below](#whose-hits-count). The player is the character you control: a companion that the AI plays does not count | The player's hits and hurts |
| **Camera radius** | For *Near the camera*: how many meters from the camera a fighter counts as near. With *Only the fighters* it is the distance to the nearest member of the party | `30` |
| **Where** | What freezes. **Whole world**: the whole game. **Only the fighters**: the attacker and the target stop moving and animating, and so do the effects on them, while the world goes on; their buffs, cooldowns and casts keep running. A fighter sped up by the *Player speed* of a slow motion freezes just as hard, and comes back to its speed smoothly. **Only the look**: only what the screen shows of the attacker and the target stands still, their pose and their effects; the game itself does not change at all. See [below](#only-the-look) | Whole world |
| **Minimum gap** | The least seconds between the end of a hit-stop and the next one, so a fast fight does not stutter. With *Only the fighters* and *Only the look* it counts for each fighter on its own | `0.15` |
| **On a kill** and its **style** | A hit that kills its target. The style is a [time style](/basic/types-and-groups/time-styles): how slow, how long, how it eases back. None = the preset *Kill* | on |
| **On a heavy hit**, **from (% of health)** and its **style** | A hit that takes at least that share of the target's maximum health. None = the preset *Hit-stop heavy* | on, `25` |
| **When the player is hurt badly** and its **style** | A hit that takes that same share of the player's own health. None = the preset *Hit-stop heavy* | on |

A hit-stop of the **whole world** holds the party too. When a slow motion gives the party a *Player speed* of its own, that speed gives way while the hit-stop lasts and comes back smoothly after it. The *Player speed* of the hit-stop's own style does not count.

#### Whose hits count

| Whose hits | Kills and heavy hits | The player hurt badly | Trigger tags with a hit-stop |
|---|---|---|---|
| **The player's hits** | the player's | no | the player's own critical strike |
| **The player's hits and hurts** | the player's | yes | the player's own critical strike, parry, block or dodge |
| **Near the camera** | anyone's | yes | everyone's |

So by default an enemy's critical strike on the player does not freeze the game because it is a critical strike, only when it takes enough health to hurt the player badly. An enemy that parries the player's hit freezes nothing, and neither does a fight between NPCs.

#### Only the look

With *Only the look* the attacker and the target look frozen for a moment: their pose, where they stand and which way they face, their weapons and the effects on them stand still on the screen. Nothing else changes. Underneath they keep moving and turning, their casts, buffs and cooldowns keep running, and what the game checks (where a shot starts, what a swing hits, what a character can see) uses where they really are and their real pose. After the hold the model glides back to them in a moment.

Their name plates, health bars and selection rings stay with the real character, and so does the camera, so they always show where the fighter really is. A rider, or a mount with a rider, freezes only its pose, so the rider stays in the saddle.

While they are frozen their feet are silent: a footstep or a swim stroke that falls in the freeze is skipped, not played late, whether the walk animation or the movement makes it. Jumps, landings, casts, hits and voices are heard as always, and the steps come back as soon as the model starts to glide back. With a style scale above 0 the model moves slowly instead, and so do its steps: at 0.25 about one step in four is heard, at 0.5 one in two, at their normal pitch; the others are skipped, never played late.

::: tip Online games
*Whole world* and *Only the fighters* change the game for everyone, so they are for single-player games. For an online game, pick **Only the look**: a hit-stop there is only a look and never slows the shared fight. (Online it is to show only on the screen of the player who landed the hit. That part comes with the networking.)
:::

A critical strike, a parry or any other [trigger tag](/basic/entity-stats/trigger-tags#entity-reactions) has a **Hit-stop** of its own, and can choose its own *Where*. When one hit asks for several (a critical strike that kills), the longest one plays. There is one hit-stop at a time: a new one takes over only if it would end later.

#### A damage effect's own hit-stop

A [Damage effect](/basic/abilities-and-effects/effect-types#damage-and-healing) has a **Hit-stop mode**:

| Hit-stop mode | What it does |
|---|---|
| **Default** | As for any hit: its trigger tags, a kill, a heavy hit, the player hurt badly |
| **None** | Its hits never make a hit-stop, not even a kill. For weak hits or many small ones |
| **Style** | Its hits always ask for a hit-stop of the style in **Hit-stop** (empty = the preset *Hit-stop light*). For a slam that should always feel heavy. **Hit-stop where** can choose its own *Where* |

With *Style* the effect's hit-stop joins the others of the hit, and the longest one plays. All the rules above still count: *Whose hits* (the effect's style counts like a kill or a heavy hit), the minimum gap, the switches and the player's own setting.

The ticks of damage over time and reflected damage never make a hit-stop, nor does a critical strike that was dodged. This also holds for damage over time built from a ticking effect with a Damage effect inside it, such as a poison cloud.

Two switches of [General > Time](/basic/game-settings/gameplay-config#time) turn them off as a kind: *Hit-stop slows time* for the whole world, *Local time effects* for only the fighters. *Only the look* changes no time, so no switch turns it off. Players can shorten all of them or turn them off with **Hit-stop** in their own [settings](/basic/game-settings/settings).
