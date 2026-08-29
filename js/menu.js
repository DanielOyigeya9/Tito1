const CART_KEY = "jemraCart";

let cart =
    JSON.parse(localStorage.getItem(CART_KEY)) || [];



function saveCart() {

    localStorage.setItem(
        CART_KEY,
        JSON.stringify(cart)
    );

}



function addToCart(name, price) {

    const existing =
        cart.find(item => item.name === name);


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            name: name,

            price: Number(price),

            quantity: 1

        });

    }


    saveCart();

    updateCartUI();

    showAddedMessage(name);

}



function showAddedMessage(name) {

    const message =
        document.createElement("div");

    message.className =
        "cart-toast";

    message.innerHTML = `
        <i class="fas fa-check-circle"></i>
        ${name} added to your cart
    `;

    document.body.appendChild(message);


    setTimeout(() => {

        message.classList.add("show");

    }, 10);


    setTimeout(() => {

        message.classList.remove("show");

        setTimeout(() => message.remove(), 300);

    }, 2200);

}



function updateCartUI() {

    const totalItems =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    const totalPrice =
        cart.reduce(
            (total, item) =>
                total + item.price * item.quantity,
            0
        );


    const count =
        document.getElementById(
            "headerCartCount"
        );

    if (count) {
        count.textContent =
            totalItems;
    }


    const items =
        document.getElementById(
            "cartItems"
        );

    if (items) {
        items.textContent =
            totalItems;
    }


    const total =
        document.getElementById(
            "cartTotal"
        );

    if (total) {

        total.textContent =
            formatMoney(totalPrice);

    }


    const cartBar =
        document.getElementById(
            "cartBar"
        );

    if (cartBar) {

        cartBar.style.display =
            totalItems > 0
                ? "flex"
                : "none";

    }

}



function formatMoney(amount) {

    return "₦" +
        Number(amount).toLocaleString(
            "en-NG"
        );

}



function setupButtons() {

    document
        .querySelectorAll(".add-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const name =
                        button.dataset.name;

                    const price =
                        Number(
                            button.dataset.price
                        );

                    addToCart(
                        name,
                        price
                    );

                }
            );

        });

}



function setupCategories() {

    const buttons =
        document.querySelectorAll(
            ".category-btn"
        );

    const items =
        document.querySelectorAll(
            ".menu-item"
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


                const category =
                    button.dataset.category;


                items.forEach(item => {

                    const matches =
                        category === "all" ||
                        item.dataset.category === category;


                    item.style.display =
                        matches
                            ? ""
                            : "none";

                });


                checkResults();

            }
        );

    });

}



function setupSearch() {

    const search =
        document.getElementById(
            "menuSearch"
        );

    if (!search) return;


    search.addEventListener(
        "input",
        () => {

            const query =
                search.value
                    .toLowerCase()
                    .trim();


            const activeCategory =
                document
                    .querySelector(
                        ".category-btn.active"
                    )
                    ?.dataset.category ||
                "all";


            document
                .querySelectorAll(
                    ".menu-item"
                )
                .forEach(item => {

                    const name =
                        item.dataset.name
                            .toLowerCase();

                    const category =
                        item.dataset.category;


                    const matchesSearch =
                        name.includes(query);

                    const matchesCategory =
                        activeCategory === "all" ||
                        category === activeCategory;


                    item.style.display =
                        matchesSearch &&
                        matchesCategory
                            ? ""
                            : "none";

                });


            checkResults();

        }
    );

}



function checkResults() {

    const visible =
        [...document.querySelectorAll(
            ".menu-item"
        )]
        .some(
            item =>
                item.style.display !== "none"
        );


    const noResults =
        document.getElementById(
            "noResults"
        );

    if (noResults) {

        noResults.style.display =
            visible
                ? "none"
                : "block";

    }

}



function setupMobileMenu() {

    const button =
        document.getElementById(
            "mobileMenuBtn"
        );

    const nav =
        document.getElementById(
            "navLinks"
        );


    if (!button || !nav) return;


    button.addEventListener(
        "click",
        () => {

            nav.classList.toggle(
                "mobile-open"
            );

            const icon =
                button.querySelector(
                    "i"
                );

            icon.classList.toggle(
                "fa-bars"
            );

            icon.classList.toggle(
                "fa-xmark"
            );

        }
    );

}



setupButtons();

setupCategories();

setupSearch();

setupMobileMenu();

updateCartUI();
