const CART_KEY = "jemraCart";

let cart =
    JSON.parse(
        localStorage.getItem(CART_KEY)
    ) || [];

let orderType = "delivery";


// ======================================
// JEMRA SETTINGS
// ======================================
//
// When the client gives you the real
// WhatsApp number, change ONLY this.
//
// Example:
// 2348012345678
//
// Do NOT include + or spaces.
//

const JEMRA_WHATSAPP =
    "2348000000000";


// ======================================
// DELIVERY FEE
// ======================================
//
// Temporary placeholder.
//
// Later we can make delivery fees
// depend on location.
//

const DELIVERY_FEE = 2000;



function formatMoney(amount) {

    return "₦" +
        Number(amount).toLocaleString(
            "en-NG"
        );

}



function calculateSubtotal() {

    return cart.reduce(
        (total, item) =>
            total +
            item.price * item.quantity,
        0
    );

}



function calculateTotal() {

    const subtotal =
        calculateSubtotal();

    const delivery =
        orderType === "delivery"
            ? DELIVERY_FEE
            : 0;

    return subtotal + delivery;

}



function renderSummary() {

    const container =
        document.getElementById(
            "summaryItems"
        );

    if (!container) return;


    container.innerHTML = "";


    cart.forEach(item => {

        const row =
            document.createElement(
                "div"
            );

        row.className =
            "summary-item";


        row.innerHTML = `

            <div>

                <h4>
                    ${item.name}
                </h4>

                <p>
                    ${item.quantity}
                    ×
                    ${formatMoney(item.price)}
                </p>

            </div>

            <strong>
                ${formatMoney(
                    item.price *
                    item.quantity
                )}
            </strong>

        `;


        container.appendChild(row);

    });


    const subtotal =
        calculateSubtotal();


    const delivery =
        orderType === "delivery"
            ? DELIVERY_FEE
            : 0;


    document.getElementById(
        "summarySubtotal"
    ).textContent =
        formatMoney(subtotal);


    document.getElementById(
        "deliveryFee"
    ).textContent =
        delivery === 0
            ? "₦0"
            : formatMoney(delivery);


    document.getElementById(
        "summaryTotal"
    ).textContent =
        formatMoney(
            subtotal + delivery
        );

}



function setupOrderType() {

    const buttons =
        document.querySelectorAll(
            ".order-type-btn"
        );


    buttons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                buttons.forEach(btn =>
                    btn.classList.remove(
                        "active"
                    )
                );


                button.classList.add(
                    "active"
                );


                orderType =
                    button.dataset.type;


                const delivery =
                    document.getElementById(
                        "deliveryFields"
                    );

                const pickup =
                    document.getElementById(
                        "pickupFields"
                    );


                if (
                    orderType ===
                    "delivery"
                ) {

                    delivery.style.display =
                        "block";

                    pickup.style.display =
                        "none";

                    document.getElementById(
                        "deliveryAddress"
                    ).required = true;

                } else {

                    delivery.style.display =
                        "none";

                    pickup.style.display =
                        "block";

                    document.getElementById(
                        "deliveryAddress"
                    ).required = false;

                }


                renderSummary();

            }
        );

    });

}



function generateOrderNumber() {

    const random =
        Math.floor(
            1000 +
            Math.random() * 9000
        );

    return "JEM-" + random;

}



function buildWhatsAppMessage() {

    const name =
        document.getElementById(
            "customerName"
        ).value.trim();


    const phone =
        document.getElementById(
            "customerPhone"
        ).value.trim();


    const address =
        document.getElementById(
            "deliveryAddress"
        )?.value.trim() || "";


    const landmark =
        document.getElementById(
            "landmark"
        )?.value.trim() || "";


    const pickupTime =
        document.getElementById(
            "pickupTime"
        )?.value || "";


    const notes =
        document.getElementById(
            "notes"
        ).value.trim();


    const orderNumber =
        generateOrderNumber();


    const subtotal =
        calculateSubtotal();


    const delivery =
        orderType === "delivery"
            ? DELIVERY_FEE
            : 0;


    const total =
        subtotal + delivery;


    let message = "";


    message +=
        `*JEMRA NEW ORDER*%0A%0A`;


    message +=
        `*Order:* ${orderNumber}%0A`;


    message +=
        `*Customer:* ${encodeURIComponent(name)}%0A`;


    message +=
        `*Phone:* ${encodeURIComponent(phone)}%0A`;


    message +=
        `*Order Type:* ${orderType.toUpperCase()}%0A%0A`;


    if (orderType === "delivery") {

        message +=
            `*Delivery Address:* ${encodeURIComponent(address)}%0A`;

        if (landmark) {

            message +=
                `*Landmark:* ${encodeURIComponent(landmark)}%0A`;

        }

        message += `%0A`;

    }


    if (orderType === "pickup") {

        message +=
            `*Pickup Time:* ${encodeURIComponent(pickupTime || "ASAP")}%0A%0A`;

    }


    message +=
        `*ORDER ITEMS*%0A`;


    cart.forEach(item => {

        const lineTotal =
            item.price *
            item.quantity;


        message +=
            `• ${item.quantity} × ${encodeURIComponent(item.name)} — ${formatMoney(lineTotal)}%0A`;

    });


    message += `%0A`;


    message +=
        `*Subtotal:* ${formatMoney(subtotal)}%0A`;


    message +=
        `*Delivery:* ${formatMoney(delivery)}%0A`;


    message +=
        `*TOTAL:* ${formatMoney(total)}%0A`;


    if (notes) {

        message += `%0A`;

        message +=
            `*Special Instructions:*%0A`;

        message +=
            `${encodeURIComponent(notes)}%0A`;

    }


    return {
        orderNumber,
        message
    };

}



function setupCheckout() {

    const form =
        document.getElementById(
            "checkoutForm"
        );


    form.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            if (cart.length === 0) {

                alert(
                    "Your cart is empty."
                );

                return;

            }


            const result =
                buildWhatsAppMessage();


            localStorage.setItem(
                "jemraLastOrder",
                result.orderNumber
            );


            // Clear cart after order creation

            localStorage.removeItem(
                CART_KEY
            );


            const whatsappURL =
                `https://wa.me/${JEMRA_WHATSAPP}?text=${result.message}`;


            window.open(
                whatsappURL,
                "_blank"
            );


            // Send customer to confirmation page

            setTimeout(() => {

                window.location.href =
                    "success.html";

            }, 700);

        }
    );

}



function initializeCheckout() {

    if (cart.length === 0) {

        document.getElementById(
            "checkoutLayout"
        ).style.display =
            "none";


        document.getElementById(
            "emptyCart"
        ).style.display =
            "block";


        return;

    }


    renderSummary();

    setupOrderType();

    setupCheckout();

}



initializeCheckout();