<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# PlayerRequests

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Where a player's input asks for a change in the game (multiplayer rule 4, G2). The controller and the windows never change the game themselves: a key, a click or a button asks here (use this ability, take this item, buy that, answer this), the request is checked, and the checked function of the system does it. Each request names the character that asks, so a host can run the requests of every player the same way.

## Description

The checks here are the ones every game needs: the thing still exists and is the player's, the player is close enough, nobody else uses the window. The rules of each system (cost, cooldown, requirements, room in the bag) stay in that system's own checked function, which the request calls. A refused request tells the player why (a key with values, PlayerScreens.tell) and gives the reason back.

Two places to extend (multiplayer audit, section 7): `check` looks at every request before it runs (limits per second, logging, cheat checks: B8), and `send` takes every request on a game that does not decide for itself (a guest's game sends them to the host, whose PlayerRequests runs them).

## Variables

| | | |
|---|---|---|
| `GameHost.SystemHub` | [system_hub](#var-system-hub) |  |
| `Callable` | [check](#var-check) | `Callable()` |
| `Callable` | [send](#var-send) | `Callable()` |

## Methods

| | |
|---|---|
| `PlayerRequests` | [ask](#method-ask)() *static* |
| `AbilityInstance.AbilityUseAttemptResult` | [use_ability](#method-use-ability)( `player: Entity, ability: AbilityInstance, target: Variant = null, from_action: bool = true, aim: Vector3 = Vector3.ZERO` ) |
| `AbilityInstance.AbilityUseAttemptResult` | [basic_attack](#method-basic-attack)( `player: Entity` ) |
| `bool` | [complete_early](#method-complete-early)( `player: Entity, ability: AbilityInstance` ) |
| `void` | [release](#method-release)( `player: Entity, ability: AbilityInstance` ) |
| `void` | [cancel_cast](#method-cancel-cast)( `player: Entity` ) |
| `bool` | [set_target](#method-set-target)( `player: Entity, target: Variant` ) |
| `String` | [use_item](#method-use-item)( `player: Entity, item: ItemInstance, target: Variant = null, has_target: bool = false, aim: Vector3 = Vector3.ZERO` ) |
| `bool` | [owns_item](#method-owns-item)( `player: Entity, item: ItemInstance` ) *static* |
| `void` | [end_use](#method-end-use)( `player: Entity, interaction: Interaction` ) |
| `String` | [interact](#method-interact)( `player: Entity, thing: Variant` ) |
| `bool` | [is_in_reach](#method-is-in-reach)( `player: Entity, thing: Variant` ) *static* |
| `String` | [take_item](#method-take-item)( `player: Entity, pile: InventoryComponent, item: ItemInstance, quantity: int = -1, source: Variant = null, onto: InventorySlotInstance = null` ) |
| `String` | [take_all](#method-take-all)( `player: Entity, pile: InventoryComponent, source: Variant = null` ) |
| `String` | [take_money](#method-take-money)( `player: Entity, pile: InventoryComponent, source: Variant = null` ) |
| `String` | [move_item](#method-move-item)( `player: Entity, item: ItemInstance, to_slot: InventorySlotInstance, quantity: int = -1, from_slot_seen: InventorySlotInstance = null` ) |
| `String` | [equip_to_slot](#method-equip-to-slot)( `player: Entity, item: ItemInstance, slot: EquipmentSlotInstance, wearer: Entity = null` ) |
| `String` | [unequip_to](#method-unequip-to)( `player: Entity, slot: EquipmentSlotInstance, to_slot: InventorySlotInstance = null, wearer: Entity = null` ) |
| `String` | [drop_item](#method-drop-item)( `player: Entity, item: ItemInstance, quantity: int = -1` ) |
| `String` | [socket](#method-socket)( `player: Entity, gem: ItemInstance, gear: ItemInstance, socket_index: int` ) |
| `String` | [unsocket](#method-unsocket)( `player: Entity, gear: ItemInstance, socket_index: int` ) |
| `String` | [enchant](#method-enchant)( `player: Entity, scroll: ItemInstance, target: ItemInstance` ) |
| `bool` | [may_use_bag](#method-may-use-bag)( `player: Entity, bag: InventoryComponent` ) |
| `InventorySlotInstance` | [find_item_slot](#method-find-item-slot)( `player: Entity, item: ItemInstance` ) |
| `String` | [respawn](#method-respawn)( `player: Entity, member: Entity = null` ) |
| `Dictionary` | [buy](#method-buy)( `player: Entity, vendor: VendorInventoryComponent, item_id: int, quantity: int` ) |
| `Dictionary` | [sell](#method-sell)( `player: Entity, vendor: VendorInventoryComponent, item: ItemInstance, quantity: int` ) |
| `Dictionary` | [buy_back](#method-buy-back)( `player: Entity, vendor: VendorInventoryComponent, entry_number: int` ) |
| `Dictionary` | [repair](#method-repair)( `player: Entity, vendor: VendorInventoryComponent, item: ItemInstance = null` ) |
| `Dictionary` | [learn](#method-learn)( `player: Entity, trainer: TrainerInteraction, lesson: TrainerLesson` ) |
| `bool` | [craft](#method-craft)( `player: Entity, station: CraftingInteraction, recipe: CraftingRecipeDefinition, quantity: int = 1` ) |
| `String` | [read_letter](#method-read-letter)( `player: Entity, letter_id: int, mailbox: Interaction = null` ) |
| `String` | [take_from_letter](#method-take-from-letter)( `player: Entity, letter_id: int, thing: int = -1, mailbox: Interaction = null` ) |
| `String` | [delete_letter](#method-delete-letter)( `player: Entity, letter_id: int, mailbox: Interaction = null` ) |
| `bool` | [unlock_node](#method-unlock-node)( `player: Entity, tree: SkillTreeInstance, node_id: int, choice: int = -1` ) |
| `bool` | [refund_node](#method-refund-node)( `player: Entity, tree: SkillTreeInstance, node_id: int, full: bool = false` ) |
| `String` | [answer](#method-answer)( `player: Entity, conversation: ConversationInstance, step: StringName, what: Variant = null, interaction: Interaction = null` ) |

## Signals

### refused( player: Variant, kind: StringName, args: Dictionary, reason: String, values: Dictionary ) {#signal-refused}

A request was refused: the reason is a key (an English text with &#123;holes&#125;) and `values` fill the holes

### done( player: Variant, kind: StringName, args: Dictionary ) {#signal-done}

A request ran (the system's own function may still have said no: its result is given back to the one who asked)

## Constants

- `StringName` **USE_ABILITY** = `&"use_ability"` - The kinds of request, and the values each carries in `args`
- `StringName` **BASIC_ATTACK** = `&"basic_attack"` - &#123;&#125;
- `StringName` **COMPLETE_EARLY** = `&"complete_early"` - &#123;"ability"&#125;: a power-up that is being charged goes off now
- `StringName` **RELEASE** = `&"release"` - &#123;"ability"&#125;: the key of a held ability went up (a drawn shot is loosed)
- `StringName` **CANCEL_CAST** = `&"cancel_cast"` - &#123;&#125;: the player stops their own cast (they moved, jumped, chose another target)
- `StringName` **SET_TARGET** = `&"set_target"` - &#123;"target": an entity, an object or null&#125;
- `StringName` **USE_ITEM** = `&"use_item"` - &#123;"item": ItemInstance, "target", "has_target": bool (false = the user's own target), "aim": as USE_ABILITY&#125;
- `StringName` **INTERACT** = `&"interact"` - &#123;"thing": an NPC, an object, a dropped item&#125;
- `StringName` **TAKE_ITEM** = `&"take_item"` - &#123;"pile": InventoryComponent, "item": ItemInstance, "quantity": int, "source": what the pile belongs to&#125;: from a corpse, a chest, a bag that is open
- `StringName` **TAKE_ALL** = `&"take_all"` - &#123;"pile", "source"&#125;: the money and everything that fits
- `StringName` **TAKE_MONEY** = `&"take_money"` - &#123;"pile", "source"&#125;: the money alone
- `StringName` **BUY** = `&"buy"` - &#123;"vendor": VendorInventoryComponent, "item_id": int, "quantity": int&#125;
- `StringName` **SELL** = `&"sell"` - &#123;"vendor", "item": ItemInstance, "quantity": int&#125;
- `StringName` **BUY_BACK** = `&"buy_back"` - &#123;"vendor", "entry": the number of the entry (BuyBackLists.Entry.number)&#125;: what the player sold there
- `StringName` **REPAIR** = `&"repair"` - &#123;"vendor", "item": one piece, or null for everything worn&#125;
- `StringName` **LEARN** = `&"learn"` - &#123;"trainer": TrainerInteraction, "lesson": TrainerLesson&#125;
- `StringName` **CRAFT** = `&"craft"` - &#123;"station": CraftingInteraction, "recipe": CraftingRecipeDefinition, "quantity": int&#125;
- `StringName` **UNLOCK_NODE** = `&"unlock_node"` - &#123;"tree": SkillTreeInstance, "node_id": int, "choice": int&#125;
- `StringName` **REFUND_NODE** = `&"refund_node"` - &#123;"tree": SkillTreeInstance, "node_id": int, "full": bool&#125;
- `StringName` **MOVE_ITEM** = `&"move_item"` - &#123;"item", "to_slot": InventorySlotInstance, "quantity": int, "from_slot": the slot the window took it from&#125;
- `StringName` **EQUIP_TO_SLOT** = `&"equip_to_slot"` - &#123;"item", "slot": EquipmentSlotInstance, "wearer": Entity&#125;
- `StringName` **UNEQUIP_TO** = `&"unequip_to"` - &#123;"slot": EquipmentSlotInstance, "to_slot": InventorySlotInstance or null, "wearer"&#125;
- `StringName` **DROP_ITEM** = `&"drop_item"` - &#123;"item", "quantity": int&#125;: on the ground in front of the player
- `StringName` **SOCKET** = `&"socket"` - &#123;"gem", "gear", "socket_index": int&#125;
- `StringName` **UNSOCKET** = `&"unsocket"` - &#123;"gear", "socket_index": int&#125;
- `StringName` **ENCHANT** = `&"enchant"` - &#123;"scroll", "target": ItemInstance&#125;
- `StringName` **RESPAWN** = `&"respawn"` - &#123;"member": the one who fell&#125;: takes the respawn the party offered them
- `StringName` **END_USE** = `&"end_use"` - &#123;"interaction": Interaction&#125;: the window of a use was closed (a corpse, a chest, a shop, a trainer, a station)
- `StringName` **READ_LETTER** = `&"read_letter"` - &#123;"letter": the number of a letter (MailLetter.id), "mailbox": the ShowUIPanelInteraction it is read at, or null&#125;
- `StringName` **TAKE_FROM_LETTER** = `&"take_from_letter"` - &#123;"letter", "thing": the number of the thing in the letter, or -1 for everything, "mailbox"&#125;
- `StringName` **DELETE_LETTER** = `&"delete_letter"` - &#123;"letter", "mailbox"&#125;: with what is still in it
- `StringName` **ANSWER** = `&"answer"` - &#123;"conversation": ConversationInstance, "step": one of the steps below, "response", "quest", "interaction"&#125;
- `StringName` **RESPONSE** = `&"response"` - The steps of a conversation a player can take (ANSWER)
- `StringName` **HAND_IN** = `&"hand_in"` - start handing in a quest ("quest")
- `StringName` **COMPLETE_HAND_IN** = `&"complete_hand_in"` - finish the hand-in that was started
- `StringName` **OFFER** = `&"offer"` - look at a quest the speaker offers ("quest")
- `StringName` **ACCEPT** = `&"accept"` - take the quest that is offered
- `StringName` **DECLINE** = `&"decline"` - say no to it
- `StringName` **END** = `&"end"` - end the conversation
- `float` **REACH_SLACK** = `0.5` - How far past its use distance a thing can still be used: the interact key finds things a little further away than a walk to them stops
- `float` **DEFAULT_REACH** = `3.0` - The reach of a thing that says none (a dropped item): the radius in which the interact key finds things (Player._setup_interaction_area)

## Variable descriptions

### GameHost.SystemHub system_hub {#var-system-hub}

*No description yet.*

### Callable check = Callable() {#var-check}

B8: looks at every request before it runs. func(player: Entity, kind: StringName, args: Dictionary) -&gt; String: a reason (a key) refuses the request, "" lets it run. Empty = every request runs

### Callable send = Callable() {#var-send}

A game that does not decide for itself (a guest's): func(player: Entity, kind: StringName, args: Dictionary) -&gt; void takes every request instead of running it here; the network sends it to the host. Empty = this game decides (single player, the host)

## Method descriptions

### PlayerRequests ask() {#method-ask}

The requests of the game that runs now, or, with no game (a tool, a test with no host), requests that run with no hub

### AbilityInstance.AbilityUseAttemptResult use_ability( player: Entity, ability: AbilityInstance, target: Variant = null, from_action: bool = true, aim: Vector3 = Vector3.ZERO ) {#method-use-ability}

Uses one of the player's own abilities on a target (an entity, a point, or null for the player's target). The result says whether it ran or why not, as AbilityComponent.attempt_use_ability_instance (which starts the global cooldown). An ability of an item goes through `use_item`

### AbilityInstance.AbilityUseAttemptResult basic_attack( player: Entity ) {#method-basic-attack}

Uses the player's basic attack on their target (the attack of the weapon, or the character's own)

### bool complete_early( player: Entity, ability: AbilityInstance ) {#method-complete-early}

A power-up the player is charging goes off now, at the tier it has reached. False when that ability is not being charged by the player

### void release( player: Entity, ability: AbilityInstance ) {#method-release}

The key of a held ability went up: the ability is told (a drawn shot is loosed). Only an ability the player uses (their own, or an item's lent to them)

### void cancel_cast( player: Entity ) {#method-cancel-cast}

The player stops their own cast or channel (they moved, jumped, or turned to another target)

### bool set_target( player: Entity, target: Variant ) {#method-set-target}

The player chooses a target (an entity, an object), or none (null). A target that does not exist for this player (a phase) is refused

### String use_item( player: Entity, item: ItemInstance, target: Variant = null, has_target: bool = false, aim: Vector3 = Vector3.ZERO ) {#method-use-item}

Uses an item of the player (in their bag, or worn by them). With `has_target` its ability goes to `target` (a target the player clicked); without, to the player's own target. Equipment that is not worn is put on (and leaves the bag); worn equipment with an ability uses it. "" = it was used

### bool owns_item( player: Entity, item: ItemInstance ) {#method-owns-item}

Is the item the player's: in the bag they carry (a party's shared bag too) or worn by them

### void end_use( player: Entity, interaction: Interaction ) {#method-end-use}

The player closed the window of something they use: nobody uses it any more. Only its user ends it

### String interact( player: Entity, thing: Variant ) {#method-interact}

The player uses a thing: talks to an NPC, opens a chest, pulls a lever, picks up a dropped item. Refused when the player is too far from it (N59). The thing's own checks follow (locked, requirements, busy, its cooldown). "" = it was asked to run

### bool is_in_reach( player: Entity, thing: Variant ) {#method-is-in-reach}

Is the thing close enough for the player to use: the interact key found it, or the player is within its use distance (and a little more)

### String take_item( player: Entity, pile: InventoryComponent, item: ItemInstance, quantity: int = -1, source: Variant = null, onto: InventorySlotInstance = null ) {#method-take-item}

The player takes an item (all of `quantity`, or what fits) from a pile that is open to them: a corpse, a chest, a bag. The item must still be in the pile (another player may have taken it: N41), and nobody else may be using the pile (`source`: what the pile belongs to, the corpse or the chest; the pile's owner when not given). It leaves the pile before it goes into the bag, and goes back if the bag refuses it. "" = it was taken (or the part that fits) `onto`: the slot it was dropped on, of a bag the player may use. It lands there when there is room for it, and in the first free slot of that bag otherwise

### String take_all( player: Entity, pile: InventoryComponent, source: Variant = null ) {#method-take-all}

The player takes the money and everything that fits from a pile that is open to them, each thing by the rules of taking it alone. What is refused stays, and they are told once why (the first reason). With nothing left the pile's window closes and its use ends. "" = everything was taken

### String take_money( player: Entity, pile: InventoryComponent, source: Variant = null ) {#method-take-money}

The player takes the money of a pile that is open to them. "" = all of it was taken

### String move_item( player: Entity, item: ItemInstance, to_slot: InventorySlotInstance, quantity: int = -1, from_slot_seen: InventorySlotInstance = null ) {#method-move-item}

The player moves an item (all of it, or `quantity` of a stack) to a slot of a bag: within a bag, between the bags of the party, or out of a pile that is open to them (a corpse, a chest: then it is `take_item`). Onto the same item it joins the stack, onto another it swaps (a whole stack only). `from_slot`: the slot the window took the item from (it tells a pile from the party's bags). "" = it moved

### String equip_to_slot( player: Entity, item: ItemInstance, slot: EquipmentSlotInstance, wearer: Entity = null ) {#method-equip-to-slot}

The player puts a piece on, in one slot of a character: their own, or a member of the party they may dress. The piece comes from a bag of the party or from another slot of that character (it moves). What the slot held goes into the bag. "" = it is worn

### String unequip_to( player: Entity, slot: EquipmentSlotInstance, to_slot: InventorySlotInstance = null, wearer: Entity = null ) {#method-unequip-to}

The player takes off what a slot of a character holds, into a slot of a bag (or anywhere in the bag with no slot). Onto a piece that fits the slot, the two swap. "" = it is off and in the bag

### String drop_item( player: Entity, item: ItemInstance, quantity: int = -1 ) {#method-drop-item}

The player drops an item of their bag (all of it or `quantity`), or a piece they wear, on the ground in front of them. "" = it lies there

### String socket( player: Entity, gem: ItemInstance, gear: ItemInstance, socket_index: int ) {#method-socket}

The player puts one gem of their bag in a free socket of a piece of the party (worn or in a bag). "" = it is in the socket

### String unsocket( player: Entity, gear: ItemInstance, socket_index: int ) {#method-unsocket}

The player takes the gem out of a socket of a piece of the party, into their bag. "" = it is in the bag

### String enchant( player: Entity, scroll: ItemInstance, target: ItemInstance ) {#method-enchant}

The player uses an enchant scroll of their bag on a piece of the party (worn or in a bag). "" = it is enchanted

### bool may_use_bag( player: Entity, bag: InventoryComponent ) {#method-may-use-bag}

The bags the player may move items in: their own, and the bags of the members of their party (BG3: the party shares its things)

### InventorySlotInstance find_item_slot( player: Entity, item: ItemInstance ) {#method-find-item-slot}

The slot of a bag of the party that holds the item, or null

### String respawn( player: Entity, member: Entity = null ) {#method-respawn}

The player takes the respawn offered to a member who fell: themselves, or a companion they lead. Only a respawn the party offered (PartyManager: the death behaviour and the co-op death rule decide), at the point it chose. "" = they are back

### Dictionary buy( player: Entity, vendor: VendorInventoryComponent, item_id: int, quantity: int ) {#method-buy}

The player buys from a vendor whose shop they have open. The result is the vendor's (VendorInventoryComponent.sell_item_to_player)

### Dictionary sell( player: Entity, vendor: VendorInventoryComponent, item: ItemInstance, quantity: int ) {#method-sell}

The player sells an item of their bag (`quantity` of that stack, never more than the stack: N42) to a vendor whose shop they have open. The result is the vendor's (VendorInventoryComponent.buy_item_from_player)

### Dictionary buy_back( player: Entity, vendor: VendorInventoryComponent, entry_number: int ) {#method-buy-back}

The player buys back something they sold to a vendor whose shop they have open: the number of an entry of VendorInventoryComponent.get_buy_back. The result is the vendor's (VendorInventoryComponent.sell_back_to_player)

### Dictionary repair( player: Entity, vendor: VendorInventoryComponent, item: ItemInstance = null ) {#method-repair}

The player has a vendor repair one piece, or everything they wear (null). The result is the vendor's (VendorInventoryComponent.repair_equipment)

### Dictionary learn( player: Entity, trainer: TrainerInteraction, lesson: TrainerLesson ) {#method-learn}

The player learns a lesson from a trainer they are learning from. The result is the trainer's (TrainerInteraction.learn: "success", "reason")

### bool craft( player: Entity, station: CraftingInteraction, recipe: CraftingRecipeDefinition, quantity: int = 1 ) {#method-craft}

The player starts crafting a recipe at a station they are using. True when the crafting started (CraftingInteraction.start_craft)

### String read_letter( player: Entity, letter_id: int, mailbox: Interaction = null ) {#method-read-letter}

The player reads a letter of their mailbox. `mailbox`: what they opened the mail with (null = nothing: allowed when letters can be read anywhere). "" = done

### String take_from_letter( player: Entity, letter_id: int, thing: int = -1, mailbox: Interaction = null ) {#method-take-from-letter}

The player takes a thing out of a letter (`thing`: its number, -1 = everything there is room for). What does not fit stays in the letter. "" = all they asked for was taken, else why not

### String delete_letter( player: Entity, letter_id: int, mailbox: Interaction = null ) {#method-delete-letter}

The player deletes a letter of their mailbox, with what is still in it (the window asks first). "" = done

### bool unlock_node( player: Entity, tree: SkillTreeInstance, node_id: int, choice: int = -1 ) {#method-unlock-node}

The player takes the next rank of a node of one of their trees (a choice node takes the choice the first time). The node's level, prerequisites, exclusions and points are checked (SkillTreeInstance.can_unlock_node) before the tree spends them (N60). True when the rank was taken

### bool refund_node( player: Entity, tree: SkillTreeInstance, node_id: int, full: bool = false ) {#method-refund-node}

The player gives back a rank of a node (or all of it with `full`): only a node that can be refunded and whose rewards can be taken back. True when it was

### String answer( player: Entity, conversation: ConversationInstance, step: StringName, what: Variant = null, interaction: Interaction = null ) {#method-answer}

The player takes a step in a conversation they are in: a response, a quest to hand in or to look at, accept, decline, the end. Only the one who speaks (the conversation's active player), and only a response or a quest that is open to them now. "" = the step was taken

