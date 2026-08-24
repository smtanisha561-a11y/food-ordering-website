/* =====================================================
   DEFAULT FOOD DATA
===================================================== */

const defaultFoods = [

    {
        id: 1,
        name: "Margherita Pizza",
        category: "pizza",
        price: 249,
        rating: 4.8,
        description: "Fresh tomato, mozzarella and basil.",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 2,
        name: "Chicken Burger",
        category: "burger",
        price: 199,
        rating: 4.7,
        description: "Juicy chicken patty with fresh vegetables.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 3,
        name: "Chicken Biryani",
        category: "biryani",
        price: 299,
        rating: 4.9,
        description: "Aromatic basmati rice with spicy chicken.",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 4,
        name: "Chocolate Cake",
        category: "dessert",
        price: 149,
        rating: 4.6,
        description: "Rich and creamy chocolate cake.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 5,
        name: "Cheese Burger",
        category: "burger",
        price: 229,
        rating: 4.8,
        description: "Classic burger with melted cheese.",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 6,
        name: "Veg Pizza",
        category: "pizza",
        price: 219,
        rating: 4.5,
        description: "Loaded with fresh vegetables and cheese.",
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 7,
        name: "Fresh Lime Soda",
        category: "drinks",
        price: 79,
        rating: 4.4,
        description: "Refreshing lime soda with mint.",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 8,
        name: "Gulab Jamun",
        category: "dessert",
        price: 99,
        rating: 4.8,
        description: "Soft sweet dumplings in sugar syrup.",
        image: "https://images.unsplash.com/photo-1601303516534-0a4f4f1c6d7a?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 9,
        name: "Mutton Biryani",
        category: "biryani",
        price: 349,
        rating: 4.9,
        description: "Tender mutton with aromatic basmati rice.",
        image: "https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 10,
        name: "French Fries",
        category: "burger",
        price: 129,
        rating: 4.5,
        description: "Crispy golden French fries.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 11,
        name: "Strawberry Cake",
        category: "dessert",
        price: 179,
        rating: 4.6,
        description: "Soft cake with fresh strawberry cream.",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 12,
        name: "Cold Coffee",
        category: "drinks",
        price: 119,
        rating: 4.7,
        description: "Creamy chilled coffee.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80"
    }

];


/* =====================================================
   LOCAL STORAGE
===================================================== */

let foods =
    JSON.parse(localStorage.getItem("foodieFoods"))
    || defaultFoods;

let cart =
    JSON.parse(localStorage.getItem("foodieCart"))
    || [];

let users =
    JSON.parse(localStorage.getItem("foodieUsers"))
    || [];

let orders =
    JSON.parse(localStorage.getItem("foodieOrders"))
    || [];

let currentUser =
    JSON.parse(localStorage.getItem("foodieCurrentUser"))
    || null;


/* =====================================================
   SAVE FUNCTIONS
===================================================== */

function saveFoods() {

    localStorage.setItem(
        "foodieFoods",
        JSON.stringify(foods)
    );

}


function saveCart() {

    localStorage.setItem(
        "foodieCart",
        JSON.stringify(cart)
    );

}


function saveUsers() {

    localStorage.setItem(
        "foodieUsers",
        JSON.stringify(users)
    );

}


function saveOrders() {

    localStorage.setItem(
        "foodieOrders",
        JSON.stringify(orders)
    );

}


/* =====================================================
   INITIALIZATION
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    createAdmin();

    if (currentUser) {

        showApp();

    } else {

        showAuth();

    }

    updateCartCount();

});


/* =====================================================
   ADMIN CREATION
===================================================== */

function createAdmin() {

    const adminExists =
        users.some(
            user => user.email === "admin@foodie.com"
        );

    if (!adminExists) {

        users.push({

            id: Date.now(),

            name: "Admin",

            email: "admin@foodie.com",

            password: "admin123",

            role: "admin"

        });

        saveUsers();

    }

}


/* =====================================================
   AUTH PAGE
===================================================== */

function showAuth() {

    document
        .getElementById("authPage")
        .classList.remove("hidden");

    document
        .getElementById("app")
        .classList.add("hidden");

}


function showApp() {

    document
        .getElementById("authPage")
        .classList.add("hidden");

    document
        .getElementById("app")
        .classList.remove("hidden");


    document.getElementById("userName").innerText =
        currentUser.name;


    const adminButton =
        document.getElementById("adminMenuButton");


    if (currentUser.role === "admin") {

        adminButton.style.display = "block";

    } else {

        adminButton.style.display = "none";

    }


    displayFoods(foods);

    updateCartCount();

}


/* =====================================================
   SHOW LOGIN
===================================================== */

function showLogin() {

    document
        .getElementById("loginForm")
        .classList.remove("hidden");

    document
        .getElementById("registerForm")
        .classList.add("hidden");

}


/* =====================================================
   SHOW REGISTER
===================================================== */

function showRegister() {

    document
        .getElementById("loginForm")
        .classList.add("hidden");

    document
        .getElementById("registerForm")
        .classList.remove("hidden");

}


/* =====================================================
   REGISTER
===================================================== */

function registerUser(event) {

    event.preventDefault();


    const name =
        document.getElementById("registerName").value.trim();

    const email =
        document.getElementById("registerEmail").value.trim().toLowerCase();

    const password =
        document.getElementById("registerPassword").value;


    const exists =
        users.some(user => user.email === email);


    if (exists) {

        showToast("Email already registered!");

        return;

    }


    const newUser = {

        id: Date.now(),

        name,

        email,

        password,

        role: "user"

    };


    users.push(newUser);

    saveUsers();


    currentUser = newUser;

    localStorage.setItem(
        "foodieCurrentUser",
        JSON.stringify(currentUser)
    );


    showToast("Account created successfully!");

    showApp();

}


/* =====================================================
   LOGIN
===================================================== */

function loginUser(event) {

    event.preventDefault();


    const email =
        document.getElementById("loginEmail")
        .value
        .trim()
        .toLowerCase();


    const password =
        document.getElementById("loginPassword")
        .value;


    const user =
        users.find(
            user =>
                user.email === email &&
                user.password === password
        );


    if (!user) {

        showToast("Invalid email or password!");

        return;

    }


    currentUser = user;


    localStorage.setItem(
        "foodieCurrentUser",
        JSON.stringify(currentUser)
    );


    showToast("Login successful!");

    showApp();

}


/* =====================================================
   LOGOUT
===================================================== */

function logoutUser() {

    localStorage.removeItem(
        "foodieCurrentUser"
    );

    currentUser = null;

    cart = [];

    saveCart();

    showAuth();

    showToast("Logged out successfully!");

}


/* =====================================================
   PAGE NAVIGATION
===================================================== */

function showPage(pageId) {

    if (!currentUser) {

        showAuth();

        return;

    }


    const pages =
        document.querySelectorAll(".page");


    pages.forEach(page => {

        page.classList.add("hidden");

    });


    const page =
        document.getElementById(pageId);


    if (!page) return;


    if (
        pageId === "adminPage" &&
        currentUser.role !== "admin"
    ) {

        showToast("Admin access only!");

        return;

    }


    page.classList.remove("hidden");


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });


    if (pageId === "menuPage") {

        displayFoods(foods);

    }


    if (pageId === "cartPage") {

        renderCartPage();

    }


    if (pageId === "checkoutPage") {

        renderCheckout();

    }


    if (pageId === "ordersPage") {

        renderOrders();

    }


    if (pageId === "adminPage") {

        renderAdmin();

    }

}


/* =====================================================
   PROFILE MENU
===================================================== */

function toggleProfileMenu() {

    document
        .getElementById("profileMenu")
        .classList.toggle("show");

}


/* =====================================================
   FOOD DISPLAY
===================================================== */

function displayFoods(list) {

    const container =
        document.getElementById("foodContainer");


    if (!container) return;


    container.innerHTML = "";


    if (list.length === 0) {

        container.innerHTML = `
            <div style="grid-column:1/-1;text-align:center;padding:60px">
                <h2>Food not found 😔</h2>
                <p>Try another search.</p>
            </div>
        `;

        return;

    }


    list.forEach(food => {

        const card =
            document.createElement("div");


        card.className = "food-card";


        card.innerHTML = `

            <div class="food-image">

                <img
                    src="${food.image}"
                    alt="${food.name}"
                >

                <span class="rating">
                    ⭐ ${food.rating}
                </span>

            </div>


            <div class="food-info">

                <h3>
                    ${food.name}
                </h3>

                <p>
                    ${food.description}
                </p>


                <div class="food-bottom">

                    <span class="food-price">
                        ₹${food.price}
                    </span>


                    <div class="food-actions">

                        <button
                            class="view-btn"
                            onclick="viewFood(${food.id})"
                        >
                            View
                        </button>


                        <button
                            class="add-btn"
                            onclick="addToCart(${food.id})"
                        >
                            + Cart
                        </button>

                    </div>

                </div>

            </div>

        `;


        container.appendChild(card);

    });

}


/* =====================================================
   SEARCH
===================================================== */

function searchFood() {

    const text =
        document.getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();


    const result =
        foods.filter(food =>

            food.name
                .toLowerCase()
                .includes(text)

            ||

            food.description
                .toLowerCase()
                .includes(text)

        );


    displayFoods(result);

}


/* =====================================================
   CATEGORY FILTER
===================================================== */

function filterFood(category, button) {

    document
        .querySelectorAll(".category")
        .forEach(btn =>
            btn.classList.remove("active")
        );


    button.classList.add("active");


    if (category === "all") {

        displayFoods(foods);

    } else {

        displayFoods(
            foods.filter(
                food => food.category === category
            )
        );

    }

}


/* =====================================================
   FOOD DETAILS
===================================================== */

function viewFood(id) {

    const food =
        foods.find(food => food.id === id);


    if (!food) return;


    const container =
        document.getElementById("foodDetails");


    container.innerHTML = `

        <div class="details-container">


            <div class="details-image">

                <img
                    src="${food.image}"
                    alt="${food.name}"
                >

            </div>


            <div class="details-content">

                <button
                    class="back-btn"
                    onclick="showPage('menuPage')"
                >
                    ← Back to Menu
                </button>


                <h1>
                    ${food.name}
                </h1>


                <div class="details-rating">

                    ⭐ ${food.rating}

                    &nbsp; • &nbsp;

                    ${food.category}

                </div>


                <p class="details-description">
                    ${food.description}
                    This delicious dish is freshly prepared
                    using quality ingredients and served with
                    amazing taste.
                </p>


                <div class="details-price">
                    ₹${food.price}
                </div>


                <button
                    class="primary-btn"
                    onclick="addToCart(${food.id})"
                >
                    🛒 Add to Cart
                </button>

            </div>


        </div>

    `;


    showPage("detailsPage");

}


/* =====================================================
   CART
===================================================== */

function addToCart(id) {

    const food =
        foods.find(food => food.id === id);


    if (!food) return;


    const existing =
        cart.find(item => item.id === id);


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            ...food,

            quantity: 1

        });

    }


    saveCart();

    updateCartCount();

    showToast(
        `${food.name} added to cart 🛒`
    );

}


function updateCartCount() {

    const count =
        cart.reduce(
            (sum, item) =>
                sum + item.quantity,
            0
        );


    const element =
        document.getElementById("cartCount");


    if (element) {

        element.innerText = count;

    }

}


/* =====================================================
   CART PAGE
===================================================== */

function renderCartPage() {

    const container =
        document.getElementById("cartPageItems");


    container.innerHTML = "";


    if (cart.length === 0) {

        container.innerHTML = `

            <div class="empty-box">

                <h2>
                    Your cart is empty 🛒
                </h2>

                <p>
                    Add some delicious food first.
                </p>

                <button
                    class="primary-btn"
                    onclick="showPage('menuPage')"
                >
                    Browse Menu
                </button>

            </div>

        `;

        updateCartSummary();

        return;

    }


    cart.forEach(item => {

        const row =
            document.createElement("div");


        row.className =
            "cart-page-item";


        row.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}"
            >


            <div class="cart-item-info">

                <h3>
                    ${item.name}
                </h3>

                <p>
                    ₹${item.price}
                </p>


                <div class="quantity-control">

                    <button
                        onclick="changeQuantity(${item.id}, -1)"
                    >
                        −
                    </button>

                    <strong>
                        ${item.quantity}
                    </strong>

                    <button
                        onclick="changeQuantity(${item.id}, 1)"
                    >
                        +
                    </button>

                </div>

            </div>


            <strong>
                ₹${item.price * item.quantity}
            </strong>


            <button
                class="remove-cart"
                onclick="removeFromCart(${item.id})"
            >
                🗑️
            </button>

        `;


        container.appendChild(row);

    });


    updateCartSummary();

}


function changeQuantity(id, change) {

    const item =
        cart.find(item => item.id === id);


    if (!item) return;


    item.quantity += change;


    if (item.quantity <= 0) {

        cart =
            cart.filter(
                item => item.id !== id
            );

    }


    saveCart();

    updateCartCount();

    renderCartPage();

}


function removeFromCart(id) {

    cart =
        cart.filter(
            item => item.id !== id
        );


    saveCart();

    updateCartCount();

    renderCartPage();

    showToast("Item removed");

}


/* =====================================================
   PRICE CALCULATION
===================================================== */

function calculatePrices() {

    const subtotal =
        cart.reduce(
            (sum, item) =>
                sum + item.price * item.quantity,
            0
        );


    const delivery =
        subtotal > 0 ? 40 : 0;


    const tax =
        Math.round(subtotal * 0.05);


    const total =
        subtotal + delivery + tax;


    return {
        subtotal,
        delivery,
        tax,
        total
    };

}


function updateCartSummary() {

    const prices =
        calculatePrices();


    document.getElementById("cartSubtotal")
        .innerText = `₹${prices.subtotal}`;


    document.getElementById("cartDelivery")
        .innerText = `₹${prices.delivery}`;


    document.getElementById("cartTax")
        .innerText = `₹${prices.tax}`;


    document.getElementById("cartTotal")
        .innerText = `₹${prices.total}`;

}


/* =====================================================
   CHECKOUT
===================================================== */

function goToCheckout() {

    if (cart.length === 0) {

        showToast(
            "Your cart is empty!"
        );

        return;

    }


    showPage("checkoutPage");

}


function renderCheckout() {

    const container =
        document.getElementById("checkoutItems");


    container.innerHTML = "";


    cart.forEach(item => {

        const div =
            document.createElement("div");


        div.className =
            "checkout-item";


        div.innerHTML = `

            <span>

                ${item.name}

                <small>
                    × ${item.quantity}
                </small>

            </span>


            <strong>
                ₹${item.price * item.quantity}
            </strong>

        `;


        container.appendChild(div);

    });


    const prices =
        calculatePrices();


    document.getElementById("checkoutSubtotal")
        .innerText = `₹${prices.subtotal}`;


    document.getElementById("checkoutDelivery")
        .innerText = `₹${prices.delivery}`;


    document.getElementById("checkoutTax")
        .innerText = `₹${prices.tax}`;


    document.getElementById("checkoutTotal")
        .innerText = `₹${prices.total}`;


    document.getElementById("checkoutName")
        .value = currentUser.name;

}


/* =====================================================
   PLACE ORDER
===================================================== */

function placeOrder(event) {

    event.preventDefault();


    if (cart.length === 0) {

        showToast(
            "Your cart is empty!"
        );

        return;

    }


    const payment =
        document.querySelector(
            'input[name="payment"]:checked'
        ).value;


    const prices =
        calculatePrices();


    const order = {

        id:
            "FD" +
            Math.floor(
                100000 +
                Math.random() * 900000
            ),

        userId:
            currentUser.id,

        customerName:
            document.getElementById(
                "checkoutName"
            ).value,

        phone:
            document.getElementById(
                "checkoutPhone"
            ).value,

        address:
            document.getElementById(
                "checkoutAddress"
            ).value,

        city:
            document.getElementById(
                "checkoutCity"
            ).value,

        pincode:
            document.getElementById(
                "checkoutPincode"
            ).value,

        payment,

        items:
            JSON.parse(
                JSON.stringify(cart)
            ),

        subtotal:
            prices.subtotal,

        delivery:
            prices.delivery,

        tax:
            prices.tax,

        total:
            prices.total,

        status:
            "Pending",

        date:
            new Date().toLocaleString()

    };


    orders.unshift(order);

    saveOrders();


    cart = [];

    saveCart();

    updateCartCount();


    event.target.reset();


    showToast(
        `Order ${order.id} placed successfully 🎉`
    );


    showPage("ordersPage");

}


/* =====================================================
   ORDER TRACKING
===================================================== */

function renderOrders() {

    const container =
        document.getElementById("ordersContainer");


    const myOrders =
        orders.filter(
            order =>
                order.userId === currentUser.id
        );


    container.innerHTML = "";


    if (myOrders.length === 0) {

        container.innerHTML = `

            <div class="empty-box">

                <h2>
                    No orders yet 📦
                </h2>

                <p>
                    Order something delicious!
                </p>

                <button
                    class="primary-btn"
                    onclick="showPage('menuPage')"
                >
                    Start Ordering
                </button>

            </div>

        `;

        return;

    }


    myOrders.forEach(order => {

        const card =
            document.createElement("div");


        card.className =
            "order-card";


        card.innerHTML = `

            <div class="order-top">

                <div>

                    <div class="order-id">
                        Order #${order.id}
                    </div>

                    <small>
                        ${order.date}
                    </small>

                </div>


                <span
                    class="status ${getStatusClass(order.status)}"
                >
                    ${order.status}
                </span>

            </div>


            <div class="order-items">

                ${order.items.map(item => `

                    <div class="order-item-row">

                        <span>
                            ${item.name}
                            × ${item.quantity}
                        </span>

                        <strong>
                            ₹${item.price * item.quantity}
                        </strong>

                    </div>

                `).join("")}

            </div>


            ${renderTracker(order.status)}


            <div class="summary-row">

                <span>
                    Payment
                </span>

                <strong>
                    ${order.payment}
                </strong>

            </div>


            <div class="summary-row total-row">

                <span>
                    Total
                </span>

                <strong>
                    ₹${order.total}
                </strong>

            </div>

        `;


        container.appendChild(card);

    });

}


/* =====================================================
   TRACKER
===================================================== */

function renderTracker(status) {

    const statuses = [
        "Pending",
        "Preparing",
        "Out for Delivery",
        "Delivered"
    ];


    const current =
        statuses.indexOf(status);


    if (status === "Cancelled") {

        return `
            <div class="tracker">
                <div class="track-step active">
                    <div class="track-circle">
                        ✕
                    </div>
                    <small>
                        Cancelled
                    </small>
                </div>
            </div>
        `;

    }


    return `

        <div class="tracker">

            ${statuses.map(
                (item, index) => `

                    <div
                        class="
                            track-step
                            ${index <= current
                                ? "active"
                                : ""}
                        "
                    >

                        <div class="track-circle">

                            ${
                                index <= current
                                ? "✓"
                                : index + 1
                            }

                        </div>

                        <small>
                            ${item}
                        </small>

                    </div>

                `
            ).join("")}

        </div>

    `;

}


function getStatusClass(status) {

    return status
        .toLowerCase()
        .replaceAll(" ", "-");

}


/* =====================================================
   ADMIN DASHBOARD
===================================================== */

function renderAdmin() {

    if (
        !currentUser ||
        currentUser.role !== "admin"
    ) {

        showToast(
            "Admin access only!"
        );

        return;

    }


    document.getElementById(
        "adminFoodCount"
    ).innerText = foods.length;


    document.getElementById(
        "adminOrderCount"
    ).innerText = orders.length;


    const revenue =
        orders
            .filter(
                order =>
                    order.status !== "Cancelled"
            )
            .reduce(
                (sum, order) =>
                    sum + order.total,
                0
            );


    document.getElementById(
        "adminRevenue"
    ).innerText = `₹${revenue}`;


    document.getElementById(
        "adminUserCount"
    ).innerText =
        users.filter(
            user => user.role !== "admin"
        ).length;


    renderAdminFoods();

    renderAdminOrders();

}


/* =====================================================
   ADMIN ADD FOOD
===================================================== */

function addFood(event) {

    event.preventDefault();


    const newFood = {

        id:
            Date.now(),

        name:
            document.getElementById(
                "foodName"
            ).value,

        category:
            document.getElementById(
                "foodCategory"
            ).value,

        price:
            Number(
                document.getElementById(
                    "foodPrice"
                ).value
            ),

        rating:
            4.5,

        image:
            document.getElementById(
                "foodImage"
            ).value,

        description:
            document.getElementById(
                "foodDescription"
            ).value

    };


    foods.push(newFood);

    saveFoods();


    event.target.reset();


    renderAdmin();

    displayFoods(foods);


    showToast(
        "Food added successfully!"
    );

}


/* =====================================================
   ADMIN FOOD LIST
===================================================== */

function renderAdminFoods() {

    const container =
        document.getElementById(
            "adminFoods"
        );


    container.innerHTML = "";


    foods.forEach(food => {

        const row =
            document.createElement("div");


        row.className =
            "admin-food-row";


        row.innerHTML = `

            <img
                src="${food.image}"
                alt="${food.name}"
            >


            <div>

                <strong>
                    ${food.name}
                </strong>

                <br>

                <small>
                    ${food.category}
                </small>

            </div>


            <strong>
                ₹${food.price}
            </strong>


            <span>
                ⭐ ${food.rating}
            </span>


            <button
                class="delete-btn"
                onclick="deleteFood(${food.id})"
            >
                Delete
            </button>

        `;


        container.appendChild(row);

    });

}


/* =====================================================
   DELETE FOOD
===================================================== */

function deleteFood(id) {

    const food =
        foods.find(
            food => food.id === id
        );


    if (!food) return;


    const confirmDelete =
        confirm(
            `Delete ${food.name}?`
        );


    if (!confirmDelete) return;


    foods =
        foods.filter(
            food => food.id !== id
        );


    saveFoods();

    renderAdmin();

    displayFoods(foods);


    showToast(
        "Food deleted successfully!"
    );

}


/* =====================================================
   ADMIN ORDERS
===================================================== */

function renderAdminOrders() {

    const container =
        document.getElementById(
            "adminOrders"
        );


    container.innerHTML = "";


    if (orders.length === 0) {

        container.innerHTML =
            "<p>No orders yet.</p>";

        return;

    }


    orders.forEach(order => {

        const div =
            document.createElement("div");


        div.className =
            "admin-order";


        div.innerHTML = `

            <div class="admin-order-top">

                <div>

                    <strong>
                        #${order.id}
                    </strong>

                    <br>

                    <small>
                        ${order.customerName}
                        -
                        ${order.date}
                    </small>

                </div>


                <select
                    onchange="
                        updateOrderStatus(
                            '${order.id}',
                            this.value
                        )
                    "
                >

                    <option
                        ${
                            order.status === "Pending"
                            ? "selected"
                            : ""
                        }
                    >
                        Pending
                    </option>


                    <option
                        ${
                            order.status === "Preparing"
                            ? "selected"
                            : ""
                        }
                    >
                        Preparing
                    </option>


                    <option
                        ${
                            order.status === "Out for Delivery"
                            ? "selected"
                            : ""
                        }
                    >
                        Out for Delivery
                    </option>


                    <option
                        ${
                            order.status === "Delivered"
                            ? "selected"
                            : ""
                        }
                    >
                        Delivered
                    </option>


                    <option
                        ${
                            order.status === "Cancelled"
                            ? "selected"
                            : ""
                        }
                    >
                        Cancelled
                    </option>

                </select>

            </div>


            <div style="margin-top:12px">

                ${order.items.map(
                    item =>
                        `${item.name} × ${item.quantity}`
                ).join(", ")}

            </div>


            <div
                style="
                    margin-top:10px;
                    font-weight:600;
                    color:#ff5a1f;
                "
            >
                Total: ₹${order.total}
            </div>

        `;


        container.appendChild(div);

    });

}


/* =====================================================
   UPDATE ORDER STATUS
===================================================== */

function updateOrderStatus(
    orderId,
    status
) {

    const order =
        orders.find(
            order =>
                order.id === orderId
        );


    if (!order) return;


    order.status = status;


    saveOrders();


    renderAdmin();


    showToast(
        `Order ${orderId} updated`
    );

}


/* =====================================================
   TOAST
===================================================== */

function showToast(message) {

    const toast =
        document.getElementById("toast");


    toast.innerText = message;


    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}