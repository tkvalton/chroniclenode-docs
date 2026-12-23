<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PartyBags

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The bags of a party counted together, for what the party does as one (the objectives and the hand-in of a party's quest): how many of an item its members hold between them, and taking items from whoever holds them. A shared bag counts once. A character without a party has its own bag only.

## Methods

| | |
|---|---|
| `Array[InventoryComponent]` | [of](#method-of)( `member: Player` ) *static* |
| `int` | [count_item](#method-count-item)( `bags: Array[InventoryComponent], item: ItemDefinition` ) *static* |
| `bool` | [take_item](#method-take-item)( `bags: Array[InventoryComponent], item: ItemDefinition, quantity: int` ) *static* |

## Method descriptions

### Array[InventoryComponent] of( member: Player ) {#method-of}

The bags of the party of a member, its own first

### int count_item( bags: Array[InventoryComponent], item: ItemDefinition ) {#method-count-item}

How many of an item these bags hold together

### bool take_item( bags: Array[InventoryComponent], item: ItemDefinition, quantity: int ) {#method-take-item}

Takes items out of these bags, the first bag first. False (and nothing is taken) when they do not hold that many together

