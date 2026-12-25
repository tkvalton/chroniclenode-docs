# Vendors

<Shot name="vendors-editor" caption="The Vendors editor (Items > Vendors)." />

A **vendor** is a shop. It has a list of items it **stocks**, a purse of its own, and rules for what it pays for the items of the player and what it charges for its own. A **vendor interactable** (or an NPC that has one) opens the shop window.

The editor warns at the top of the page when the vendor has no **Preferred currency**, or sells nothing and buys nothing.

## Fields

| Field | What it does | Default |
|---|---|---|
| **Vendor name** | The name in the shop window | |
| **Faction** | The [faction](/basic/behaviors/factions) of the vendor. The player's reputation with it can change the prices and close the shop ([below](#prices-by-standing)) | none |
| **Restock interval** | Hours between restocks, on the clock below. `0` = the vendor never restocks | `24` |
| **Restock clock** | Which [clock](/basic/shared-systems/clocks) counts the wait: **Game time**, **Play time** or **Real time (UTC)** | Game time |

### Buying from the player

| Field | What it does | Default |
|---|---|---|
| **Vendor buys items** | Off: the vendor sells only | on |
| **Buy value multiplier** | The share of an item's [vendor value](/basic/items/items#basic-properties) the vendor pays. `0.5` = half | `0.5` |

### Selling to the player

| Field | What it does | Default |
|---|---|---|
| **Sell value multiplier** | A multiplier on the price of everything the vendor sells. `1.5` = 50 % dearer | `1` |

### Repairs

A vendor can repair the [equipment](/basic/items/durability) the player wears (only when the project uses durability). The vendor window shows a **Repair all** button with the price.

| Field | What it does | Default |
|---|---|---|
| **Repairs equipment** | Off: this vendor does not repair | on |
| **Repair cost multiplier** | What this vendor charges compared with the standard price (the vendor value of the item × the share that is missing × the project's repair cost multiplier). `0.5` = half, `2` = double | `1` |

### Prices by standing

These count only when the vendor has a **Faction**. They are the same settings a [trainer](/basic/behaviors/trainers) has.

| Field | What it does | Default |
|---|---|---|
| **Add a price row** | A row has *from reputation* and *prices x*. The row with the highest reputation the player has reached counts; below the lowest row the price is normal. It changes what the player pays for goods and repairs, not what the vendor pays | none |
| **Refuses to trade below a standing**, **Refuses below reputation** | A player under this reputation is not served: the shop does not open, and a shop that is open refuses every trade | off |

### Currency

| Field | What it does |
|---|---|
| **Preferred currency** | The [currency](/basic/items/currency) the vendor pays in, and charges in unless an item says otherwise |
| **Vendor start amount** | How much of it the vendor starts with. `-1` = unlimited. A vendor that runs out of money stops buying (it pays nothing for an item it cannot afford) |
| **Accepts multiple currencies**, **Add Currency** | More currencies the vendor holds, each with a starting amount |

## Stock items

**Add Stock Item** adds a line to the shop. Each line is one [item](/basic/items/items):

| Field | What it does | Default |
|---|---|---|
| **Item** | What is for sale | |
| **Start quantity** | How many the shop has at first. `-1` = **unlimited**: the shop never runs out and never restocks it | `1` |
| **Max quantity** | The most the shop will hold when it restocks. `0` = no limit | `10` |
| **Can restock** | Whether this item comes back over time | on |
| **Restock quantity** | How many come back at every restock | `1` |
| **Custom restock hours** | A restock interval for this item. `0` = the vendor's | `0` |
| **Currency override** | Another currency for this item | the vendor's |
| **Value override** | A price base for this item instead of its vendor value. `0` = the item's own | `0` |
| **Item level** | For an item that is [generated](/basic/items/item-generation) (it rolls or scales): the item level of what is bought. `0` = the level of the buyer. See [Generated items](#generated-items) | `0` |
| **Override vendor value weight**, **Value weight** | A further multiplier for this item, on top of the vendor's sell value multiplier (`2` doubles it) | off, `1` |
| **Item price modifier** | A last markup or discount for this item only: `1.5` = 50 % dearer | `1` |

## Generated items

A stock line can be an item that rolls or scales with its item level. It is made **when it is bought**, at the **Item level** of the line (the buyer's level when it says `0`), each one with its own roll. The shop shows the item as it is written; the player sees what they got in the bag. The price comes from the item's value (a generated item's value is multiplied by its quality's **vendor value multiplier** and by how much it scales).

## Prices

What the **player pays** for a stocked item:

```text
price = value x sell value multiplier x value weight x item price modifier
```

where *value* is the **Value override** of the line, else the **Vendor value** of the item. The price is rounded down, and an item with a value always costs at least `1`.

What the **vendor pays** for an item of the player:

```text
payment = vendor value of the item x buy value multiplier
```

also rounded down and at least `1`. The vendor pays nothing for an item with no value, for a **key item**, when it does not buy, or when it cannot afford it.

## Buying and selling

- Right-click a thing in the shop to buy one, with **Shift** to buy ten of a thing that stacks (or all that is left, if fewer). Right-click an item in the bag to sell one, with **Shift** to sell the whole stack. A refused trade says why.
- **Buying is all or nothing.** The stock, the price and the room for the whole quantity (more than one [stack](/basic/keywords#stacks) takes several slots) are checked first. A purchase that does not work takes no money and gives nothing.
- What the player sells is taken by the vendor, which pays from its purse, but it does **not** go into its stock: the shop sells what its lines say. A sale that would take the player over the maximum of the currency is refused.
- What the player pays for goods and repairs goes into the purse of a vendor with limited money.
- Stock and the vendor's purse are saved. A vendor that is killed and returns has the stock it had; its body is not a shop.

## Buying back

The shop window has a **Buy Back** list: what this character sold to this vendor, the very items, each at exactly the price that was paid for it. [Gameplay Config > Items & Inventory > Vendors](/basic/game-settings/gameplay-config#vendors) sets how many are kept (**Vendor Buy Back Places**, `12`; `0` = no buying back). The lists last while the game runs; they are not saved. Buying back does not count as getting a new item for quests and events.

## Restocking

Every stocked item waits its own interval (its **Custom restock hours**, else the vendor's). When the time is due, the line gets *Restock quantity* more, up to its *Max quantity*; the wait starts again whether or not there was room for more. The clock is the one you chose (by default the total **game time**), so it does not wrap with the day. Items with unlimited stock never restock.

## See also

- [Items](/basic/items/items), [Currency](/basic/items/currency), [Gameplay Config](/basic/game-settings/gameplay-config)
