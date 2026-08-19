# Changelog

All notable changes to this project will be documented in this file.

## [1.0.4] - 2026-08-19

### Fixed

- Cart quantity changes left every customer-data section - the native minicart counter included -
  showing the previous cart until an unrelated action refreshed them. The handler mirrored the
  cart form over `$.ajax` (which defaults to **GET**), swapped the returned markup in, fired
  `customerData.reload(['cart'], true)` plus `getTotals()`, and then called
  `window.location.reload()` immediately. That reload raced the session write of the request that
  had just changed the quantity, so the next page and its sections were built from the pre-update
  quote. Replaced with a native `form#form-validate` submit, keeping the existing 1s debounce, so
  Magento updates, redirects and repaints in the order it was designed for.

### Security

- Every executable inline `<script>` in the module's templates now renders through Magento's
  `SecureHtmlRenderer` (`$secureRenderer->renderTag('script', ...)`), which registers the script
  with the CSP policy. Raw inline scripts are blocked outright on any storefront running a
  restrictive Content-Security-Policy, and they are a Marketplace review finding. Affects
  `load.phtml`, `cart/js.phtml`, `qtyupdate.phtml`, `product/view/addtocart.phtml`,
  `product/view/type/grouped.phtml` and `cart/item/configure/updatecart.phtml`.
- `product/view/addtocart.phtml`: replaced the five remaining `@escapeNotVerified` annotations
  (removed from Magento in 2.3) with explicit `$escaper` calls.

### Changed

- `registration.php`: dropped the `@author`/`@copyright` file header, per the house PHP style.
- `composer.json`: `php` constraint raised from `>=7.4` to `>=8.2` (Magento 2.4.8 requires PHP
  8.3+), and the missing `extra.magento.module` entry added.

### Removed

- Commented-out dead code in `cart/js.phtml`, and the now-unused `get-totals`, `customer-data`,
  `quote`, `totals-processor` and `shipping-rate-registry` JS dependencies.

## [1.0.3] - 2026-08-05

### Fixed
- Cart page's +/− controls no longer duplicate on Swissup Breeze storefronts when `ecomhouse/breezequantityswitch` is also installed. `checkout_cart_index.xml` and `checkout_cart_item_renderers.xml` apply globally (no theme scoping), so Breeze rendered both this module's own server-side `cart/item/default.phtml` markup (with its Luma-targeted `js/cart/qtychange.js`, which also does a jarring full-page `window.location.reload()` after every update) *and* the companion module's own AJAX-based controls side by side.
- Added `view/frontend/layout/breeze_checkout_cart_index.xml`, using Swissup Breeze's own `breeze_<handle>` layout-merge convention (every top-level handle gets a `breeze_`-prefixed variant merged in after the original): removes this module's `cart.auto.update.qty` block and reverts all 7 `checkout.cart.item.renderers.*` blocks back to Magento core's own `Magento_Checkout::cart/item/default.phtml`, leaving Breeze to `ecomhouse/breezequantityswitch`'s own implementation while Luma is unaffected.

## [1.0.2] - 2026-07-13

### Fixed
- Replaced an `eval()` call on the cart-update AJAX error response in `js/cart/qtychange.js` with `JSON.parse()`, and dropped a leftover `console.log` — `eval` on a server response is an unnecessary code-execution risk for what was just a debug log.

### Changed
- License changed from LGPL-3.0-only to OSL-3.0, aligning with the house license standard used by every other `ecomhouse/*` module; added the canonical `LICENSE` file (previously missing).
- Full README/CLAUDE.md/docs rewrite migrated in-repo from the `entirius-magento-docs` satellite site (which described an unreleased "2.0.0" that was never actually tagged or built): install/config/troubleshooting docs (`docs/how-to-use.md`, `docs/jak-uzywac.md`) now ship with the module instead of living only on the docs site.

## [1.0.1] - 2026-06-30

### Added
- `etc/config.xml` with `ecomhouse_quantity_switch/general/enable=1` default, so the +/− controls appear on configurable PDP and in the cart without manually setting the flag in admin.

### Fixed
- Cart page no longer crashes (HTTP 500) on products whose attribute set has no `brand` attribute. The `brand` block was a leak of client-side customization into the module and has been removed entirely.

### Changed
- Cart item template is now applied declaratively via `checkout_cart_item_renderers.xml` (`setTemplate` + `ifconfig` per renderer: default, simple, virtual, configurable, grouped, bundle, downloadable) instead of the imperative `Plugin\Cart\AbstractCart::afterGetItemRenderer()`.
- `cart/item/default.phtml` resolves product and currency dependencies through the new `ViewModel\CartItem` instead of `ObjectManager::getInstance()`.

### Removed
- `Plugin\Cart\AbstractCart` and its `etc/di.xml` plugin entry, replaced by the layout declaration above.
- `Helper\Data`, whose only consumer was the removed plugin.

## [1.0.0] - 2022-04-20
- Initial