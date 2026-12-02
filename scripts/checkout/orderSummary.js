//Name Export !
import { cart, removeCart, updateQuantity, updateDeliveryOption } from "../../data/cart.js";
import { products } from "../../data/products.js";
import { formatMoney } from "../utils/currency.js";
import { hello } from "https://unpkg.com/supersimpledev@1.0.1/hello.esm.js";
//Default Export !
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { deliveryOption } from "../../data/deliveryOption.js";

hello();
const todaysdate = dayjs();
const deliverDate = todaysdate.add(7, 'days');
const dateFormat = deliverDate.format('dddd, MMMM D');
console.log(dateFormat);

export function rendorSummary() {
    let productsResult = "";

    cart.forEach((cartItem) => {
        const productId = cartItem.productId;

        let matchingProduct;

        products.forEach((product) => {
            if (productId === product.id) {
                matchingProduct = product;
            }
        });

        let deliverPeriod;
        let deliverOption = cartItem.deliveryOptionId;
        deliveryOption.forEach((option) => {
            if (option.id === deliverOption) {
                deliverPeriod = option;
            }

        })
        const todaysDate = dayjs();
        const deliveryDate = todaysDate.add(deliverPeriod.deliveryDays, 'days'); 
        const dateFormat = deliveryDate.format('dddd, MMMM D');

        productsResult += `
        
        <div class="cart-item-container 
            js-cart-item-${matchingProduct.id}
        ">
            <div class="delivery-date">
                Delivery date: ${dateFormat}
            </div>

            <div class="cart-item-details-grid">
                <img class="product-image"
                src=${matchingProduct.image}>

                <div class="cart-item-details">
                <div class="product-name">
                    ${matchingProduct.name}
                </div>
                <div class="product-price">
                    $${formatMoney(matchingProduct.priceCents)}
                </div>
                <div class="product-quantity">
                    <span>
                    Quantity: <span class="quantity-label label-quantity-${matchingProduct.id}">${cartItem.quantity}</span>
                    </span>     
                    <span class="update-quantity-link link-primary js-update"
                    data-update-id = "${matchingProduct.id}">
                    Update
                    </span>
                    <span>
                        <input class="quantity-input ip-quantity-${matchingProduct.id}
                        data-input-id = "${matchingProduct.id}">
                        <span class="save-quantity-link link-primary" 
                            data-save-id="${matchingProduct.id}">
                        Save
                        </span>
                    </span>
                    <span class="delete-quantity-link link-primary js-delete"
                    data-property-id = "${matchingProduct.id}">
                    Delete
                    </span>
                </div>
                </div>

                <div class="delivery-options">
                <div class="delivery-options-title">
                    Choose a delivery option:
                </div>
            ${deliveryOptionHTML(matchingProduct, cartItem)}
                </div>
            </div>
        </div>
    `;
    });
    function deliveryOptionHTML(matchingProduct, cartItem) {
        let deliverHtml = '';
        deliveryOption.forEach((delivery) => {
            const todaysDate = dayjs();
            const deliveryDate = todaysDate.add(delivery.deliveryDays, 'days');
            const dateFormat = deliveryDate.format('dddd, MMMM D');
            const deliverPrice = delivery.price === 0
                ? 'FREE'
                : `$${formatMoney(delivery.price)} -`;

            const checkedItem = delivery.id === cartItem.deliveryOptionId;
            deliverHtml += `
            <div class="delivery-option js-delivery-option"
            data-product-id= "${matchingProduct.id}"
            data-delivery-option-id= "${delivery.id}">   
                        <input type="radio"
                        ${checkedItem ? 'checked' : ''}
                        class="delivery-option-input"
                        name="delivery-option-${matchingProduct.id}">
                        <div>
                        <div class="delivery-option-date">
                            ${dateFormat}
                        </div>
                        <div class="delivery-option-price">
                        ${deliverPrice}  Shipping
                        </div>
                        </div>
                    </div>
            `
        })
        return deliverHtml;
    }
    document.querySelector(".js-order").innerHTML = productsResult;

    document.querySelector(".js-link").innerHTML = `${cart.length} Items`;

    document.querySelectorAll(".js-delete").forEach((link) => {
        const productId = link.dataset.propertyId;
        const cartItem = document.querySelector(`.js-cart-item-${productId}`);
        cartItem.addEventListener('keydown', (event) => {
            if (event.key === 'Delete') {
                link.click();
                console.log(event.key);
            }
        })
        link.addEventListener("click", () => {
            removeCart(productId);
            cartItem.remove();
        });
    });

    document.querySelectorAll(".js-update").forEach((link) => {
        link.addEventListener("click", () => {
            const updateItem = link.dataset.updateId;
            document.querySelector(`.js-cart-item-${updateItem}`).classList.add("is-editing-quantity");
            const inputElement = document.querySelector(`.ip-quantity-${updateItem}`);
            inputElement.value = "";
        });
    });

    document.querySelectorAll(".save-quantity-link").forEach((item) => {
        const saveId = item.dataset.saveId;
        const inputElement = document.querySelector(`.ip-quantity-${saveId}`);

        inputElement.addEventListener('keydown', (event) => {
            if (event.key === "Enter") {
                item.click();
            }

        })

        item.addEventListener("click", () => {
            const saveId = item.dataset.saveId;
            const changeId = document.querySelector(`.js-cart-item-${saveId}`)
            changeId.classList.remove("is-editing-quantity");

            const inputElement = document.querySelector(`.ip-quantity-${saveId}`);
            let newInput = Number(inputElement.value);

            if (newInput > 0 && newInput <= 100) {
                const quantityLabel = document.querySelector(`.label-quantity-${saveId}`);
                quantityLabel.innerHTML = newInput;
            }

            else {
                alert(`You Reached the maximum quantuty = ${newInput} (Min.100)`);
                newInput = 0;
                const quantityLabel = document.querySelector(`.label-quantity-${saveId}`);
                quantityLabel.innerHTML = newInput;
                updateQuantity(saveId, newInput);
            }
            updateQuantity(saveId, newInput);
        });
    });
    document.querySelectorAll('.js-delivery-option')
        .forEach((element) => {
            element.addEventListener('click', () => {
                const productId = element.dataset.productId;
                const deliveryOptionId = element.dataset.deliveryOptionId;
                updateDeliveryOption(productId, deliveryOptionId);
                rendorSummary();
            })
        })
}
rendorSummary();
