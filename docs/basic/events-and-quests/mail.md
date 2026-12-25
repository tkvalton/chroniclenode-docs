# Mail

The player gets **letters**. A letter has a sender, a subject and a text, and it can carry things to take: items, money, experience, any [reward](/basic/shared-systems/rewards). It comes at once or some game hours later, and it can start something when it is read or when its things are taken. A thank-you gift a day after a quest, a letter that tells of a new place, news of the world after an event.

Letters come from the game. Players cannot write letters to each other.

## Writing a letter

**Events & Quests > Letters** is where you make them. The list is on the left, with **New letter** above it; right-click a letter to delete, duplicate or copy its path. A warning at the top of the page says what is missing (a letter with no subject, a sender that is not in the database).

| Field | What it does | Default |
|---|---|---|
| **Subject** | What the player sees in the list of the mailbox, and above the text | |
| **Text** | The text of the letter. It can use [words in `<angle brackets>`](/basic/events-and-quests/quests#words-in-the-texts) | empty |
| **Sender (NPC)** | The NPC who sent it: the letter shows the NPC's name | none |
| **Sender (written)** | A sender who is no NPC (*The Harbour Guild*). It wins over the NPC. With neither, the letter does not say who sent it | empty |
| **Stays for (game hours)** | How long the letter stays in the mailbox after it arrived. `0` = it stays | `0` |
| **Paper** | A picture behind the text of the open letter. **Clear** goes back to the paper of the window | the paper of the window |

### Things to take

**Add** puts a [reward](/basic/shared-systems/rewards) in the letter. Double-click one to edit it; right-click to edit, remove or move it.

### Actions

| Button | When its actions run |
|---|---|
| **When read** | The first time a player reads the letter |
| **When everything is taken** | When the last thing in the letter was taken. A letter that carries nothing never runs them |

They are the same [actions](/basic/events-and-quests/event-actions) that events use, one after another.

The subject, the text, a written sender and the texts of the actions are in the [translation export](/basic/game-settings/localization).

## Sending a letter

| From | How |
|---|---|
| An [event](/basic/events-and-quests/events), a [quest](/basic/events-and-quests/quests) or anything else with actions | The **Send Letter** action |
| A [conversation](/basic/behaviors/conversations) | The **Send Letter** action of a response: it sends to the player who talks |
| Code | `system_hub.mail_manager.send(letter_id, player, hours, once)` |

| Field | What it does | Default |
|---|---|---|
| **Letter** | The letter to send | none |
| **After (game hours)** (*After Hours* in an event) | How many game hours it is on its way. `0` = it arrives at once. Moving the clock forward brings it sooner | `0` |
| **Once only** | Send it only when this person was never sent this letter before, also if they deleted it since. In an event, a letter that is skipped for this reason does not make the action fail | off |
| **Player target** (events) | Whose mailbox | Current Player |

## Whose mailbox

A mailbox belongs to a **person**, not to each character. In a single-player game the whole party has one mailbox, and the character you control takes the things; *All Players* sends the letter once. Mail is saved with that person's character, letters that are still on their way too.

## Where mail is read

**Gameplay Config > General > [Mail](/basic/game-settings/gameplay-config#mail)** says where:

| Mail access | How the player opens the mail |
|---|---|
| **At a mailbox** (default) | By using a mailbox in the world |
| **Anywhere** | At a mailbox too, and by the panel key, the button of the [mini menu](/basic/user-interface/hud) and a click on the unread mark |

With *Anywhere*, the mail takes [panel key](/basic/game-settings/panel-keys) number 5 (`panel_keybind_5`). That action has no key until you give it one in the Input Map. If a panel of your interface already has number 5, the mail gets no key and no mini menu button.

### A mailbox in the world

A mailbox is an [interactable](/basic/entities/interactables) with a [Show UI Panel](/basic/entities/interaction-types#show-ui-panel) interaction whose **Panel name** is `mailbox`. The toolkit has an interactable [template](/basic/entities/templates) with this, **Mailbox**, with a plain model and the mailbox map icon:

1. In **Entities > Interactables**, add an object and choose the template **Mailbox**.
2. [Place it](/basic/world/uniques) in a world.

Give your own object the same interaction to make any model a mailbox. With **Close when far** on, the window closes when the player walks away.

## The window and the unread mark

The window lists the letters on the left, **unread first**, then the newest first. Opening a letter reads it. On the right are the paper with the subject, the sender and the text, and under it the things:

| Button | What it does |
|---|---|
| **Take** | Takes one thing |
| **Take all** | Takes everything there is room for. Key: the input action `take_all` (**R**) |
| **Delete** | Removes the letter. A letter that still holds something asks first: what is in it is gone |

A thing is taken whole or not at all: an item stack that does not fit in the bag stays in the letter, and the player is told why. Nothing is lost.

When a letter arrives, the player gets a line in the [chat](/basic/game-settings/chat) and a sound (`mail` in the [interface sounds](/basic/audio/sound-library#interface-sounds); without one, `notification`). The **unread mark** on the HUD shows a mailbox with the number of unread letters, and is hidden when there are none. On the [maps](/basic/world/world-map#markers), a mailbox with unread mail is drawn in gold.

**Your own window or mark.** Put a panel with the **Panel Name** `mailbox` in the *UIPanels* node of your in-game scene, or a Control with the [`MailMarkUI`](/advanced/user-interface/hud/mail-mark-ui) script in your HUD. The toolkit makes only what the scene does not have. See [UI panels](/basic/user-interface/ui-panels).

## Reacting to letters

| Kind | Name | What it asks or waits for |
|---|---|---|
| [Trigger](/basic/events-and-quests/event-triggers#mail) | **Letter Arrived** | A letter arrives in a mailbox (after its hours on the way) |
| [Trigger](/basic/events-and-quests/event-triggers#mail) | **Letter Read** | A letter is read for the first time |
| [Trigger](/basic/events-and-quests/event-triggers#mail) | **Letter Taken** | The last thing was taken out of a letter |
| [Condition](/basic/shared-systems/conditions) | **Has Letter** | The mailbox of a player |

Each trigger has **Letter Id**: the letter it waits for, or `0` for any letter. They work for events and for [quest objectives](/basic/events-and-quests/quests#objectives) (*Read the letter: ...*).

**Has Letter** has these fields:

| Field | What it does | Default |
|---|---|---|
| **Letter Id** | The letter. `0` = any letter | `0` |
| **Letter State** | **In The Mailbox** (arrived and not deleted), **Unread**, **Read**, **Holds Things** (something in it was not taken), **On Its Way** (sent, not yet arrived) or **Ever Sent** (whatever happened to it since) | In The Mailbox |
| **Invert Check** | The condition is met when this is not so | off |

## Rewards that do not fit, by mail

A reward that needs room the player does not have normally [waits](/basic/shared-systems/rewards#when-there-is-no-room) until there is room. With **Mail blocked rewards** on ([Gameplay Config > General > Mail](/basic/game-settings/gameplay-config#mail), **off** by default), it comes by mail instead, and a quest is completed at once. This covers the rewards of quests, conversations, events, trainers and the like, and the result of a craft that finishes with a full bag. Starting a craft whose result does not fit is still refused.

Rewards that do not fit one after another share one letter, until it is read or something is taken from it. This letter does not expire.

## How long a letter lives

A letter with **Stays for** `0` stays until the player deletes it. Otherwise the hours count from when it **arrives**, so a jump of the clock does not remove a letter the player has not had yet. The window says *Gone in ... hours* (or days). When the time is up, the letter is removed **with what is still in it**, and so is a letter that is deleted.

Deleting a letter in the editor also removes it from the mailboxes of saved games, and the actions that send it send nothing.

## See also

- [Events](/basic/events-and-quests/events), [Quests](/basic/events-and-quests/quests), [Conversations](/basic/behaviors/conversations)
- [Rewards](/basic/shared-systems/rewards)
- [How the mail is built](/advanced/events-and-quests/mail/letter-definition): `LetterDefinition`, `MailLetter` and [`MailManager`](/advanced/managers/managers/mail-manager)
