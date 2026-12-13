<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# FloatParameterPopup

**Inherits:** [ParameterPopupBase](/advanced/editor/dialogs/parameter-popup-base) < `ConfirmationDialog`

Popup for editing float parameters. The property's range hint gives the least, the most and the step (a 0-1 chance gets the one chance step, 0.001), so 0.25 stays 0.25 and 0.5 % can be typed; without a hint: -999999 to 999999 on 0.1 steps (0.01 for value_per_point)

## Variables

| | | |
|---|---|---|
| `SpinBox` | [spin_box](#var-spin-box) |  |
| `Dictionary` | [property_info](#var-property-info) | `{}` |

## Methods

| | |
|---|---|
| `void` | [create_content](#method-create-content)( `parent` ) |
| `void` | [get_value](#method-get-value)() |

## Variable descriptions

### SpinBox spin_box {#var-spin-box}

*No description yet.*

### Dictionary property_info =  {#var-property-info}

The property info of the parameter (&#123;"hint", "hint_string", "name", "type"&#125;); &#123;&#125; = no range hint

## Method descriptions

### void create_content( parent ) {#method-create-content}

*Overrides this function of [ParameterPopupBase](/advanced/editor/dialogs/parameter-popup-base).*

### void get_value() {#method-get-value}

*Overrides this function of [ParameterPopupBase](/advanced/editor/dialogs/parameter-popup-base).*

