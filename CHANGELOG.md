# Changelog

All notable changes to this project will be documented in this file.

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