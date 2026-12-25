<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# Nameplate

**Inherits:** `MarginContainer`

This class manages the display of entity nameplates in the game, showing health, cast bars, and status effects (buffs/debuffs). Uses the modular CastBar class for casting display.

## Description

Key features:

- Displays entity name and dynamically created health pool bars
- Shows active buffs and debuffs
- Manages cast bar for abilities using modular CastBar component
- Updates dynamically based on entity state
- Configurable through game settings

## Properties

| | | |
|---|---|---|
| `PackedScene` | [nameplate_pool_bar_scene](#prop-nameplate-pool-bar-scene) |  |
| `PackedScene` | [aura_scene](#prop-aura-scene) |  |

## Variables

| | | |
|---|---|---|
| `Node3D` | [nameplate_owner](#var-nameplate-owner) |  |
| `bool` | [is_interactable_nameplate](#var-is-interactable-nameplate) | `false` |
| `Array[Aura]` | [active_auras](#var-active-auras) |  |
| `Array[Aura]` | [buff_slots](#var-buff-slots) |  |
| `Array[Aura]` | [debuff_slots](#var-debuff-slots) |  |
| `bool` | [settings_visible](#var-settings-visible) | `true` |
| `bool` | [combat_visible](#var-combat-visible) | `true` |
| `bool` | [lod_visible](#var-lod-visible) | `true` |
| `float` | [view_fade](#var-view-fade) | `1.0` |
| `int` | [view_seen](#var-view-seen) | `-1` |
| `float` | [view_next_ray](#var-view-next-ray) | `0.0` |
| `bool` | [view_doubt](#var-view-doubt) | `false` |
| `Array[PoolBarUI]` | [health_pool_bars](#var-health-pool-bars) | `[]` |
| `PartyManager` | [party_manager](#var-party-manager) |  |

## Methods

| | |
|---|---|
| `void` | [nameplate_setup](#method-nameplate-setup)( `owner: Variant, p_party_manager: PartyManager` ) |
| `void` | [set_nameplate_border_colour](#method-set-nameplate-border-colour)( `state: int` ) |
| `void` | [show_as_known](#method-show-as-known)() |

## Signals

### effect_tooltip_requested( effect: EffectInstance ) {#signal-effect-tooltip-requested}

Tooltip signals - emit upward to NameplateManager

### hide_tooltip( force_hide: bool ) {#signal-hide-tooltip}

Asks the interface to hide the tooltip (force hides it at once).

## Constants

- `int` **MAX_AURAS** = `12` - The most buffs, and the most debuffs, a nameplate with no icons of its own shows

## Property descriptions

### PackedScene nameplate_pool_bar_scene {#prop-nameplate-pool-bar-scene}

Scene preload for nameplate pool bars

### PackedScene aura_scene {#prop-aura-scene}

The scene of a buff or debuff icon. A nameplate scene with no icons of its own (%Buff1, %Debuff1 ...) gets one of these when it needs it; one that places its own uses only those

## Variable descriptions

### Node3D nameplate_owner {#var-nameplate-owner}

The entity that owns the nameplate (null for interactable nameplates)

### bool is_interactable_nameplate = false {#var-is-interactable-nameplate}

Whether this is an interactable nameplate (simplified display)

### Array[Aura] active_auras {#var-active-auras}

Array of active auras

### Array[Aura] buff_slots {#var-buff-slots}

Buff Slots array

### Array[Aura] debuff_slots {#var-debuff-slots}

Debuff Slots array

### bool settings_visible = true {#var-settings-visible}

Settings-based visibility state

### bool combat_visible = true {#var-combat-visible}

Combat-state visibility flag

### bool lod_visible = true {#var-lod-visible}

LOD visibility flag

### float view_fade = 1.0 {#var-view-fade}

How much of it the view reaches (1 = all, 0 = hidden behind a wall): set by the NameplateManager

### int view_seen = -1 {#var-view-seen}

What the rays of the NameplateManager said last: -1 not asked yet, 0 the view does not reach, 1 it does

### float view_next_ray = 0.0 {#var-view-next-ray}

*No description yet.*

### bool view_doubt = false {#var-view-doubt}

*No description yet.*

### Array[PoolBarUI] health_pool_bars = [] {#var-health-pool-bars}

Pool bar arrays - only health bars now

### PartyManager party_manager {#var-party-manager}

SystemRefs

## Method descriptions

### void nameplate_setup( owner: Variant, p_party_manager: PartyManager ) {#method-nameplate-setup}

Set up the nameplate with an owner (Entity or InteractableObject) and initialize all UI elements

### void set_nameplate_border_colour( state: int ) {#method-set-nameplate-border-colour}

Set nameplate border highlighting

### void show_as_known() {#method-show-as-known}

Shows or hides the nameplate by the last answer (each frame, when the camera and the distance let it show)

