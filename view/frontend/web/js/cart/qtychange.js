define([
    'jquery',
    'Magento_Checkout/js/action/get-totals',
    'Magento_Customer/js/customer-data',
    'Magento_Checkout/js/model/quote',
    'Magento_Checkout/js/model/cart/totals-processor/default',
    'Magento_Checkout/js/model/shipping-rate-registry'
], function ($, getTotalsAction, customerData, quote, totalsDefaultProvider, rateRegistry) {
    $(document).ready(function () {
        var timeoutIdReloadCart = null;
        var timeoutIdLabelCount = null;

        $(document).on('change', '.input-text.qty', function () {
            reloadCart();
        });

        $(document).on('click', '.qty .minus', function () {
            var index = $(this).data('id');
            var qtyInput = $('#cart-' + index + '-qty');
            var qty = parseInt(qtyInput.val());
            if (qty > 1) {
                qtyInput.val(qty - 1);
                reloadCart();
            }
        });

        $(document).on('click', '.qty .plus', function () {
            var index = $(this).data('id');
            var qtyInput = $('#cart-' + index + '-qty');
            var qty = parseInt(qtyInput.val());
            qtyInput.val(qty + 1);
            reloadCart();
        });

        const reloadCart = () => {
            clearTimeout(timeoutIdReloadCart);
            var form = $('form#form-validate');
            timeoutIdReloadCart = setTimeout(function () {
                $.ajax({
                    url: form.attr('action'),
                    data: form.serialize(),
                    showLoader: true,
                    success: function (res) {
                        var parsedResponse = $.parseHTML(res);
                        var result = $(parsedResponse).find("#form-validate");
                        var sections = ['cart'];

                        $("#form-validate").replaceWith(result);

                        /* Minicart reloading */
                        customerData.reload(sections, true);

                        /* Totals summary reloading */
                        var deferred = $.Deferred();
                        getTotalsAction([], deferred);
                        window.location.reload();
                    },
                    error: function (xhr, status, error) {
                        var err = eval("(" + xhr.responseText + ")");
                        console.log(err.Message);
                    }
                });
            }, 1000);

            clearTimeout(timeoutIdLabelCount);
            timeoutIdLabelCount = setTimeout(function () {
                // totalsDefaultProvider.estimateTotals(quote.shippingAddress());

                var address = quote.shippingAddress();
                address.trigger_reload = new Date().getTime();
                rateRegistry.set(address.getKey(), null);
                rateRegistry.set(address.getCacheKey(), null);
                quote.shippingAddress(address);

                $('.page-title').find('.summary-count').text('(' + $('.counter-number').text() + ')');
            }, 2500);
        }

    });
});
