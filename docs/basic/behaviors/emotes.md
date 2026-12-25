# Emotes

<Shot name="emotes-editor" caption="The Emotes editor (Behaviors > Emotes)." />

An **emote** is something a character does to be seen: a wave, a bow, a dance. It has a command the player types (`/dance`), an animation, a sound and the text that the [chat](/basic/game-settings/chat) writes. It is also a library: an NPC, an event or an object can pick the same emote, so `/wave` and *the guard waves at you* are made once.

An emote changes nothing in the game. It has no effect on stats, fights or factions.

## Fields

| Field | What it does | Default |
|---|---|---|
| **Display name**, **Description**, **Icon** | For you, in the editor and its lists | |
| **Command** | The word typed after the slash: `wave` for `/wave` | empty |
| **Aliases** | Other words for the same emote, separated by commas. A translated game adds its own (`saluer`) | empty |
| **Target** | **None**: never uses a target. **Optional**: uses a target when there is one. **Required**: needs a target | None |
| **Target range** | How far the target can be, in meters | 10 m |
| **Heard within** | How far the line is heard, in meters. `0` = the range of the Emote channel | 0 |
| **The five texts** | What is read, one for each reader (below) | empty |
| **Animation** | What the character plays, from the social [animations](/basic/entity-assets/animations) (optional) | None |
| **Sound** | Played at the one who does the emote (optional) | None |

A word that the chat already uses (`/say`, `/me`, `/help`, a developer command) runs that command, not your emote.

### The texts

| Who reads it | No target | With a target |
|---|---|---|
| **Everyone else** | **Others, no target**: `<user> waves.` | **Others, target**: `<user> waves to <target name>.` |
| **The one who does it** | **You, no target**: `You wave.` | **You, target**: `You wave to <target name>.` |
| **The target** | | **The target**: `<user> waves to you.` |

`<user>` and `<target name>` become the names. The *You* texts are separate because one sentence cannot turn *waves* into *wave* in every language. An empty *You* or *The target* text falls back to the text for everyone else. An emote with no text at all still plays its animation and sound, and writes nothing. The texts are [translated](/basic/game-settings/localization) like other text of the game.

## For the player

- **Enter** or **/** opens the line of the chat box. `/dance` and **Enter** does the emote. An alias works the same way.
- `/help` lists the commands and the emotes (by their command, not the aliases).
- With **Target** set to Optional or Required, the current target of the character is used. A target farther than the **Target range** is left out when it is optional. When it is required, the player reads *Your target is too far away.*, and with no target *You need a target.*
- `/me scratches his chin` describes anything that has no emote of its own: see [Typing and commands](/basic/game-settings/chat#typing-and-commands).

## What others see

The animation and the sound happen in the world, whoever reads the line. The line is written in the **Emote** channel for the party members within **Heard within**, and shows over the head of the one who did it for a few seconds ([speech bubbles](/basic/game-settings/chat#speech-bubbles)). Emotes have no language: everyone understands them.

## NPCs, events and objects

A [line](/basic/game-settings/chat#lines) has an **Emote** field. A line that picks one takes its texts, animation and sound from it; what the line writes itself wins.

| Where | What it is for |
|---|---|
| A [behavior task](/basic/behaviors/behavior-scripts) *Say or Emote* | The guard yawns on their round |
| A [combat action](/basic/behaviors/combat-scripts) *Say or Emote* | The boss roars at half health |
| An [event action](/basic/events-and-quests/event-actions) *Say Or Emote* | An NPC does it at a moment of your story, toward a target |
| A [Speak interaction](/basic/entities/interaction-types#speak) | The NPC or object answers with it when used |

## What ends it

- An animation that does not loop plays once.
- A **player** who does a looping one goes on until they do something else: casting, attacking, using something and dying end it. An action with a start, a loop and an end (sitting) also ends when the character walks off. A single clip that loops goes on over the walking legs.
- An **NPC** goes on as long as the bubble of its line is there, or for one round when the line has no bubble.

See [what ends an animation](/basic/entity-assets/animations) for being hit and the other cases.

## See also

- [Chat](/basic/game-settings/chat), [Animations](/basic/entity-assets/animations), [Behavior Scripts](/basic/behaviors/behavior-scripts)
