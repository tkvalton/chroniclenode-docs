<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# VendorDefinition

**Inherits:** [DatabaseResource](/advanced/data-and-database/database-classes/database-resource) < [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

VendorDefinition serves as a blueprint/template that multiple vendor instances can share Contains all the static configuration data for a vendor type

## Properties

| | | |
|---|---|---|
| `int` | [faction_id](#prop-faction-id) | `0` |
| `Array[ReputationPrice]` | [reputation_prices](#prop-reputation-prices) | `[]` |
| `bool` | [refuses_below](#prop-refuses-below) | `false` |
| `int` | [refuse_below_reputation](#prop-refuse-below-reputation) | `-1` |
| `Array[VendorItemStock]` | [stocked_items](#prop-stocked-items) | `[]` |
| `float` | [restock_interval_hours](#prop-restock-interval-hours) | `24.0` |
| `ChronoManager.TimeSource` | [restock_time_source](#prop-restock-time-source) | `ChronoManager.TimeSource.GAME` |
| `bool` | [buys_items](#prop-buys-items) | `true` |
| `float` | [buy_value_multiplier](#prop-buy-value-multiplier) | `0.5` |
| `float` | [sell_value_multiplier](#prop-sell-value-multiplier) | `1.0` |
| `int` | [preferred_currency_id](#prop-preferred-currency-id) | `0` |
| `Dictionary` | [starting_currency](#prop-starting-currency) | `{}` |
| `bool` | [can_repair](#prop-can-repair) | `true` |
| `float` | [repair_cost_multiplier](#prop-repair-cost-multiplier) | `1.0` |

## Methods

| | |
|---|---|
| `float` | [get_price_multiplier](#method-get-price-multiplier)( `system_hub: GameHost.SystemHub` ) |
| `bool` | [refuses](#method-refuses)( `system_hub: GameHost.SystemHub` ) |
| `bool` | [is_valid](#method-is-valid)() |
| `Array[Dictionary]` | [validate](#method-validate)() |
| `CurrencyDefinition` | [get_preferred_currency](#method-get-preferred-currency)() |
| `Array[CurrencyDefinition]` | [get_all_currencies](#method-get-all-currencies)() |
| `bool` | [has_currency](#method-has-currency)( `currency_def: CurrencyDefinition` ) |
| `int` | [get_currency_starting_amount](#method-get-currency-starting-amount)( `currency_def: CurrencyDefinition` ) |

## Property descriptions

### int faction_id = 0 {#prop-faction-id}

The faction of the vendor: the reputation of the player with it can change the prices and close the shop (the two settings below; 0 = it changes nothing)

### Array[ReputationPrice] reputation_prices = [] {#prop-reputation-prices}

Price multipliers by reputation with that faction: what the player pays for goods and repairs. What the vendor pays, and buying back, stay as they are

### bool refuses_below = false {#prop-refuses-below}

The vendor serves nobody whose reputation is below a limit

### int refuse_below_reputation = -1 {#prop-refuse-below-reputation}

The reputation under which the vendor refuses (when it refuses)

### Array[VendorItemStock] stocked_items = [] {#prop-stocked-items}

Items this vendor stocks (templates for runtime inventory)

### float restock_interval_hours = 24.0 {#prop-restock-interval-hours}

How often vendor restocks (in hours of the clock below, 0 = never restocks)

### ChronoManager.TimeSource restock_time_source = ChronoManager.TimeSource.GAME {#prop-restock-time-source}

The clock the restock counts on: the game world (default), the hours of play, or the real clock (UTC, it keeps counting while the game is closed)

### bool buys_items = true {#prop-buys-items}

Whether vendor buys items from players

### float buy_value_multiplier = 0.5 {#prop-buy-value-multiplier}

Value multiplier when buying from players (0.5 = pays 50% of item value)

### float sell_value_multiplier = 1.0 {#prop-sell-value-multiplier}

Base value multiplier for all items (affects selling prices)

### int preferred_currency_id = 0 {#prop-preferred-currency-id}

Currency vendor prefers for transactions (ID of preferred currency) Used for repairs and buying items from players

### Dictionary starting_currency =  {#prop-starting-currency}

Starting currency amounts for vendor [currency_id: int] = amount: int PreferredCurrency is always the first entry, additional currencies can be added

### bool can_repair = true {#prop-can-repair}

Whether this vendor repairs the worn equipment of the player (when the project uses durability)

### float repair_cost_multiplier = 1.0 {#prop-repair-cost-multiplier}

What this vendor charges for repairs compared with the standard price (0.5 = half, 2 = double)

## Method descriptions

### float get_price_multiplier( system_hub: GameHost.SystemHub ) {#method-get-price-multiplier}

What prices are multiplied by for the player, from their standing (the rule of the trainers: ReputationPrice)

### bool refuses( system_hub: GameHost.SystemHub ) {#method-refuses}

Does the vendor refuse to trade with the player?

### bool is_valid() {#method-is-valid}

Is it free of errors?

### Array[Dictionary] validate() {#method-validate}

Checks the settings. Gives the problems found (empty when it is fine).

### CurrencyDefinition get_preferred_currency() {#method-get-preferred-currency}

Get the preferred currency definition

### Array[CurrencyDefinition] get_all_currencies() {#method-get-all-currencies}

Get all currencies this vendor has in starting_currency

### bool has_currency( currency_def: CurrencyDefinition ) {#method-has-currency}

Check if vendor has a specific currency in their reserves

### int get_currency_starting_amount( currency_def: CurrencyDefinition ) {#method-get-currency-starting-amount}

Get starting amount for a currency

