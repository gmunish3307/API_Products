const productsBox = document.querySelector("#products");
const detailsBox = document.querySelector("#productDetails");
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const message = document.querySelector("#message");

let allProducts = [];

if (productsBox) {
    getProducts();
}
if (detailsBox) {
    getProductDetails();
}

if (search) {
    search.addEventListener("input", () => {
        const text = search.value.toLowerCase();
        const filteredProducts = allProducts.filter(product => {
            return product.title.toLowerCase().includes(text);
        });

        showProducts(filteredProducts);
    });
}

if (category) {
    category.addEventListener("change", () => {
        search.value = "";

        if (category.value === "all") {
            showProducts(allProducts);
        } else {
            const filteredProducts = allProducts.filter(product => {
                return product.category === category.value;
            });

            showProducts(filteredProducts);
        }
    });
}

async function getProducts() {
    try {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();

        allProducts = data.products;
        showCategories(allProducts);
        showProducts(allProducts);
        message.textContent = "";
    } catch (error) {
        message.textContent = "Products could not be loaded.";
    }
}


function showCategories(products) {
    const categories = [];

    products.forEach(product => {
        if (!categories.includes(product.category)) {
            categories.push(product.category);
        }
    });

    categories.forEach(categoryName => {
        const option = document.createElement("option");
        option.value = categoryName;
        option.textContent = categoryName;
        category.appendChild(option);
    });
}

function showProducts(products) {
    productsBox.innerHTML = "";

    if (products.length === 0) {
        message.textContent = "No products found.";
        return;
    }

    message.textContent = "";

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>Price: $${product.price}</p>
            <a href="product.html?id=${product.id}">View Details</a>
        `;

        productsBox.appendChild(card);
    });
}

async function getProductDetails() {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");

    if (!productId) {
        message.textContent = "Product id is missing.";
        return;
    }

    try {
        const response = await fetch(`https://dummyjson.com/products/${productId}`);
        const product = await response.json();

        document.title = product.title;
        message.textContent = "";

        detailsBox.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}">
            <div class="details-text">
                <h1>${product.title}</h1>
                <p><b>Brand:</b> ${product.brand || "Not available"}</p>
                <p><b>Category:</b> ${product.category}</p>
                <p><b>Price:</b> $${product.price}</p>
                <p><b>Rating:</b> ${product.rating}</p>
                <p><b>Description:</b> ${product.description}</p>
            </div>
            <a class="button" href="index.html">Back</a>
        `;
    } catch (error) {
        message.textContent = "Product details could not be loaded.";
    }
}
