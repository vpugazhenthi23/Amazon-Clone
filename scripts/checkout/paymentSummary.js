 import {cart} from '../../data/cart.js';
 import {getProductValues} from '../../data/products.js';
 import {getDeliveryOption} from '../../data/deliveryOption.js';
 import {formatMoney} from '../utils/currency.js';

 export function rendorPaymentsSummary(){
    let productPrice = 0;
    let shippingPrice = 0;

    cart.forEach((cartItem) => {
       const product =  getProductValues(cartItem.productId);
       productPrice += product.priceCents * cartItem.quantity;

       const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
       shippingPrice += deliveryOption.price;
})
   const totalBeforeTax = productPrice + shippingPrice;
   const taxForShipping = totalBeforeTax * 0.1;
   const total = totalBeforeTax + taxForShipping ; 

   const paymentHTMLSummary = `
         <div class="payment-summary-row">
            <div>Items (${cart.length}):</div>
         <div class="payment-summary-money">
            $${formatMoney(productPrice)}
         </div>
         </div>

         <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$${formatMoney(shippingPrice)}</div>
         </div>

         <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${formatMoney(totalBeforeTax)}</div>
         </div>

         <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${formatMoney(totalBeforeTax)}</div>
         </div>

         <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${formatMoney(total)}</div>
         </div>

         <button class="place-order-button button-primary">
            Place your order
         </button>
      `
      document.querySelector('.js-product-summary')
         .innerHTML = paymentHTMLSummary;
 }