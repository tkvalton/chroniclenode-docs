# 3. Cast time and interrupts

::: info Status
Written from the editor's fields and the demo. Not yet checked step by step in the editor.
:::

In this tutorial you build **Frost Bolt**, a spell that takes three seconds to cast. You will see what happens when the caster moves, when the cast is interrupted, and how to let a caster move while casting.

**Time:** about 15 minutes.

**Before you start:** finish [tutorial 1](/basic/abilities-and-effects/tutorials/first-damage-attack). You know how to make an effect, an ability, and give it to a class.

## Part 1: the effect and the ability

1. In **Abilities & Effects > Effects**, click **New** above the list. Name the effect `Frost Bolt Hit`, choose the category **Damage & Healing** and the type **Damage**, and click **Accept**.
2. Under **Specific Properties**, set the **Base** of the **Amount** to `25`. Leave **Time strategy** on **Immediate**.
3. In **Abilities & Effects > Abilities**, click **New** above the list, name the ability `Frost Bolt`, leave **Ability Type** on **Active Ability**, and confirm. Then set, row by row of the outline:
   - the top row: **Description** `Hurls a bolt of frost. <Effect1>`;
   - **How it is used**: **Cooldown duration** `0`, and leave **On global cooldown** on;
   - **Who it hits**: **Strategy Type** **Enemy** and **Max Range** `20`.
4. Select the row **Effects on use**, click **Add Effect** and choose **Frost Bolt Hit**.

## Part 2: make it a cast

5. Select **How it is used**. Under **Strategies**, set **Strategy Type** to **Cast**. The settings of the Cast strategy appear:
   - **Cast Duration** `3` (the default is `2`, which is as long as the [global cooldown](/basic/keywords#global-cooldown), and step 9 needs a longer cast);
   - leave **Immobile During Cast** on, and **Interruptable Cast** on;
   - leave **Speed Source** on **Cast Speed**.

<Shot name="tutorial3-cast-settings" caption="The Cast strategy settings for Frost Bolt." />

6. Give Frost Bolt to your class (**Entities > Player Classes**, your class, **Abilities > Active Abilities > Add Ability**).

## Part 3: try it

7. Play and start a new game. **Frost Bolt** is on the action bar already, on the second row at **Shift+5**. To have it on another key, drag it from the spellbook (**P**) onto that slot. The ability that was there comes off the bar; you still have it in the spellbook.
8. Target a dummy and use Frost Bolt. The character stops and casts for three seconds. The bolt hits when the cast ends.
9. Use it again, and use another ability late in the cast, when the 2-second global cooldown is over. The first cast is **canceled**: nothing is spent and no [cooldown](/basic/keywords#cooldown) starts.

::: info Canceled is not the same as interrupted
When the *user* cancels (or the target is lost), the cost is **given back**. When an *effect* interrupts the cast (a stun, an interrupt effect), the cost is **kept** and the cooldown starts. See [Using an ability](/basic/abilities-and-effects/using-an-ability#canceling-and-interrupting).
:::

## Part 4: moving while casting

A caster who is rooted to the spot is easy to hit. You can let them move more slowly instead.

10. Back in **Frost Bolt**, under **How it is used**, switch **Immobile During Cast** **off**.
11. Set **Movement Speed While Casting** to `50 %`. The caster now walks at half speed while casting.
12. Try it: you can walk during the cast, at half speed.

## Part 5: a cast that is hard to interrupt

13. Set **Interrupt Shield Level** to `1`. The first interrupt that hits Frost Bolt while it is being cast is blocked, and the cast carries on. The second one stops it. An enemy with an interrupt, or an *Interrupt* effect of your own (see [Effect types](/basic/abilities-and-effects/effect-types)), lets you test it.
14. Set **Interruptable Cast** **off** to make the cast impossible to interrupt at all.

## What you learned

- The **use strategy** decides how an ability is carried out over time. **Cast** adds a cast time before the effects apply.
- **Immobile During Cast** and **Movement Speed While Casting** decide whether the caster can move.
- **Interruptable Cast** and **Interrupt Shield Level** decide how hard the cast is to stop.
- A canceled cast gives the cost back; an interrupted one does not.

## Next

More tutorials will build areas, projectiles, damage over time, critical hits, buffs and potions with shared cooldowns, and a bow.
