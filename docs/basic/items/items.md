# Items

<Shot name="items-editor" caption="The Items editor (Items > Items)." />

An **item** definition says what a thing in the bag is: a sword, a potion, a letter, a gem. The list on the left holds every item of the game. **New** asks for the **kind** of item and makes a new one; the kind decides which section of properties the editor shows. The kind of an item cannot be changed afterward.

The editor warns at the top of the page about a consumable without an effect.

## The kinds

| Kind | What it is | Its section |
|---|---|---|
| **Basic Item** | A thing that does nothing by itself: a trophy, a vendor-trash item | none |
| **Consumable** | Used up when used: it applies an [effect](/basic/abilities-and-effects/effects) (a potion, a food) | [Consumable](#consumable) |
| **Equipment** | Worn in a slot: armor, rings, trinkets | [Equipment](#equipment) |
| **Weapon** | Equipment that also hits: it has damage, a speed and a weapon class | [Equipment](#equipment), [Weapon](#weapon) |
| **Ammo** | Equipment that is spent by ranged [abilities](/basic/abilities-and-effects/abilities#ammo-and-reagents): arrows, bolts, bullets | [Equipment](#equipment), [Ammo](#ammo) |
| **Quest Item** | An item tied to a [quest](/basic/events-and-quests/quests) | [Quest item](/basic/items/quest-items) |
| **Material** | An ingredient for [recipes](/basic/items/craft-recipes) | [Material](#material) |
| **Bag** | Equipment that gives its wearer more [inventory slots](/basic/shared-systems/inventories#bags) | [Bag](#bag) |
| **Enchant Scroll** | Puts an [effect](/basic/abilities-and-effects/effects) on a piece of equipment, for a while or for good | [Enchant scroll](#enchant-scroll) |
| **On-Use Item** | Runs an [ability](/basic/abilities-and-effects/abilities) and has charges (a wand, a scroll, a rod) | [On-use item](#on-use-item) |
| **Readable** | Opens a panel of text pages: a letter, a book | [Readable](#readable) |
| **Socketable** | A mod that goes into the sockets of equipment: a gem, a rune, a scope, a chip | [Socketable](#socketable) |

## Basic properties

Every item has these.

| Field | What it does | Default |
|---|---|---|
| **Display name**, **Description**, **Icon** | What the inventory, tooltips and vendors show | |
| **Color** | A color for the item in the editor lists | white |
| **Item model** | The 3D mesh that shows the item in the world | none |
| **Material override** | Materials that replace the ones of the model, one for each surface: in the hand and on the ground. The list is sorted by family (metal, wood, leather and so on), with what the mesh allows first | none |
| **Quality** | The [quality](/basic/equipment-definitions/quality) of the item (common, rare, epic). The interface uses it for the color of the item's border and name. `None` = no quality. **Randomize** next to it makes a [generated item](/basic/items/item-generation) pick its quality from the qualities you tick below it (the chance of each is its drop weight) | none |
| **Stackable**, **Max stack size** | Whether several of the item share one slot in the bag, and how many. Consumables and materials start with a maximum of `99` | not stackable, `1` |
| **Vendor value** | What the item is worth, in the currency of the vendor. A vendor pays a share of it and sells at a multiple of it (see [Vendors](/basic/items/vendors#prices)). An item with a value is always worth at least `1` | `0` |
| **Shape (cells)** | How many cells the item covers in a [grid inventory](/basic/shared-systems/inventories#a-grid): across and down. Always a rectangle, it cannot be turned. A slots inventory ignores it | `1` x `1` |
| **Weight** | What one of the item weighs, when the [inventory style](/basic/shared-systems/inventories#weight) counts weight. A stack weighs this times its size. `0` = nothing | `0` |
| **Is key item** | The item cannot be sold to a vendor or discarded. Use it for quest and story items | off |
| **Item level** | How powerful the item is. A [generated item](/basic/items/item-generation) takes its stat budget from it, and [affixes](/basic/items/affixes) can limit themselves by it. The tooltip shows "Item Level N". It is **not** a level the player needs: use a [level requirement](/basic/shared-systems/requirements#level) for that (it can follow the item level). An item that **scales with its item level** reads it as **Authored at level**: the level its written numbers are for | `1` |
| **Scales with item level** (equipment) | The item is [generated](/basic/items/item-generation#2-one-reward-that-fits-every-stage-of-the-game) at the item level it is given at, and its written stats and weapon damage grow with it. One reward item for every stage of the game | off |
| **Groups** | The [groups](/basic/shared-systems/groups) the item is in. Consumables of a group that shares a [cooldown](/basic/keywords#cooldown) go on cooldown together (all potions share one), and an ability's ammo or reagent cost can name a group | none |
| **Requirements** | What a player needs to use or equip the item: a level, a class, a [proficiency](/basic/entity-stats/proficiencies), a quest. See [Requirements](/basic/shared-systems/requirements). They are checked when a player puts the item on or uses it; NPCs, starting gear, rewards and loading a save skip them | none |

## Consumable

| Field | What it does | Default |
|---|---|---|
| **Effect** | The [effect](/basic/abilities-and-effects/effects) applied to the user (a heal, a buff). The button opens the catalog | none |
| **Consume amount** | How many of the item one use takes from the [stack](/basic/keywords#stacks) | `1` |
| **Consume effect per amount** | On: the effect is applied once for every piece used (use 3 at once, get it three times). Off: once, whatever the amount | off |
| **Has cooldown**, **Cooldown duration** | After use, this item cannot be used again for this many seconds. Put potions in a [group](/basic/shared-systems/groups#shared-cooldown) that shares its cooldown to make all of them wait | off, `0` |
| **Starts the global cooldown** | On: using the item starts the user's [global cooldown](/basic/keywords#global-cooldown), and the item cannot be used while the global cooldown runs. Off: the item does neither | off |

The last piece used empties the slot. Drinking raises the item-used and item-consumed signals that quests, events and [procs](/basic/abilities-and-effects/effect-types) can listen to.

## Equipment

Equipment is worn in a slot of the [equipment slots](/basic/equipment-definitions/equipment-slot) of the character. Weapons and ammo have these fields too.

| Field | What it does |
|---|---|
| **Equipment type** | The [equipment type](/basic/equipment-definitions/equipment-type) of the item: helmet, chest, ring, one-handed weapon. A slot takes the item when the slot lists this type. For a weapon, the type is its **weapon type** |
| **Class** | The [armor class](/basic/equipment-definitions/armor-class) of an armor piece: plate, leather, cloth. [Proficiencies](/basic/entity-stats/proficiencies) and the [Wearing Armor Class](/basic/shared-systems/conditions) condition read it |
| **Effect stat bonus** | **Add Stat Bonus**: a stat and a number. While the item is worn the number is added to the stat, and taken away again when the item is taken off. Next to it the editor shows what the bonus costs in the [budget](/basic/items/item-generation#the-budget) of a generated item (the points × the cost of the stat) |
| **Equipment effects** | [Effects](/basic/abilities-and-effects/effects) that are applied while the item is worn: a glow, an aura, a proc. Each has a **cost** field: what it costs from the budget of a generated item (`0` = free) |
| **On-use ability** | An [ability](/basic/abilities-and-effects/abilities) the wearer can activate while it is worn (a trinket you click) |
| **Starts the global cooldown** | For the on-use ability. On: using the item starts the user's [global cooldown](/basic/keywords#global-cooldown), and the item cannot be used while the global cooldown runs. Off: the item does neither, whatever its ability says. Putting the item on never waits for it. Off by default |
| **Sockets** | **Add Socket**: a [socket](/basic/types-and-groups/socket) type. Each one takes a [socketable](#socketable) mod of that type. The mods work only while the item is worn |
| **Full sockets effect** | An effect that is added when **every** socket of the item is filled |
| **Set bonus** | The [set](/basic/equipment-definitions/set-bonus) the item belongs to |

The visual side of equipment is the **Equipment mesh** section: the body part and attachment meshes the item shows on a character's [skeleton](/basic/entity-assets/skeletons). Two worn items can cover the same part: the one whose equipment type owns the part shows (gloves over a long sleeve), and the other comes back when it is taken off.

When a player equips an item it leaves the bag. If a worn item is in the way it is displaced into the bag, and with a full bag the swap still works. An item that does not meet its requirements is refused with a message. A two-handed weapon empties the slots its weapon type blocks.

### What worn gear gives

- **Two items with the same stacking effect** each keep their own part: taking one off takes only its own stacks.
- **Taking an item off and putting it on again refills nothing.** The item keeps what was used: the cooldown of a proc (time goes on while it is off), what is gone of a shield or a heal absorb, the totals of reflections and redirections, charges, uses and used stacks. A gem takes this along to another item. What is used up stays used up. A save keeps all of it; another copy of the item has its own.
- **A death makes it fresh:** when the wearer comes back, the gear gives full shields, no cooldowns and what was used up. An effect that ran out by itself also starts fresh.
- A [broken](/basic/items/durability#a-broken-piece) piece gives nothing.

What the effects started by a gear effect have used (a shield inside a composite) is not kept, nor the state of a chance style.

### Durability

Used when the project uses [durability](/basic/items/durability).

| Field | What it does | Default |
|---|---|---|
| **Durability** | `0`: the item gets the durability of the [equipment slot](/basic/equipment-definitions/equipment-slot#durability) it is worn in. `-1`: this item never wears. A number: this item has that durability whatever the slot says | `0` |

### Generation

At the bottom of the equipment section. These settings make an equipment item **generated**: it rolls bonuses when it is given. Read [Generated Items](/basic/items/item-generation) first.

| Field | What it does | Default |
|---|---|---|
| **Budget multiplier** | Multiplies the stat budget of this item (a two-handed axe `1.5`). The stats and effects written on the item are paid from the budget first | `1` |
| **Randomize stats** | The item rolls stat affixes: as many as its quality says, picked from the pool below, valued from the budget. The stats written on the item stay | off |
| **Stat affixes from** | **Any that fit**: every [affix](/basic/items/affixes) whose conditions the item meets (equipment type, item level, quality). **Only these**: the affixes you list for this item (a Great Axe takes its own) | any that fit |
| **Randomize effects** | The item rolls effect affixes, as many as its quality says. The effects written on the item stay | off |
| **Effect affixes from** | The same two choices for effect affixes | any that fit |

**Budget check.** Pick an **item level** and a **quality** and the editor tells you the budget, what the stats and effects written on the item spend, and what is left to roll: green (room), amber (nearly all of it used), red (the written part costs more than the whole budget: no affix rolls). It also warns when nothing would roll: the item has no quality, or its quality has no slots for the kind of affix you ticked. It is a guide: nothing is blocked.

## Weapon

| Field | What it does | Default |
|---|---|---|
| **Weapon class** | The [weapon class](/basic/equipment-definitions/weapon-class): sword, bow, staff. It decides the animations, whether the weapon is ranged, which slots it blocks and what ammo it uses | |
| **No damage** | A cosmetic or utility weapon: it adds no damage | off |
| **Weapon damage min / max** | A hit with the weapon does a number in this range. If the maximum is `0` or below the minimum, the minimum is used. A weapon that scales with its item level hits harder at a higher level (its speed does not change) | `10` / `15` |
| **Weapon speed** | Seconds between swings. Lower is faster | `2.4` |
| **Weapon damage type** | The [damage type](/basic/types-and-groups/damage-types) the weapon deals. Resistances, [immunities](/basic/abilities-and-effects/immunities) and [proficiencies](/basic/entity-stats/proficiencies) read it | Physical |
| **Weapon scale** | The size of the model when it is held (`1` = as modeled) | `1` |
| **Collision template** | The shape of the hit area of a swing: small, medium, large, thin, wide or tiny capsule, or none | medium capsule |

An [ability](/basic/abilities-and-effects/abilities)'s [damage effect](/basic/abilities-and-effects/effect-types) can use the weapon: its **Weapon damage percentage** takes a share of the weapon's damage into the hit.

**What an attack uses**

- **Bare hands.** The character's own weapon damage, spread and weapon speed (its [stats](/basic/entity-stats/stats)) count only while it wears no weapon that deals damage.
- **Two weapons** hit and swing as the **average** of the two: damage, spread and speed. A 2.4 s and a 1.8 s weapon swing every 2.1 s.
- **Ranged weapons** (a bow) are a kind of their own and do not mix with the weapons in hand. A ranged attack uses the ranged weapon, any other attack the weapons in hand. A ranged weapon counts for those only when it is all that is worn.

## Ammo

Ammo is equipment worn in the ammo slot. Which ammo a bow can shoot is decided by [groups](/basic/shared-systems/groups): the weapon class names an **ammo group** and the arrows are in that group.

| Field | What it does |
|---|---|
| **Ammo effects** | [Effects](/basic/abilities-and-effects/effects) that are applied to the target of every use that spends this ammo, on top of the ability's own: a poison arrow, an explosive bolt |

## Bag

A bag is [equipment](#equipment) (it has the equipment fields too: an equipment type, requirements, stat bonuses ...) that gives slots while it is worn. Make an equipment type for bags and equipment slots that take it (the number of slots is the number of bags a character can wear).

| Field | What it does | Default |
|---|---|---|
| **Slots it gives** | How many slots the bag adds to the inventory of its wearer | `6` |
| **Takes only these groups** | [Groups](/basic/types-and-groups/groups) of items. With some picked, the bag takes only items of those groups, and such items go there first. None = it takes anything | none |
| **What the items in it weigh (x)** | A multiplier on the weight of what is in the bag (`0.5` = half). It matters when the [inventory style](/basic/shared-systems/inventories#weight) counts weight | `1` |

See [Bags](/basic/shared-systems/inventories#bags) for how the slots are listed, what happens when a bag comes off, and saving.

## Material

| Field | What it does | Default |
|---|---|---|
| **Material type** | A free word that groups materials (`ore`, `leather`, `herb`) for recipe lists | empty |
| **Crafting tier** | The tier of the material: higher tiers go with more advanced recipes | `1` |

A material cannot be used; it is made to be spent by a [recipe](/basic/items/craft-recipes).

## Enchant scroll

An enchant scroll puts an effect on a piece of equipment; the effect then works while that item is worn. Using the scroll (right-click it) takes it in hand, and a click on a piece in the bag or on the character uses it there. That click does nothing else: it does not wear, take off or drag the piece. **Esc** puts the scroll back.

| Field | What it does | Default |
|---|---|---|
| **Effect** | The [effect](/basic/abilities-and-effects/effects) that is put on the equipment | none |
| **Enchant duration** | Seconds the enchantment lasts. `-1` = permanent | `-1` |
| **Allowed equipment types** | The [equipment types](/basic/equipment-definitions/equipment-type) it can go on | none |
| **Allows weapons** | It can go on any weapon | off |
| **Allows any equipment** | It can go on anything that can be equipped | off |
| **Consume on use** | The scroll is used up. A spent scroll leaves the bag | on |

The three `Allows` fields add up: the scroll fits an item if **any** of them says so. With none set, it fits nothing.

**Which enchantments replace each other** is decided by the [groups](/basic/shared-systems/groups) of the effect, not by the scroll. Enchantments whose effects are in no group share **one slot**: a new one replaces the old one. An effect in a group follows the rules of the group (*Max active*, *Scope: Item*, *When full*), so "one weapon coating and one elemental enchant" is two groups. A group that refuses stops the scroll **before** it is spent.

## On-use item

| Field | What it does | Default |
|---|---|---|
| **Ability** | The [ability](/basic/abilities-and-effects/abilities) the item runs when used | none |
| **Max charges** | The most charges the item can hold | `1` |
| **Starting charges** | Charges a new copy has | `1` |
| **Charges per use** | Charges one use takes | `1` |
| **Consume on start** | On: the charges are taken when the use begins (only if it really begins). Off: once, when the ability completes; a canceled or interrupted cast takes none | on |
| **Starts the global cooldown** | On: using the item starts the user's [global cooldown](/basic/keywords#global-cooldown), and the item cannot be used while the global cooldown runs. Off: the item does neither, whatever its ability says | off |

The item is spent when its last charge is used.

## Readable

| Field | What it does |
|---|---|
| **Pages** | **Add Page** adds a page of text. Pages can use BBCode (`[b]bold[/b]`, `[color=red]red[/color]`). The preview shows the page you choose |
| **Background texture** | An image behind the text of the panel |

Using the item opens the readable panel at the first page.

## Socketable

| Field | What it does |
|---|---|
| **Effect** | The [effect](/basic/abilities-and-effects/effects) the mod gives to whoever wears the item it is socketed in |
| **Allowed sockets** | **Add Allowed Socket**: the [socket](/basic/types-and-groups/socket) types it fits |

A socketable is the **mod** of a socket system, and gems are only the familiar example: the same item can be a rune, a scope, an armor plate or a chip, whatever the sockets of your equipment take (see [Socket](/basic/types-and-groups/socket#what-you-can-build-with-it)). It cannot be used by itself. Taking a mod out of a worn item takes its effect with it; when an item is displaced its mods and enchantments go with it.

In the game, **Shift + right-click** a piece with sockets, in the bag or worn, to open the socket window beside the bag. Drag a mod from the bag onto a socket of its type; right-click a mod in a socket to take it back into the bag (with a full bag it stays where it is).

## Dropped item

How the item looks and sounds when it lies in the world ([Dropped items](/basic/items/dropped-items)). It shows in every kind of item.

| Field | What it does | Default |
|---|---|---|
| **Size on the ground** | How big the model (or the picture of the icon) is when the item lies in the world | `1` |
| **Visual effect** | A visual effect shown on the item while it lies there: a glow, a beam of light. The [quality](/basic/equipment-definitions/quality) can have one too, and both show | none |
| **Pick up sound** | The sound that plays when the item is picked up from the ground | none |

## See also

- [Generated Items](/basic/items/item-generation), [Affixes](/basic/items/affixes), [Quality](/basic/equipment-definitions/quality)
- [Equipment Definitions](/basic/equipment-definitions/), [Loot Tables](/basic/items/loot-tables), [Loot Rules](/basic/items/loot-rules), [Vendors](/basic/items/vendors)
- [Requirements](/basic/shared-systems/requirements), [Rewards](/basic/shared-systems/rewards), [Groups](/basic/shared-systems/groups)
- [Items: how they are built](/advanced/items/) (Advanced)
