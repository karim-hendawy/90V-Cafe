let appMainContent = null;
let sectionTitle = null;
let cart = [];

function initializeApp() {
    appMainContent = document.getElementById('mainContent');
    sectionTitle = document.getElementById('sectionTitle');
    if (!appMainContent || !sectionTitle) return;

    updateCartBadge();

    const categories = getCategories();
    if (!categories || categories.length === 0) {
        sectionTitle.textContent = 'Categories';
        appMainContent.innerHTML = '<p style="text-align: center; color: #5a5048;">No categories are available right now.</p>';
        return;
    }

    renderCategories(categories);
}

function renderCategories(categories) {
    sectionTitle.textContent = 'Categories';
    appMainContent.innerHTML = '';

    const grid = document.createElement('div');
    grid.className = 'category-grid';
    grid.id = 'categoryGrid';

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'category-line');
    svg.setAttribute('id', 'categoryLine');
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('id', 'categoryPath');
    svg.appendChild(path);
    grid.appendChild(svg);

    categories.forEach(category => {
        const card = document.createElement('div');
        card.className = 'category-card';
        card.addEventListener('click', () => renderCategoryProducts(category.id));

        const image = document.createElement('img');
        image.className = 'category-card__image';
        image.src = category.image || './src/img/default-category.jpg';
        image.alt = category.name || 'Category';
        image.addEventListener('load', drawCategoryLine);
        image.addEventListener('error', drawCategoryLine);

        const title = document.createElement('div');
        title.className = 'category-card__name';
        title.textContent = category.name || 'No title';

        card.appendChild(image);
        card.appendChild(title);
        grid.appendChild(card);
    });

    appMainContent.appendChild(grid);
    requestAnimationFrame(drawCategoryLine);
}

function renderCategoryProducts(categoryId) {
    const category = getCategories().find(item => item.id === categoryId);
    const products = getProductsByCategory(categoryId);
    if (!appMainContent || !category) return;

    sectionTitle.textContent = category.name;
    appMainContent.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'product-header';



    appMainContent.appendChild(header);

    const filterBar = document.createElement('div');
    filterBar.className = 'product-filter';

    const backButton = document.createElement('button');
    backButton.type = 'button';
    backButton.className = 'back-button';
    backButton.textContent = 'Back to Categories';
    backButton.addEventListener('click', () => renderCategories(getCategories()));

    const searchGroup = document.createElement('div');
    searchGroup.className = 'filter-group';
    const searchLabel = document.createElement('label');
    searchLabel.textContent = 'Search products';
    const searchInput = document.createElement('input');
    searchInput.type = 'search';
    searchInput.placeholder = 'Search item name...';
    searchGroup.appendChild(searchLabel);
    searchGroup.appendChild(searchInput);

    const tagGroup = document.createElement('div');
    tagGroup.className = 'filter-group';
    const tagLabel = document.createElement('label');
    tagLabel.textContent = 'Filter by tag';
    const tagChipList = document.createElement('div');
    tagChipList.className = 'tag-chip-list';

    const tags = Array.from(new Set(products.flatMap(item => item.tags || [])));
    let activeTag = '';

    const createTagChip = (tag) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'tag-chip';
        chip.textContent = tag || 'All';
        chip.dataset.tag = tag;
        if (!tag) chip.classList.add('active');
        chip.addEventListener('click', () => {
            activeTag = tag;
            Array.from(tagChipList.children).forEach(node => node.classList.toggle('active', node.dataset.tag === tag));
            updateProductGrid(productGrid, products, searchInput.value, activeTag);
        });
        return chip;
    };

    tagChipList.appendChild(createTagChip(''));
    tags.forEach(tag => tagChipList.appendChild(createTagChip(tag)));

    tagGroup.appendChild(tagLabel);
    tagGroup.appendChild(tagChipList);

    filterBar.appendChild(backButton);
    filterBar.appendChild(searchGroup);
    filterBar.appendChild(tagGroup);
    appMainContent.appendChild(filterBar);

    const productGrid = document.createElement('div');
    productGrid.className = 'product-grid';
    appMainContent.appendChild(productGrid);

    const update = () => updateProductGrid(productGrid, products, searchInput.value, activeTag);
    searchInput.addEventListener('input', update);
    update();
}

function updateProductGrid(grid, products, query, selectedTag) {
    const filtered = products.filter(product => {
        const text = [product.name, product.description, ...(product.tags || [])].join(' ').toLowerCase();
        const matchesQuery = !query || text.includes(query.toLowerCase());
        const matchesTag = !selectedTag || product.tags?.includes(selectedTag);
        return matchesQuery && matchesTag;
    });

    grid.innerHTML = '';

    if (filtered.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'category-empty';
        empty.textContent = 'No matching products found.';
        grid.appendChild(empty);
        return;
    }

    filtered.forEach(product => grid.appendChild(createProductCard(product)));
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.productId = product.id;

    const image = document.createElement('img');
    image.className = 'product-card__image';
    image.src = product.image || './src/img/default-category.jpg';
    image.alt = product.name;

    const details = document.createElement('div');
    details.className = 'product-card__details';

    const name = document.createElement('h3');
    name.className = 'product-card__name';
    name.textContent = product.name;

    const description = document.createElement('p');
    description.className = 'product-card__description';
    description.textContent = product.description;

    const quantityControl = createQuantityControl();

    const buttonGroup = document.createElement('div');
    buttonGroup.className = 'product-card__actions';

    const addButton = document.createElement('button');
    addButton.type = 'button';
    addButton.className = 'product-add-button';
    addButton.textContent = 'Add to cart';
    addButton.addEventListener('click', () => {
        const quantity = Number(card.querySelector('.quantity-value').textContent) || 1;
        addToCart(product, quantity);
    });

    buttonGroup.appendChild(addButton);

    const meta = document.createElement('div');
    meta.className = 'product-card__meta';

    const price = document.createElement('span');
    price.className = 'product-card__price';
    price.textContent = product.price;

    const tag = document.createElement('span');
    tag.className = 'product-card__tag';
    tag.textContent = product.tags?.[0] || 'Menu';

    meta.appendChild(price);
    meta.appendChild(tag);

    details.appendChild(name);
    details.appendChild(description);
    details.appendChild(quantityControl);
    details.appendChild(buttonGroup);
    details.appendChild(meta);
    card.appendChild(image);
    card.appendChild(details);

    return card;
}

function createQuantityControl() {
    const container = document.createElement('div');
    container.className = 'quantity-control';

    const label = document.createElement('span');
    label.className = 'quantity-label';
    label.textContent = 'Quantity';

    const controls = document.createElement('div');
    controls.className = 'quantity-buttons';

    const minus = document.createElement('button');
    minus.type = 'button';
    minus.className = 'quantity-button';
    minus.textContent = '-';

    const value = document.createElement('span');
    value.className = 'quantity-value';
    value.textContent = '1';

    const plus = document.createElement('button');
    plus.type = 'button';
    plus.className = 'quantity-button';
    plus.textContent = '+';

    const update = (delta) => {
        let count = Number(value.textContent) + delta;
        if (count < 1) count = 1;
        value.textContent = String(count);
    };

    minus.addEventListener('click', () => update(-1));
    plus.addEventListener('click', () => update(1));

    controls.appendChild(minus);
    controls.appendChild(value);
    controls.appendChild(plus);
    container.appendChild(label);
    container.appendChild(controls);

    return container;
}

function addToCart(product, quantity) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity,
            notes: product.description || ''
        });
    }

    updateCartBadge();
    showToast(`${quantity} x ${product.name} added to cart`);
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (!badge) return;
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = totalItems;
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartBadge();
    renderCartView();
}

function formatCartInvoice() {
    if (cart.length === 0) return 'Your cart is empty.';

    const lines = cart.map(item => `${item.quantity} x ${item.name} - ${item.price}`);
    const total = cart.reduce((sum, item) => {
        const value = Number(item.price.replace(/[^0-9.]/g, '')) || 0;
        return sum + value * item.quantity;
    }, 0);

    return `${lines.join('\n')}\n\nTotal: ${total.toFixed(2)}`;
}

function sendInvoiceToWhatsApp() {
    if (cart.length === 0) {
        showToast('Cart is empty. Add products first.');
        return;
    }

    const message = encodeURIComponent(`Hello V90 Cafe,\n\nI would like to order:\n\n${formatCartInvoice()}\n\nThank you!`);
    const phone = '201091814133'; // replace with the cafe WhatsApp number
    const url = `https://wa.me/${phone}?text=${message}`;
    window.open(url, '_blank');
}

function navigateTo(page) {
    if (page === 'cart') {
        renderCartView();
    } else if (page === 'home') {
        renderCategories(getCategories());
    }
}

function renderCartView() {
    sectionTitle.textContent = 'Your Cart';
    appMainContent.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'product-header';
    const title = document.createElement('h2');
    title.textContent = 'Order Summary';
    header.appendChild(title);

    const subtitle = document.createElement('p');
    subtitle.className = 'product-subtitle';
    subtitle.textContent = cart.length === 0 ? 'Your cart is empty.' : `You have ${cart.reduce((sum, item) => sum + item.quantity, 0)} items ready to send.`;
    header.appendChild(subtitle);
    appMainContent.appendChild(header);

    const cartList = document.createElement('div');
    cartList.className = 'cart-page';

    if (cart.length === 0) {
        const emptyMessage = document.createElement('p');
        emptyMessage.className = 'category-empty';
        emptyMessage.textContent = 'Add products from the menu and then send them all in one invoice.';
        appMainContent.appendChild(emptyMessage);
    } else {
        cart.forEach(item => {
            const row = document.createElement('div');
            row.className = 'cart-item';

            const info = document.createElement('div');
            info.className = 'cart-item__info';

            const name = document.createElement('h3');
            name.textContent = item.name;
            name.className = 'cart-item__name';

            const qty = document.createElement('p');
            qty.textContent = `Quantity: ${item.quantity}`;
            qty.className = 'cart-item__meta';

            const price = document.createElement('p');
            price.textContent = item.price;
            price.className = 'cart-item__price';

            const removeButton = document.createElement('button');
            removeButton.type = 'button';
            removeButton.className = 'remove-button';
            removeButton.textContent = 'Remove';
            removeButton.addEventListener('click', () => removeFromCart(item.id));

            info.appendChild(name);
            info.appendChild(qty);
            info.appendChild(price);
            row.appendChild(info);
            row.appendChild(removeButton);
            cartList.appendChild(row);
        });

        const totalValue = cart.reduce((sum, item) => {
            const value = Number(item.price.replace(/[^0-9.]/g, '')) || 0;
            return sum + value * item.quantity;
        }, 0);

        const summary = document.createElement('div');
        summary.className = 'cart-summary';

        const totalLabel = document.createElement('span');
        totalLabel.textContent = 'Total';
        totalLabel.className = 'cart-summary__label';

        const totalAmount = document.createElement('span');
        totalAmount.textContent = totalValue.toFixed(2);
        totalAmount.className = 'cart-summary__amount';

        summary.appendChild(totalLabel);
        summary.appendChild(totalAmount);
        appMainContent.appendChild(cartList);
        appMainContent.appendChild(summary);
    }

    const actionButtons = document.createElement('div');
    actionButtons.className = 'cart-actions';

    if (cart.length > 0) {
        const sendButton = document.createElement('button');
        sendButton.type = 'button';
        sendButton.className = 'product-add-button';
        sendButton.textContent = 'Send invoice on WhatsApp';
        sendButton.addEventListener('click', sendInvoiceToWhatsApp);
        actionButtons.appendChild(sendButton);
    }

    const continueButton = document.createElement('button');
    continueButton.type = 'button';
    continueButton.className = 'back-button';
    continueButton.textContent = 'Continue browsing';
    continueButton.addEventListener('click', () => renderCategories(getCategories()));

    actionButtons.appendChild(continueButton);
    appMainContent.appendChild(actionButtons);
}

function showToast(message) {
    const toast = document.getElementById('toastNotification');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

function drawCategoryLine() {
    const grid = document.getElementById('categoryGrid');
    if (!grid) return;

    const svg = document.getElementById('categoryLine');
    const path = document.getElementById('categoryPath');
    const cards = grid.querySelectorAll('.category-card');

    if (!svg || !path || cards.length < 2) return;

    const gridRect = grid.getBoundingClientRect();
    svg.setAttribute('width', gridRect.width);
    svg.setAttribute('height', gridRect.height);
    svg.setAttribute('viewBox', `0 0 ${gridRect.width} ${gridRect.height}`);

    const points = Array.from(cards).map(card => {
        const img = card.querySelector('.category-card__image');
        const r = img.getBoundingClientRect();
        return {
            x: r.left - gridRect.left + r.width / 2,
            y: r.top - gridRect.top + r.height / 2
        };
    });

    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
        const p0 = points[i];
        const p1 = points[i + 1];
        const midX = (p0.x + p1.x) / 2;
        d += ` Q ${midX} ${p0.y}, ${midX} ${(p0.y + p1.y) / 2}`;
        d += ` Q ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
    }

    path.setAttribute('d', d);
}

window.addEventListener('DOMContentLoaded', initializeApp);
window.addEventListener('resize', drawCategoryLine);
