# Character Creation

If your game lets the player make their own hero, **Character Creation** sets up what they can choose. It does nothing for a game that starts with a fixed party: turn **Use character creation UI** on in the [Gameplay Config](/basic/game-settings/gameplay-config) (*New Game Rules*) to use it. With it off, *Play* starts a new game with the **starting party** you set there.

The editor has tabs for **Templates** and **Races**. Each tab is one column of sections (the name of the section is its title: click it to fold it).

## How it fits together

```text
Player picks ─► a template   (a ready-made character, loaded as it is)
          or ─► a race       (Human, Elf, Dwarf)
                  ├─ a body type        (a skeleton scene)
                  ├─ a voice            (from the audio library)
                  ├─ an animation set   (from the animation library)
                  ├─ facial features    (which can be edited)
                  ├─ a height           (a slider in metres)
                  ├─ blend shapes       (sliders: nose width, jaw size)
                  ├─ colors             (skin, hair, eyes)
                  └─ a class            (which classes may be chosen)
```

## Templates

**Templates** are ready-made characters that appear in the character selection list: a Warrior, a Mage, a Ranger. A template is a [Playable Character](/basic/entities/playable-character) definition; the player takes it as it is, and can usually start playing at once.

- **Add Template** opens the catalog of characters.
- **Remove Selected** takes one out of the list (it does not delete the character).

## Races

A **race** is a set of rules for making a character: its bodies, its looks, its classes. In code it is a `CharacterCreationProfile`. With one race the player goes straight to the choices. With more than one, the player picks the race first, with its name, icon and description. Another race starts from its own values; the name stays, and so does the class if that race may have it.

The **Races** section lists them; **Add Race** makes a new one as a file of its own in `src/data/races/`, **Remove** takes one out of the list (its file stays), **Add from File** puts one in that is in the folder but not in the list. If a listed file is gone, the page names it and saves nothing until it is back or you press **Leave Them Out**.

The sections under the list (one for each row of the table below) edit the selected race.

| Section | What it holds |
|---|---|
| **Identity** | A **race id** (`human`, `elf`, `dwarf`; the id is saved with the character), a **display name**, a **description** and an **icon**, which the player sees when choosing a race |
| **Body types** | The scenes the player can pick, for example `HumanMale.tscn` and `HumanFemale.tscn`, each in a row with its own **name**. Every scene must contain a [Custom Skeleton](/basic/entity-assets/skeletons#kinds-of-skeleton). With no name, the file name is used |
| **Voice selection** | The **voice entity type** and the **voice variants** the player can choose (`Male_01`, `Female_02`), from the [audio library](/basic/audio/sound-library), each with a display name |
| **Animation selection** | The **animation types** the player can choose (`humanoid_default`, `humanoid_heavy`) from the [animation library](/basic/entity-assets/animations), with display names |
| **Facial features** | Which features appear in the creator for editing: eyes, eyebrows, ears, eye and eyebrow and ear (left and right), nose, teeth, tongue, hair, facial hair |
| **Blend shapes** | A map of the **label the player sees** to the **blend shape of the mesh**, for sliders: `Nose Width` to `nose_width_blend`. **Add Shape** and **Remove Selected** edit the map |
| **What the race allows** | The heads, hairstyles, beards and slider limits of this race: see [below](#what-a-race-allows) |
| **Color palettes** | The **skin**, **hair** and **eye** colors the player picks from. A default palette is provided |
| **Class selection** | The [player classes](/basic/entities/player-classes) this race can choose. Empty = every class |

## What a race allows

Races differ in what they offer: an elf has other heads than an orc, and an orc's jaw is never narrow. The section **What the Race Allows** says what a *player* can choose. NPCs are not held to it: you can give them everything.

| Setting | What it does |
|---|---|
| **Heads** | The heads the player can choose from. They are the meshes in the `body_head` folder of the body's tag. A body offers only the heads in its own folder, so one list works for a man and a woman. Nothing ticked: the head the body has, and no choice. **The body's own head** is an entry of its own |
| **Hair**, **Facial Hair** and the other active facial features | The meshes the player can choose from. Nothing ticked: all of them. Tick **None** to allow a bald head or no beard |
| **Height** | **Lowest**, **Start** and **Highest** height of a player in metres. A new race goes from 1.70 to 1.90 and starts at 1.80. Lowest and highest the same: no slider, everybody of this race is that tall |
| **Limits of the shapes** | **Lowest**, **Start** and **Highest** for a blend shape. If the shape has a slider, the slider stays between the two ends. If it has none, the shape simply stands at its start: this is how every orc gets a broad build |

The colors work the same way: a body whose skin is far from every skin color of the race starts with the nearest one, so an orc on a human body is green from the start.

### Height

The height makes the whole body evenly larger or smaller; nothing is stretched. It is a look: a tall character is as fast as a short one, fits through the same doors and has the same camera. Their steps are longer, so the feet stay on the ground, and they sit in the saddle at the same place. Weapons and clothes grow with the body.

The height goes on top of the **Model Scale** of a character, so a giant can still be a little taller than another giant. It needs a [Custom Skeleton](/basic/entity-assets/skeletons#kinds-of-skeleton), whose **Body Height** says how tall the model is at its own size. Characters from before this setting stay as tall as their model.

### When the race changes

When the player changes to another race, what that race does not allow is replaced by the first thing it does. If you narrow a race later, characters that already exist keep their look.

The names of heads and hairstyles are made readable for the player: `Shared_Hair_LongWavy_01` becomes *Long Wavy*. They can be translated like every other text of the race.

## Validate

**Validate Configuration** checks the setup and lists the problems: an empty template slot, a template that is not a valid character, an empty race slot, and the warnings of each race (a missing body type, voices and display names that do not match, and so on). The problems open in a window; with none, a quiet line says so.

## What happens when the player confirms

The creator builds a **custom character** definition from the choices (the race id, the body type, the head, the height, the colors, the sliders, the voice, the animations, the class), the new game starts with it as the first member of the party, and it is **saved with the game** as that data: when the game loads, the character is rebuilt from the race id and the saved choices. This is why a race id should never be changed once players have used it.

## See also

- [Playable Character](/basic/entities/playable-character), [Player Classes](/basic/entities/player-classes), [Skeletons](/basic/entity-assets/skeletons).
- [How the game saves a custom character](/advanced/save-and-load).
