<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SetSeasonAction

**Inherits:** [EventAction](/advanced/events-and-quests/bases/event-action) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Changes the season of the world: the ground takes its tint (unless the world or an event gave it a tint of its own), and the plants whose shader reads world_season turn with it. The year only goes forward: from autumn to spring it passes through winter. Snow is not part of it: that comes with the weather. See docs: World &gt; Ground weather.

## Properties

| | | |
|---|---|---|
| `float` | [season](#prop-season) | `2.5` |
| `float` | [fade_seconds](#prop-fade-seconds) | `0.0` |

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `String` | [get_function_description](#method-get-function-description)() |

## Property descriptions

### float season = 2.5 {#prop-season}

The time of the year: 0 spring begins, 1 summer, 2 autumn, 3 winter, 4 spring again. Halfway (2.5) is the middle of that season

### float fade_seconds = 0.0 {#prop-fade-seconds}

Seconds of play the change takes (0 = at once)

## Method descriptions

### String get_display_name() {#method-get-display-name}

Return the display name of this Action

### String get_function_description() {#method-get-function-description}

Return a description of this action with parameter placeholders

