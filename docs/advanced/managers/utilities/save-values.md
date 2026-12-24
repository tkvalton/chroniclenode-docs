<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# SaveValues

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

Keeps values what they are through a save file.

## Description

A save is JSON, and JSON only has text, true and false, one kind of number, lists, and dictionaries with text as keys. Everything else changes on the way: a whole number comes back as a float, a number key as text, a Vector3 or a Color as text like "(1.0, 0.5, 0.2)". For data whose shape the code does not know (custom data of an effect, metadata of an entity, variables of an event), turn it around on both sides:

```gdscript
  save_data["meta_data"] = SaveValues.encode(meta_data)                  # in to_save_data
  meta_data = SaveValues.decode(save_data.get("meta_data", {}))          # in from_save_data
```

A value JSON keeps is written as it is. The others are written as a dictionary with one key that starts with "$" and says the type: 5                    &#123;"$int": "5"&#125; Vector3(1, 2, 3)     &#123;"$Vector3": [1.0, 2.0, 3.0]&#125; &#123;7: "a"&#125;             &#123;"$Dictionary": [[&#123;"$int": "7"&#125;, "a"]]&#125;

Old saves load: what has no such key comes back unchanged, so what an old save lost stays lost (a float that was a whole number, text that was a colour). Where the code knows what a value should be, read_int, read_color, read_vector3 and read_int_keys make it that again.

What is left out (an entry of a list or a dictionary is dropped, a value of its own becomes null): objects, callables, signals and RIDs. A reference to an entity is saved as its permanent id by the code that knows what it is for. Never put an instance id, ticks or a time of the clock into a save: they mean nothing in the next session. Save the time that is left. Data whose fields the code does know (a level, an item id) needs none of this: int() on load is enough.

A typed list or dictionary comes back without its type: use assign() to put it into a typed variable.

## Methods

| | |
|---|---|
| `Variant` | [encode](#method-encode)( `value: Variant` ) *static* |
| `Variant` | [decode](#method-decode)( `value: Variant` ) *static* |
| `Variant` | [encode_resource](#method-encode-resource)( `resource: Resource, depth: int = 0` ) *static* |
| `Resource` | [decode_resource](#method-decode-resource)( `saved: Variant` ) *static* |
| `bool` | [can_save](#method-can-save)( `value: Variant` ) *static* |
| `int` | [read_int](#method-read-int)( `value: Variant, fallback: int = 0` ) *static* |
| `Color` | [read_color](#method-read-color)( `value: Variant, fallback: Color = Color.WHITE` ) *static* |
| `Vector3` | [read_vector3](#method-read-vector3)( `value: Variant, fallback: Vector3 = Vector3.ZERO` ) *static* |
| `Dictionary` | [read_int_keys](#method-read-int-keys)( `value: Variant` ) *static* |

## Constants

- `String` **TAG** = `"$"` - What the key of an encoded value starts with
- `String` **RESOURCE_KEY** = `TAG + "Resource"` - The key of an encoded resource
- `int` **MAX_RESOURCE_DEPTH** = `8` - How deep resources in resources are saved

## Method descriptions

### Variant encode( value: Variant ) {#method-encode}

The value as something JSON keeps. The result shares nothing with the value (lists and dictionaries are copied).

### Variant decode( value: Variant ) {#method-decode}

The value that was encoded. Anything else (what an old save holds) comes back unchanged; lists and dictionaries are copied.

### Variant encode_resource( resource: Resource, depth: int = 0 ) {#method-encode-resource}

A resource as something JSON keeps. One of its own file is saved by its path; any other (one made inside an event, a scene or another resource) by its class and the properties it stores, the resources in them the same way. decode_resource makes it again. Its state while playing is not part of it (an interaction saves that itself: save_state). Resources nested deeper than MAX_RESOURCE_DEPTH are left out (a resource that holds itself)

### Resource decode_resource( saved: Variant ) {#method-decode-resource}

The resource encode_resource saved (null when it cannot be made: no such file or class, or a class that is not a resource). Only files and scripts of the project (res://) are loaded, and only resources are made: a save changed by hand makes nothing else

### bool can_save( value: Variant ) {#method-can-save}

Is it something a save can hold? False for what only lives in this session: an object, a callable, a signal, an RID.

### int read_int( value: Variant, fallback: int = 0 ) {#method-read-int}

A whole number: from a number (a save before SaveValues holds a float), from text, or from an encoded value.

### Color read_color( value: Variant, fallback: Color = Color.WHITE ) {#method-read-color}

A colour: an encoded one, the text an old save holds ("(1.0, 0.5, 0.2, 1.0)"), or a code or name ("#ff8800").

### Vector3 read_vector3( value: Variant, fallback: Vector3 = Vector3.ZERO ) {#method-read-vector3}

A position or a direction: an encoded one, or the text an old save holds ("(1.0, 2.0, 3.0)").

### Dictionary read_int_keys( value: Variant ) {#method-read-int-keys}

A dictionary with whole numbers as keys (an id, a value of an enum): an encoded one, or one of an old save, where the keys are text. The values are decoded.

