let cart = []; // To store cart items

// Load categories
const loadPlants = () => {
    const url = 'https://openapi.programming-hero.com/api/categories/';
    fetch(url)
        .then(res => res.json())
        .then(data => displayCategories(data.categories));
};

// Load plants (all or by category)
const loadAllPlantsName = (categoryName = "All Trees") => {
    manageSpinner(true); // Show spinner
    const url = "https://openapi.programming-hero.com/api/plants";
    fetch(url)
        .then(res => res.json())
        .then(data => {
            let plants = data.plants;
            if (categoryName !== "All Trees") {
                plants = plants.filter(plant => plant.category === categoryName);
            }
            displayAllPlants(plants);
            manageSpinner(false); // Hide spinner
        });
};

// Display plants
const displayAllPlants = (plants) => {
    const plantCards = document.getElementById('plant-cards');
    plantCards.innerHTML = ""; // Clear old cards

    for (let plant of plants) {
        const singlePlantCard = document.createElement('div');
        singlePlantCard.className = "col-span-1 bg-white shadow-md rounded-xl p-4 space-y-4";
        singlePlantCard.innerHTML = `
            <img class="h-40 w-full object-cover rounded-lg" src="${plant.image}" alt="${plant.name}">
            <h3 class="font-semibold text-gray-800 cursor-pointer" onclick="showPlantModal('${plant.name}', '${plant.description}', '${plant.category}', ${plant.price}, '${plant.image}')">
                ${plant.name}
            </h3>
            <p class="text-sm text-gray-600 mb-2">${plant.description}</p>
            <div class="flex items-center justify-between mb-3">
                <span class="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full">${plant.category}</span>
                <span class="font-semibold text-gray-800">৳${plant.price}</span>
            </div>
            <button onclick="addToCart('${plant.name}', ${plant.price})" class="w-full bg-green-600 text-white font-medium py-2 rounded-full hover:bg-green-700 transition cursor-pointer">
                Add to Cart
            </button>
        `;
        plantCards.appendChild(singlePlantCard);
    }
};

// Add plant to cart
const addToCart = (name, price) => {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    displayCart();
};

// Display cart items
const displayCart = () => {
    const cartDiv = document.getElementById('cart');
    cartDiv.innerHTML = ""; // Clear old items

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        const cartItem = document.createElement('div');
        cartItem.className = "flex justify-between mb-2 items-center";
        cartItem.innerHTML = `
            <span>${item.name} x ${item.quantity}</span>
            <div>
                <span>৳${item.price * item.quantity}</span>
                <span onclick="removeFromCart('${item.name}')" class="cursor-pointer ml-2"><i class="fa-solid fa-xmark"></i></span>
            </div>
        `;
        cartDiv.appendChild(cartItem);
    });

    // Total price
    const totalDiv = document.createElement('div');
    totalDiv.className = "font-bold mt-2 border-t pt-2";
    totalDiv.innerHTML = `Total: ৳${total}`;
    cartDiv.appendChild(totalDiv);
};

// Remove item from cart
const removeFromCart = (name) => {
    cart = cart.filter(item => item.name !== name);
    displayCart();
};

// Display categories
const displayCategories = (categories) => {
    const categoriesDiv = document.getElementById('categories');
    categoriesDiv.innerHTML = ""; // Clear old categories

    // Add "All Trees"
    const allTrees = document.createElement('h1');
    allTrees.textContent = "All Trees";
    allTrees.className = "cursor-pointer hover:bg-green-200 py-2 px-1 rounded-lg";
    allTrees.addEventListener('click', () => {
        clearActiveCategories();
        allTrees.classList.add('bg-green-200');
        loadAllPlantsName("All Trees");
    });
    categoriesDiv.appendChild(allTrees);

    // Add categories dynamically
    categories.forEach(category => {
        const singleCategory = document.createElement('h1');
        singleCategory.textContent = category.category_name;
        singleCategory.className = "cursor-pointer hover:bg-green-200 py-2 px-1 rounded-lg";
        singleCategory.addEventListener('click', () => {
            clearActiveCategories();
            singleCategory.classList.add('bg-green-200');
            loadAllPlantsName(category.category_name);
        });
        categoriesDiv.appendChild(singleCategory);
    });

    // Load "All Trees" by default without active state
    loadAllPlantsName("All Trees");
};

// Clear active category background
const clearActiveCategories = () => {
    const allCategories = document.querySelectorAll('#categories h1');
    allCategories.forEach(cat => cat.classList.remove('bg-green-200'));
};

// Spinner management
const manageSpinner = (isLoading) => {
    const spinnerDiv = document.getElementById('spinner');
    const plantCards = document.getElementById('plant-cards');
    if (isLoading) {
        spinnerDiv.classList.remove('hidden');
        plantCards.classList.add('hidden');
    } else {
        spinnerDiv.classList.add('hidden');
        plantCards.classList.remove('hidden');
    }
};

// Plant modal
const showPlantModal = (name, description, category, price, image) => {
    const modalImage = document.getElementById('modal-image');
    const modalName = document.getElementById('modal-name');
    const modalDesc = document.getElementById('modal-desc');
    const modalCategory = document.getElementById('modal-category');
    const modalPrice = document.getElementById('modal-price');

    modalImage.src = image;
    modalName.textContent = name;
    modalDesc.textContent = description;
    modalCategory.textContent = category;
    modalPrice.textContent = `৳${price}`;

    const modal = document.getElementById('plant-modal');
    modal.checked = true; // open daisyUI modal
};

// Initialize
loadPlants();
