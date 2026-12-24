<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# AbilityBranches

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The uses of a combo, the tiers of a power-up and the steps of the list of an active ability, as the outline changes them: each is a place with effects of its own. A `kind` is "step" (a use of a combo) or "tier"; the place -1 is the ability itself (the first use of a combo, the base effects of a power-up). The kind of a step of the list (ActiveAbilityDefinition.steps) is "flow_step".

## Methods

| | |
|---|---|
| `String` | [kind_of](#method-kind-of)( `ability: AbilityDefinition` ) *static* |
| `int` | [count](#method-count)( `ability: AbilityDefinition` ) *static* |
| `ComboStep` | [step](#method-step)( `ability: ComboActiveAbilityDefinition, index: int` ) *static* |
| `Array` | [ids](#method-ids)( `ability: AbilityDefinition, kind: String, index: int` ) *static* |
| `void` | [prepare](#method-prepare)( `ability: AbilityDefinition, kind: String, index: int` ) *static* |
| `int` | [add](#method-add)( `ability: AbilityDefinition` ) *static* |
| `int` | [copy_after](#method-copy-after)( `ability: AbilityDefinition, index: int` ) *static* |
| `void` | [remove](#method-remove)( `ability: AbilityDefinition, index: int` ) *static* |
| `void` | [move](#method-move)( `ability: AbilityDefinition, index: int, by: int` ) *static* |
| `Array` | [lists](#method-lists)( `ability: AbilityDefinition` ) *static* |
| `int` | [add_flow_step](#method-add-flow-step)( `ability: ActiveAbilityDefinition, kind: Script, place: int = -1` ) *static* |
| `RepeatAbilityStep` | [repeat_at](#method-repeat-at)( `ability: ActiveAbilityDefinition, place: int` ) *static* |
| `int` | [copy_flow_step](#method-copy-flow-step)( `ability: ActiveAbilityDefinition, index: int` ) *static* |
| `void` | [remove_flow_step](#method-remove-flow-step)( `ability: ActiveAbilityDefinition, index: int` ) *static* |
| `bool` | [can_move_flow_step](#method-can-move-flow-step)( `ability: ActiveAbilityDefinition, index: int, by: int` ) *static* |
| `int` | [move_flow_step](#method-move-flow-step)( `ability: ActiveAbilityDefinition, index: int, by: int` ) *static* |
| `void` | [release](#method-release)( `ability: AbilityDefinition, id: int` ) *static* |
| `int` | [to_effects_list](#method-to-effects-list)( `ability: AbilityDefinition, old_id: int` ) *static* |

## Method descriptions

### String kind_of( ability: AbilityDefinition ) {#method-kind-of}

"step", "tier", or "" for an ability without branches

### int count( ability: AbilityDefinition ) {#method-count}

How many steps after the first, or tiers, there are

### ComboStep step( ability: ComboActiveAbilityDefinition, index: int ) {#method-step}

A step after the first. An empty place in the list gets a step

### Array ids( ability: AbilityDefinition, kind: String, index: int ) {#method-ids}

The effect ids of a place, to change in place (call `prepare` before adding to a tier)

### void prepare( ability: AbilityDefinition, kind: String, index: int ) {#method-prepare}

A tier can have a threshold and no list of effects yet: it gets one

### int add( ability: AbilityDefinition ) {#method-add}

A new step or tier at the end. Returns its place

### int copy_after( ability: AbilityDefinition, index: int ) {#method-copy-after}

A copy after this one, with the same effects. A tier gets a threshold between this one and the next. Returns the place of the copy

### void remove( ability: AbilityDefinition, index: int ) {#method-remove}

*No description yet.*

### void move( ability: AbilityDefinition, index: int, by: int ) {#method-move}

Changes places with a neighbour. A tier takes its effects along: the thresholds are the levels of the charge, and stay in their order

### Array lists( ability: AbilityDefinition ) {#method-lists}

Every list of effect ids of the ability

### int add_flow_step( ability: ActiveAbilityDefinition, kind: Script, place: int = -1 ) {#method-add-flow-step}

A new step of a kind at the end of the list, or at the end of the Repeat that is at `place` or holds it. Returns its place

### RepeatAbilityStep repeat_at( ability: ActiveAbilityDefinition, place: int ) {#method-repeat-at}

The Repeat at a place, or that the step there is inside; null otherwise

### int copy_flow_step( ability: ActiveAbilityDefinition, index: int ) {#method-copy-flow-step}

A copy of a step after it, with an id of its own and the same effects. Returns the place of the copy

### void remove_flow_step( ability: ActiveAbilityDefinition, index: int ) {#method-remove-flow-step}

*No description yet.*

### bool can_move_flow_step( ability: ActiveAbilityDefinition, index: int, by: int ) {#method-can-move-flow-step}

Is there a neighbour to change places with (in the same list: a step does not leave or enter a Repeat)?

### int move_flow_step( ability: ActiveAbilityDefinition, index: int, by: int ) {#method-move-flow-step}

Returns the new place of the step

### void release( ability: AbilityDefinition, id: int ) {#method-release}

An effect that lives in the ability is forgotten when nothing of the ability has it any more

### int to_effects_list( ability: AbilityDefinition, old_id: int ) {#method-to-effects-list}

Gives an effect that lives in the ability a file of its own in the Effects list; whatever in the ability had it refers to that. Returns the new id, 0 when it could not be done

