const express = require('express');

const cors = require('cors');

const app = express();

const PORT = 5000;


// =====================================
// MIDDLEWARE
// =====================================

app.use(cors());

app.use(express.json());


// =====================================
// DATABASES
// =====================================

let users = [];

let products = [

    {
        id: 1,
        title: "Casual T-Shirt",
        category: "Clothing",
        price: 799,
        stock: 10,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },

    {
        id: 2,
        title: "Sports Shoes",
        category: "Footwear",
        price: 1999,
        stock: 15,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },

    {
        id: 3,
        title: "Smart Watch",
        category: "Accessories",
        price: 2999,
        stock: 8,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },

    {
        id: 4,
        title: "Fashion Bag",
        category: "Accessories",
        price: 1499,
        stock: 12,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },

    {
        id: 5,
        title: "Denim Jacket",
        category: "Clothing",
        price: 2499,
        stock: 7,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500"
    },

    {
        id: 6,
        title: "Women Handbag",
        category: "Accessories",
        price: 1899,
        stock: 9,
        image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500"
    },

    {
        id: 7,
        title: "Black Hoodie",
        category: "Clothing",
        price: 1599,
        stock: 20,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500"
    },

    {
        id: 8,
        title: "Sneakers",
        category: "Footwear",
        price: 2299,
        stock: 14,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500"
    }

];


// USER WISE DATA

let carts = {};

let wishlists = {};

let orders = [];


// =====================================
// HOME ROUTE
// =====================================

app.get('/', (req, res) => {

    res.send('Style Backend Running Successfully');

});


// =====================================
// SIGNUP API
// =====================================

app.post('/api/signup', (req, res) => {

    const {

        name,
        email,
        phone,
        password

    } = req.body;


    if(

        !name ||
        !email ||
        !phone ||
        !password

    ){

        return res.status(400).json({

            message:'Please Fill All Fields'

        });

    }


    const existingUser = users.find(

        user =>

        user.email === email ||

        user.phone === phone

    );


    if(existingUser){

        return res.status(400).json({

            message:'User Already Exists'

        });

    }


    const newUser = {

        id: users.length + 1,

        name,
        email,
        phone,
        password

    };


    users.push(newUser);


    carts[email] = [];

    wishlists[email] = [];


    res.status(201).json({

        message:'Signup Successful',

        user:newUser

    });

});


// =====================================
// LOGIN API
// =====================================

app.post('/api/login', (req, res) => {

    const {

        emailOrPhone,
        password

    } = req.body;


    const user = users.find(

        user =>

        (

            user.email === emailOrPhone ||

            user.phone === emailOrPhone

        )

        &&

        user.password === password

    );


    if(!user){

        return res.status(401).json({

            message:'Invalid Credentials'

        });

    }


    res.status(200).json({

        message:'Login Successful',

        user

    });

});


// =====================================
// GET PRODUCTS
// =====================================

app.get('/api/products', (req, res) => {

    res.status(200).json(products);

});


// =====================================
// GET SINGLE PRODUCT
// =====================================

app.get('/api/products/:id', (req, res) => {

    const productId = parseInt(req.params.id);

    const product = products.find(

        p => p.id === productId

    );

    if(!product){

        return res.status(404).json({

            message:'Product Not Found'

        });

    }

    res.status(200).json(product);

});


// =====================================
// ADD TO CART
// =====================================

app.post('/api/cart', (req, res) => {

    const {

        email,
        productId

    } = req.body;


    const product = products.find(

        p => p.id === productId

    );


    if(!product){

        return res.status(404).json({

            message:'Product Not Found'

        });

    }


    if(!carts[email]){

        carts[email] = [];

    }


    const existingItem = carts[email].find(

        item => item.productId === productId

    );


    if(existingItem){

        existingItem.quantity++;

    }

    else{

        carts[email].push({

            productId,

            quantity:1

        });

    }


    res.status(200).json({

        message:'Added To Cart',

        cart:carts[email]

    });

});


// =====================================
// UPDATE CART QUANTITY
// =====================================

app.put('/api/cart', (req, res) => {

    const {

        email,
        productId,
        action

    } = req.body;


    const userCart = carts[email];

    if(!userCart){

        return res.status(404).json({

            message:'Cart Not Found'

        });

    }


    const item = userCart.find(

        item => item.productId === productId

    );


    if(!item){

        return res.status(404).json({

            message:'Item Not Found'

        });

    }


    if(action === 'increase'){

        item.quantity++;

    }

    else if(action === 'decrease'){

        item.quantity--;

        if(item.quantity <= 0){

            carts[email] = userCart.filter(

                item => item.productId !== productId

            );

        }

    }


    res.status(200).json({

        message:'Cart Updated',

        cart:carts[email]

    });

});


// =====================================
// GET USER CART
// =====================================

app.get('/api/cart/:email', (req, res) => {

    const email = req.params.email;

    const userCart = carts[email] || [];


    const detailedCart = userCart.map(item => {

        const product = products.find(

            p => p.id === item.productId

        );

        return {

            ...product,

            quantity:item.quantity

        };

    });


    res.status(200).json(detailedCart);

});


// =====================================
// WISHLIST
// =====================================

app.post('/api/wishlist', (req, res) => {

    const {

        email,
        productId

    } = req.body;


    if(!wishlists[email]){

        wishlists[email] = [];

    }


    if(!wishlists[email].includes(productId)){

        wishlists[email].push(productId);

    }


    res.status(200).json({

        message:'Added To Wishlist'

    });

});


// =====================================
// GET WISHLIST
// =====================================

app.get('/api/wishlist/:email', (req, res) => {

    const email = req.params.email;

    const wishlist = wishlists[email] || [];


    const wishlistProducts = products.filter(

        product => wishlist.includes(product.id)

    );


    res.status(200).json(wishlistProducts);

});


// =====================================
// CREATE ORDER
// =====================================

app.post('/api/orders', (req, res) => {

    const {

        email

    } = req.body;


    const userCart = carts[email];


    if(!userCart || userCart.length === 0){

        return res.status(400).json({

            message:'Cart Is Empty'

        });

    }


    let totalAmount = 0;


    const items = userCart.map(item => {

        const product = products.find(

            p => p.id === item.productId

        );

        totalAmount +=

        product.price * item.quantity;


        return {

            product,

            quantity:item.quantity

        };

    });


    const order = {

        id: orders.length + 1,

        email,

        items,

        totalAmount,

        status:'Paid',

        createdAt:new Date()

    };


    orders.push(order);


    carts[email] = [];


    res.status(201).json({

        message:'Order Created Successfully',

        order

    });

});


// =====================================
// GET USER ORDERS
// =====================================

app.get('/api/orders/:email', (req, res) => {

    const email = req.params.email;


    const userOrders = orders.filter(

        order => order.email === email

    );


    res.status(200).json(userOrders);

});


// =====================================
// PAYMENT API
// =====================================

app.post('/api/payment', (req, res) => {

    const {

        orderId,
        paymentMethod

    } = req.body;


    res.status(200).json({

        message:'Payment Successful',

        orderId,

        paymentMethod,

        paymentStatus:'Paid'

    });

});


// =====================================
// USER PROFILE
// =====================================

app.get('/api/profile/:email', (req, res) => {

    const email = req.params.email;


    const user = users.find(

        user => user.email === email

    );


    if(!user){

        return res.status(404).json({

            message:'User Not Found'

        });

    }


    res.status(200).json(user);

});


// =====================================
// AI CHATBOT API
// =====================================

app.post('/api/chatbot', (req, res) => {

    const {

        message

    } = req.body;


    let reply =

    "Try stylish fashion outfits ✨";


    if(message.toLowerCase().includes('jeans')){

        reply =

        "Blue denim with white sneakers looks amazing 👖";

    }

    else if(message.toLowerCase().includes('party')){

        reply =

        "Try black dress with heels for party look 🖤";

    }

    else if(message.toLowerCase().includes('shoes')){

        reply =

        "White sneakers are always trendy 👟";

    }


    res.status(200).json({

        reply

    });

});


// =====================================
// START SERVER
// =====================================

app.listen(PORT, () => {

    console.log(

        `Server running on http://localhost:${PORT}`

    );

});