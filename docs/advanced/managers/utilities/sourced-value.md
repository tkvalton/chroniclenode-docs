<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SourcedValue

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

One value of something (its faction, its gravity, a switch) that several sources change at the same time. Each source has its own part and the last one that came counts; when it goes, the one before it counts again, and with none left the value the thing had by itself. An effect that remembers "what was there" and puts it back gets this wrong as soon as two of them overlap.

## Description

```gdscript
target.faction = SourcedValue.give(target, &"faction", effect_instance, charmer.faction, target.faction)
target.faction = SourcedValue.take_back(target, &"faction", effect_instance, target.faction)
```

## Variables

| | | |
|---|---|---|
| `Variant` | [own](#var-own) | `null` |
| `Array[Array]` | [given](#var-given) | `[]` |

## Methods

| | |
|---|---|
| `Variant` | [give](#method-give)( `target: Object, key: StringName, source: Object, value: Variant, own_value: Variant` ) *static* |
| `Variant` | [take_back](#method-take-back)( `target: Object, key: StringName, source: Object, unchanged: Variant` ) *static* |
| `bool` | [is_given](#method-is-given)( `target: Object, key: StringName` ) *static* |
| `Variant` | [own_of](#method-own-of)( `target: Object, key: StringName, otherwise: Variant` ) *static* |
| `Variant` | [current](#method-current)() |

## Variable descriptions

### Variant own = null {#var-own}

The value the thing has by itself, under what the sources give

### Array[Array] given = [] {#var-given}

What the sources give, the last one that came at the end: [source, value]

## Method descriptions

### Variant give( target: Object, key: StringName, source: Object, value: Variant, own_value: Variant ) {#method-give}

`source` gives `target` a value for `key`. `own_value` is what the target has by itself: it is kept with the first source and not looked at after that. Returns the value that counts now. A source that gives already keeps its place and changes its value

### Variant take_back( target: Object, key: StringName, source: Object, unchanged: Variant ) {#method-take-back}

`source` gives nothing any more. Returns the value that counts now: of the last source left, or the target's own. `unchanged` is the answer when the source gave nothing

### bool is_given( target: Object, key: StringName ) {#method-is-given}

Does a source give the target a value for this key?

### Variant own_of( target: Object, key: StringName, otherwise: Variant ) {#method-own-of}

The value the target has by itself for this key (`otherwise` when no source gives one)

### Variant current() {#method-current}

The value that counts: the last one given, or the own one

