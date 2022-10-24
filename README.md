# Magento 2 Quantity Switch **by ecomhouse**

## Description

**Easly decrease/inscrease product quantity using -/+ buttons**


![methods][img1]

![methods][img2]
## Feature List

- easly decrease/increase products quantity from product page view and shopping cart view
- shopping cart refreshes automatically after changing product quantity

## How to install

#### **Add module manually**
1. Go to the app/code directory
2. Create new directories `EcomHouse/QuantitySwitch`
3. Unzip the module

**The entire path should look like this** `app/code/EcomHouse/QuantitySwitch`

4. Run commends

```
bin/magento setup:upgrade && bin/magento setup:static-content:deploy -f && bin/magento cache:clean
```

#### **Composer install**
1. Run commend

```
composer require ecomhouse/quantityswitch
```


### Other (config, dev tips)

##### **1. Lorem ipsum**


## Help & docs
`if exist`
- None

[img1]: files/ecomhouse_quantityswitch_1.png
[img2]: files/ecomhouse_quantityswitch_2.png
