
/* =========================================
   URBAN BURGER — ADAM.DEV
   VERSION 1.1
========================================= */

/* 1. PRODUCTS DATABASE */

const products = [

    {
        id: 1,
        name: "Classic Smash",
        category: "Burgers",
        price: 890,
        desc: "Carne, cheddar, pepinillos y salsa Urban.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=85",
        fallback: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg"
    },

    {
        id: 2,
        name: "Double Trouble",
        category: "Burgers",
        price: 1190,
        desc: "Doble carne, doble cheddar y cebolla.",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop&q=85",
        fallback: "https://images.pexels.com/photos/1251198/pexels-photo-1251198.jpeg"
    },

    {
        id: 3,
        name: "Urban BBQ",
        category: "Burgers",
        price: 1090,
        desc: "Carne, cheddar, cebolla crujiente y salsa BBQ.",
        image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=800&auto=format&fit=crop&q=85",
        fallback: "https://images.pexels.com/photos/1199957/pexels-photo-1199957.jpeg"
    },

    {
        id: 4,
        name: "Smash Combo",
        category: "Combos",
        price: 1490,
        desc: "Classic Smash, patatas y bebida.",
        image: "https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg?auto=compress&cs=tinysrgb&w=800",
        fallback: "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg"
    },

    {
        id: 5,
        name: "Street Fries",
        category: "Extras",
        price: 390,
        desc: "Patatas fritas crujientes.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&auto=format&fit=crop&q=85",
        fallback: "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg"
    },

    {
        id: 6,
        name: "Refresco",
        category: "Bebidas",
        price: 250,
        desc: "Refresco frío y refrescante.",
        image: "https://images.pexels.com/photos/2983100/pexels-photo-2983100.jpeg?auto=compress&cs=tinysrgb&w=800",
        fallback: "https://images.pexels.com/photos/2775860/pexels-photo-2775860.jpeg"
    }

];


/* 2. CONFIGURATION */

const DEMO_MODE = true;

const restaurantNumber = "";

const $ = id => document.getElementById(id);

const money = cents => new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR"
}).format(cents / 100);

let cart = {};

let category = "Todo";

let timer;


/* 3. LOAD SAVED CART */

try {

    const saved = JSON.parse(
        localStorage.getItem("urban-cart") || "{}"
    );

    products.forEach(product => {

        const quantity = saved?.[product.id];

        if (
            Number.isInteger(quantity) &&
            quantity > 0
        ) {

            cart[product.id] = Math.min(quantity, 99);

        }

    });

} catch {

    cart = {};

}


/* 4. SAVE CART */

function saveCart() {

    try {

        localStorage.setItem(
            "urban-cart",
            JSON.stringify(cart)
        );

    } catch (error) {

        console.warn("LocalStorage unavailable");

    }

}


/* 5. NOTIFICATION */

function notify(text) {

    const toast = $("toast");

    toast.textContent = text;

    toast.classList.add("visible");

    clearTimeout(timer);

    timer = setTimeout(() => {

        toast.classList.remove("visible");

    }, 1800);

}


/* 6. IMAGE FALLBACK SYSTEM */

function createPlaceholder(name) {

    const safeName = name.replace(
        /[&<>"']/g,
        character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&apos;"
        })[character]
    );

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg"
             width="800"
             height="500"
             viewBox="0 0 800 500">

            <rect width="800"
                  height="500"
                  fill="#242424"/>

            <text x="400"
                  y="220"
                  fill="#ffd000"
                  font-size="46"
                  font-family="Arial"
                  font-weight="bold"
                  text-anchor="middle">
                URBAN BURGER
            </text>

            <text x="400"
                  y="285"
                  fill="#ffffff"
                  font-size="26"
                  font-family="Arial"
                  text-anchor="middle">
                ${safeName}
            </text>

        </svg>
    `;

    return "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(svg);

}


function setupImageFallback(img) {

    function handleError() {

        const fallback = img.dataset.fallback;

        if (
            fallback &&
            img.dataset.fallbackUsed !== "true"
        ) {

            img.dataset.fallbackUsed = "true";

            img.src = fallback;

        } else {

            img.removeEventListener(
                "error",
                handleError
            );

            img.src = createPlaceholder(
                img.alt || "Urban Burger"
            );

        }

    }

    img.addEventListener("error", handleError);

    if (img.complete && img.naturalWidth === 0) {

        handleError();

    }

}


/* 7. RENDER MENU */

function renderMenu() {

    const categories = [

        "Todo",
        "Burgers",
        "Combos",
        "Extras",
        "Bebidas"

    ];

    $("filters").innerHTML = categories.map(item => `

        <button
            type="button"
            data-category="${item}"
            class="${item === category ? "active" : ""}"
            aria-pressed="${item === category}">

            ${item}

        </button>

    `).join("");


    const filteredProducts = products.filter(product =>

        category === "Todo" ||
        product.category === category

    );


    $("products").innerHTML = filteredProducts.map(product => `

        <article class="product">

            <img
                src="${product.image}"
                data-fallback="${product.fallback}"
                alt="${product.name}"
                loading="lazy">

            <div class="product-body">

                <h3>${product.name}</h3>

                <p>${product.desc}</p>

                <div class="product-bottom">

                    <span class="price">

                        ${money(product.price)}

                    </span>

                    <button
                        type="button"
                        class="yellow"
                        data-add="${product.id}"
                        aria-label="Añadir ${product.name}">

                        + Añadir

                    </button>

                </div>

            </div>

        </article>

    `).join("");


    $("products")
        .querySelectorAll("img")
        .forEach(setupImageFallback);

}


/* 8. CHANGE QUANTITY */

function changeQuantity(id, delta) {

    const product = products.find(
        item => item.id === id
    );

    if (!product) return false;

    const oldQuantity = cart[id] || 0;

    const quantity = Math.min(

        99,

        Math.max(0, oldQuantity + delta)

    );

    if (quantity === oldQuantity) return false;

    if (quantity === 0) {

        delete cart[id];

    } else {

        cart[id] = quantity;

    }

    saveCart();

    renderCart();

    return true;

}


/* 9. CALCULATE TOTAL */

function calculateTotal() {

    return products.reduce((total, product) => {

        const quantity = cart[product.id] || 0;

        return total + product.price * quantity;

    }, 0);

}


function calculateCount() {

    return products.reduce((total, product) => {

        return total + (cart[product.id] || 0);

    }, 0);

}


/* 10. RENDER SHOPPING CART */

function renderCart() {

    const selectedProducts = products.filter(
        product => cart[product.id] > 0
    );

    $("count").textContent = calculateCount();

    $("total").textContent = money(
        calculateTotal()
    );

    if (selectedProducts.length === 0) {

        $("cart-items").innerHTML = `

            <div style="
                text-align:center;
                padding:40px 10px;
                color:#bcbcbc;
            ">

                <p style="font-size:45px;">🛒</p>

                <h3>Tu pedido está vacío.</h3>

                <p>Añade tus productos favoritos.</p>

            </div>

        `;

    } else {

        $("cart-items").innerHTML =
            selectedProducts.map(product => `

                <div class="cart-line">

                    <div>

                        <strong>

                            ${product.name}

                        </strong>

                        <p>

                            ${money(
                                product.price *
                                cart[product.id]
                            )}

                        </p>

                    </div>

                    <div class="quantity">

                        <button
                            type="button"
                            data-id="${product.id}"
                            data-delta="-1"
                            aria-label="Quitar una unidad de ${product.name}">

                            −

                        </button>

                        <span>

                            ${cart[product.id]}

                        </span>

                        <button
                            type="button"
                            data-id="${product.id}"
                            data-delta="1"
                            aria-label="Añadir una unidad de ${product.name}"
                            ${cart[product.id] >= 99 ? "disabled" : ""}>

                            +

                        </button>

                    </div>

                </div>

            `).join("");

    }

    $("checkout").disabled =
        selectedProducts.length === 0;

    $("message").textContent = "";

}


/* 11. FILTER BUTTONS */

$("filters").addEventListener("click", event => {

    const button = event.target.closest(
        "[data-category]"
    );

    if (!button) return;

    category = button.dataset.category;

    renderMenu();

    $("filters").querySelector(".active")?.focus();

});


/* 12. ADD PRODUCT TO CART */

$("products").addEventListener("click", event => {

    const button = event.target.closest(
        "[data-add]"
    );

    if (!button) return;

    const id = Number(button.dataset.add);

    const product = products.find(
        item => item.id === id
    );

    if (!product) return;

    const added = changeQuantity(id, 1);

    if (added) {

        notify(product.name + " añadido al pedido");

    } else {

        notify("Cantidad máxima alcanzada");

    }

});


/* 13. CART QUANTITY BUTTONS */

$("cart-items").addEventListener("click", event => {

    const button = event.target.closest(
        "[data-delta]"
    );

    if (!button) return;

    const id = Number(button.dataset.id);

    const delta = Number(button.dataset.delta);

    changeQuantity(id, delta);

    const nextButton = $("cart-items").querySelector(

        `[data-id="${id}"][data-delta="${delta}"]:not(:disabled)`

    );

    (nextButton || $("cart-close")).focus();

});


/* 14. OPEN SHOPPING CART */

$("cart-open").addEventListener("click", () => {

    renderCart();

    if (!$("cart").open) {

        $("cart").showModal();

        document.body.style.overflow = "hidden";

    }

});


/* 15. CLOSE SHOPPING CART */

$("cart-close").addEventListener("click", () => {

    $("cart").close();

});


$("cart").addEventListener("close", () => {

    document.body.style.overflow = "";

    $("cart-open").focus();

});


$("cart").addEventListener("click", event => {

    if (event.target !== $("cart")) return;

    const rect = $("cart").getBoundingClientRect();

    const outside =

        event.clientX < rect.left ||

        event.clientX > rect.right ||

        event.clientY < rect.top ||

        event.clientY > rect.bottom;

    if (outside) {

        $("cart").close();

    }

});


/* 16. CHECKOUT */

$("checkout").addEventListener("click", () => {

    const selectedProducts = products.filter(
        product => cart[product.id] > 0
    );

    if (selectedProducts.length === 0) {

        $("message").textContent =
            "Tu pedido está vacío.";

        return;

    }


    /* DEMONSTRATION MODE */

    if (DEMO_MODE) {

        $("message").textContent =

            "¡Pedido de demostración! Total: " +

            money(calculateTotal()) +

            ". No se ha enviado ningún pedido real.";

        return;

    }


    /* WHATSAPP VALIDATION */

    if (!/^\d{8,15}$/.test(restaurantNumber)) {

        $("message").textContent =
            "Pedidos no disponibles.";

        return;

    }


    /* BUILD ORDER MESSAGE */

    const orderLines = selectedProducts.map(product =>

        `${cart[product.id]} x ${product.name} — ${
            money(product.price * cart[product.id])
        }`

    );


    const message =

        "¡Hola, Urban Burger!\n\n" +

        "Me gustaría solicitar este pedido:\n\n" +

        orderLines.join("\n") +

        "\n\nTOTAL: " +

        money(calculateTotal()) +

        "\n\nGracias.";


    const whatsappURL =

        "https://wa.me/" +

        restaurantNumber +

        "?text=" +

        encodeURIComponent(message);


    $("message").textContent =
        "Continúa en WhatsApp para enviar tu pedido.";


    window.open(

        whatsappURL,

        "_blank",

        "noopener,noreferrer"

    );

});


/* 17. MOBILE NAVIGATION */

function closeNav() {

    $("nav").classList.remove("open");

    $("toggle").setAttribute(
        "aria-expanded",
        "false"
    );

}


$("toggle").addEventListener("click", () => {

    const open = $("nav").classList.toggle("open");

    $("toggle").setAttribute(
        "aria-expanded",
        String(open)
    );

});


$("nav").querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeNav);

});


document.addEventListener("click", event => {

    if (!event.target.closest("header")) {

        closeNav();

    }

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeNav();

    }

});


window.addEventListener("resize", () => {

    if (window.innerWidth > 850) {

        closeNav();

    }

});


/* 18. STATIC IMAGE FALLBACK */

document.querySelectorAll(".hero img, .story img")
    .forEach(img => {

        img.dataset.fallback =
            "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg";

        setupImageFallback(img);

    });


/* 19. FOOTER YEAR */

$("year").textContent = new Date().getFullYear();


/* 20. INITIALIZATION */

renderMenu();

renderCart();

console.log("Urban Burger V1.1 — Adam.dev");
