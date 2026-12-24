<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# AbilityRecipe

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

**Inherited by:** [BeamRecipe](/advanced/editor/tools/beam-recipe), [BoltBurstRecipe](/advanced/editor/tools/bolt-burst-recipe), [BossStrikesRecipe](/advanced/editor/tools/boss-strikes-recipe), [ChargeRecipe](/advanced/editor/tools/charge-recipe), [ComboRecipe](/advanced/editor/tools/combo-recipe), [GroundAreaRecipe](/advanced/editor/tools/ground-area-recipe), [LeapSlamRecipe](/advanced/editor/tools/leap-slam-recipe), [ProjectileRecipe](/advanced/editor/tools/projectile-recipe), [StackingBurstRecipe](/advanced/editor/tools/stacking-burst-recipe), [StanceRecipe](/advanced/editor/tools/stance-recipe), [SummonRecipe](/advanced/editor/tools/summon-recipe)

One start of New Ability: it makes an ability with the way it is used and its effects filled in, ready to run. To add your own, make a class that extends this one (anywhere in the project, with a class_name), give it get_title() and fill(). It is then in the list.

## Methods

| | |
|---|---|
| `String` | [get_title](#method-get-title)() |
| `String` | [get_description](#method-get-description)() |
| `int` | [get_order](#method-get-order)() |
| `GDScript` | [get_ability_script](#method-get-ability-script)() |
| `void` | [fill](#method-fill)( `_ability: ActiveAbilityDefinition` ) |
| `AbilityDefinition` | [build](#method-build)( `ability_name: String` ) |
| `Effect` | [effect](#method-effect)( `ability: AbilityDefinition, type: GDScript, part: String, values: Dictionary = {}` ) |
| `Effect` | [damage](#method-damage)( `ability: AbilityDefinition, part: String, amount: float, values: Dictionary = {}` ) |
| `TargetStrategyDefinition` | [enemy](#method-enemy)( `reach: float` ) |
| `UseStrategyDefinition` | [instant](#method-instant)() |
| `Array[AbilityRecipe]` | [all](#method-all)() *static* |

## Method descriptions

### String get_title() {#method-get-title}

The line in the list of New Ability

### String get_description() {#method-get-description}

What the ability does, shown under the list

### int get_order() {#method-get-order}

Where it stands in the list

### GDScript get_ability_script() {#method-get-ability-script}

The kind of ability it makes

### void fill( _ability: ActiveAbilityDefinition ) {#method-fill}

Fills in the new ability: its strategies, its numbers and its effects (made with effect())

### AbilityDefinition build( ability_name: String ) {#method-build}

Makes the ability and saves it, with its effects. Null when it could not be made

### Effect effect( ability: AbilityDefinition, type: GDScript, part: String, values: Dictionary = &#123;&#125; ) {#method-effect}

A new effect named "&lt;ability&gt; &lt;part&gt;". `values` are set on it before it is saved; lists of ids are added to

### Effect damage( ability: AbilityDefinition, part: String, amount: float, values: Dictionary = &#123;&#125; ) {#method-damage}

*No description yet.*

### TargetStrategyDefinition enemy( reach: float ) {#method-enemy}

An enemy the player chooses, no farther than `reach`

### UseStrategyDefinition instant() {#method-instant}

*No description yet.*

### Array[AbilityRecipe] all() {#method-all}

Every recipe of the project, in their order

