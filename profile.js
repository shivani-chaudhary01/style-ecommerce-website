// =========================
// LOGIN CHECK
// =========================

const isLoggedIn = localStorage.getItem(

    'isLoggedIn'

);

if(!isLoggedIn){

    window.location.href = 'login.html';

}


// =========================
// USER DATA
// =========================

const user = JSON.parse(

    localStorage.getItem(

        'styleUser'

    )

);


// SHOW USER DETAILS

document.getElementById(

    'user-name'

).innerText = user.name || "Style User";


document.getElementById(

    'user-email'

).innerText = user.email || "No Email";


if(user.photo){

    document.getElementById(

        'profile-image'

    ).src = user.photo;

}


// =========================
// CHANGE SECTIONS
// =========================

function showSection(sectionId){

    const sections = document.querySelectorAll(

        '.section'

    );

    sections.forEach(section => {

        section.classList.remove(

            'active-section'

        );

    });

    document.getElementById(

        sectionId

    ).classList.add(

        'active-section'

    );

}


// =========================
// LOAD CART
// =========================

const currentUser = localStorage.getItem(

    'loggedInUser'

);

const cart = JSON.parse(

    localStorage.getItem(

        `cart_${currentUser}`

    )

) || [];


const cartItems = document.getElementById(

    'cart-items'

);


if(cart.length === 0){

    cartItems.innerHTML =

    "Cart Is Empty";

}

else{

    cart.forEach(item => {

        cartItems.innerHTML += `

            <div class="cart-item">

                <img src="${item.image}">

                <div>

                    <h3>${item.title}</h3>

                    <p>₹${item.price}</p>

                    <p>

                        Quantity: ${item.quantity}

                    </p>

                </div>

            </div>

        `;

    });

}


// =========================
// LOAD ORDERS
// =========================

const orders = JSON.parse(

    localStorage.getItem(

        `orders_${currentUser}`

    )

) || [];


const ordersList = document.getElementById(

    'orders-list'

);


if(orders.length > 0){

    ordersList.innerHTML = '';

    orders.forEach(order => {

        ordersList.innerHTML += `

            <div class="cart-item">

                <img src="${order.image}">

                <div>

                    <h3>${order.title}</h3>

                    <p>₹${order.price}</p>

                    <p>

                        Ordered Successfully

                    </p>

                </div>

            </div>

        `;

    });

}


// =========================
// LOAD WISHLIST
// =========================

const wishlist = JSON.parse(

    localStorage.getItem(

        `wishlist_${currentUser}`

    )

) || [];


const wishlistItems = document.getElementById(

    'wishlist-items'

);


if(wishlist.length > 0){

    wishlistItems.innerHTML = '';

    wishlist.forEach(item => {

        wishlistItems.innerHTML += `

            <div class="cart-item">

                <img src="${item.image}">

                <div>

                    <h3>${item.title}</h3>

                    <p>₹${item.price}</p>

                </div>

            </div>

        `;

    });

}


// =========================
// LOGOUT
// =========================

function logout(){

    localStorage.removeItem(

        'styleUser'

    );

    localStorage.removeItem(

        'isLoggedIn'

    );

    localStorage.removeItem(

        'loggedInUser'

    );

    window.location.href = 'login.html';

}