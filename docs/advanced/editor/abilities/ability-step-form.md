<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# AbilityStepForm

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

The settings of the step of the list that is selected on the page of an ability (ActiveAbilityDefinition.steps): the fields of its kind, Only if and Otherwise. The effects of a step are rows of the outline.

## Variables

| | | |
|---|---|---|
| `Label` | [title_label](#var-title-label) |  |
| `OptionButton` | [condition_on_option](#var-condition-on-option) |  |
| `OptionButton` | [otherwise_option](#var-otherwise-option) |  |
| `OptionButton` | [go_to_option](#var-go-to-option) |  |
| `OptionButton` | [aim_option](#var-aim-option) |  |
| `OptionButton` | [from_step_option](#var-from-step-option) |  |

## Methods

| | |
|---|---|
| `void` | [show_step](#method-show-step)( `ability: AbilityDefinition, index: int` ) |

## Signals

### changed() {#signal-changed}

A setting was changed: the editor saves the ability

## Constants

- `Array[String]` **OWN_FIELDS** = `["conditions", "condition_on", "otherwise", "go_to_step", "effect_ids", "to",...` - (the fields of every step, drawn here and not by the form of the kind)
- `Array[String]` **AIMS** = `["The ability's target", "Myself", "What a step hit", "The place where a step...` - The choices of `to`, in the order of AbilityStep.Aim

## Variable descriptions

### Label title_label {#var-title-label}

*No description yet.*

### OptionButton condition_on_option {#var-condition-on-option}

*No description yet.*

### OptionButton otherwise_option {#var-otherwise-option}

*No description yet.*

### OptionButton go_to_option {#var-go-to-option}

*No description yet.*

### OptionButton aim_option {#var-aim-option}

*No description yet.*

### OptionButton from_step_option {#var-from-step-option}

*No description yet.*

## Method descriptions

### void show_step( ability: AbilityDefinition, index: int ) {#method-show-step}

Shows the step at a place. What is typed stays where it is while the step is the same

