define([
    'jquery'
], function ($) {
    $(document).ready(function () {
        var timeoutIdReloadCart = null;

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

            /*
             * Submit the cart form natively instead of mirroring it with an AJAX request.
             *
             * The previous implementation sent the form over $.ajax (which defaults to GET),
             * swapped the returned markup in, and called window.location.reload() immediately.
             * That reload raced the session write of the request that had just changed the
             * quantity, so the next page - and every customer-data section it fetched, the
             * native minicart included - was built from the previous cart. A plain submit lets
             * Magento update, redirect and repaint in the order it was designed for.
             */
            timeoutIdReloadCart = setTimeout(function () {
                $('form#form-validate').trigger('submit');
            }, 1000);
        }

    });
});
