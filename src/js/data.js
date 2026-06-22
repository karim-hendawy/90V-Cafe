// category data
const categories = [
    {
        id: 'drinks',
        name: 'Drinks',
        image: './src/img/drinks.jpeg'
    },
    {
        id: 'pizza',
        name: 'Pizza',
        image: './src/img/pizza.jpeg'
    },
    {
        id: 'crepes',
        name: 'Crepes',
        image: './src/img/crepes.jpeg'
    },
    {
        id: 'desserts',
        name: 'Desserts',
        image: './src/img/desserts.jpeg'
    },
    {
        id: 'grills',
        name: 'Grills',
        image: './src/img/grills.jpeg'
    },
    {
        id: 'pasta',
        name: 'Pasta',
        image: './src/img/pasta.jpeg'
    },
];

const products = [
    {
        id: 'cold-brew',
        categoryId: 'drinks',
        name: 'Cold Brew Coffee',
        description: 'Smooth iced coffee with a rich, mellow finish.',
        price: '$5.50',
        image: './src/img/drinks.jpeg',
        tags: ['Cold', 'Coffee']
    },
    {
        id: 'mango-smoothie',
        categoryId: 'drinks',
        name: 'Mango Smoothie',
        description: 'Fresh mango blended with creamy yogurt.',
        price: '$6.00',
        image: './src/img/drinks.jpeg',
        tags: ['Cold', 'Fruit']
    },
    {
        id: 'spiced-latte',
        categoryId: 'drinks',
        name: 'Spiced Latte',
        description: 'Warm latte with cinnamon and cardamom notes.',
        price: '$5.75',
        image: './src/img/drinks.jpeg',
        tags: ['Hot', 'Coffee']
    },
    {
        id: 'margherita',
        categoryId: 'pizza',
        name: 'Margherita Pizza',
        description: 'Classic tomato, mozzarella and fresh basil.',
        price: '$12.00',
        image: './src/img/pizza.jpeg',
        tags: ['Classic', 'Veg']
    },
    {
        id: 'pepperoni',
        categoryId: 'pizza',
        name: 'Pepperoni Pizza',
        description: 'Crispy crust topped with spicy pepperoni.',
        price: '$13.50',
        image: './src/img/pizza.jpeg',
        tags: ['Meat', 'Spicy']
    },
    {
        id: 'veggie-supreme',
        categoryId: 'pizza',
        name: 'Veggie Supreme',
        description: 'Colorful veggies with melted cheese.',
        price: '$13.00',
        image: './src/img/pizza.jpeg',
        tags: ['Veg', 'Fresh']
    },
    {
        id: 'nutella-crepe',
        categoryId: 'crepes',
        name: 'Nutella Crepe',
        description: 'Sweet crepe filled with Nutella and berries.',
        price: '$8.50',
        image: './src/img/crepes.jpeg',
        tags: ['Sweet', 'Dessert']
    },
    {
        id: 'strawberry-crepe',
        categoryId: 'crepes',
        name: 'Strawberry Crepe',
        description: 'Fresh strawberries and whipped cream.',
        price: '$8.75',
        image: './src/img/crepes.jpeg',
        tags: ['Sweet', 'Fruit']
    },
    {
        id: 'savory-cheese-crepe',
        categoryId: 'crepes',
        name: 'Savory Cheese Crepe',
        description: 'Cheesy crepe with mushrooms and herbs.',
        price: '$9.00',
        image: './src/img/crepes.jpeg',
        tags: ['Savory', 'Cheese']
    },
    {
        id: 'cheesecake',
        categoryId: 'desserts',
        name: 'Cheesecake',
        description: 'Creamy cheesecake topped with berries.',
        price: '$7.50',
        image: './src/img/desserts.jpeg',
        tags: ['Cake', 'Dessert']
    },
    {
        id: 'chocolate-brownie',
        categoryId: 'desserts',
        name: 'Chocolate Brownie',
        description: 'Rich chocolate brownie with nuts.',
        price: '$6.50',
        image: './src/img/desserts.jpeg',
        tags: ['Chocolate', 'Dessert']
    },
    {
        id: 'fruit-tart',
        categoryId: 'desserts',
        name: 'Fruit Tart',
        description: 'Crispy tart filled with custard and fruit.',
        price: '$7.00',
        image: './src/img/desserts.jpeg',
        tags: ['Fresh', 'Dessert']
    },
    {
        id: 'bbq-chicken-skewer',
        categoryId: 'grills',
        name: 'BBQ Chicken Skewer',
        description: 'Smoky chicken skewer with glaze.',
        price: '$11.50',
        image: './src/img/grills.jpeg',
        tags: ['Chicken', 'Grilled']
    },
    {
        id: 'grilled-salmon',
        categoryId: 'grills',
        name: 'Grilled Salmon',
        description: 'Seasoned salmon served with lemon.',
        price: '$14.00',
        image: './src/img/grills.jpeg',
        tags: ['Seafood', 'Fish']
    },
    {
        id: 'beef-steak',
        categoryId: 'grills',
        name: 'Beef Steak',
        description: 'Juicy steak with roasted vegetables.',
        price: '$15.50',
        image: './src/img/grills.jpeg',
        tags: ['Beef', 'Grilled']
    },
    {
        id: 'spaghetti-bolognese',
        categoryId: 'pasta',
        name: 'Spaghetti Bolognese',
        description: 'Classic pasta with rich meat sauce.',
        price: '$12.50',
        image: './src/img/pasta.jpeg',
        tags: ['Meat', 'Classic']
    },
    {
        id: 'creamy-alfredo',
        categoryId: 'pasta',
        name: 'Creamy Alfredo',
        description: 'Pasta in creamy Alfredo sauce.',
        price: '$12.00',
        image: './src/img/pasta.jpeg',
        tags: ['Cream', 'Cheese']
    },
    {
        id: 'pesto-penne',
        categoryId: 'pasta',
        name: 'Pesto Penne',
        description: 'Penne with fresh basil pesto.',
        price: '$11.75',
        image: './src/img/pasta.jpeg',
        tags: ['Pesto', 'Veg']
    }
];

function getCategories() {
    return categories;
}

function getProductsByCategory(categoryId) {
    return products.filter(product => product.categoryId === categoryId);
}


