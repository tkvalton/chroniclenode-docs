<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ProcEffect

**Inherits:** [CompositeEffect](/advanced/abilities-and-effects/effects-composite/composite-effect) < [Effect](/advanced/abilities-and-effects/effects-base/effect) < [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

**Inherited by:** [AbilityProcEffect](/advanced/abilities-and-effects/effects-procs/ability-proc-effect), [CombatProcEffect](/advanced/abilities-and-effects/effects-procs/combat-proc-effect), [CombatStateProcEffect](/advanced/abilities-and-effects/effects-procs/combat-state-proc-effect), [DeathProcEffect](/advanced/abilities-and-effects/effects-procs/death-proc-effect), [EffectEventProcEffect](/advanced/abilities-and-effects/effects-procs/effect-event-proc-effect), [HealthThresholdProcEffect](/advanced/abilities-and-effects/effects-procs/health-threshold-proc-effect), [ResourceThresholdProcEffect](/advanced/abilities-and-effects/effects-procs/resource-threshold-proc-effect), [StatusProcEffect](/advanced/abilities-and-effects/effects-procs/status-proc-effect)

Base class for all proc effects with shared RNG and consumption logic. The proc rolls its chance with its chance style (none = each roll on its own); the style's state (failures in a row) is kept per effect instance.

## Properties

| | | |
|---|---|---|
| `float` | [chance](#prop-chance) | `1.0` |
| `ChanceStyle` | [chance_style](#prop-chance-style) |  |
| `float` | [procedure_cooldown](#prop-procedure-cooldown) | `0.0` |
| `bool` | [consumed_on_proc](#prop-consumed-on-proc) | `false` |
| `int` | [stacks_consumed_on_proc](#prop-stacks-consumed-on-proc) | `0` |

## Methods

| | |
|---|---|
| `void` | [specific_effect_logic](#method-specific-effect-logic)( `effect_instance: EffectInstance` ) |
| `void` | [tick](#method-tick)( `_effect_instance: EffectInstance` ) |
| `float` | [get_current_chance](#method-get-current-chance)( `effect_instance: EffectInstance` ) |
| `Dictionary` | [get_spent](#method-get-spent)( `effect_instance: EffectInstance` ) |
| `void` | [set_spent](#method-set-spent)( `effect_instance: EffectInstance, spent: Dictionary` ) |
| `void` | [on_apply_finished](#method-on-apply-finished)( `effect_instance: EffectInstance` ) |
| `String` | [get_rng_mode_description](#method-get-rng-mode-description)() |
| `String` | [get_editor_description](#method-get-editor-description)() |

## Constants

- `String` **STATE_KEY** = `"chance_style_state"` - The key of the style's state in the effect instance's custom data

## Property descriptions

*Success Chance Settings*

### float chance = 1.0 {#prop-chance}

Base chance (25 % is stored as 0.25) for the proc to trigger when the event occurs

### ChanceStyle chance_style {#prop-chance-style}

How the chance is rolled: none = each roll on its own (Independent); a style or a preset smooths out luck (True PRD, Pity timer, Streak breaker ...)

*Cooldown &amp; Consumption*

### float procedure_cooldown = 0.0 {#prop-procedure-cooldown}

Cooldown in seconds before this proc can trigger again, 0 means no cooldown

### bool consumed_on_proc = false {#prop-consumed-on-proc}

Whether this effect is completely removed after successfully proccing

### int stacks_consumed_on_proc = 0 {#prop-stacks-consumed-on-proc}

Number of stacks consumed per proc, 0 means consume all stacks

## Method descriptions

### void specific_effect_logic( effect_instance: EffectInstance ) {#method-specific-effect-logic}

Child classes override this to set up their specific signal connections

### void tick( _effect_instance: EffectInstance ) {#method-tick}

A tick changes nothing: the proc listens already, and keeps the memory of its chance

### float get_current_chance( effect_instance: EffectInstance ) {#method-get-current-chance}

The chance of the next roll of an effect instance, 0 to 1 (accounts for the style's state)

### Dictionary get_spent( effect_instance: EffectInstance ) {#method-get-spent}

Worn gear that comes off keeps the cooldown of its proc (GearGifts)

### void set_spent( effect_instance: EffectInstance, spent: Dictionary ) {#method-set-spent}

The effect, just started, goes on with this used of it (`get_spent`) *(from [Effect](/advanced/abilities-and-effects/effects-base/effect))*

### void on_apply_finished( effect_instance: EffectInstance ) {#method-on-apply-finished}

Called when the effect ends: takes back what it did.

### String get_rng_mode_description() {#method-get-rng-mode-description}

The text of the chance style for tooltips ("" for none or Independent, " (Pity timer: ...)" for the others)

### String get_editor_description() {#method-get-editor-description}

A short text for the effect editor that says what the effect does.

