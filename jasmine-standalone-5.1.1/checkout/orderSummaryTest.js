import { rendorSummary } from "../../scripts/checkout/orderSummary.js";
import { loadCartStorage, cart } from '../../data/cart.js';

describe('test suite : rendorSummary', () => {
    const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6'
    const productId2 = '83d4ca15-0f35-48f5-b7a3-1ea210004f2e'

    beforeEach(() => {
        spyOn(localStorage, 'setItem');

        document.querySelector('.js-test-container').innerHTML = `
            <div class= "js-order"></div>
            <div class = "js-product-summary"></div>
            <div class="js-link"></div>
        `;
        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([{
                productId: productId1,
                quantity: 2,
                deliveryOptionId: '1',
            }, {
                productId: productId2,
                quantity: 1,
                deliveryOptionId: '2',
            }]);
        })
        loadCartStorage();

        rendorSummary();

       
    })
    it("displays the products in the cart", () => {
        expect(
            document.querySelectorAll('.js-cart-item-container').length
        ).toEqual(2)

        expect(
            document.querySelector(`.js-cart-quantity-${productId1}`).innerText
        ).toContain('Quantity: 2');

        expect(
            document.querySelector(`.js-cart-quantity-${productId2}`).innerText
        ).toContain('Quantity: 1');
    })

    it('removes product from the cart', () => {

        document.querySelector(`.js-delete-item-${productId1}`).click();

        expect(
            document.querySelectorAll('.js-cart-item-container').length
        ).toEqual(1);

        expect(
            document.querySelector(`.js-cart-item-container-${productId1}`)
        ).toEqual(null);

        expect(
            document.querySelector(`.js-cart-item-container-${productId2}`)
        ).toEqual(null);

        expect(cart.length).toEqual(1);
        expect(cart[0].productId).toEqual(productId2);
        
    })
})
afterEach(() => {
    document.querySelector('.js-test-container').innerHTML = '';
})