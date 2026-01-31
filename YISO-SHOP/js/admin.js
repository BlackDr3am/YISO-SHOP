// Principio de Segregación de Interfaces (ISP)
export class AdminManager {
    constructor(storage, ui, productManager) {
        this.storage = storage;
        this.ui = ui;
        this.productManager = productManager;
        this.initForm();
    }
    
    initForm() {
        const form = document.getElementById('admin-product-form');
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleProductSubmit();
        });
    }
    
    handleProductSubmit() {
        const name = document.getElementById('product-name').value;
        const price = parseFloat(document.getElementById('product-price').value);
        const description = document.getElementById('product-description').value;
        const imageInput = document.getElementById('product-image');
        
        if (!name || !price || !description || !imageInput.files[0]) {
            this.ui.showNotification('Por favor complete todos los campos', 'error');
            return;
        }
        
        const imageFile = imageInput.files[0];
        const reader = new FileReader();
        
        reader.onload = (e) => {
            const productData = {
                name,
                price,
                description,
                image: e.target.result
            };
            
            this.productManager.addProduct(productData);
            this.ui.showNotification('Producto agregado exitosamente');
            form.reset();
            this.loadAdminProducts();
        };
        
        reader.readAsDataURL(imageFile);
    }
    
    loadAdminProducts() {
        const container = document.getElementById('admin-products-list');
        if (!container) return;
        
        const products = this.productManager.products;
        container.innerHTML = '';
        
        products.forEach(product => {
            const productElement = this.ui.createAdminProductElement(product);
            
            const deleteBtn = productElement.querySelector('.delete-product');
            deleteBtn.addEventListener('click', () => {
                if (confirm(`¿Eliminar producto "${product.name}"?`)) {
                    this.productManager.removeProduct(product.id);
                    this.loadAdminProducts();
                }
            });
            
            container.appendChild(productElement);
        });
    }
}