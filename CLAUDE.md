# CLAUDE.md

Guidance for Claude Code (or any AI assistant) working in this repository.

## Overview

`EcomHouse_QuantitySwitch` swaps the native quantity `<input type="number">` for +/− buttons on
the product page and in the cart. All wiring is declarative layout XML (`setTemplate` with
`ifconfig="ecomhouse_quantity_switch/general/enable"`) — no plugins override core quantity
logic, only the templates rendering it.

## Where it applies

- **PDP add-to-cart** (`catalog_product_view.xml`) — `product.info.addtocart` and
  `product.info.addtocart.additional` get `product/view/addtocart.phtml`.
- **Cart line items, every product type** (`checkout_cart_item_renderers.xml`) — one shared
  template (`cart/item/default.phtml`) is set on all six renderer blocks (default, simple,
  virtual, configurable, grouped, bundle, downloadable), each with `ViewModel\CartItem` injected
  for product/price lookups.
- **Cart "configure" popup** (`checkout_cart_configure.xml`) — `cart/item/configure/updatecart.phtml`.
- **Cart page global JS** (`checkout_cart_index.xml`) — a template-only block
  (`cart/js.phtml`) that loads `js/cart/qtychange.js`, wired via `ifconfig` like everything else.
- **Bundle option display** — `Block\Catalog\Product\View\Type\Bundle\Option\{Radio,Select}` are
  `<preference>`-registered overrides of the core bundle option blocks (`etc/di.xml`), not
  layout-only — needed because bundle option quantity selectors render through a different code
  path than the simple add-to-cart form.

Every override is gated by `ifconfig`, so disabling the module's config flag reverts every
surface to stock Magento rendering without needing to disable the module itself.

## Cart auto-refresh

`view/frontend/web/js/cart/qtychange.js` handles +/− clicks and manual quantity-field edits: it
debounces (1s) then re-submits the cart update form via AJAX, replaces `#form-validate` with the
response fragment, reloads the `cart` customer-data section, and forces a shipping-rate cache
bust (`rateRegistry.set(..., null)`) so delivery estimates recalculate. It also does a full
`window.location.reload()` after the AJAX success — a heavier reload than the AJAX partial
update would suggest, but that's existing, intentional-looking behavior; don't assume it's a bug
to "optimize away" without checking what depends on the full reload (e.g. third-party listeners
that only run on page load).

`view/frontend/web/js/minicart/qtychange.js` is a separate, minicart-scoped handler with its own
`qtyChange()` function — the two files don't share code, despite the similar name and purpose.

## Module dependencies

- `EcomHouse_Base` — required (admin config tab).
- `Magento_Checkout`, `Magento_Bundle`, `Magento_Catalog`, `Magento_ConfigurableProduct`,
  `Magento_Downloadable`, `Magento_GroupedProduct` — core, sequenced (one per product type the
  cart-renderer override covers).

## Dead code

`etc/adminhtml/menu.xml` is entirely commented out (a shelved admin menu entry under
`EcomHouseExtensions_Base::menu`) — inert, not currently wired to anything. Leave as-is unless
actually adding an admin page; it's not a bug, just an unused stub.

## Inline JavaScript must go through `$secureRenderer` (since 1.0.4)

Every template that emits JavaScript renders it with
`$secureRenderer->renderTag('script', [], $script, false)` rather than a literal `<script>` tag.
Magento's CSP module registers those scripts with the page policy (by hash), so they survive a
storefront running a restrictive `Content-Security-Policy`; a raw inline script is simply blocked
there, and it is a Marketplace review finding. The sandbox runs CSP in report-only mode with
`unsafe-inline`, so a regression here will **not** show up locally — keep the pattern when
touching `load.phtml`, `cart/js.phtml`, `qtyupdate.phtml`, `product/view/addtocart.phtml`,
`product/view/type/grouped.phtml` or `cart/item/configure/updatecart.phtml`.
