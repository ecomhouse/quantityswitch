# How to Use and Configure

Quantity Switch has exactly one setting. Turning it on immediately swaps the quantity field for
+/− buttons everywhere the module touches — there's nothing else to configure.

## Enable the module

Go to `Stores > Configuration > EcomHouse Extensions > Product Quantity Switch > General`:

| Field | Value |
|---|---|
| **Enable module** | `Yes` |

Click **Save Config**, then clear cache:

```bash
bin/magento cache:flush
```

## What changes

- **Product page** — the quantity field next to Add to Cart becomes +/− buttons.
- **Cart** — every line item (simple, configurable, bundle, grouped, downloadable, virtual) gets
  the same +/− controls. Clicking either one immediately updates the cart totals — no
  **Update Cart** click needed.

Both surfaces are controlled by the single **Enable module** flag; there's no separate PDP/cart
toggle.

## Troubleshooting

### Buttons don't appear

1. Confirm **Enable module** is `Yes`.
2. `bin/magento module:status EcomHouse_QuantitySwitch` should report `Module is enabled`.
3. Clear cache and redeploy static content:

   ```bash
   bin/magento cache:flush
   bin/magento setup:static-content:deploy -f
   ```

### Buttons are visible but don't respond to clicks

Check the browser console (F12) for JavaScript errors. Common causes:

- A theme or another module overrides the Add to Cart form or minicart template and drops this
  module's markup/JS hooks.
- Static content wasn't redeployed after a theme change.

### Cart doesn't auto-refresh after changing quantity

Auto-refresh relies on Magento's customer-data section-reload mechanism and the cart update
form. Check:

- Whether the active theme overrides the `checkout.cart.item.renderers.*` templates or
  `view/frontend/web/js/cart/qtychange.js` itself.
- That the `config` and `block_html` caches are current: `bin/magento cache:clean config
  block_html`.
- In DevTools → Network, whether the cart-update AJAX call actually fires when a button is
  clicked.

### Conflicts with a custom theme

The module hooks into the native quantity `<input type="number" name="qty">` element. A theme
that replaces the quantity field with a fully custom component may need its own integration
adjustments — this module doesn't auto-detect non-standard quantity markup.

## FAQ

**Does this module store any data?**

No — only its own **Enable module** setting in `core_config_data`. No new database tables.

**Can I limit the minimum/maximum quantity?**

Not through this module — quantity limits (min/max sale qty, stock qty increments) are native
Magento product/stock settings; this module only changes how the quantity field is presented.

**Does it work with all product types?**

Yes — the cart-side override covers simple, configurable, bundle, grouped, downloadable and
virtual products. The PDP override applies to the add-to-cart form regardless of product type.

**Can the +/− buttons go below 1 or above available stock?**

The minus button stops at 1 client-side. The plus button doesn't cap itself, but every click
re-submits the cart update — so going past available stock still hits Magento's normal
salable-quantity validation on that AJAX round-trip, the same as typing a number directly into
the field.
