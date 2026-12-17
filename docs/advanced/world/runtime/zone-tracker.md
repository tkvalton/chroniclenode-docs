<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ZoneTracker

**Inherits:** [Node](https://docs.godotengine.org/en/stable/classes/class_node.html)

Watches which **zone** the party is in and tells the game when it changes. It looks at the player in control a few times a second (not every frame: a zone only changes when the party walks into a new 4 m cell or out of a volume), works out the zone at that place (see `resolve_at`), and when it is another zone:

## Description

- `zone_left` for every zone the party is no longer in (the sub-zone first), `zone_entered` for every zone it is newly in (the zone first, then its sub-zone), so an event for the zone *Elderwood* fires

when the party walks into its sub-zone *The Old Mill* from outside, and not when it walks between the two;

- `banner_requested` with the name for the screen, unless the zone has no banner or the party was in it a moment ago (walking back across a border does not show the banner again).

Which zone is a place in: the zone volumes that contain it (highest priority, then the smallest), else the zone painted on the terrain, else the default zone of the world (WorldData.default_zone_id), else none. The WorldContainer has one (`world_container.zone_tracker`). Event triggers, the condition and the text tokens ask it.

Three views (multiplayer audit G5, N10):

- **this screen**: the character this machine shows (`current_zone_id`, `current_chain`, `zone_entered`, `zone_left`, `zone_changed`, `banner_requested`): the look of

the zone, the banner, the music, the weather on the screen, the map and the discovery of this person;

- **each person**: every member a person controls is tracked (`member_zone_entered`, `member_zone_left`, `get_chain_of`, `is_member_in_zone`);
- **the party**: the zones at least one of them is in (`party_zone_entered`, `party_zone_left`, `is_in_zone`). Event triggers and conditions ask this, with the

person who walked in or out. In a single-player game the three are the same: the one in control.

## Variables

| | | |
|---|---|---|
| `int` | [current_zone_id](#var-current-zone-id) | `0` |
| `Array[int]` | [current_chain](#var-current-chain) | `[]` |
| `Array[int]` | [party_chain](#var-party-chain) | `[]` |

## Methods

| | |
|---|---|
| `bool` | [is_in_zone](#method-is-in-zone)( `zone_id: int` ) |
| `bool` | [is_member_in_zone](#method-is-member-in-zone)( `member: Entity, zone_id: int` ) |
| `Array[int]` | [get_chain_of](#method-get-chain-of)( `entity: Node` ) |
| `int` | [get_zone_of](#method-get-zone-of)( `entity: Node` ) |
| `Array[int]` | [get_chain_at](#method-get-chain-at)( `position: Vector3` ) |
| `Array[Player]` | [get_people_in_zone](#method-get-people-in-zone)( `zone_id: int` ) |
| `int` | [get_top_zone_id](#method-get-top-zone-id)() |
| `void` | [reset](#method-reset)() |
| `void` | [update_at](#method-update-at)( `position: Vector3` ) |
| `void` | [update_people](#method-update-people)() |
| `void` | [set_member_zone](#method-set-member-zone)( `member: Player, zone_id: int` ) |
| `void` | [set_zone](#method-set-zone)( `zone_id: int` ) |
| `int` | [resolve_at](#method-resolve-at)( `tree: SceneTree, position: Vector3, default_zone_id: int = 0` ) *static* |

## Signals

### zone_entered( zone_id: int ) {#signal-zone-entered}

The party is newly in a zone (also a parent zone the party walked into by walking into its sub-zone).

### zone_left( zone_id: int ) {#signal-zone-left}

The party is no longer in a zone.

### zone_changed( old_zone_id: int, new_zone_id: int ) {#signal-zone-changed}

The innermost zone changed: the zone it was and the zone it is (0 = none).

### banner_requested( title: String, subtitle: String, zone_id: int ) {#signal-banner-requested}

The banner of a zone is to be shown: the big line, the small line under it, and the zone it is for.

### member_zone_entered( member: Player, zone_id: int ) {#signal-member-zone-entered}

A person of the party is newly in a zone (also its parent zones). `member` is null when the screen was set by hand with no one in control.

### member_zone_left( member: Player, zone_id: int ) {#signal-member-zone-left}

A person of the party is no longer in a zone.

### party_zone_entered( zone_id: int, member: Player ) {#signal-party-zone-entered}

The party is newly in a zone: the first of its people walked in (`member`, null when nobody in particular). Event triggers listen to this.

### party_zone_left( zone_id: int, member: Player ) {#signal-party-zone-left}

The party is no longer in a zone: the last of its people in it walked out (`member`).

## Constants

- `float` **CHECK_INTERVAL** = `0.2` - Seconds between two looks at where the party is.
- `int` **BANNER_COOLDOWN_MSEC** = `30000` - The banner of a zone is not shown again when the party was in the zone less than this long ago (milliseconds).
- `int` **SCREEN_KEY** = `0` - The key of the screen in _people

## Variable descriptions

### int current_zone_id = 0 {#var-current-zone-id}

The innermost zone the party is in (0 = none).

### Array[int] current_chain = [] {#var-current-chain}

The zone, its parent, the parent of that ...: every zone the party is in.

### Array[int] party_chain = [] {#var-party-chain}

The zones at least one person of the party is in (see `is_in_zone`). In a single-player game `current_chain`.

## Method descriptions

### bool is_in_zone( zone_id: int ) {#method-is-in-zone}

Is the party in this zone (the zone itself or a sub-zone of it): is at least one of its people? In a single-player game: is the one in control

### bool is_member_in_zone( member: Entity, zone_id: int ) {#method-is-member-in-zone}

Is this member of the party in the zone (the zone itself or a sub-zone of it)?

### Array[int] get_chain_of( entity: Node ) {#method-get-chain-of}

The zones a character is in, the innermost first: the screen's for the one in control, the tracked ones of a person, else worked out from where it stands (an AI companion, an NPC). Empty outside the zones

### int get_zone_of( entity: Node ) {#method-get-zone-of}

The innermost zone a character is in (0 = none): see get_chain_of

### Array[int] get_chain_at( position: Vector3 ) {#method-get-chain-at}

The zones at a place, the innermost first (the default zone of the world counts): see resolve_at

### Array[Player] get_people_in_zone( zone_id: int ) {#method-get-people-in-zone}

The people of the party in a zone (the one in control first when it is)

### int get_top_zone_id() {#method-get-top-zone-id}

The top zone of the party's zones (the zone with no parent): "Elderwood" in the Old Mill. 0 when in none.

### void reset() {#method-reset}

Forgets where the party was (the world changed): the next look fires `zone_entered` for the zone the party is in.

### void update_at( position: Vector3 ) {#method-update-at}

Looks at a place: works out its zone and, when it is another zone than before, tells the game. (The tracker calls it with the place of the player; a test calls it by hand.)

### void update_people() {#method-update-people}

Looks where each person of the party stands (every member a person controls, the one in control is the screen): a person in another zone than before is told (`member_zone_entered`, `member_zone_left`), and so is the party when it is newly in a zone or no longer in one. One who is no person any more (left the party, an AI companion now) is no longer counted.

### void set_member_zone( member: Player, zone_id: int ) {#method-set-member-zone}

Puts a person of the party (not the screen's: set_zone) in a zone (what update_people does with the zone of where it stands; a test calls it by hand)

### void set_zone( zone_id: int ) {#method-set-zone}

Puts the party in a zone (what `update_at` does with the zone of a place).

### int resolve_at( tree: SceneTree, position: Vector3, default_zone_id: int = 0 ) {#method-resolve-at}

The zone at a place of the world: the zone volumes that contain it (highest priority, then the smallest), else the zone painted on the terrain, else `default_zone_id`, else 0.

