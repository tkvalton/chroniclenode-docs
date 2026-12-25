# Abilities

An ability describes something an entity can do, and when and how it can do it. You build abilities in the **Abilities** tab of the **Abilities & Effects** category. For how abilities and effects fit together, read the [overview](/basic/abilities-and-effects/) first.

The editor warns at the top of the page when an ability does nothing: no effects, no steps and no gain.

## The editor

<Shot name="abilities-editor" caption="The Abilities editor with an ability selected." />

The whole ability is one page. On the left is the list of abilities, with a **Filter files** box and the **New** button. A selected ability shows as an **outline** in the middle, and on the right the form of whatever is selected in the outline.

| Row of the outline | What the right side shows |
|---|---|
| The ability (its name) | [Basic properties](#basic-properties) and the [**Ability type**](#ability-type) |
| **How it is used** (active abilities) | School, cooldown, [pool actions](#pool-actions), [ammo and reagents](#ammo-and-reagents), use strategy, groups and the [settings of its kind](#settings-that-belong-to-one-kind-of-ability) |
| **Who it hits** (active abilities) | The [targeting strategy](#targeting-and-use-style) and the [hit roll](#hit-roll) |
| **Requirements** | The [requirements](#requirements) |
| **Ranks** | [Ranks](#ranks) |
| **Effects on use**, **Passive effects** | The [effects](#effects). A combo or power-up ability has its [uses or tiers](#combo) here |
| **Then, step by step** | The [steps](#then-step-by-step) that follow the effects on use |

The second column says what each row holds (*up to rank 3*, *2 requirements*, *1 effect*), so you can read an ability without opening anything. Warnings of the ability stay above the form.

The buttons above the outline work on the selected row, and a right-click opens the same actions: **Add Effect**, **New Effect...**, **Add Use** or **Add Tier** (combo and power-up abilities), **Add Step**, **Duplicate**, **Remove**, **Up** and **Down**.

When you change the **Ability type** (or a strategy of the ability), what both types have is kept, and a **Change type** window asks first when filled-in fields would be lost. Right-click an ability in the list to [delete, duplicate or copy its path](/basic/database#delete-duplicate-and-copy-the-path).

## New abilities and recipes

**New** opens **Create New Ability**: the **Ability Name**, **Start from** and the **Ability Type**. **Start from** is *Empty ability* or a **recipe**: an ability with its use style, target, numbers and effects already filled in, ready to run. A recipe sets the ability type itself. The effects it makes are ordinary effects, named after the ability, that you can change like any other.

| Recipe | What you get |
|---|---|
| **Projectile** | A cast, then a bolt that flies at the enemy and damages what it hits |
| **Beam (channelled)** | A channel of 3 seconds that damages the enemy in the line of the beam twice a second |
| **Ground area with a delay** | You choose a place; after a moment everything hostile within 4 meters of it is damaged |
| **Charge with a hit** | You rush to the enemy and damage it when you arrive |
| **Three-step combo** | Three hits one after another, each stronger than the one before |
| **Stance (switched on and off)** | A toggle that raises a stat of yours while it is on. Stances made from this switch each other off |
| **Stacking debuff with a burst** | Each use adds a stack of a wound that bleeds; the fifth stack is consumed in a burst of damage |
| **Summon** | A cast that calls a companion to fight beside you for 30 seconds |
| **Leap, then slam** | Step by step: you leap to a place, and when you land everything hostile within 4 meters is damaged |
| **Bolt, then burst** | Step by step: a bolt flies at the enemy; a second after it lands, the place bursts and damages everything hostile there |
| **Warning, then strike, five times** | Step by step, for a boss: a warning lies where the enemy stands, a second later that place is struck. Five times; the caster stands meanwhile, and a stun ends it |

<Shot name="abilities-start-from" caption="Create New Ability with the Start from list." />

You can [add recipes of your own](/advanced/abilities-and-effects/#recipes-for-new-abilities) to the list.

## Basic properties

<Shot name="abilities-basic-properties" caption="Basic properties: name, description and its preview, and icon." />

| Field | What it does |
|---|---|
| **Display name** | The name the player sees |
| **ID** | The number the toolkit gave this ability. Other things refer to the ability by it. You never type it, and it does not change when you rename the ability |
| **Description** | The text of the ability's tooltip. Write `<Effect1>`, `<Effect2>` and so on where you want the text of the ability's effects to appear. `<Effect1>` is the text the [effect type](/basic/abilities-and-effects/effect-types) writes itself ("deals 10 damage"), so it follows the effect's numbers. If you want your own words for an effect, write them in that effect's Description and use `<EffectText1>` instead. The numbers count the on-use effects, then the passive effects, and the [child effects](/basic/abilities-and-effects/child-effects-and-auras) of each. The **Preview** under the field shows the result |
| **Icon** | The picture shown on the action bar and in the spellbook. The **X** button next to it removes the icon |

::: tip The description keeps itself right
Because `<Effect1>` is replaced with the effect's own description, you can change a damage number in the effect and every ability that uses it shows the new number.
:::

## Ability type

The **Ability type** decides what the ability is and which other fields appear:

- **Passive**: always on. Its effects apply while its [requirements](/basic/shared-systems/requirements) hold.
- **Active**: used on demand. Everything under [General properties](#general-properties) below.
- **Power-up**: an active ability whose power depends on how much it is charged.
- **Charge stack**: an active ability that holds several charges.
- **Combo**: an active ability that changes with each use in sequence.

## General properties

<Shot name="abilities-general-properties" caption="General properties of an active ability." />

These fields belong to every kind of active ability.

| Field | What it does | Default |
|---|---|---|
| **Ability school** | The school the ability belongs to (fire, healing, physical and so on). [Immunities](/basic/abilities-and-effects/immunities) and dispels use it. You define schools under *Types & Groups > [School Types](/basic/types-and-groups/school-types)* | none |
| **On global cooldown** | Using this ability starts the [**global cooldown**](/basic/keywords#global-cooldown), a short pause during which other abilities on it cannot be used | on |
| **Use weapon speed as cooldown** | The [cooldown](/basic/keywords#cooldown) is the equipped weapon's attack speed instead of **Cooldown duration**. Use it for basic attacks | off |
| **Cooldown duration** | Seconds before the ability can be used again. `0` means no cooldown | `0` |
| **On-use application delay** | Seconds to wait after the ability fires before its on-use effects apply. Use it to line up the effect with an animation, for example a swing that visibly lands 0.3 seconds after it starts | `0` |
| **Strip passive on inactive** | For an ability that also has passive effects: remove them when the requirements stop holding (on), or keep them even then (off). Keep them for abilities whose passive effect is what makes the requirement true again | on |

## Pool actions

<Shot name="abilities-pool-actions" caption="Pool actions: what the ability costs and what it gives back." />

An ability can cost a resource, and can give one back.

| Field | What it does |
|---|---|
| **Cost pool type** | What the ability spends: *No Cost*, a *Resource Pool* such as mana or rage, or the *Health Pool* |
| **Cost pool** | Which pool to spend from. You define pools in *[Entity Stats](/basic/entity-stats/) > Pool* |
| **Cost amount** | How much it spends each use |
| **Gain pool type**, **Gain pool**, **Gain amount** | The same three fields for a resource the ability gives back when it completes, such as combo points or rage. Here the empty choice reads *No Gain* |

The ability cannot be used if the user cannot pay. The cost is paid when the ability starts.

## Ammo and reagents

<Shot name="abilities-ammo" caption="Ammo and reagents." />

An ability can also use up items or money each time it is used.

| **Ammo source** | What is spent |
|---|---|
| **None** | Nothing |
| **Equipped ammo** | The ammo in the ammo slot, of the kind the equipped weapon shoots. The player chooses which ammo is equipped |
| **Item** | One specific item from the inventory, such as a reagent |
| **Item group** | Any item of a group from the inventory |
| **Currency** | A currency |

**Ammo amount** is how many pieces each use takes. Depending on the source you also pick the item, the item group or the currency.

## Hit roll

Active abilities have a **Hit roll** box with two fields. They only matter when your game has [misses](/basic/game-settings/hit-rules#hit-rules).

| Field | What it does | Default |
|---|---|---|
| **Hit rule** | **Project default**: the ability can miss when **Use hit system** is on in the [Gameplay Config](/basic/game-settings/gameplay-config). **Always hits**: it never misses (a spell that cannot be dodged, a trap). **Can miss**: it rolls to hit even when the project does not use the hit system | Project default |
| **Attack style** | **Automatic**: melee when the range is at most the **Melee range** of the Gameplay Config, otherwise ranged. **Melee** or **Ranged** to decide yourself. The style picks the base chance to hit and which [accuracy and evasion](/basic/game-settings/hit-rules#accuracy-and-evasion) effects count | Automatic |

The ability rolls **once per use and enemy**, before any of its effects apply: a miss stops everything the ability would have done to that enemy. The editor shows what the ability does with the current settings. The full rules, the [formula](/basic/shared-systems/formulas) and examples are on the [Gameplay Config](/basic/game-settings/hit-rules#hit-rules) page.

## Requirements

<Shot name="abilities-requirements" caption="The requirements list, with Add Requirement." />

**Requirements** are conditions that must be true before the ability can be used, or, for a passive ability, for its effects to apply: a weapon type, a level, a stat value, a class. Press **Add Requirement** to add one; right-click one to edit or remove it.

## Ranks

**Highest rank** makes the ability one that can be trained: its cooldown, cost, range and other numbers can change with every rank, and so can the amounts of its effects. `1` (the default) means it has no ranks. See [Ability Ranks](/basic/abilities-and-effects/ability-ranks).

## Groups

**Groups** put the ability in one or more groups(defined in *Types & Groups > Groups*). Abilities and consumables in a group that shares its cooldown go on cooldown together, which is how potions share a cooldown.

## Targeting and use style

An active ability has a **targeting strategy** (who or what it can be aimed at) and a **use strategy** (how it is carried out over time: instant, cast, channel or toggle). Each has its own settings, such as range, cast time and whether it can be interrupted. A new active ability starts with **Enemy** and **Cast** (a new power-up ability with **Instant**). The use strategies are described in [Using an ability](/basic/abilities-and-effects/using-an-ability).

## Effects

<Shot name="abilities-effects-trees" caption="The effects of an ability in the outline." />

An ability lists the effects it applies, in two places:

- **Effects on use** are applied when the ability is used (after the **On-use application delay**). They are the ability's actual result.
- **Passive effects** are applied while the ability is active: for a passive ability while its requirements hold, and for an active ability from the start, until the requirements stop holding (unless **Strip passive on inactive** is off).

Select one of the two rows, then **Add Effect** takes an effect there already is, and **New Effect...** makes one: choose a type, and the effect is made, named, put in the list and selected. Effects that contain other effects show them as rows underneath, and you add to them from their right-click menu (**Add Child Effect**, **Add Else Effect**). Effects also have their own list in the **Effects** tab.

Each row says what its effect is in a line (*120 Fire*, *5 m, enemies*), with a ⚠ when the effect has [warnings](/basic/abilities-and-effects/effects#warnings). Select one and its fields are on the right, to change without leaving the ability:

- A [shared effect](/basic/abilities-and-effects/effects#shared-effects) says how many things use it. A change changes it for all of them; **Make a Copy for This Ability** gives this place an effect of its own.
- **Open in Effect Editor** opens the effect alone.
- **Remove** takes the effect off this list. The effect itself stays in the Effects list.

## Then, step by step

An active ability can have **steps** that run one after another: *leap, wait until you land, slam where you landed*. The effects on use happen at once; the steps follow. A [combo](#combo) is several presses of the button, steps are what one press does. Toggles, passive, combo and power-up abilities have no steps.

<Shot name="abilities-steps" caption="The steps of an ability as rows in the outline." />

**Add Step** adds one (**Apply**, **Wait**, **Wait For**, **Show** or **Repeat**). Each step is a row of the outline, read as a sentence, with its form on the right; **Duplicate**, **Remove**, **Up** and **Down** work on it.

| Step | What it does | Fields |
|---|---|---|
| **Apply** | Applies effects, added under the step as under **Effects on use** | **Apply to** |
| **Wait** | Holds the list | **Until**, **Seconds** or **Longest**, **Caster** |
| **Wait For** | Holds the list until something happens | **Event**, **Longest**, **Caster** |
| **Repeat** | Runs the steps inside it several times | **Count** (`1` to `20`, `3` at first) |
| **Show** | An animation of the caster, a sound, a visual, a warning on the ground. It does not hold the list | **Where**, **Animation**, **Sound**, **Visual**, **Warning**, **Seconds** (how long the visual and warning stay; `0`: as long as they last by themselves) |

**Apply to** and **Where** choose: the ability's target, myself, what a step hit, the place where a step ended, the place where the target is now, the place where I am, or where the target was at the use. For the two that ask a step, **Of** names it: an earlier step with effects, or the use itself.

- **What a step hit:** one effect for each unit (40 at the most). Nobody hit: the step is skipped, so this is also "only if it hit".
- **The place where a step ended** is always a place, also after a miss (where the projectile stopped) or a jump cut short.

| Wait For field | What it does | Default |
|---|---|---|
| **Event** | **I Hit** (the caster does damage), **I Am Hit** (the caster takes damage) or **Target Dies** (the ability's target) | I Hit |
| **Longest** | How long it waits at the most. When it does not happen in time, or cannot (the target is gone), the step does what **Otherwise** says | `10` |
| **Caster** | As for **Wait** | Free |

**Repeat.** Select the Repeat, or a step inside it, and **Add Step** adds into it; the steps inside are numbered 3.1, 3.2. A Repeat cannot be inside a Repeat. Its **Only if** is asked once, before the first pass. Each pass starts fresh: what the steps inside hit and where they ended is that of the present pass, and a step after the Repeat sees the last one. Inside a Repeat, **Otherwise** also offers **Leave the Repeat** (the list goes on after it); *Stop here* ends the whole list, and a jump stays inside the pass.

**A Show step has a place:** where it was shown. A later step can strike there (**Apply to**: the place where a step ended). One that showed nothing has no place, so nothing strikes without its warning.

| Wait field | What it does | Default |
|---|---|---|
| **Until** | **Seconds**, or **Step Before Done**: until all that came of the step before is over (its projectile hit or ran out, its jump or charge arrived, its timed effects ended) | Seconds |
| **Seconds** | How long, in the caster's own time | `1` |
| **Longest** | With **Step Before Done**: the list goes on after this long whatever happens. An effect that never ends by itself holds it this long | `10` |
| **Caster** | **Free**: does what it likes. **Stands**: held still, uses nothing else. **Moving Ends**: uses nothing else, and moving stops the list | Free |

Every step also has **Only if** (conditions, **Asked about** the ability's target or the caster) and **Otherwise**: *Skip this step*, *Stop here* or *Go on from a later step*. Jumps go forward only. Moving or removing steps keeps the references right; one that points to a removed step counts as skip, and the ability shows a warning.

**When the list runs:**

- It begins with the effects on use for an instant ability, when the cast succeeds for a cast, and after the channel has run to its end for a channel. An interrupted or canceled cast or channel starts none.
- The ability is busy until the list ends. Cost and cooldown are as for any ability, and nothing is refunded.
- A wait with the caster standing (**Stands**, **Moving Ends**) shows on the [cast bar](/basic/user-interface/action-bar#cast-bar); one without a set time shows a full bar with no countdown.
- The list stops when the caster dies, changes world or loses the ability; while the caster stands (**Stands**, **Moving Ends**), also on a stun, a silence or an interrupt. What has begun stays: a projectile flies on, a jump lands.
- A save does not keep a running list.
- At most 32 steps can be written (those inside a Repeat included), and one use does at most 200 steps, every pass counted.

NPCs use abilities with steps like any other.

## Settings that belong to one kind of ability

### Charge stack

<Shot name="abilities-charge-stack" caption="The settings of a charge stack ability." />

| Field | What it does | Default |
|---|---|---|
| **Max charges** | How many charges the ability can hold | `2` |
| **Start with full charges** | Start with every charge available (on), or with one and build up (off) | on |
| **Charge cooldown** | How charges come back: *Shared* regains them one after another, with one timer. *Independent* gives each charge its own timer, so they regain at the same time | Shared |

### Combo

<Shot name="abilities-combo" caption="The uses of a combo ability as rows in the outline." />

The first use of a combo ability does what the ability normally does. Each use within the time limit moves it to the next use, and each use can change the effects, the cost, the name and the icon.

| Field (under **How it is used**) | What it does | Default |
|---|---|---|
| **Combo timeout** | Seconds the player has to use the ability again before the combo starts over | `6` |
| **Combo loop** | After the last use, go back to the first | on |
| **Combo cooldown mode** | When the cooldown starts: *on completion* (only after the last use), *on every use* or *on timeout or completion* | on completion |

The outline has a row for each use: **1st use**, **2nd use**, **3rd use** and so on, with its effects under it. The first use is the ability itself. **Add Use** adds one; **Duplicate**, **Remove**, **Up** and **Down** work on the selected use. Select a later use for its form:

| Field | What it does |
|---|---|
| **Name while this is the next use** | Empty: the name of the ability |
| **This use has a cost of its own** | Off: the cost of the ability. On, with `0`: this use costs nothing |
| **Icon while this is the next use** | **Choose Icon...**, or **Use the Ability's Icon** |

A use with no effects of its own applies the effects of the ability.

### Power-up

<Shot name="abilities-power-up" caption="The tiers of a power-up ability as rows in the outline." />

A power-up ability has **tiers**. The more it is charged, the higher the tier, and each tier has its own effects. What "charged" means depends on the ability's use style:

| Use style | What raises the tier |
|---|---|
| **Instant** | Spending more of the resource: the user pays for the highest tier they can afford |
| **Cast** | A longer cast time |
| **Channel** | Channelling for longer |
| **Toggle** | Staying switched on for longer |

| Field (under **How it is used**) | What it does | Default |
|---|---|---|
| **Max charge resource** | For an instant power-up, the most resource that can be spent charging it | `100` |
| **Progressive channel effects** | For a channel, apply each tier's effects as it is reached (on) or only at the end (off) | on |
| **Channel final burst** | For a channel, apply a final burst for the tier reached when the channel completes | on |
| **Toggle stacking tiers** | For a toggle, a new tier adds its effects on top of the earlier ones (on) or replaces them (off) | off |

The outline has **Base Effects** and a row for each tier (**Tier 0**, **Tier 1** and so on), with its effects under it. **Base Effects** are the ability's own on-use effects: a tier with no effects of its own uses them, and so does a release below the first tier. **Add Tier** adds one. Select a tier to set its **Threshold**: what it takes to reach it, in resource spent, time channelled, cast time or time toggled on, depending on the use style. A tier with no threshold is not reached.

## See also

- [Abilities & Effects overview](/basic/abilities-and-effects/)
