// Principio de Inversión de Dependencias (DIP)
export class StorageManager {
    constructor() {
        this.PRODUCTS_KEY = 'tienda_digital_products';
        this.CART_KEY = 'tienda_digital_cart';
        this.COMMENTS_KEY = 'tienda_digital_comments';
    }
    
    // Productos
    getProducts() {
        try {
            const products = localStorage.getItem(this.PRODUCTS_KEY);
            return products ? JSON.parse(products) : this.getDefaultProducts();
        } catch (error) {
            console.error('Error loading products:', error);
            return this.getDefaultProducts();
        }
    }
    
    saveProducts(products) {
        try {
            localStorage.setItem(this.PRODUCTS_KEY, JSON.stringify(products));
        } catch (error) {
            console.error('Error saving products:', error);
        }
    }
    
    // Carrito
    getCart() {
        try {
            const cart = localStorage.getItem(this.CART_KEY);
            return cart ? JSON.parse(cart) : [];
        } catch (error) {
            console.error('Error loading cart:', error);
            return [];
        }
    }
    
    saveCart(cart) {
        try {
            localStorage.setItem(this.CART_KEY, JSON.stringify(cart));
        } catch (error) {
            console.error('Error saving cart:', error);
        }
    }
    
    // Comentarios
    getComments() {
        try {
            const comments = localStorage.getItem(this.COMMENTS_KEY);
            return comments ? JSON.parse(comments) : [];
        } catch (error) {
            console.error('Error loading comments:', error);
            return [];
        }
    }
    
    saveComments(comments) {
        try {
            localStorage.setItem(this.COMMENTS_KEY, JSON.stringify(comments));
        } catch (error) {
            console.error('Error saving comments:', error);
        }
    }
    
    getDefaultProducts() {
        return [
            {
                id: '1',
                name: 'Ebook: Patrones de Diseño',
                price: 29.99,
                description: 'Guía completa de patrones de diseño SOLID',
                image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400'
            },
            {
                id: '2',
                name: 'Curso JavaScript Avanzado',
                price: 49.99,
                description: 'Domina JavaScript moderno y mejores prácticas',
                image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w-400'
            },
            {
                id: '3',
                name: 'Plantilla Web Premium',
                price: 19.99,
                description: 'Plantilla responsive con diseño moderno',
                image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400'
            }
        ];
    }
}