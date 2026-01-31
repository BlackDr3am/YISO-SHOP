// Principio de Abierto/Cerrado (OCP)
export class CartItem {
    constructor(product, quantity = 1) {
        this.productId = product.id;
        this.name = product.name;
        this.price = product.price;
        this.image = product.image;
        this.quantity = quantity;
    }
    
    get total() {
        return this.price * this.quantity;
    }
}

export class CartManager {
    constructor(storage, ui, productManager) {
        this.storage = storage;
        this.ui = ui;
        this.productManager = productManager;
        this.items = [];
        this.loadCart();
    }
    
    loadCart() {
        this.items = this.storage.getCart();
    }
    
    saveCart() {
        this.storage.saveCart(this.items);
    }
    
    addToCart(productId) {
        const product = this.productManager.getProduct(productId);
        if (!product) return;
        
        const existingItem = this.items.find(item => item.productId === productId);
        
        if (existingItem) {
            existingItem.quantity++;
        } else {
            this.items.push(new CartItem(product));
        }
        
        this.saveCart();
        this.updateCartDisplay();
        
        // Feedback visual
        this.ui.showNotification(`${product.name} agregado al carrito`);
    }
    
    removeFromCart(productId) {
        this.items = this.items.filter(item => item.productId !== productId);
        this.saveCart();
        this.updateCartDisplay();
    }
    
    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.productId === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.saveCart();
            this.updateCartDisplay();
        }
    }
    
    getTotal() {
        return this.items.reduce((total, item) => total + item.total, 0);
    }
    
    updateCartDisplay() {
        // Actualizar contador
        const totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('cart-count').textContent = totalItems;
        
        // Actualizar lista de items
        const container = document.getElementById('cart-items');
        if (!container) return;
        
        container.innerHTML = '';
        
        if (this.items.length === 0) {
            container.innerHTML = '<p class="empty-cart">El carrito está vacío</p>';
            document.getElementById('cart-total').textContent = '0.00';
            return;
        }
        
        this.items.forEach(item => {
            const itemElement = this.ui.createCartItemElement(item);
            
            // Botones de cantidad
            const minusBtn = itemElement.querySelector('.quantity-minus');
            const plusBtn = itemElement.querySelector('.quantity-plus');
            const quantitySpan = itemElement.querySelector('.quantity-value');
            
            minusBtn.addEventListener('click', () => {
                if (item.quantity > 1) {
                    this.updateQuantity(item.productId, item.quantity - 1);
                } else {
                    this.removeFromCart(item.productId);
                }
            });
            
            plusBtn.addEventListener('click', () => {
                this.updateQuantity(item.productId, item.quantity + 1);
            });
            
            // Botón eliminar
            const removeBtn = itemElement.querySelector('.remove-item');
            removeBtn.addEventListener('click', () => {
                this.removeFromCart(item.productId);
            });
            
            container.appendChild(itemElement);
        });
        
        // Actualizar total
        document.getElementById('cart-total').textContent = this.getTotal().toFixed(2);
    }
    
    clearCart() {
        this.items = [];
        this.saveCart();
        this.updateCartDisplay();
    }
}