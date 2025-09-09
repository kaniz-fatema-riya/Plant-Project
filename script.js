let cart = [];

// Load categories
const loadPlants = () => {
    fetch('https://openapi.programming-hero.com/api/categories/')
        .then(res => res.json())
        .then(data => displayCategories(data.categories));
};

// Load plants
const loadAllPlantsName = (categoryName = "All Trees") => {
    manageSpinner(true);
    fetch("https://openapi.programming-hero.com/api/plants")
        .then(res => res.json())
        .then(data => {
            let plants = data.plants;
            if(categoryName !== "All Trees") {
                plants = plants.filter(p => p.category === categoryName);
            }
            displayAllPlants(plants);
            manageSpinner(false);
        });
};

// Display plant cards
const displayAllPlants = (plants) => {
    const plantCards = document.getElementById('plant-cards');
    plantCards.innerHTML = "";

    plants.forEach(plant => {
        const div = document.createElement('div');
        div.className = "col-span-1 bg-white shadow-md rounded-xl p-4 space-y-4";
        div.innerHTML = `
            <img class="h-40 w-full object-cover rounded-lg" src="${plant.image}" alt="${plant.name}">
            <h3 class="font-semibold text-gray-800">${plant.name}</h3>
            <p class="text-sm text-gray-600 mb-2 cursor-pointer" onclick="showPlantModal('${plant.name}','${plant.description}','${plant.category}',${plant.price},'${plant.image}')">
                ${plant.description.slice(0,80)}...
            </p>
            <div class="flex items-center justify-between mb-3">
                <span class="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full">${plant.category}</span>
                <span class="font-semibold text-gray-800">৳${plant.price}</span>
            </div>
            <button onclick="addToCart('${plant.name}',${plant.price})" class="w-full bg-green-600 text-white font-medium py-2 rounded-full hover:bg-green-700 transition cursor-pointer">
                Add to Cart
            </button>
        `;
        plantCards.appendChild(div);
    });
};

// Add to cart
const addToCart = (name, price) => {
    const item = cart.find(i => i.name === name);
    if(item) item.quantity++;
    else cart.push({name, price, quantity:1});
    displayCart();
};

// Display cart
const displayCart = () => {
    const cartDiv = document.getElementById('cart');
    cartDiv.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        const div = document.createElement('div');
        div.className = "flex justify-between mb-2 items-center";
        div.innerHTML = `
            <span>${item.name} x ${item.quantity}</span>
            <div>
                <span>৳${item.price * item.quantity}</span>
                <span onclick="removeFromCart('${item.name}')" class="cursor-pointer ml-2"><i class="fa-solid fa-xmark"></i></span>
            </div>
        `;
        cartDiv.appendChild(div);
    });

    const totalDiv = document.createElement('div');
    totalDiv.className = "font-bold mt-2 border-t pt-2";
    totalDiv.innerHTML = `Total: ৳${total}`;
    cartDiv.appendChild(totalDiv);
};

// Remove from cart
const removeFromCart = (name) => {
    cart = cart.filter(i => i.name !== name);
    displayCart();
};

// Display categories
const displayCategories = (categories) => {
    const categoriesDiv = document.getElementById('categories');
    categoriesDiv.innerHTML = "";

    const allTrees = document.createElement('h1');
    allTrees.textContent = "All Trees";
    allTrees.className = "cursor-pointer hover:bg-green-200 py-2 px-1 rounded-lg";
    allTrees.addEventListener('click', () => {
        clearActiveCategories();
        allTrees.classList.add('bg-green-200');
        loadAllPlantsName("All Trees");
    });
    categoriesDiv.appendChild(allTrees);

    categories.forEach(c => {
        const h1 = document.createElement('h1');
        h1.textContent = c.category_name;
        h1.className = "cursor-pointer hover:bg-green-200 py-2 px-1 rounded-lg";
        h1.addEventListener('click', () => {
            clearActiveCategories();
            h1.classList.add('bg-green-200');
            loadAllPlantsName(c.category_name);
        });
        categoriesDiv.appendChild(h1);
    });

    loadAllPlantsName("All Trees");
};

// Clear active
const clearActiveCategories = () => {
    document.querySelectorAll('#categories h1').forEach(cat => cat.classList.remove('bg-green-200'));
};

// Spinner
const manageSpinner = (isLoading) => {
    const spinnerDiv = document.getElementById('spinner');
    const plantCards = document.getElementById('plant-cards');
    if(isLoading){
        spinnerDiv.classList.remove('hidden');
        plantCards.classList.add('hidden');
    } else {
        spinnerDiv.classList.add('hidden');
        plantCards.classList.remove('hidden');
    }
};

// Modal
const showPlantModal = (name, desc, category, price, image) => {
    document.getElementById('modal-name').textContent = name;
    document.getElementById('modal-desc').textContent = desc;
    document.getElementById('modal-category').textContent = category;
    document.getElementById('modal-price').textContent = `৳${price}`;
    document.getElementById('modal-image').src = image;

    const modal = document.getElementById('plant-modal');
    modal.showModal();
};

// Init
loadPlants();
