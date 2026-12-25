<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PanelUI

**Inherits:** [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

**Inherited by:** [CharacterPanelUI](/advanced/user-interface/panels/character-panel-ui), [CombatReportPanelUI](/advanced/user-interface/panels/combat-report-panel-ui), [ConversationPanelUI](/advanced/user-interface/interaction-panels/conversation-panel-ui), [CraftingPanelUI](/advanced/user-interface/interaction-panels/crafting-panel-ui), [GameOverPanelUI](/advanced/user-interface/in-game/game-over-panel-ui), [InventoryUI](/advanced/user-interface/panels/inventory-ui), [MailboxPanelUI](/advanced/user-interface/interaction-panels/mailbox-panel-ui), [QuestLogPanelUI](/advanced/user-interface/panels/quest-log-panel-ui), [ReadablePanelUI](/advanced/user-interface/interaction-panels/readable-panel-ui), [ReputationPanelUI](/advanced/user-interface/panels/reputation-panel-ui), [SaveLoadMenu](/advanced/user-interface/menus/save-load-menu), [SettingsMenuUI](/advanced/user-interface/menus/settings-menu-ui), [SocketPanelUI](/advanced/user-interface/interaction-panels/socket-panel-ui), [SpellBookPanelUI](/advanced/user-interface/panels/spell-book-panel-ui), [TrainerPanelUI](/advanced/user-interface/interaction-panels/trainer-panel-ui), [VendorPanelUI](/advanced/user-interface/interaction-panels/vendor-panel-ui), [WorldMapPanelUI](/advanced/user-interface/panels/world-map-panel-ui)

The base of every window of the interface (the character sheet, the spellbook, the inventory, the quest log, the windows of interactions): the title bar, the close button, dragging, and the signals that relay tooltips, messages, sounds and drag requests to the in-game interface. A window you add extends this. It also has the options of a panel with a key: the panel name, the panel keybind, the menu icon and the menu description.

## Properties

| | | |
|---|---|---|
| `String` | [panel_name](#prop-panel-name) | `""` |
| `int` | [panel_keybind](#prop-panel-keybind) | `0` |
| `float` | [screen_space](#prop-screen-space) | `1.0` |
| `Texture2D` | [menu_icon](#prop-menu-icon) |  |
| `StringName` | [menu_icon_name](#prop-menu-icon-name) | `&""` |
| `String` | [menu_description](#prop-menu-description) | `""` |
| `bool` | [show_in_mini_menu](#prop-show-in-mini-menu) | `true` |
| `bool` | [is_draggable](#prop-is-draggable) | `true` |
| `bool` | [title_bar_show](#prop-title-bar-show) | `true` |
| `TimeStyles.WhileOpen` | [time_while_open](#prop-time-while-open) | `TimeStyles.WhileOpen.RUNS` |
| `TimeStyle` | [slow_style](#prop-slow-style) |  |

## Variables

| | | |
|---|---|---|
| `bool` | [is_dragging](#var-is-dragging) | `false` |
| `Vector2` | [drag_offset](#var-drag-offset) |  |
| `GameHost.SystemHub` | [system_hub](#var-system-hub) |  |

## Methods

| | |
|---|---|
| `void` | [initialize_ui](#method-initialize-ui)( `p_system_hub: GameHost.SystemHub` ) |
| `void` | [close_panel](#method-close-panel)() |
| `StringName` | [get_time_key](#method-get-time-key)() |
| `void` | [on_opened_by_interaction](#method-on-opened-by-interaction)( `_interaction: Interaction, _player: Player` ) |
| `Texture2D` | [get_menu_icon](#method-get-menu-icon)() |

## Signals

### window_closed( panel: PanelUI ) {#signal-window-closed}

Window management

### ability_tooltip_requested( ability: AbilityInstance ) {#signal-ability-tooltip-requested}

Tooltips

### skill_node_tooltip_requested( node: SkillNode ) {#signal-skill-node-tooltip-requested}

Asks the interface to show the tooltip of a skill node.

### choice_tooltip_requested( node: ChoiceSkillNode, choice_index: int ) {#signal-choice-tooltip-requested}

Asks the interface to show the tooltip of one option of a choice node of a skill tree.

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

### socket_panel_requested( item: ItemInstance ) {#signal-socket-panel-requested}

Panels

### drag_from_inventory_requested( item: ItemInstance, quantity: int, slot_data: SlotInstance ) {#signal-drag-from-inventory-requested}

Dragged signals

### split_drag_from_inventory_requested( item: ItemInstance, split_amount: int, slot_data: SlotInstance ) {#signal-split-drag-from-inventory-requested}

Asks the interface to start dragging part of a stack from the inventory.

### drag_from_equipment_requested( item: ItemInstance, slot_data: SlotInstance ) {#signal-drag-from-equipment-requested}

Asks the interface to start dragging an item out of an equipment slot.

### enchant_scroll_use_requested( scroll: ItemInstance, player: Entity ) {#signal-enchant-scroll-use-requested}

Asks the interface to use an enchant scroll on an item.

### ability_drag_requested( ability: AbilityInstance ) {#signal-ability-drag-requested}

Asks the interface to start dragging an ability (onto the action bar).

## Property descriptions

### String panel_name = "" {#prop-panel-name}

Panel name for for open/close. A Show UI Panel interaction opens the panel by this name

### int panel_keybind = 0 {#prop-panel-keybind}

Which panel key opens this panel: 1 to 20 (the input action `panel_keybind_N`). 0 = no key. The mini menu makes a button for each numbered panel. Two panels with one number are reported when the interface starts. What the key is called for the player is set in the Keybinds tab of the Game Settings

### float screen_space = 1.0 {#prop-screen-space}

How much of the screen this window takes, from 0 to 1: 1 = all of it, 0.5 = half. **Windows that fit together stay open together**: opening a window closes the windows opened last, newest first, until the open ones add up to 1 or less (a character sheet 0.5 and an inventory 0.5 are open together; a spell book 1 closes both). 0 = the window ignores the rule: it never closes another window, nothing closes it to make room, and it does not count as a window being open (a map). The default 1 is the old behavior: opening it closes every other window. Windows that are open together stand beside each other: they move apart where they would overlap. In the shipped interface the character, the loot window, the socket window and the combat report have 0.5

### Texture2D menu_icon {#prop-menu-icon}

The icon of the mini menu button of this panel

### StringName menu_icon_name = &amp;"" {#prop-menu-icon-name}

Without a Menu Icon: the name of an icon of the Map Icons (UI settings), for example `trainer` (a book) or `map_pin`

### String menu_description = "" {#prop-menu-description}

The tooltip of the mini menu button of this panel (empty = the name of the panel)

### bool show_in_mini_menu = true {#prop-show-in-mini-menu}

The mini menu makes a button for this panel (a panel with no key number gets none)

### bool is_draggable = true {#prop-is-draggable}

If the panel can be dragged by the titlebar

### bool title_bar_show = true {#prop-title-bar-show}

Option to hide the title bar

*Time*

### TimeStyles.WhileOpen time_while_open = TimeStyles.WhileOpen.RUNS {#prop-time-while-open}

What this window does to time while it is on the screen. Runs: nothing, the world goes on. Slow: the world slows to the slow style below (the character can still act). Stop: the world stops and gameplay input is off, as in the pause menu. It ends however the window goes: closed, hidden, swapped for another window. Two windows that are open together: the slowest counts. A crafting window should be Runs or Slow: crafting jobs run on game time, so Stop stops them too. Turned off for the whole game by the switches of Gameplay Config &gt; General &gt; Time (Pause for Stop, Interface for Slow)

### TimeStyle slow_style {#prop-slow-style}

How slow, for Slow: a preset of Types &amp; Groups &gt; Time Styles or a style of its own. None = the shipped preset Inventory slow

## Variable descriptions

### bool is_dragging = false {#var-is-dragging}

Window dragging

### Vector2 drag_offset {#var-drag-offset}

Where in the window the player grabbed it, while it is dragged.

### GameHost.SystemHub system_hub {#var-system-hub}

SystemHubRef for ease of ui creation

## Method descriptions

### void initialize_ui( p_system_hub: GameHost.SystemHub ) {#method-initialize-ui}

Sets the part up with the hub of the game systems: connects the signals it listens to and fills it.

### void close_panel() {#method-close-panel}

Signal handlers for UI elements

### StringName get_time_key() {#method-get-time-key}

The key of the request of this window: "window:&lt;panel name&gt;", or the name of its node for a window with no panel name

### void on_opened_by_interaction( _interaction: Interaction, _player: Player ) {#method-on-opened-by-interaction}

A Show UI Panel interaction opened this panel (a chest-like object, an NPC): override it in a panel of your own to show what that interaction belongs to. Called after the panel is visible. Both can be null when the panel was opened by a script

### Texture2D get_menu_icon() {#method-get-menu-icon}

The icon of the button in the mini menu: Menu Icon, or the map icon that Menu Icon Name says (null without either)

