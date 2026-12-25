<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PlayerScreens

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Where gameplay asks for a screen: "open this window for that player", "tell that player this". Gameplay never opens a window or writes finished text itself (multiplayer rules 2 and 3): it names the player, says what to open, and sends a message as a key (an English text with &#123;holes&#125;) and its values. The screen of the person the player belongs to opens the window and translates the message in its own language.

## Description

Whose screen: a member a person controls is that person's; a member nobody controls (a companion, a member of the party one does not play now) belongs to the person who leads it (PartyManager.get_responsible_player). Here that is this machine's screen when it is the one in control (PartyManager.current_player). A request for anyone else goes to `forward`: the place where a network sends it to that person's machine. With nothing there (single player, a game with no network yet) nobody gets it, and the request says so (false).

## Variables

| | | |
|---|---|---|
| `GameHost.SystemHub` | [system_hub](#var-system-hub) |  |
| `Callable` | [forward](#var-forward) | `Callable()` |

## Methods

| | |
|---|---|
| `Player` | [person_of](#method-person-of)( `entity: Variant` ) |
| `bool` | [is_on_this_screen](#method-is-on-this-screen)( `entity: Variant` ) |
| `bool` | [open_for](#method-open-for)( `player: Variant, what: StringName, args: Dictionary = {}` ) |
| `void` | [close_for](#method-close-for)( `player: Variant, what: StringName, args: Dictionary = {}` ) |
| `bool` | [is_open_for](#method-is-open-for)( `player: Variant, what: StringName, args: Dictionary = {}` ) |
| `bool` | [open_inventory_for](#method-open-inventory-for)( `player: Variant, inventory: InventoryComponent, owner: Variant` ) |
| `void` | [close_inventory_for](#method-close-inventory-for)( `player: Variant, inventory: InventoryComponent, owner: Variant` ) |
| `bool` | [tell](#method-tell)( `player: Variant, key: String, values: Dictionary = {}, kind: StringName = WARNING` ) |
| `void` | [tell_people](#method-tell-people)( `key: String, values: Dictionary = {}, kind: StringName = YELLOW` ) |
| `String` | [text_of](#method-text-of)( `key: String, values: Dictionary = {}` ) *static* |

## Signals

### open_requested( player: Variant, what: StringName, args: Dictionary ) {#signal-open-requested}

A window was asked for a player (sent everywhere, whoever shows it): what to open and its values

### close_requested( player: Variant, what: StringName, args: Dictionary ) {#signal-close-requested}

A window is to close for a player

### message_requested( player: Variant, kind: StringName, key: String, values: Dictionary ) {#signal-message-requested}

A message was sent to a player: its kind (warning, yellow, plain), the key and its values

## Constants

- `StringName` **INVENTORY** = `&"inventory"` - The windows gameplay asks for, and the values each takes
- `StringName` **CRAFTING** = `&"crafting"` - a crafting station: &#123;"interaction": CraftingInteraction, "school": CraftSchoolDefinition&#125;
- `StringName` **TRAINER** = `&"trainer"` - the lessons of a trainer: &#123;"interaction": TrainerInteraction&#125;
- `StringName` **VENDOR** = `&"vendor"` - a shop: &#123;"vendor": the vendor's VendorInventoryInstance&#125;
- `StringName` **CONVERSATION** = `&"conversation"` - a conversation: &#123;"conversation": the instance, "chat": the starting chat, "interaction": Interaction&#125;
- `StringName` **PANEL** = `&"panel"` - a panel of the interface by its name: &#123;"name": String, "interaction": Interaction&#125;
- `StringName` **READABLE** = `&"readable"` - a sign, a book, a letter: &#123;"title", "pages", "background_texture", "source"&#125;
- `StringName` **RESPAWN** = `&"respawn"` - the choice to come back after a death: &#123;"point": Marker3D, "member": Player who fell&#125;
- `StringName` **WARNING** = `&"warning"` - The kinds of message (how the message area shows them)
- `StringName` **YELLOW** = `&"yellow"`
- `StringName` **PLAIN** = `&"plain"`

## Variable descriptions

### GameHost.SystemHub system_hub {#var-system-hub}

*No description yet.*

### Callable forward = Callable() {#var-forward}

Where a request for a player of another machine goes: func(player, kind: String ("open", "close", "message"), what_or_kind: StringName, args_or_key, values) -&gt; bool. True = it was sent to that person. Empty = there is no network: nobody else gets it

## Method descriptions

### Player person_of( entity: Variant ) {#method-person-of}

The person whose screen shows what is for this entity: itself when a person controls it, else the person who leads it. null = nobody (an NPC)

### bool is_on_this_screen( entity: Variant ) {#method-is-on-this-screen}

Is what is for this entity shown on this machine's screen? (it belongs to the one in control here)

### bool open_for( player: Variant, what: StringName, args: Dictionary = &#123;&#125; ) {#method-open-for}

Opens a window for a player: on this screen when it is theirs, else sent to them. True when a screen took it

### void close_for( player: Variant, what: StringName, args: Dictionary = &#123;&#125; ) {#method-close-for}

Closes a window for a player

### bool is_open_for( player: Variant, what: StringName, args: Dictionary = &#123;&#125; ) {#method-is-open-for}

Is this window open for this player? (only known for this screen's: false for the others)

### bool open_inventory_for( player: Variant, inventory: InventoryComponent, owner: Variant ) {#method-open-inventory-for}

Opens another's bag for a player (a corpse, a chest, a node)

### void close_inventory_for( player: Variant, inventory: InventoryComponent, owner: Variant ) {#method-close-inventory-for}

Closes another's bag for a player

### bool tell( player: Variant, key: String, values: Dictionary = &#123;&#125;, kind: StringName = WARNING ) {#method-tell}

Tells a player something: a key (an English text with &#123;holes&#125;, written as Localization.key("...") so it is collected for translation) and its values. The screen that shows it translates it in its own language. Nobody is told when the player is an NPC; no player (null) = every person of the party

### void tell_people( key: String, values: Dictionary = &#123;&#125;, kind: StringName = YELLOW ) {#method-tell-people}

Tells every person of the party (the one in control here, and the others through the network)

### String text_of( key: String, values: Dictionary = &#123;&#125; ) {#method-text-of}

The text of a message in the language of this screen: the key translated, its &#123;holes&#125; filled

