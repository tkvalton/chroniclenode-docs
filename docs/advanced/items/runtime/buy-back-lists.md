<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# BuyBackLists

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What the characters sold to the vendors, to buy it back at exactly the price they got (Gameplay Config &gt; Items &amp; Inventory &gt; Vendor Buy Back Places; the vendor does the trade: VendorInventoryComponent.sell_back_to_player). Each vendor has a list for each character who sold to it, the newest first, and the very items stand in it: with their affixes, durability, gems and upgrades. The lists are part of the system hub, so they outlast a walk to another map; they are not in the save, and a new game or a load empties them (the items of a save are in its bags)

## Methods

| | |
|---|---|
| `int` | [get_places](#method-get-places)() *static* |
| `String` | [key_of](#method-key-of)( `vendor: VendorInventoryComponent` ) *static* |
| `Array[Entry]` | [get_entries](#method-get-entries)( `vendor: VendorInventoryComponent, seller: Entity` ) |
| `Entry` | [get_entry](#method-get-entry)( `vendor: VendorInventoryComponent, seller: Entity, number: int` ) |
| `void` | [add](#method-add)( `vendor: VendorInventoryComponent, seller: Entity, item: ItemInstance, price: int, currency_id: int` ) |
| `void` | [remove](#method-remove)( `vendor: VendorInventoryComponent, seller: Entity, entry: Entry` ) |
| `void` | [clear](#method-clear)() |

## Signals

### changed( vendor_key: String, seller_id: int ) {#signal-changed}

The list of a character at a vendor changed

## Method descriptions

### int get_places() {#method-get-places}

How many things a vendor keeps for each character (0 = there is no buying back)

### String key_of( vendor: VendorInventoryComponent ) {#method-key-of}

The vendor sold to: the unit or object that runs the shop, and the shop it runs

### Array[Entry] get_entries( vendor: VendorInventoryComponent, seller: Entity ) {#method-get-entries}

What the character can buy back from the vendor, the newest first

### Entry get_entry( vendor: VendorInventoryComponent, seller: Entity, number: int ) {#method-get-entry}

The entry with this number in the list of the character (null when it is not there: it is somebody else's, or it is gone)

### void add( vendor: VendorInventoryComponent, seller: Entity, item: ItemInstance, price: int, currency_id: int ) {#method-add}

Something was sold: it stands first in the list, and the oldest falls out when there is no place left

### void remove( vendor: VendorInventoryComponent, seller: Entity, entry: Entry ) {#method-remove}

The entry was bought back

### void clear() {#method-clear}

A new game or a load begins

