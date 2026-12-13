<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# RandomStyle

**Inherits:** [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [ChanceStyle](/advanced/shared-systems/random-styles/chance-style), [PickStyle](/advanced/shared-systems/random-styles/pick-style), [PlacementStyle](/advanced/shared-systems/random-styles/placement-style), [SoundVariation](/advanced/shared-systems/random-styles/sound-variation), [ValueStyle](/advanced/shared-systems/random-styles/value-style)

The base of the **random styles**: how a random roll is made, as a resource of its own. Each style belongs to one of five families, and each family has a base class that says what a roll gives:

## Description

- ChanceStyle: true or false for a chance from 0 to 1 (Independent, True PRD, Pity timer, Streak breaker, Soft and hard pity)
- PickStyle: an item of a list (Uniform, Weighted, Shuffle bag, No repeats)
- ValueStyle: a number (Flat range, Bell curve, Dice)
- PlacementStyle: a point in a circle (Even circle, Poisson-disk spacing)
- SoundVariation: the volume and pitch of one play of a sound, the file of its list and how many copies play at once (Off, Varied; see SoundVariations)

**Write your own.** `class_name MyStyle extends ChanceStyle` (or one of the other family bases), override the roll of the family and the three texts below, and the editors list it at once (they find every class that extends a family base, wherever its script is). Its exported variables are its settings.

**State belongs to the user, never to the style.** A style is a shared resource: one "Crit PRD" preset can be used by every proc of the game. A style that remembers something (failures in a row, the contents of a bag, the last pick) keeps it in a plain Dictionary that `make_state()` makes, and the caller keeps one state per user (see RandomStyleStates). Rolls never change the style itself.

**Streams stay the caller's choice.** Every roll takes the RandomStream to roll on; a style never picks a stream.

**Presets.** A style saved in the database (Types &amp; Groups &gt; Random Styles, `src/data/random_styles/<id>.tres`) is a preset: a field that picks it refers to it, so changing the preset changes every user. A style made in a field is "inline" (a sub-resource of what holds it). A field with no style uses the family's default (Independent, Weighted, Flat range, Even circle), so data made before the styles works as before. See docs/systems/random-styles.md.

## Methods

| | |
|---|---|
| `String` | [get_style_name](#method-get-style-name)() |
| `String` | [get_style_description](#method-get-style-description)() |
| `StringName` | [get_family](#method-get-family)() |
| `Dictionary` | [make_state](#method-make-state)() |
| `bool` | [is_listed](#method-is-listed)() |
| `String` | [describe](#method-describe)() |
| `Dictionary` | [get_field_descriptions](#method-get-field-descriptions)() |

## Method descriptions

### String get_style_name() {#method-get-style-name}

The name of the style in the editor's lists ("True PRD")

### String get_style_description() {#method-get-style-description}

One line about what the style does (shown under the field)

### StringName get_family() {#method-get-family}

The family of the style: RandomStyles.CHANCE, PICK, VALUE or PLACEMENT (the family bases set it)

### Dictionary make_state() {#method-make-state}

A new state for one user: a plain Dictionary (so it can be saved later). A style without memory returns &#123;&#125;. The rolls must also work with a state that is empty or was made by another style (read it with state.get(key, default))

### bool is_listed() {#method-is-listed}

False keeps the style out of the editor's lists (it is still found and still works): for a style made for a test or used only from code

### String describe() {#method-describe}

A short text of the style and its settings, for summaries and the event editor ("Pity timer: +5 % a failure, up to 100 %")

### Dictionary get_field_descriptions() {#method-get-field-descriptions}

The tooltips of the settings: &#123;variable name: sentence&#125;

