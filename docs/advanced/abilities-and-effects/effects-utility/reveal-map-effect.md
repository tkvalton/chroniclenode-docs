<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# RevealMapEffect

**Inherits:** [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

Reveals places on the map of the player it is applied to (M3, discovery): a map item ("Map of Elwynn"), a scroll, a reward. The zones chosen (and their sub-zones) and the placed markers named become Heard of or Discovered, and the map fog over their ground (and in a circle round the target, when Radius is set) is cleared. No experience (the party did not walk there). Only with map discovery on (Gameplay Config &gt; Map Discovery): with it off everything is known and the effect does nothing. See docs: World &gt; World map &gt; Discovery.

## Properties

| | | |
|---|---|---|
| `Array[int]` | [zone_ids](#prop-zone-ids) | `[]` |
| `String` | [marker_ids](#prop-marker-ids) | `""` |
| `float` | [radius](#prop-radius) | `0.0` |
| `MapMarkerInfo.State` | [reveal_as](#prop-reveal-as) | `MapMarkerInfo.State.DISCOVERED` |
| `bool` | [clear_fog](#prop-clear-fog) | `true` |
| `bool` | [show_notice](#prop-show-notice) | `true` |

## Methods

| | |
|---|---|
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `PackedStringArray` | [marker_id_list](#method-marker-id-list)() |
| `String` | [get_effect_description](#method-get-effect-description)() |
| `String` | [get_editor_description](#method-get-editor-description)() |
| `Array[Dictionary]` | [validate](#method-validate)() |
| `bool` | [is_one_off_application](#method-is-one-off-application)() |

## Property descriptions

### Array[int] zone_ids = [] {#prop-zone-ids}

The zones it reveals (their ground, their sub-zones and their placed markers)

### String marker_ids = "" {#prop-marker-ids}

Placed markers it reveals, by their Marker Id, separated by commas (a viewpoint, a hidden cave: "old_mill, wolf_den")

### float radius = 0.0 {#prop-radius}

A circle round the target it reveals (metres; 0 = none)

### MapMarkerInfo.State reveal_as = MapMarkerInfo.State.DISCOVERED {#prop-reveal-as}

What the places become: Heard of (faded, the name only) or Discovered

### bool clear_fog = true {#prop-clear-fog}

Clear the map fog over the zones and the circle too

### bool show_notice = true {#prop-show-notice}

Show "Added to your map: ..." to the player

## Method descriptions

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

Applies the specific logic for this effect (should be overridden in child classes) *(from [Effect](/advanced/abilities-and-effects/effects-base/effect))*

### PackedStringArray marker_id_list() {#method-marker-id-list}

The Marker Ids typed in Marker Ids

### String get_effect_description() {#method-get-effect-description}

The text of the effect for tooltips, with its values filled in.

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

### Array[Dictionary] validate() {#method-validate}

*No description yet.*

### bool is_one_off_application() {#method-is-one-off-application}

What this effect does it does once, when it is applied: a loaded save does not do it again

