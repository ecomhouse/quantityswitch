<?php

declare(strict_types=1);

namespace EcomHouse\QuantitySwitch\ViewModel;

use Magento\Catalog\Api\Data\ProductInterface;
use Magento\Catalog\Api\ProductRepositoryInterface;
use Magento\Catalog\Model\Product;
use Magento\Framework\Pricing\PriceCurrencyInterface;
use Magento\Framework\View\Element\Block\ArgumentInterface;
use Magento\Msrp\Helper\Data as MsrpHelper;

class CartItem implements ArgumentInterface
{
    public function __construct(
        private readonly ProductRepositoryInterface $productRepository,
        private readonly PriceCurrencyInterface $priceCurrency,
        private readonly MsrpHelper $msrpHelper,
    ) {
    }

    /**
     * Reload the product so cart items expose full price data.
     */
    public function getProductById(int $productId): ProductInterface
    {
        return $this->productRepository->getById($productId);
    }

    public function convertAndFormat(float $amount): string
    {
        return $this->priceCurrency->convertAndFormat($amount);
    }

    /**
     * Whether the MSRP "price before order confirmation" notice applies to the product.
     */
    public function canApplyMsrp(Product $product): bool
    {
        return $this->msrpHelper->isShowBeforeOrderConfirm($product)
            && $this->msrpHelper->isMinimalPriceLessMsrp($product);
    }
}
