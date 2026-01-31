// Principio de Responsabilidad Única (SRP)
export class Product {
    constructor(id, name, price, description, image) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.description = description;
        this.image = image;
    }
}

export class ProductManager {
    constructor(storage, ui) {
        this.storage = storage;
        this.ui = ui;
        this.products = [];
    }
    
    loadProducts() {
        this.products = this.storage.getProducts();
        this.renderProducts();
    }
    
    renderProducts() {
        const container = document.getElementById('products-container');
        if (!container) return;
        
        container.innerHTML = '';
        
        this.products.forEach(product => {
            const productElement = this.ui.createProductElement(product);
            const addToCartBtn = productElement.querySelector('.add-to-cart');
            
            addToCartBtn.addEventListener('click', () => {
                window.cartManager?.addToCart(product.id);
            });
            
            container.appendChild(productElement);
        });
    }
    
    getProduct(id) {
        return this.products.find(p => p.id === id);
    }
    
    addProduct(productData) {
        const newProduct = new Product(
            Date.now().toString(),
            productData.name,
            productData.price,
            productData.description,
            productData.image
        );
        
        this.products.push(newProduct);
        this.storage.saveProducts(this.products);
        this.renderProducts();
        return newProduct;
    }
    
    removeProduct(productId) {
        this.products = this.products.filter(p => p.id !== productId);
        this.storage.saveProducts(this.products);
        this.renderProducts();
    }
}