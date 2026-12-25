<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# HUDUIElement

**Inherits:** [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

**Inherited by:** [ActionBarUI](/advanced/user-interface/hud/action-bar-ui), [BreathBarUI](/advanced/user-interface/hud/breath-bar-ui), [ChatViewer](/advanced/user-interface/hud/chat-viewer), [CombatLog](/advanced/user-interface/hud/combat-log), [CompassUI](/advanced/user-interface/hud/compass-ui), [DamageMeterUI](/advanced/user-interface/hud/damage-meter-ui), [DamaterBarUI](/advanced/user-interface/hud/damater-bar-ui), [FlightEnergyBarUI](/advanced/user-interface/hud/flight-energy-bar-ui), [MailMarkUI](/advanced/user-interface/hud/mail-mark-ui), [MiniMap](/advanced/user-interface/hud/mini-map), [MiniMenuUI](/advanced/user-interface/hud/mini-menu-ui), [PartyFramesUI](/advanced/user-interface/hud/party-frames-ui), [QuestTrackerUI](/advanced/user-interface/hud/quest-tracker-ui), [ScreenMarkersUI](/advanced/user-interface/hud/screen-markers-ui), [SubtitlesUI](/advanced/user-interface/hud/subtitles-ui), [TagUnitFrame](/advanced/user-interface/hud/tag-unit-frame), [UnitFrame](/advanced/user-interface/hud/unit-frame)

Parent class for all HUD UI elements contains useful exports for ui scaling options. All huds elements are detected by the InGameUI class allowing ease of new HUD elements for your game. Make use of available signals and the system hub for your needs

## Properties

| | | |
|---|---|---|
| `bool` | [affected_by_ui_scaling](#prop-affected-by-ui-scaling) | `true` |
| `bool` | [makes_room](#prop-makes-room) | `true` |
| `PivotPosition` | [pivot_type](#prop-pivot-type) | `PivotPosition.CENTER` |

## Variables

| | | |
|---|---|---|
| `GameHost.SystemHub` | [system_hub](#var-system-hub) |  |

## Methods

| | |
|---|---|
| `void` | [initialize_ui](#method-initialize-ui)( `p_system_hub: GameHost.SystemHub` ) |
| `void` | [apply_ui_scale](#method-apply-ui-scale)( `scale_value: float` ) |

## Signals

### ability_tooltip_requested( ability: AbilityInstance ) {#signal-ability-tooltip-requested}

Tooltips

### skill_node_tooltip_requested( node: SkillNode ) {#signal-skill-node-tooltip-requested}

Asks the interface to show the tooltip of a skill node.

### item_tooltip_requested( item: ItemInstance, definition: ItemDefinition, context: String, additional_data: Dictionary ) {#signal-item-tooltip-requested}

Asks the interface to show the tooltip of an item: the item, its definition, where it is and extra data.

### effect_tooltip_requested( effect: EffectInstance ) {#signal-effect-tooltip-requested}

Asks the interface to show the tooltip of an effect.

### description_tooltip_requested( object_name: String, description: String ) {#signal-description-tooltip-requested}

Asks the interface to show a tooltip with a name and a text.

### entity_tooltip_requested( target: Variant ) {#signal-entity-tooltip-requested}

Asks the interface to show the tooltip of an entity or an object.

### hide_tooltip( force_hide: bool ) {#signal-hide-tooltip}

Asks the interface to hide the tooltip (force hides it at once).

### message_requested( message: String ) {#signal-message-requested}

Messages

### warning_message_requested( message: String ) {#signal-warning-message-requested}

Asks the interface to show a warning.

### ui_sfx_request( sound: AudioManager.UISound, volume_modifier: float ) {#signal-ui-sfx-request}

Audio Request

## Enumerations

### enum PivotPosition {#enum-pivotposition}

The options of pivot position: top left, top right, bottom left, bottom right, top, bottom, left, right, center, custom.

- **TOP_LEFT** = `0`
- **TOP_RIGHT** = `1`
- **BOTTOM_LEFT** = `2`
- **BOTTOM_RIGHT** = `3`
- **TOP** = `4`
- **BOTTOM** = `5`
- **LEFT** = `6`
- **RIGHT** = `7`
- **CENTER** = `8`
- **CUSTOM** = `9`

## Property descriptions

### bool affected_by_ui_scaling = true {#prop-affected-by-ui-scaling}

Whether this HUD element should be affected by UI scaling

### bool makes_room = true {#prop-makes-room}

Whether this HUD element makes room for the others: where two would lie over each other, the bigger drawn of them gets smaller, down to 0.4 (HudFit). Off for a piece that is meant to lie over others, or that is there only for a moment

### PivotPosition pivot_type = PivotPosition.CENTER {#prop-pivot-type}

Pivot position for scaling transformation

## Variable descriptions

### GameHost.SystemHub system_hub {#var-system-hub}

SystemHub reference

## Method descriptions

### void initialize_ui( p_system_hub: GameHost.SystemHub ) {#method-initialize-ui}

Sets the part up with the hub of the game systems: connects the signals it listens to and fills it.

### void apply_ui_scale( scale_value: float ) {#method-apply-ui-scale}

Apply UI scale to this HUD element Called by InGameUI when settings change or HUD is initialized

