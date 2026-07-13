# EcomHouse QuantitySwitch

`ecomhouse/quantityswitch` replaces Magento's default quantity text field with **+/− buttons**,
on both the product page and the cart. Changing quantity in the cart auto-refreshes the cart
totals — no manual "Update Cart" click needed.

## Requirements

| Requirement | Version |
|---|---|
| Magento Open Source | `2.4.x` |
| PHP | `>= 7.4` |
| `ecomhouse/base` | `^1.0` |

## Installation

### Composer

```bash
composer require ecomhouse/quantityswitch
bin/magento module:enable EcomHouse_QuantitySwitch
bin/magento setup:upgrade
bin/magento setup:di:compile
bin/magento setup:static-content:deploy -f
bin/magento cache:flush
```

### Manual

```bash
cd app/code
mkdir -p EcomHouse/QuantitySwitch
# Extract module files into the directory created above
bin/magento module:enable EcomHouse_QuantitySwitch
bin/magento setup:upgrade
bin/magento cache:flush
```

### Verify

```bash
bin/magento module:status EcomHouse_QuantitySwitch
```

Expected: `Module is enabled`.

## Configuration

Path: `Stores > Configuration > EcomHouse Extensions > Product Quantity Switch > General`

| Field | Type | Description |
|---|---|---|
| **Enable module** | Yes/No | Master switch for the +/- buttons store-wide. |

See [docs/how-to-use.md](docs/how-to-use.md) for the customer-facing walkthrough and
troubleshooting. Polish version: [docs/jak-uzywac.md](docs/jak-uzywac.md).

## Uninstalling

```bash
bin/magento module:disable EcomHouse_QuantitySwitch
composer remove ecomhouse/quantityswitch
bin/magento setup:upgrade
bin/magento cache:flush
bin/magento setup:static-content:deploy -f
```

The module stores no data of its own beyond its `core_config_data` setting — uninstalling
leaves no other trace in the database.

## Support

- **Email:** opensource@ecom.house
- **Website:** https://ecom.house/
- **Changelog:** [CHANGELOG.md](CHANGELOG.md)
- **License:** OSL-3.0
