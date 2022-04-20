<?php

namespace EcomHouse\QuantitySwitch\Plugin\Cart;

use EcomHouse\QuantitySwitch\Helper\Data;

class AbstractCart
{
    /**
     * @var Data
     */
    protected $helper;

    /**
     * AbstractCart constructor.
     * @param Data $helper
     */
    public function __construct(Data $helper)
    {
        $this->helper = $helper;
    }

    /**
     * @param \Magento\Checkout\Block\Cart\AbstractCart $subject
     * @param $result
     * @return mixed
     */
    public function afterGetItemRenderer(\Magento\Checkout\Block\Cart\AbstractCart $subject, $result)
    {
        if ($this->helper->isEnabled()) {
            $result->setTemplate('EcomHouse_QuantitySwitch::cart/item/default.phtml');
        }
        return $result;
    }

}
