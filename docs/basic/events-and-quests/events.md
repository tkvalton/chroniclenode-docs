# Events

An **event** is a small script made of blocks: **when** this happens (triggers), **if** this is true (conditions), **do** this (actions). **Events > Events** is where you make them. The demo project has none: events are yours to build.

An event looks like this in the editor:

```text
Event: The mill is haunted
├─ Triggers     Trigger Area Detection Player: The Old Mill, enters
├─ Conditions   Global Variable: mill_cleared is false
└─ Actions      1. Spawn Entity: Ghost, at the mill door
                2. Popup: "You hear a cold whisper..." (wait until closed)
                3. Global Variable Set: mill_haunted = true
```

## The editor

The list on the left has every event. **New** makes a new one. The right side has the properties and the tree.

| Field | What it does | Default |
|---|---|---|
| **Name**, **Description**, **Icon** | For you. The name shows in the list and in the debug tools | |
| **Enabled** | An event that is not enabled never starts | on |
| **Run once** | After the event has completed, its triggers no longer start it | off |
| **Local variables** | Named values that belong to this event only (see below) | none |
| **Triggers**, **Conditions**, **Actions** | The tree: right-click a heading to **Add** one; right-click an entry to **Edit**, **Duplicate** or delete it | none |

## Triggers: when

A trigger is something the game can notice: an NPC dies, the party enters a trigger area, a quest completes, the clock reaches 06:00. [Event triggers](/basic/events-and-quests/event-triggers) lists all of them by category.

- An event can have **several triggers**. Any one of them starts it.
- Each trigger has its own fields (which NPC, which trigger area, how many).
- Triggers are set up when the game starts and **set up again after every change of world**; a trigger does not forget what it counted. The counts are saved with the game.

## Conditions: if

When a trigger fires, the event checks its **conditions**. They are the same [conditions](/basic/shared-systems/conditions) you use elsewhere: *Is Level*, *Quest Completed*, *Has Item*, *Game Time Task*, *Global Variable*, *Player Trigger Area Presence*. **All of them must be true** (use the *Or* condition to say "any of these"). If one is not true, the event does not start, and nothing else happens.

## Actions: do

The actions run **in order, one after another**: each one finishes before the next one starts. A *Wait* action really waits, a *Popup* action can wait until the player closes it, a *Cutscene* action waits until the cutscene ends. [Event actions](/basic/events-and-quests/event-actions) lists all of them by category.

- **If** and **Switch** actions branch: they hold conditions and their own lists of actions. An *If* has a "true" list and a "false" list; a *Switch* has a list for each case and a default.
- A **Switch** takes the first case whose condition is true, and the default list when none is. Right-click the action and choose **Add Case**; then add the condition and the actions under the case. Right-click a case to duplicate, move or delete it. A game saved while an *If* or *Switch* is waiting (on a popup, a timer) goes on in the branch it had taken.
- An action that **cannot do its job fails**: a quest that does not exist, an object that does not exist, an NPC that is not there. The event fails with it. The rest of its actions do not run. **The Godot output shows a warning** for the action and for the event ("Event action failed: ...", "Event 12 (name) failed"), so a developer can see why an event stopped.
- **An event decides.** The quest actions do not ask the quest for permission: *Activate Quest* starts the quest even if the player does not meet its requirements, it is on a cooldown, it was done and is not repeatable, or it failed for good (it starts again from the beginning), and the limit of active quests does not stop it. *Complete Quest* on a quest that is not running starts it first. If a quest must not change under some conditions, put those conditions on the event. A quest that is already running is left as it is. Two things an event still cannot do: change a quest that is not running with *Fail Quest* or *Complete Quest Objective* (there is nothing to change: the action fails with a warning), and start a quest of a quest line before the line reaches its step.

## Pointing at things in a world

Some settings of triggers, conditions and actions mean one thing in a world: a placed NPC or object, a spawner, an encounter, a trigger area, a local event, a map marker, a travel point or a route. Where the window offers the list, you pick it **by name**: the list shows every one with its world, the open world first. The sentences and descriptions then say names too.

The thing is stored as its number. You can still type one (**Or type the id:** under the list), for a thing that is in no list: one made by code or by a spawner. A setting that has no list takes the number.

A text such as *12: no spawner has this id* means that nothing in the lists has that number: the thing was deleted, the number was mistyped, or it is one that only exists while the game runs. The number stays as it is until you change it.

## How often an event runs

By default an event runs **every time**: when it finishes, it is ready again, and the next time one of its triggers fires (and the conditions hold) it runs again from its first action. An event does not run while it is already running.

Tick **Run once** to make it happen one time only. Once the event has **completed**, its triggers no longer start it. An event that *failed* is not used up and can still run. The state is saved with the game, so a loaded game remembers that it is done, and a new game starts it fresh.

An event that is not "run once" can still be made to happen once by a condition that its own actions turn false: a *Global Variable* condition with a flag that one of the actions sets (*Global Variable Set: mill_haunted = true*). A *Game Start* trigger fires once per game on its own.

## Local variables

Each event has its own **local variables**: named values of type int, float, bool or string, with a starting value. Use them for what the event needs to remember between runs or between its actions: how many times it ran, whether the first wave came. Click **Add Variable** to make one; right-click to edit or delete.

- The *Local Variable* actions set, change or toggle one. The *Local Variable Change Trigger* and *Local Variable Reach Trigger* fire when one changes.
- Local variables are saved with the game and are not visible to other events. For a value that several events, conditions or quests share, use a [global variable](/basic/events-and-quests/global-variables).

## Examples

**A door that opens when a switch is flipped.** Trigger: *Switch State Change* (the switch, turned on). Action: *Control Door* (the door, open). (For small things like this inside one place, the [Local Events](/basic/events-and-quests/local-events) tab makes the same rule with the world open and draws its wires.)

**A trap on the road.** Trigger: *Trigger Area Detection Player* (the road, enters). Condition: *Global Variable* `ambush_done` is false. Actions: *Spawn Entity* (three bandits), *Popup* ("Ambush!"), *Global Variable Set* `ambush_done` = true.

**Hand out a quest at sunrise.** Trigger: *Game Time Trigger* 06:00. Action: *Activate Quest* (the daily quest). A quest that is already running is left as it is; one that was done or is on a cooldown starts again, because the event decides.

**The king's death changes the world.** Trigger: *Unit Death* with **Who** *This One* (the king). Actions: *Global Variable Set* `king_dead` = true; *Set Entity [Faction](/basic/behaviors/factions)* (the guards, hostile); *Fail Quest* (Serve the Crown).

## See also

- [Triggers, conditions and actions](/basic/shared-systems/triggers-conditions-actions): the three blocks and where else they are used.
- [Event triggers](/basic/events-and-quests/event-triggers), [Event actions](/basic/events-and-quests/event-actions), [Conditions](/basic/shared-systems/conditions).
- [Quests](/basic/events-and-quests/quests) use the same triggers for their objectives.
- [How events are built](/advanced/events-and-quests/).
