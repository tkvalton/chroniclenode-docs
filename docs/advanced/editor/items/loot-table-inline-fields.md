<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# LootTableInlineFields

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

A compact editor of one loot table, for the table a loot rule has of its own ("this guard carries the key"): the entries as rows (an item, a currency or another table, with its quantity, weight and chance), what always drops, what is rolled, and the number of rolls. The shared tables of the project are edited in Items &gt; Loot Tables. See docs/systems/ability-ranks-and-item-generation.md, section 8. The random styles are the same fields as in Items &gt; Loot Tables: the pick and number-of-rolls styles of the table under the rolls, and the chance and quantity styles of an entry under its row ("Styles" opens them).

## Methods

| | |
|---|---|
| `void` | [setup](#method-setup)( `table: LootTable` ) |

## Signals

### changed() {#signal-changed}

## Method descriptions

### void setup( table: LootTable ) {#method-setup}

*No description yet.*

