# Quests

A **quest** is a job the player takes on: *Kill three wolves*, *Bring the herbs to the healer*, *Find the lost child*. **Events > Quests** is where you make them. A quest has **objectives** to complete, **rewards** when it is done, **requirements** to accept it, and rules for what happens when it is failed, given up, or done again.

Most quests are offered and handed in through a [conversation](/basic/behaviors/conversations); an [event](/basic/events-and-quests/events) can also start, complete or fail a quest (the *Quest* actions), so a trigger area, a timer or a death can give one.

The editor warns at the top of the page about what will not work, such as a quest without an objective.

## The editor

| Field | What it does | Default |
|---|---|---|
| **Name**, **Description**, **Icon** | What the player reads in the quest log and the tracker. The name and description can use [words in `<angle brackets>`](#words-in-the-texts); double click the description for formatting | |
| **Quest level** | The level of player the quest is meant for. `0` = no level. It is only **shown**: the name gets "[Lv 12]" in front. What the player needs to accept the quest is a *requirement* | `0` |
| **When it fails** | **Use the gameplay setting**, **Final** (it is over for good), **Can be retried** (it can be taken again from the start) or **Game over** (failing it ends the game). See *Failing* below | Use the setting |
| **Can be given up** | **Use the gameplay setting**, **Yes** or **No**. See *Giving up* below | Use the setting |

### Objectives

Right-click **Objectives** in the tree and **Add Objective**. An objective is a thing the player must do. It is made of an **event trigger** (the same [triggers](/basic/events-and-quests/event-triggers) that start events) and some display settings. "Kill 3 wolves" is a *Unit Death* trigger (**Who** *This Type*) with a count of 3; "Talk to the king" is an *NPC Interaction* trigger; "Reach the old mill" is a *Trigger Area Detection Player* trigger.

| Setting | What it does | Default |
|---|---|---|
| **The trigger** | When the objective is done, and its own fields (which NPC, how many, which trigger area) | |
| **Optional** | The quest can complete without it, and failing it does not fail the quest. The tree and the log show "(optional)". A required objective that fails fails the quest | off |
| **Hide description** | The log does not show this objective until it is done | off |
| **Progress display** | **None**, **X / Y** (a tally) or **Percent**. Used by objectives that count | X / Y |
| **Custom description** | Replaces the text that is written from the trigger ("Defeat 3 Wolf") | empty |
| **On the map** | Where the objective is on the [world map](/basic/world/world-map#objectives-on-the-map): **Auto** (worked out from the trigger: the NPC, the object, the spawners of the creature, the zone or the trigger area), **Not on the map**, **a place or an area** (a point, or a circle of a radius), **a zone**, **an NPC**, **an object** or **a spawner** (by unique id). **Reveals**: what the player learns of the place when the objective starts, with map discovery on (*Nothing*, *Heard of*, *Discovered*) | Auto |

An objective has a **number** (#1, #2 ... shown in the objectives list). Conversations and the *Complete Quest Objective* and *Fail Quest Objective* actions use the number, so an objective that nothing in the world can measure ("the king decides you are worthy") can be completed by an event or a conversation response.

::: tip Objective numbers never change
The number of an objective is given when the objective is made and **never changes**: moving, duplicating or deleting other objectives does not renumber it, and a number that was deleted is not given again. Events, conversations and **saved games** find an objective by its number, so you can reorganize a quest after release and saved games in the middle of it stay right. (A quest made before this was numbered by place, once, when it is opened in the editor.)
:::

**Talking to someone as an objective.** The *NPC Interaction* trigger is done when the player interacts with that NPC (any interaction). To ask for a particular moment of a conversation ("hear the blacksmith's story"), use the *Conversation Chat* trigger: it is done when the player is shown the chat you name in the conversation you name. Leave the chat empty to count any chat of the conversation.

The quest is complete when every **required** objective is complete.

#### Objectives that count

An objective that counts shows a tally (**3 / 10**): the *Unit Death* trigger (defeat 10 wolves), the *Player Has X Items* trigger (have 10 herbs), the *Player Currency Changed* trigger (gain 10 boar meat) and the *Player Gathered* trigger (gather from a [node](/basic/entities/interaction-types#gather) 8 times). *Player Has X Items* is done the moment the player holds that many, **including what the player already holds** when the objective starts. If the player drops below it again, the objective that was done stays done.

#### Currency as a quest track

A [currency](/basic/items/currency) can be an objective too. The **Player Currency Changed** trigger counts what the player **gains** (or spends, or both) of one currency from the moment the objective starts: *gain 10 Boar Meat*, *spend 50 Gold*. Spending does not undo what was gained.

| Field | What it does | Default |
|---|---|---|
| **Currency** | The currency to watch | |
| **Direction** | **Gained**, **Lost** or **Either** | Gained |
| **Amount required** | How much has to move before the objective is done | 1 |
| **Count existing** | (Gained only) Start from what the player already holds: *have 10*, not *gain 10 more* | off |

To check what the player holds at a moment (a conversation, an *If* action, a requirement of an event), use the **Has Currency** [condition](/basic/shared-systems/conditions).

### Rewards

**Add Reward** gives the player [rewards](/basic/shared-systems/rewards) when the quest completes: experience, items, gold, reputation, a skill point. Right-click a reward to edit, remove, move or clear. If a reward needs room the player does not have (an item and a full bag), the player is told and the quest **waits**; it completes by itself as soon as there is room (a hand-in quest, when it is handed in again). A project can send such a reward [by mail](/basic/events-and-quests/mail#rewards-that-do-not-fit-by-mail) instead. A [letter](/basic/events-and-quests/mail) can follow a quest too: a **Send Letter** action.

**Rewards are** says who gets them in a party:

| Rewards are | Who gets them |
|---|---|
| **Shared** (default) | The character who completes the quest or hands it in |
| **Unique** | That character, and every party member near them, companions too: each gets their own. "Near" is the **Party experience range** of the Gameplay Config (60 m by default). A member with a full bag gets the item when there is room. What the party has together, such as its standing with a faction, is given once |

### Requirements

**Add Requirement** adds a [requirement](/basic/shared-systems/requirements) the player must meet to **accept** the quest: a level, a class, a quest done, an item. All of them must be met. A conversation that offers the quest shows it only to players who meet them.

### Hand-in

| Field | What it does | Default |
|---|---|---|
| **Requires hand in** | The quest does not complete when its last objective does. It waits at "ready to hand in" until the player gives it to an NPC | off |
| **Turn-in text** | What the NPC says when the player hands it in (the source language; translated in the [Localization](/basic/game-settings/localization) tables) | empty |
| **Accept, Journal and Hand-in voice lines** | A [voice line](/basic/game-settings/localization#voice-lines-in-other-languages) spoken when the quest is accepted, when the player clicks it in the journal, and (by the NPC, with the turn-in text) when it is handed in. The first two are heard from nowhere, on the Voice channel, with their subtitle | none |

Add the quest to the **hand-in list** of the NPC's [conversation](/basic/behaviors/conversations). The quest editor lists the conversations that take the quest in, under the text, and shows an orange warning while none does (the quest would wait for ever).

### Hand-in cost

A quest can **take** something when it completes: *Hand in 10 Boar Meat*, *pay 50 gold*. The cost belongs to the **quest**, not to the NPC, so every NPC that takes the quest in asks for the same thing, and the quest designer sees it in one place.

The **Hand-in cost** section of the quest editor lists **Money** (currencies) and **Items taken**. Items can be any item, including [quest items that are kept aside](/basic/items/quest-items#quest-items-kept-aside).

- The quest **waits** until the player can pay **all** of it: the player is told what is missing, nothing is taken, and the quest completes by itself when the player can pay (a hand-in quest, when it is handed in again).
- In a quest of the party, the bags of its members **count together**: the items are taken from the bag of the character who hands the quest in first, then from the others. In a quest of one character only that character's bag counts. See [Quest items in a party](/basic/entities/shared-inventory#quest-items-in-a-party).
- The money comes from the character who hands it in (from the shared purse, when the party [shares it](/basic/entities/shared-inventory)).
- The rewards are given after the cost is paid.
- Paying is separate from the **objective**: an objective *Have 10 herbs* only checks. Add the same herbs as a cost to have them taken.

The same thing in the middle of the world (a toll, a bribe, an item handed to a guard) is the **Take Items** and **Take Currency** [event actions](/basic/events-and-quests/event-actions).

### Repeating

| Field | What it does | Default |
|---|---|---|
| **Is repeatable** | The quest can be done again after it is completed | off |
| **Repeat limit** | The most times it can be completed. `0` = no limit | `0` |
| **Cooldown** | **None**, **Duration (hours)** or **Reset at time** | None |
| **Cooldown clock** | Which [clock](/basic/shared-systems/clocks) counts the cooldown: **Game time**, **Play time** or **Real time (UTC)** | Game time |
| **Cooldown duration** | For *Duration*: hours of that clock to wait. A day is 24 | `24` |
| **Reset hour** | For *Reset at time*: the hour (0 to 23) at which the quest is available again. The next time the clock reads that hour | `6` |

The [cooldown](/basic/keywords#cooldown) counts on the **running clock** you chose (by default the running game clock), so it does not matter that the time of day wraps every 24 hours: a cooldown of 30 hours takes 30 hours, also across days and also when the time is skipped with an action.

### On the map

Under the repeatable settings: **Reveals zones** (zone ids), **Reveals markers** (the Marker Ids of placed MapMarkers) and **Reveals as** (*Heard of* or *Discovered*): what the player learns of the map when the quest is given. Only with [map discovery](/basic/world/world-map#discovery) on. Where each objective is goes in the objective's window (On the map, above).

### Actions

Three lists of [event actions](/basic/events-and-quests/event-actions) change the world around the quest:

| List | When it runs |
|---|---|
| **On Start Actions** | The quest is accepted: spawn the thing to find, open a door, give a quest item |
| **On Complete Actions** | The quest is completed: the village is saved, the bridge is rebuilt |
| **On Abandon Actions** | The player gives it up: take back what the quest gave, remove the escort |

Right-click the heading to add, and an action to edit, duplicate or delete it.

## The life of a quest

```text
Inactive ──accept──► Active ──last objective──► Completed
                      │  ▲                          │ repeatable?
                      │  └────── give up ──┐        └──► Cooldown ──► Inactive
                      ├─ with hand-in:  Ready to hand in ──hand in──► Completed
                      └─ a required objective fails ──► Failed
```

A quest can be accepted only when it is **waiting**: not running, not on a cooldown, not already completed (unless it is repeatable and has repeats left), and not failed for good.

### Failing

A quest **fails** when a required objective fails, or when an event runs a *Fail Quest* action (the deadline passed, the person to protect died). What failing means is **When it fails**:

| Choice | What happens |
|---|---|
| **Final** | The quest is over. It is not offered again |
| **Can be retried** | It can be taken again. It starts from the beginning |
| **Game over** | The game ends, after a short delay so the player sees the quest fail (*Quest game over delay* in the Gameplay Config: 3 seconds by default, 0 = at once) |
| **Use the gameplay setting** | The project's *Default quest failure* ([Gameplay Config](/basic/game-settings/gameplay-config): final or retry; the default is retry) |

### Giving up

Giving up is **not** a failure. The quest goes back to the start (no progress, and it does not count as a completion), its *On Abandon Actions* run, and it can be taken again. Nothing that waits for the quest to *fail* is set off. Use the *Abandon Quest* action to let the player give one up (the quest log button belongs to your interface). **Can be given up** chooses between yes, no, and the project's *Allow quest abandon*.

## Quest levels

The **Quest level** is only information. The interface can color the quest by how hard it is for the player: *trivial*, *easy*, *normal*, *hard* or *deadly*, using the gaps set in the Gameplay Config: a quest 5 or more levels under the player is trivial, 2 or more is easy, 3 or more levels over the player is hard, 6 or more is deadly. **Show quest levels** turns the text off.

## Words in the texts

The texts of a quest (name, description, objective descriptions, hand-in text) and of a conversation (chats and responses) can contain words in angle brackets that are filled in when the text is shown: `Well met, <player name>! Bring me <target> wolf pelts.`

Capitals, spaces and underscores do not matter (`<Player Name>` = `<player_name>`). Something in brackets that is **not** a word is left as it is. A word with nothing to say where it is shown gets a plain fallback ("Adventurer") instead of a gap.

| Word | What it says | Where |
|---|---|---|
| `<player name>`, `<player class>`, `<player level>` | The player character who is reading | Everywhere |
| `<party size>`, `<world name>` | How many in the party; the world they are in | Everywhere |
| `<npc name>` | The NPC the player talks to | Conversations |
| `<quest name>`, `<quest level>` | The quest | Quest texts |
| `<progress>`, `<target>` | How far the objective is and where it ends | Objective texts |

The editor shows the list when you hover over those fields, and warns about a typo like `<player nane>`. A game can add its own words in code.

## The quest settings

In the [Gameplay Config](/basic/game-settings/gameplay-config): the **maximum active quests** (a quest offered over the limit is refused with a message; the steps of a quest line start anyway), **auto track quest objectives**, **quest markers** (the icons over quest givers and quest enemies), the default **failure** and **abandon** rules, the **quest game over delay** (seconds between a quest that ends the game failing and the game over), and the **quest level** settings. **Map Quests and Routes** has the objective markers on the maps, following an objective, waypoints, the route and the compass ([Quests and routes](/basic/world/world-map#quests-and-routes)).

### Loops over quest givers

A quest giver can have a looping [visual effect](/basic/assets/vfx) over it for the state of its quests. There are none until you pick them: **Gameplay Config > General > Quests > Quest giver VFX** sets them for every quest giver, and the **Quest giver VFX** section of the [NPC editor](/basic/entities/npcs) (templates too) gives an NPC its own.

| Field | Plays over one that | Default |
|---|---|---|
| **Quest available** | Has a quest to offer that can be started | none |
| **Quest running** | Offers or takes in a quest that is running, with nothing ready to hand in | none |
| **Ready to hand in** | Takes in a quest that is ready | none |

- A state that an NPC leaves empty uses the Gameplay Config's. An NPC cannot switch a loop of the config off.
- NPCs and interactable objects count, with their offers, hand-ins and *Grant Quest* interactions. An object uses the config's loops.
- Each player sees the state of their own character. A change of a quest shows at once, any other change (such as a level that meets a requirement) within half a second.
- A loop picked for the first time is put **Overhead**.
- **Quest markers** (the icons) being off does not switch these loops off. There is no distance limit.

**Following an objective.** A click on an objective in the quest tracker or the quest log follows it on the map (a mark next to it; click again to stop): its marker is ringed, the route and the distance on the screen lead to it. A quest that is given is followed by itself (Auto super track), the next objective when one is done, then the hand-in.

## See also

- [Events](/basic/events-and-quests/events), [Quest Lines](/basic/events-and-quests/quest-lines), [Conversations](/basic/behaviors/conversations).
- [How quests are built](/advanced/events-and-quests/).
