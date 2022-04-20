<?php

namespace EcomHouse\QuantitySwitch\Helper;

use Magento\Framework\App\Helper\AbstractHelper;

class Data extends AbstractHelper
{
    /**
     * @return bool
     */
    public function isEnabled(): bool
    {
        return (bool)$this->scopeConfig->getValue('ecomhouse_quantity_switch/general/enable');
    }

}
