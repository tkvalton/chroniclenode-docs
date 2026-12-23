<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ServiceMarkerSource

**Inherits:** [MapMarkerSource](/advanced/world/runtime/map-marker-source) < [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The services of the world by the role of the NPC or object, with no icon chosen by hand: a vendor is a **shop**, a trainer a **trainer**, a crafting station the icon of its profession (by the name of its craft school: Blacksmithing is blacksmith), and a Show UI Panel interaction by the name of its panel (mail = **mailbox**, bank = **bank**, inn / tavern / rest = **inn**, shop / vendor / store = shop, train = trainer). A thing whose Map icon is chosen keeps that picture. To give a role of your own its icon, add to ROLE_ICONS or PANEL_ICONS in a subclass, or override `service_icon_of`.

## Methods

| | |
|---|---|
| `String` | [get_display_name](#method-get-display-name)() |
| `void` | [update](#method-update)( `thing: Variant` ) |
| `StringName` | [service_icon_of](#method-service-icon-of)( `thing: Object` ) |
| `StringName` | [panel_icon](#method-panel-icon)( `panel_name: String` ) *static* |
| `StringName` | [profession_icon](#method-profession-icon)( `school_id: int` ) |

## Constants

- `Dictionary` **ROLE_ICONS** = `{` - The icon of each kind of interaction (by its class name)
- `Array[Array]` **PANEL_ICONS** = `[` - The icon of a Show UI Panel interaction by the words of its panel name (a word of the name that starts with the key)
- `StringName` **CRAFTING_FALLBACK** = `&"blacksmith"` - The icon of a crafting station whose craft school matches no profession icon
- `Color` **UNREAD_TINT** = `Color(1.0, 0.85, 0.2)` - A mailbox with unread mail: its colour, and how much it is drawn before the other services
- `int` **UNREAD_PRIORITY** = `5`

## Method descriptions

### String get_display_name() {#method-get-display-name}

The name shown to the developer *(from [MapMarkerSource](/advanced/world/runtime/map-marker-source))*

### void update( thing: Variant ) {#method-update}

Makes, changes or removes the service marker of an NPC or object

### StringName service_icon_of( thing: Object ) {#method-service-icon-of}

The service icon of an NPC or object by its interaction ("" = it offers no service)

### StringName panel_icon( panel_name: String ) {#method-panel-icon}

The icon of a Show UI Panel interaction's panel ("" when its name says no service)

### StringName profession_icon( school_id: int ) {#method-profession-icon}

The profession icon of a craft school (its name holds the icon's id or the id holds its name: Blacksmithing = blacksmith, Mining = mining); CRAFTING_FALLBACK when none matches

