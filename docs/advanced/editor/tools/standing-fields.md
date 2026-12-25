<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# StandingFields

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

The fields of whoever sells or teaches by standing (a VendorDefinition, a TrainerDefinition): the rows of the price table, and the limit below which they refuse. Both have the same settings (`reputation_prices`, `refuses_below`, `refuse_below_reputation`) and the same rule (ReputationPrice).

## Methods

| | |
|---|---|
| `void` | [add_price_rows](#method-add-price-rows)( `box: Container, rows: Array[ReputationPrice], changed: Callable, rebuild: Callable` ) *static* |
| `void` | [add_all](#method-add-all)( `box: Container, definition: Resource, refuse_label: String, refuse_tooltip: String, changed: Callable, rebuild: Callable` ) *static* |

## Method descriptions

### void add_price_rows( box: Container, rows: Array[ReputationPrice], changed: Callable, rebuild: Callable ) {#method-add-price-rows}

The rows of a price table, one line each. `changed` runs after every change, `rebuild` when a row is taken out

### void add_all( box: Container, definition: Resource, refuse_label: String, refuse_tooltip: String, changed: Callable, rebuild: Callable ) {#method-add-all}

All of it for a definition that has the three settings, in code. `refuse_label` and `refuse_tooltip` say what is refused

