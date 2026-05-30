// =====================================
// ELEMENTS
// =====================================

const productsContainer = document.getElementById(
    'products-container'
);

const cartItemsContainer = document.getElementById(
    'cart-items'
);

const cartCount = document.getElementById(
    'cart-count'
);

const cartTotal = document.getElementById(
    'cart-total'
);


// =====================================
// USER + CART
// =====================================

let currentUser = JSON.parse(

    localStorage.getItem('styleUser')

);

let cart = JSON.parse(

    localStorage.getItem('styleCart')

) || [];


// =====================================
// LOAD PRODUCTS
// =====================================

async function loadProducts(){

    try{

        const response = await fetch(

            'http://localhost:5000/api/products'

        );

        const products = await response.json();

        displayProducts(products);

    }

    catch(error){

        console.log(error);

    }

}


// =====================================
// DISPLAY PRODUCTS
// =====================================

function displayProducts(products){

    productsContainer.innerHTML = '';

    products.forEach(product => {

        const cartItem = cart.find(

            item => item.id === product.id

        );

        const quantity = cartItem ?

        cartItem.quantity : 0;


        productsContainer.innerHTML += `

            <div class="product-card">

                <img src="${product.image}">

                <div class="product-info">

                    <h3>

                        ${product.title}

                    </h3>

                    <p>

                        ${product.category}

                    </p>

                    <p class="price">

                        ₹${product.price}

                    </p>

                    <p>

                        Stock: ${product.stock}

                    </p>


                    <div class="quantity-controls">

                        <button onclick="decreaseQuantity(${product.id})">

                            -

                        </button>


                        <span id="qty-${product.id}">

                            ${quantity}

                        </span>


                        <button onclick="increaseQuantity(
                            ${product.id},
                            '${product.title}',
                            ${product.price},
                            '${product.image}'
                        )">

                            +

                        </button>

                    </div>

                </div>

            </div>

        `;

    });

}

loadProducts();


// =====================================
// INCREASE QUANTITY
// =====================================

function increaseQuantity(

    id,
    title,
    price,
    image

){

    const existing = cart.find(

        item => item.id === id

    );


    if(existing){

        existing.quantity++;

    }

    else{

        cart.push({

            id,
            title,
            price,
            image,
            quantity:1

        });

    }

    saveCart();

}


// =====================================
// DECREASE QUANTITY
// =====================================

function decreaseQuantity(id){

    const existing = cart.find(

        item => item.id === id

    );

    if(!existing) return;

    existing.quantity--;


    if(existing.quantity <= 0){

        cart = cart.filter(

            item => item.id !== id

        );

    }

    saveCart();

}


// =====================================
// SAVE CART
// =====================================

function saveCart(){

    localStorage.setItem(

        'styleCart',

        JSON.stringify(cart)

    );

    updateCartUI();

}


// =====================================
// UPDATE CART UI
// =====================================

function updateCartUI(){

    cartItemsContainer.innerHTML = '';

    let total = 0;

    let count = 0;


    cart.forEach(item => {

        total += item.price * item.quantity;

        count += item.quantity;


        cartItemsContainer.innerHTML += `

            <div class="cart-item">

                <img src="${item.image}">


                <div class="cart-item-info">

                    <h4>

                        ${item.title}

                    </h4>

                    <p>

                        ₹${item.price}

                    </p>


                    <div class="quantity-controls">

                        <button onclick="decreaseQuantity(${item.id})">

                            -

                        </button>


                        <span>

                            ${item.quantity}

                        </span>


                        <button onclick="increaseQuantity(
                            ${item.id},
                            '${item.title}',
                            ${item.price},
                            '${item.image}'
                        )">

                            +

                        </button>

                    </div>

                </div>

            </div>

        `;


        const qtyElement = document.getElementById(

            `qty-${item.id}`

        );

        if(qtyElement){

            qtyElement.innerText = item.quantity;

        }

    });


    cartTotal.innerText = total;

    cartCount.innerText = count;

}

updateCartUI();


// =====================================
// TOGGLE CART
// =====================================

function toggleCart(){

    document.getElementById(

        'cart-sidebar'

    ).classList.toggle('active');

}


// =====================================
// PAYMENT
// =====================================

function proceedToPayment(){

    if(cart.length === 0){

        alert('Cart Is Empty');

        return;

    }


    const orders = JSON.parse(

        localStorage.getItem('styleOrders')

    ) || [];


    const newOrder = {

        id: Date.now(),

        items: cart,

        total: cart.reduce(

            (sum,item) =>

            sum + item.price * item.quantity,

            0

        ),

        date: new Date().toLocaleString()

    };


    orders.push(newOrder);


    localStorage.setItem(

        'styleOrders',

        JSON.stringify(orders)

    );


    alert(

        'Payment Successful 🎉'

    );


    cart = [];

    saveCart();

    toggleCart();

}


// =====================================
// SEARCH PRODUCTS
// =====================================

async function searchProducts(){

    const searchValue = document.getElementById(

        'search-input'

    ).value.toLowerCase();


    const response = await fetch(

        'http://localhost:5000/api/products'

    );

    const products = await response.json();


    const filteredProducts = products.filter(product =>

        product.title.toLowerCase().includes(

            searchValue

        ) ||

        product.category.toLowerCase().includes(

            searchValue

        )

    );


    displayProducts(filteredProducts);

}


// =====================================
// LOGOUT
// =====================================

function logout(){

    localStorage.removeItem(

        'styleUser'

    );

    localStorage.removeItem(

        'isLoggedIn'

    );

    window.location.href = 'login.html';

}


// =====================================
// SCROLL
// =====================================

function scrollToProducts(){

    document.getElementById(

        'products'

    ).scrollIntoView({

        behavior:'smooth'

    });

}


// =====================================
// CHATBOT
// =====================================

function toggleChatbot(){

    const chatbot = document.getElementById(

        'chatbot-box'

    );


    if(chatbot.style.display === 'flex'){

        chatbot.style.display = 'none';

    }

    else{

        chatbot.style.display = 'flex';

    }

}


// =====================================
// SEND MESSAGE
// =====================================

function sendMessage(){

    const input = document.getElementById(

        'user-input'

    );

    const message = input.value.toLowerCase();

    const chatMessages = document.getElementById(

        'chat-messages'

    );


    if(message === '') return;


    // USER MESSAGE

    chatMessages.innerHTML += `

        <div class="user-message">

            ${message}

        </div>

    `;


    let botReply =

    "Sorry, I didn't understand.";


    // BOT REPLIES

    if(message.includes('hello')){

        botReply =

        "Hello 👋 Welcome to Style.";

    }

    else if(message.includes('shoe')){

        botReply =

        "We have Sneakers, Sports Shoes and Leather Shoes 👟";

    }

    else if(message.includes('watch')){

        botReply =

        "Luxury watches are available ⌚";

    }

    else if(message.includes('bag')){

        botReply =

        "We have stylish handbags 👜";

    }

    else if(message.includes('price')){

        botReply =

        "Our products are affordable and premium.";

    }

    else if(message.includes('delivery')){

        botReply =

        "Delivery takes 3-5 days 🚚";

    }

    else if(message.includes('payment')){

        botReply =

        "We support UPI, Cards and Cash On Delivery.";

    }

    else if(message.includes('thank')){

        botReply =

        "You're welcome ❤️";

    }


    // BOT MESSAGE

    setTimeout(() => {

        chatMessages.innerHTML += `

            <div class="bot-message">

                ${botReply}

            </div>

        `;

        chatMessages.scrollTop =

        chatMessages.scrollHeight;

    },500);


    input.value = '';

}