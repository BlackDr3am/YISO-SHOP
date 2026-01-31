import { ProductManager } from './product.js';
import { CartManager } from './cart.js';
import { CommentManager } from './comments.js';
import { AdminManager } from './admin.js';
import { StorageManager } from './storage.js';
import { UIManager } from './ui.js';

class TiendaDigital {
    constructor() {
        this.storage = new StorageManager();
        this.ui = new UIManager();
        
        // Inicializar módulos
        this.productManager = new ProductManager(this.storage, this.ui);
        this.cartManager = new CartManager(this.storage, this.ui, this.productManager);
        this.commentManager = new CommentManager(this.storage, this.ui);
        this.adminManager = new AdminManager(this.storage, this.ui, this.productManager);
        
        this.init();
    }
    
    init() {
        // Navegación entre secciones
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const section = e.target.dataset.section;
                this.ui.showSection(section);
                document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
            });
        });
        
        // Modal de imágenes
        const modal = document.getElementById('image-modal');
        const modalImage = document.getElementById('modal-image');
        const closeModal = document.querySelector('.close-modal');
        
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('product-image') || 
                e.target.classList.contains('comment-image')) {
                modalImage.src = e.target.src;
                modal.style.display = 'flex';
            }
        });
        
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
        
        // Inicializar datos
        this.productManager.loadProducts();
        this.cartManager.updateCartDisplay();
        this.commentManager.loadComments();
        this.adminManager.loadAdminProducts();
    }
}

// Iniciar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    new TiendaDigital();
});