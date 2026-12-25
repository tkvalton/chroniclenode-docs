# 1. Your first ability: a damage attack

::: info Status
Written from the editor's fields and the demo. Not yet checked step by step in the editor.
:::

In this tutorial you build **Spark**, an ability that hits an enemy for 10 damage, and try it on a target dummy.

You will make two things, because that is how ChronicleNode works: an **effect** that does the damage, and an **ability** that decides when and how it is used. See the [overview](/basic/abilities-and-effects/) if you want the idea first.

**Time:** about 10 minutes.

**Before you start:** the [template project](/general/template) open in Godot, or a project with a world and a player class.

## Part 1: the effect

1. Click the **Database** tab at the top of Godot. In the category drop-down choose **Abilities & Effects**, then click the **Effects** tab.
2. Click **New** above the list (its tooltip reads *New effect*). The [effect type](/basic/abilities-and-effects/effect-types) dialog opens.
3. In **Effect Name** type `Spark Hit`. In **Effect Category** choose **Damage & Healing**, in the **Effect Type** list choose **Damage**, and click **Accept**. The new effect appears in the list and opens on the right, with `Spark Hit` as its **Display name**.

<Shot name="tutorial1-effect-type-dialog" caption="Creating the effect: name, category and type." />

4. Leave **Time strategy** on **Immediate**. A hit happens once and is over.
5. Open **Specific Properties**, find the **Amount** section and set **Base** to `10`.

<Shot name="tutorial1-damage-effect" caption="The finished Spark Hit effect." />

That is the whole effect. It is saved as soon as you change it.

## Part 2: the ability

6. Click the **Abilities** tab, then **New** above the list (*New ability*). The **Create New Ability** window opens.
7. In **Ability Name** type `Spark`. Leave **Start from** on **Empty ability** and **Ability Type** on **Active Ability**, an ability the player uses, and confirm. The new ability opens.

The ability is shown as an **outline**, with the settings of the selected row beside it.

8. With the top row (**Spark**) selected, type `Zaps an enemy. <Effect1>` in **Description**. The **Preview** underneath replaces `<Effect1>` with the description of the first effect you add in step 11, so the tooltip always shows the real number.
9. Select the row **How it is used**. Leave **On global cooldown** on and set **Cooldown duration** to `3`. Under **Strategies**, set **Strategy Type** to **Instant**.
10. Select the row **Who it hits**. Set **Strategy Type** to **Enemy** and **Max Range** to `10`.
11. Select the row **Effects on use** and click **Add Effect** above the outline. The effect catalog opens: find **Spark Hit** and choose it. It appears under the row. Select the top row again and check the **Preview**: it should now read something like "Zaps an enemy. Deals 10 damage."

<Shot name="tutorial1-ability" caption="The finished Spark ability." />

## Part 3: give it to a class and try it

An ability does nothing until an entity has it. Here you give it to the class you play.

12. Switch the category to **Entities** and click **Player Classes**. Select the class you play (the demo has one).
13. In the **Abilities** section, next to **Active Abilities**, click **Add Ability**. Choose **Spark**.

<Shot name="tutorial1-class-abilities" caption="Spark in the class's active abilities." />

14. Press **Play** (**F5**). From the main menu start a new game with that class.
15. Find a target dummy in the demo world. A new character has the active abilities of its class on the action bar already, so **Spark** is there: on the second row, at **Shift+3**. To have it on key **1**, press **P** to open the **spellbook** and drag **Spark** onto the first slot of the action bar. The ability that was there comes off the bar; you still have it in the spellbook.
16. **Left-click** the dummy to target it, then press **1**.

The dummy loses 10 health (it heals about 1 a second, so you may see 9), and the action bar slot starts its 3-second [cooldown](/basic/keywords#cooldown). Press **1** again straight away: nothing happens until the cooldown ends.

::: tip If nothing happens
Make sure the dummy is within 10 meters (the **Max Range** you set) and that you can see it. Out of range, the ability tells you instead of firing. If the ability is not in the spellbook, check step 13 and start a *new* game, because a running game keeps the abilities its character started with.
:::

## What you learned

- An **effect** does something (here, damage). An **ability** lists effects and decides *when and how* they happen: who it targets, how it is carried out, and how long before it can be used again.
- The **Description** can show the real numbers with `<Effect1>`, so you change a value in one place.
- An entity only has an ability once you add it, here through its class.

## Next

[2. A cost and a cooldown](/basic/abilities-and-effects/tutorials/cost-and-cooldown) gives Spark a price.
