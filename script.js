// =============================================
// BUILDMART HARDWARE
// COMPLETE JAVASCRIPT FILE
// =============================================


// =============================================
// 1. PRODUCT INVENTORY
// =============================================

const products = [

    // BUILDING MATERIALS

    {
        id: 1,
        name: "Quality Cement",
        price: 850,
        category: "Building Materials",
        stock: 25,
        image: "images/cement.png",
        description: "Suitable for masonry, concrete work and general building applications.",
        specifications: {
            Packaging: "50kg bag",
            Application: "General construction",
            Storage: "Keep in a dry place"
        }
    },

    {
        id: 2,
        name: "Building Sand",
        price: 1200,
        category: "Building Materials",
        stock: 5,
        image: "images/building-sand.png",
        description: "Suitable for mixing mortar, plastering and general construction work.",
        specifications: {
            Type: "Construction sand",
            Application: "Mortar and plastering",
            Usage: "Building and masonry work"
        }
    },

    {
        id: 3,
        name: "Machine Cut Stones",
        price: 65,
        category: "Building Materials",
        stock: 0,
        image: "images/machine-cut-stones.png",
        description: "Consistent building stones suitable for wall construction and other masonry work.",
        specifications: {
            Material: "Natural stone",
            Application: "Masonry",
            Usage: "Wall construction"
        }
    },

    {
        id: 4,
        name: "Steel Reinforcement Bars",
        price: 950,
        category: "Building Materials",
        stock: 40,
        image: "images/steel-bars.png",
        description: "Used to reinforce concrete structures in building and construction projects.",
        specifications: {
            Material: "Steel",
            Application: "Concrete reinforcement",
            Usage: "Building and structural work"
        }
    },


    // PLUMBING

    {
        id: 5,
        name: "PVC Plumbing Pipes",
        price: 450,
        category: "Plumbing",
        stock: 18,
        image: "images/pvc-pipes.png",
        description: "Suitable for water distribution and plumbing installations.",
        specifications: {
            Material: "PVC",
            Application: "Plumbing installations",
            Usage: "Water distribution"
        }
    },

    {
        id: 6,
        name: "Water Tap",
        price: 750,
        category: "Plumbing",
        stock: 3,
        image: "images/water-tap.png",
        description: "A practical water control fitting for kitchens, bathrooms and utility areas.",
        specifications: {
            Type: "Water control fitting",
            Application: "Kitchen and bathroom",
            Category: "Plumbing hardware"
        }
    },

    {
        id: 7,
        name: "PVC Pipe Fittings",
        price: 150,
        category: "Plumbing",
        stock: 30,
        image: "images/pipe-fittings.png",
        description: "Designed to connect and join PVC pipes in plumbing installations.",
        specifications: {
            Material: "PVC",
            Application: "Pipe connections",
            Usage: "Plumbing installations"
        }
    },


    // ELECTRICAL SUPPLIES

    {
        id: 8,
        name: "Electrical Cable",
        price: 1200,
        category: "Electrical Supplies",
        stock: 12,
        image: "images/electrical-cable.png",
        description: "Used for electrical wiring installations. Select the appropriate cable specification for your application.",
        specifications: {
            Type: "Electrical cable",
            Application: "Electrical wiring",
            Usage: "Electrical installations"
        }
    },

    {
        id: 9,
        name: "LED Light Bulb",
        price: 350,
        category: "Electrical Supplies",
        stock: 0,
        image: "images/led-bulb.png",
        description: "An energy-efficient lighting option for residential and commercial spaces.",
        specifications: {
            Technology: "LED",
            Application: "General lighting",
            Usage: "Indoor lighting"
        }
    },


    // PAINTS AND FINISHES

    {
        id: 10,
        name: "Wall Paint",
        price: 1500,
        category: "Paints & Finishes",
        stock: 15,
        image: "images/wall-paint.png",
        description: "Suitable for adding colour and a protective finish to interior or exterior walls, depending on the paint specification.",
        specifications: {
            Type: "Wall paint",
            Application: "Surface finishing",
            Usage: "Interior or exterior walls"
        }
    },

    {
        id: 11,
        name: "Paint Brush",
        price: 250,
        category: "Paints & Finishes",
        stock: 8,
        image: "images/paint-brush.png",
        description: "Designed for applying paint to walls, surfaces and other finishing projects.",
        specifications: {
            Type: "Paint application tool",
            Application: "Painting",
            Usage: "Surface finishing"
        }
    },


    // TOOLS AND EQUIPMENT

    {
        id: 12,
        name: "Hand Tools Set",
        price: 650,
        category: "Tools & Equipment",
        stock: 20,
        image: "images/hand-tools.png",
        description: "A collection of essential tools for household repairs and general maintenance.",
        specifications: {
            Type: "Hand tools",
            Application: "Repairs and maintenance",
            Usage: "Household and general work"
        }
    },

    {
        id: 13,
        name: "Hammer",
        price: 500,
        category: "Tools & Equipment",
        stock: 2,
        image: "images/hammer.png",
        description: "A useful hand tool for driving nails and carrying out general repair work.",
        specifications: {
            Type: "Hand tool",
            Application: "Driving nails",
            Usage: "Construction and repairs"
        }
    },

    {
        id: 14,
        name: "Measuring Tape",
        price: 300,
        category: "Tools & Equipment",
        stock: 35,
        image: "images/measuring-tape.png",
        description: "Helps measure lengths and dimensions during construction and DIY projects.",
        specifications: {
            Type: "Measuring tool",
            Application: "Length measurement",
            Usage: "Construction and DIY"
        }
    },


    // ROOFING MATERIALS

    {
        id: 15,
        name: "Roofing Sheets",
        price: 1800,
        category: "Roofing Materials",
        stock: 10,
        image: "images/roofing-sheets.png",
        description: "Used for covering and protecting buildings from weather elements.",
        specifications: {
            Type: "Roofing material",
            Application: "Roof covering",
            Usage: "Building construction"
        }
    },

    {
        id: 16,
        name: "Roofing Nails",
        price: 350,
        category: "Roofing Materials",
        stock: 0,
        image: "images/roofing-nails.png",
        description: "Designed for fastening roofing materials during installation.",
        specifications: {
            Type: "Roofing fastener",
            Application: "Roofing installation",
            Usage: "Securing roofing materials"
        }
    },


    // SECURITY

    {
        id: 17,
        name: "Door Lock Set",
        price: 1200,
        category: "Security",
        stock: 7,
        image: "images/door-lock-set.png",
        description: "Provides a locking mechanism for doors in residential and commercial spaces.",
        specifications: {
            Type: "Door locking hardware",
            Application: "Door security",
            Usage: "Residential and commercial doors"
        }
    },

    {
        id: 18,
        name: "Padlock",
        price: 450,
        category: "Security",
        stock: 22,
        image: "images/padlock.png",
        description: "A portable locking solution for securing gates, doors and storage areas.",
        specifications: {
            Type: "Portable lock",
            Application: "Security",
            Usage: "Gates, doors and storage"
        }
    },


    // GENERAL SUPPLIES

    {
        id: 19,
        name: "Wheelbarrow",
        price: 4500,
        category: "General Supplies",
        stock: 4,
        image: "images/wheelbarrow.png",
        description: "Useful for transporting construction materials, soil and other heavy loads.",
        specifications: {
            Type: "Material handling equipment",
            Application: "Transportation",
            Usage: "Construction and gardening"
        }
    },

    {
        id: 20,
        name: "Safety Gloves",
        price: 350,
        category: "General Supplies",
        stock: 50,
        image: "images/safety-gloves.png",
        description: "Help protect hands during construction, maintenance and material handling tasks.",
        specifications: {
            Type: "Protective equipment",
            Application: "Hand protection",
            Usage: "Construction and maintenance"
        }
    }

];


// =============================================
// 2. LOAD SHOPPING CART
// =============================================

let savedCart = [];

try {

    savedCart = JSON.parse(
        localStorage.getItem("buildmartCart") || "[]"
    );

} catch (error) {

    console.error("Error loading cart:", error);

    savedCart = [];

}


let cart = [];

if (Array.isArray(savedCart)) {

    savedCart.forEach(function(item) {

        const product = products.find(function(p) {
            return p.id === Number(item.id);
        });

        if (!product) {
            return;
        }

        const quantity = Math.max(
            1,
            Math.floor(Number(item.quantity) || 1)
        );

        const existingProduct = cart.find(function(p) {
            return p.id === product.id;
        });

        if (existingProduct) {

            existingProduct.quantity = Math.min(
                existingProduct.quantity + quantity,
                product.stock
            );

        } else if (product.stock > 0) {

            cart.push({
                ...product,
                quantity: Math.min(quantity, product.stock)
            });

        }

    });

}


// =============================================
// 3. SAVE CART
// =============================================

function saveCart() {

    localStorage.setItem(
        "buildmartCart",
        JSON.stringify(cart)
    );

}


// =============================================
// 4. UPDATE CART COUNTER
// =============================================

function updateCartCount() {

    const cartCount = document.querySelector("#cart-count");

    if (!cartCount) {
        return;
    }

    const totalQuantity = cart.reduce(function(total, product) {

        return total + product.quantity;

    }, 0);

    cartCount.textContent = totalQuantity;

}


// =============================================
// 5. ADD PRODUCT TO CART
// =============================================

function addToCart(productId) {

    const product = products.find(function(item) {
        return item.id === Number(productId);
    });

    if (!product) {
        alert("Product not found.");
        return;
    }

    if (product.stock <= 0) {
        alert("Sorry, this product is out of stock.");
        return;
    }

    const quantityInput = document.querySelector("#product-quantity");

    const selectedQuantity = quantityInput
        ? Number(quantityInput.value)
        : 1;

    if (
        !Number.isInteger(selectedQuantity) ||
        selectedQuantity < 1
    ) {

        alert("Please enter a valid quantity.");

        return;

    }

    const existingProduct = cart.find(function(item) {
        return item.id === product.id;
    });

    const currentQuantity = existingProduct
        ? existingProduct.quantity
        : 0;

    const newQuantity = currentQuantity + selectedQuantity;

    if (newQuantity > product.stock) {

        alert(
            "Sorry, only " +
            (product.stock - currentQuantity) +
            " more units are available."
        );

        return;

    }

    if (existingProduct) {

        existingProduct.quantity = newQuantity;

    } else {

        cart.push({
            ...product,
            quantity: selectedQuantity
        });

    }

    saveCart();

    updateCartCount();

    alert(
        selectedQuantity +
        " x " +
        product.name +
        " added to cart!"
    );

}


// =============================================
// 6. DISPLAY CART
// =============================================

function displayCart() {

    const cartItems = document.querySelector("#cart-items");

    const cartTotal = document.querySelector("#cart-total");

    if (!cartItems || !cartTotal) {
        return;
    }

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your shopping cart is empty.
            </p>
        `;

        cartTotal.textContent = "0";

        return;

    }

    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach(function(product) {

        const subtotal = product.price * product.quantity;

        total += subtotal;

        cartItems.innerHTML += `

            <div class="cart-item">

                <div class="cart-item-image">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        onerror="this.style.display='none';"
                    >
                </div>

                <div class="cart-product-details">

                    <h3>${product.name}</h3>

                    <p>
                        Unit Price: KES
                        ${product.price.toLocaleString()}
                    </p>

                    <p>
                        Subtotal: KES
                        ${subtotal.toLocaleString()}
                    </p>

                </div>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${product.id}, -1)">
                        -
                    </button>

                    <span>${product.quantity}</span>

                    <button onclick="changeQuantity(${product.id}, 1)">
                        +
                    </button>

                </div>

                <button
                    class="remove-button"
                    onclick="removeFromCart(${product.id})">
                    Remove
                </button>

            </div>

        `;

    });

    cartTotal.textContent = total.toLocaleString();

}


// =============================================
// 7. CHANGE PRODUCT QUANTITY
// =============================================

function changeQuantity(productId, change) {

    const product = cart.find(function(item) {
        return item.id === Number(productId);
    });

    if (!product) {
        return;
    }

    const inventoryProduct = products.find(function(item) {
        return item.id === product.id;
    });

    if (!inventoryProduct) {
        return;
    }

    const newQuantity = product.quantity + change;

    if (newQuantity <= 0) {

        removeFromCart(productId);

        return;

    }

    if (newQuantity > inventoryProduct.stock) {

        alert(
            "Sorry, maximum available stock is " +
            inventoryProduct.stock + "."
        );

        return;

    }

    product.quantity = newQuantity;

    saveCart();

    displayCart();

    updateCartCount();

}


// =============================================
// 8. REMOVE PRODUCT FROM CART
// =============================================

function removeFromCart(productId) {

    cart = cart.filter(function(item) {
        return item.id !== Number(productId);
    });

    saveCart();

    displayCart();

    updateCartCount();

}


// =============================================
// 9. DISPLAY PRODUCT CATALOGUE
// =============================================

function displayProducts(productArray, container = null) {

    const productList = container || document.querySelector("#product-list");

    const productCount = document.querySelector("#product-count");

    if (!productList) {
        return;
    }

    productList.innerHTML = "";

    if (productArray.length === 0) {

        productList.innerHTML = `
            <p class="no-products">
                No products found. Try another search.
            </p>
        `;

        if (productCount) {
            productCount.textContent = "0 products found";
        }

        return;

    }

    productArray.forEach(function(product) {

        let stockStatus = "";

        let stockClass = "";

        if (product.stock === 0) {

            stockStatus = "Out of Stock";
            stockClass = "out-of-stock";

        } else if (product.stock <= 5) {

            stockStatus = "Low Stock";
            stockClass = "low-stock";

        } else {

            stockStatus = "In Stock";
            stockClass = "in-stock";

        }

        productList.innerHTML += `

            <div class="catalogue-card">

                <div class="catalogue-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        onerror="
                            this.style.display='none';
                            this.nextElementSibling.style.display='flex';
                        "
                    >

                    <span
                        class="image-placeholder"
                        style="display: none;">
                        Image Coming Soon
                    </span>

                </div>

                <div class="catalogue-details">

                    <p class="product-category">
                        ${product.category}
                    </p>

                    <h3>
                        <a
                            href="product.html?id=${product.id}"
                            class="product-link">
                            ${product.name}
                        </a>
                    </h3>

                    <p class="catalogue-price">
                        KES ${product.price.toLocaleString()}
                    </p>

                    <p class="stock-status ${stockClass}">
                        ${stockStatus}
                    </p>

                    <button
                        onclick="addToCart(${product.id})"
                        ${product.stock === 0 ? "disabled" : ""}>

                        ${product.stock === 0
                            ? "Unavailable"
                            : "Add to Cart"}

                    </button>

                </div>

            </div>

        `;

    });

    if (productCount) {

        productCount.textContent =
            productArray.length + " products found";

    }

}

function displayRelatedProducts() {

    const relatedContainer = document.querySelector("#related-products");

    if (!relatedContainer) {
        return;
    }

    const productId = Number(
        new URLSearchParams(window.location.search).get("id")
    );

    const currentProduct = products.find(function(product) {
        return product.id === productId;
    });

    if (!currentProduct) {
        relatedContainer.innerHTML = "<p>Product not found.</p>";
        return;
    }

    const relatedProducts = products
        .filter(function(product) {
            return product.category === currentProduct.category &&
                   product.id !== currentProduct.id;
        })
        .slice(0, 4);

    if (relatedProducts.length === 0) {
        relatedContainer.innerHTML = "<p>No related products available.</p>";
        return;
    }

    displayProducts(relatedProducts, relatedContainer);

}

function saveRecentlyViewed(productId) {

    let recentlyViewed = JSON.parse(
        localStorage.getItem("buildmartRecentlyViewed")
    ) || [];

    // Remove the product if it already exists
    recentlyViewed = recentlyViewed.filter(function(id) {
        return id !== productId;
    });

    // Put the current product first
    recentlyViewed.unshift(productId);

    // Remember a maximum of 5 products
    recentlyViewed = recentlyViewed.slice(0, 5);

    localStorage.setItem(
        "buildmartRecentlyViewed",
        JSON.stringify(recentlyViewed)
    );

}

function displayRecentlyViewed(currentProductId) {

    const container = document.querySelector("#recently-viewed");

    if (!container) {
        return;
    }

    const recentlyViewed = JSON.parse(
        localStorage.getItem("buildmartRecentlyViewed")
    ) || [];

    const viewedProducts = recentlyViewed
        .filter(function(id) {
            return id !== currentProductId;
        })
        .map(function(id) {
            return products.find(function(product) {
                return product.id === id;
            });
        })
        .filter(Boolean);

    if (viewedProducts.length === 0) {
        container.innerHTML = "<p>Browse more products to build your viewing history.</p>";
        return;
    }

    displayProducts(viewedProducts.slice(0, 4), container);

}


// =============================================
// 10. SEARCH AND FILTER PRODUCTS
// =============================================

function searchProducts() {

    const searchInput = document.querySelector("#product-search");

    const categoryFilter = document.querySelector("#category-filter");

    const sortFilter = document.querySelector("#sort-products");

    const searchTerm = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const selectedCategory = categoryFilter
        ? categoryFilter.value
        : "all";

    const selectedSort = sortFilter
        ? sortFilter.value
        : "default";

    let filteredProducts = products.filter(function(product) {

        const matchesName = product.name
            .toLowerCase()
            .includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesName && matchesCategory;

    });

    if (selectedSort === "low-high") {

        filteredProducts.sort(function(a, b) {
            return a.price - b.price;
        });

    } else if (selectedSort === "high-low") {

        filteredProducts.sort(function(a, b) {
            return b.price - a.price;
        });

    } else if (selectedSort === "name") {

        filteredProducts.sort(function(a, b) {
            return a.name.localeCompare(b.name);
        });

    }

    displayProducts(filteredProducts);

}


// =============================================
// 11. INITIALIZE PRODUCT CATALOGUE
// =============================================

const searchInput = document.querySelector("#product-search");

const categoryFilter = document.querySelector("#category-filter");

const sortFilter = document.querySelector("#sort-products");

if (searchInput) {
    searchInput.addEventListener("input", searchProducts);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", searchProducts);
}

if (sortFilter) {
    sortFilter.addEventListener("change", searchProducts);
}

// READ CATEGORY FROM URL

if (categoryFilter) {

    const urlParameters = new URLSearchParams(window.location.search);

    const requestedCategory = urlParameters.get("category");

    if (requestedCategory) {

        const categoryExists = Array.from(categoryFilter.options).some(
            option => option.value === requestedCategory
        );

        if (categoryExists) {
            categoryFilter.value = requestedCategory;
        }

    }

}

// DISPLAY PRODUCTS USING SELECTED CATEGORY

if (searchInput || categoryFilter || sortFilter) {
    searchProducts();
}


// =============================================
// 12. DISPLAY INDIVIDUAL PRODUCT DETAILS
// =============================================

function displayProductDetails() {

    const productDetails = document.querySelector("#product-details");

    if (!productDetails) {
        return;
    }

    const urlParameters = new URLSearchParams(window.location.search);

    const productId = Number(urlParameters.get("id"));

    const product = products.find(function(item) {
        return item.id === productId;
    });

    if (!product) {

        productDetails.innerHTML = `
            <h2>Product Not Found</h2>
            <p>Sorry, we could not find this product.</p>
            <a href="products.html">Return to Products</a>
        `;

        return;

    }

    let stockStatus = "";

    let stockClass = "";

    if (product.stock === 0) {

        stockStatus = "Out of Stock";
        stockClass = "out-of-stock";

    } else if (product.stock <= 5) {

        stockStatus = "Low Stock";
        stockClass = "low-stock";

    } else {

        stockStatus = "In Stock";
        stockClass = "in-stock";

    }

    // Generate specifications table rows

    const specificationsHTML = Object.entries(
        product.specifications || {}
    ).map(function([key, value]) {

        return `
            <tr>
                <th>${key}</th>
                <td>${value}</td>
            </tr>
        `;

    }).join("");

    // Display product information

    productDetails.innerHTML = `

        <div class="product-detail-image">

            <img
                src="${product.image}"
                alt="${product.name}"
                onerror="this.style.display='none';"
            >

        </div>

        <div class="product-detail-info">

            <p class="product-category">
                ${product.category}
            </p>

            <h1>${product.name}</h1>

            <h2 class="catalogue-price">
                KES ${product.price.toLocaleString()}
            </h2>

            <p class="stock-status ${stockClass}">
                ${stockStatus}
            </p>

            <p class="product-description">
                ${product.description}
            </p>

            <p class="available-quantity">
                <strong>Available quantity:</strong>
                ${product.stock}
            </p>

            <div class="quantity-selector">

                <label for="product-quantity">
                    Quantity:
                </label>

                <input
                    type="number"
                    id="product-quantity"
                    value="1"
                    min="1"
                    max="${product.stock}"
                    ${product.stock === 0 ? "disabled" : ""}
                >

            </div>

            <button
                onclick="addToCart(${product.id})"
                ${product.stock === 0 ? "disabled" : ""}>

                ${product.stock === 0
                    ? "Unavailable"
                    : "Add to Cart"}

            </button>

        </div>

        <div class="product-specifications">

            <h2>Product Specifications</h2>

            <table>

                <tbody>
                    ${specificationsHTML}
                </tbody>

            </table>

        </div>

    `;

        // Save and display recently viewed products
    saveRecentlyViewed(product.id);
    displayRecentlyViewed(product.id);

}


// =============================================
// 13. WHATSAPP ORDERING
// =============================================

function sendOrderToWhatsApp() {

    if (cart.length === 0) {

        alert(
            "Your shopping cart is empty. Add products before ordering."
        );

        return;

    }

    const phoneNumber = "254735371954";

    let message = "Hello BuildMart Hardware!\n";

    message += "I would like to place an order.\n\n";

    message += "*MY ORDER DETAILS*\n";

    message += "--------------------------\n";

    let total = 0;

    cart.forEach(function(product, index) {

        const subtotal = product.price * product.quantity;

        total += subtotal;

        message += `\n${index + 1}. *${product.name}*\n`;

        message += `Quantity: ${product.quantity}\n`;

        message += `Unit Price: KES ${product.price.toLocaleString()}\n`;

        message += `Subtotal: KES ${subtotal.toLocaleString()}\n`;

    });

    message += "\n--------------------------\n";

    message += `*GRAND TOTAL: KES ${total.toLocaleString()}*\n\n`;

    message += "Please assist me with order confirmation and delivery arrangements.";

    const whatsappURL =
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

}


// Connect WhatsApp ordering button

const checkoutButton = document.querySelector("#checkout-button");

if (checkoutButton) {

    checkoutButton.addEventListener(
        "click",
        sendOrderToWhatsApp
    );

}

// =============================================
// 13. WHATSAPP ORDERING WITH CUSTOMER DETAILS
// =============================================

const checkoutForm = document.querySelector("#checkout-form");

if (checkoutForm) {

    checkoutForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Check whether the cart is empty
        if (cart.length === 0) {

            alert("Your shopping cart is empty. Add products before ordering.");

            return;

        }

        // Get customer details
        const customerName = document.querySelector("#checkout-name").value.trim();

        const customerPhone = document.querySelector("#checkout-phone").value.trim();

        const deliveryLocation = document.querySelector("#checkout-location").value.trim();

        const deliveryAddress = document.querySelector("#checkout-address").value.trim();

        const deliveryMethod = document.querySelector("#delivery-method").value;

        // WhatsApp business number
        const phoneNumber = "254735371954";

        // Start building the WhatsApp message
        let message = "Hello BuildMart Hardware!\n\n";

        message += "*NEW CUSTOMER ORDER*\n\n";

        message += "*CUSTOMER INFORMATION*\n";

        message += `Name: ${customerName}\n`;

        message += `Phone: ${customerPhone}\n`;

        message += `Location: ${deliveryLocation}\n`;

        message += `Address: ${deliveryAddress}\n`;

        message += `Order Method: ${deliveryMethod}\n\n`;

        message += "*ORDER DETAILS*\n";

        message += "--------------------------\n";

        let total = 0;

        cart.forEach(function(product, index) {

            const subtotal = product.price * product.quantity;

            total += subtotal;

            message += `\n${index + 1}. ${product.name}\n`;

            message += `Quantity: ${product.quantity}\n`;

            message += `Unit Price: KES ${product.price.toLocaleString()}\n`;

            message += `Subtotal: KES ${subtotal.toLocaleString()}\n`;

        });

        message += "\n--------------------------\n";

        message += `*GRAND TOTAL: KES ${total.toLocaleString()}*\n\n`;

        message += "Please confirm my order and advise on payment and delivery.";

        // Create WhatsApp link
        const whatsappURL =
            `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

        // Open WhatsApp
        window.open(whatsappURL, "_blank");

    });

}

// MOBILE NAVIGATION MENU

const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("header nav");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function() {

        navigation.classList.toggle("active");

        const isOpen = navigation.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen ? "&times;" : "☰";

    });

}

// =============================================
// 14. INITIALIZE WEBSITE
// =============================================

saveCart();

updateCartCount();

displayCart();

displayProductDetails();

displayRelatedProducts();

// =============================================
// END OF BUILDMART JAVASCRIPT
// =============================================