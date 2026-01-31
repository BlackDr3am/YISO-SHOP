// Responsabilidad Única - Manejo de UI
export class UIManager {
    showSection(sectionId) {
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
    }
    
    createProductElement(product) {
        const div = document.createElement('div');
        div.className = 'product-card';
        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <button class="btn add-to-cart" data-id="${product.id}">
                    Agregar al Carrito
                </button>
            </div>
        `;
        return div;
    }
    
    createCartItemElement(item) {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>Precio unitario: $${item.price.toFixed(2)}</p>
                <div class="cart-quantity">
                    <button class="quantity-btn quantity-minus">-</button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn quantity-plus">+</button>
                </div>
            </div>
            <div class="cart-item-total">
                <p>$${item.total.toFixed(2)}</p>
                <button class="btn btn-danger remove-item">Eliminar</button>
            </div>
        `;
        return div;
    }
    
    createCommentElement(comment) {
        const div = document.createElement('div');
        div.className = 'comment';
        const date = new Date(comment.date).toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        div.innerHTML = `
            <div class="comment-header">
                <span class="comment-date">${date}</span>
            </div>
            <p class="comment-text">${comment.text}</p>
            ${comment.image ? 
                `<img src="${comment.image}" alt="Diseño sugerido" class="comment-image">` : 
                ''}
        `;
        return div;
    }
    
    createAdminProductElement(product) {
        const div = document.createElement('div');
        div.className = 'admin-product-card';
        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}" style="width: 100px; height: 100px; object-fit: cover;">
            <div>
                <h4>${product.name}</h4>
                <p>$${product.price.toFixed(2)}</p>
                <p>${product.description}</p>
            </div>
            <button class="btn btn-danger delete-product" data-id="${product.id}">
                Eliminar
            </button>
        `;
        return div;
    }
    
    showNotification(message, type = 'success') {
        // Crear notificación
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : '#f44336'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 4px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.2);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Remover después de 3 segundos
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
        
        // Agregar estilos de animación
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
    }
}