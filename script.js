// Base de datos de productos
const productsDatabase = {
    'ring-gold': {
        id: 'ring-gold',
        name: 'Anillo de Oro con Diamantes',
        price: '$1,299',
        image: '/images/photo1764362528.jpg',
        description: 'Elegante anillo de oro 18k con diamantes brillantes de alta calidad',
        specs: {
            peso: '5.2g',
            material: 'Oro 18k',
            quilates: '0.75ct',
            claridad: 'VS1',
            adornos: 'Diamantes naturales',
            medidas: 'Talla ajustable (5-8)'
        }
    },
    'necklace-silver': {
        id: 'necklace-silver',
        name: 'Collar de Plata con Dije',
        price: '$899',
        image: '/images/photo1764362529.jpg',
        description: 'Hermoso collar de plata 925 con piedra preciosa natural',
        specs: {
            peso: '8.5g',
            material: 'Plata 925',
            piedra: 'Amatista natural',
            longitud: '45cm',
            adornos: 'Dije con piedra engastada',
            medidas: 'Cadena ajustable 40-45cm'
        }
    },
    'bracelet-gold': {
        id: 'bracelet-gold',
        name: 'Pulsera de Oro con Diamantes',
        price: '$1,099',
        image: '/images/photo1764362526.jpg',
        description: 'Delicada pulsera de oro con pequeños diamantes incrustados',
        specs: {
            peso: '4.8g',
            material: 'Oro 18k',
            quilates: '0.50ct',
            longitud: '18cm',
            adornos: '12 diamantes pequeños',
            medidas: 'Ajustable 17-19cm'
        }
    },
    'earrings-pearl': {
        id: 'earrings-pearl',
        name: 'Aretes de Perlas con Oro',
        price: '$749',
        image: '/images/GoldPearlEarrings.jpg',
        description: 'Elegantes aretes de perlas cultivadas con engaste de oro',
        specs: {
            peso: '3.2g (par)',
            material: 'Oro 14k',
            perla: 'Perlas Akoya 8mm',
            tipo: 'Perlas cultivadas',
            adornos: 'Engaste de oro amarillo',
            medidas: 'Diámetro perla 8mm'
        }
    },
    'ring-rosegold': {
        id: 'ring-rosegold',
        name: 'Anillo de Compromiso Oro Rosa',
        price: '$2,499',
        image: '/images/RoseGoldEngagementRing.jpg',
        description: 'Lujoso anillo de compromiso en oro rosa con diamante central solitario',
        specs: {
            peso: '6.5g',
            material: 'Oro Rosa 18k',
            quilates: '1.20ct',
            claridad: 'VS1',
            color: 'F (casi incoloro)',
            adornos: 'Diamante solitario central',
            medidas: 'Talla ajustable (5-8)'
        }
    },
    'bracelet-silver': {
        id: 'bracelet-silver',
        name: 'Pulsera de Plata con Dijes',
        price: '$649',
        image: '/images/photo1764362529.jpg',
        description: 'Moderna pulsera de plata con dijes personalizables',
        specs: {
            peso: '12.3g',
            material: 'Plata 925',
            longitud: '19cm',
            dijes: '5 dijes incluidos',
            adornos: 'Dijes intercambiables',
            medidas: 'Ajustable 18-20cm'
        }
    }
};

// Estado del carrito
let cart = [];
let currentProduct = null;
let currentQuantity = 1;

// Función para abrir el modal de producto
function openProductModal(productId) {
    const productData = productsDatabase[productId];
    
    if (!productData) {
        console.error('Producto no encontrado:', productId);
        return;
    }
    
    currentProduct = productData;
    currentQuantity = 1;
    
    // Actualizar información básica
    document.getElementById('modalProductName').textContent = productData.name;
    document.getElementById('modalProductPrice').textContent = productData.price;
    document.getElementById('modalProductImage').src = productData.image;
    document.getElementById('modalProductDescription').textContent = productData.description;
    document.getElementById('quantity').value = 1;
    
    // Renderizar especificaciones técnicas
    const specsContainer = document.getElementById('modalSpecs');
    specsContainer.innerHTML = '';
    
    if (productData.specs) {
        for (const [key, value] of Object.entries(productData.specs)) {
            const specItem = document.createElement('div');
            specItem.className = 'spec-item';
            
            // Iconos específicos para cada especificación
            let icon = 'fas fa-info-circle';
            if (key === 'peso') icon = 'fas fa-weight-hanging';
            else if (key === 'material') icon = 'fas fa-gem';
            else if (key === 'quilates') icon = 'fas fa-star';
            else if (key === 'longitud' || key === 'medidas') icon = 'fas fa-ruler';
            else if (key === 'adornos') icon = 'fas fa-sparkles';
            else if (key === 'piedra') icon = 'fas fa-diamond';
            else if (key === 'claridad' || key === 'color') icon = 'fas fa-eye';
            else if (key === 'perla' || key === 'tipo') icon = 'fas fa-circle';
            else if (key === 'dijes') icon = 'fas fa-shapes';
            
            specItem.innerHTML = `
                <div class="spec-label">
                    <i class="${icon}"></i>
                    <strong>${capitalizeFirst(key)}:</strong>
                </div>
                <div class="spec-value">${value}</div>
            `;
            specsContainer.appendChild(specItem);
        }
    }
    
    document.getElementById('productModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Función auxiliar para capitalizar primera letra
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Función para cerrar el modal de producto
function closeProductModal() {
    document.getElementById('productModal').style.display = 'none';
    document.body.style.overflow = 'auto';
    currentProduct = null;
    currentQuantity = 1;
}

// Funciones para controlar la cantidad
function increaseQuantity() {
    const quantityInput = document.getElementById('quantity');
    let quantity = parseInt(quantityInput.value);
    if (quantity < 10) {
        quantity++;
        quantityInput.value = quantity;
        currentQuantity = quantity;
    }
}

function decreaseQuantity() {
    const quantityInput = document.getElementById('quantity');
    let quantity = parseInt(quantityInput.value);
    if (quantity > 1) {
        quantity--;
        quantityInput.value = quantity;
        currentQuantity = quantity;
    }
}

// Función para comprar ahora (ir directo a WhatsApp con un producto)
function buyNow() {
    if (!currentProduct) return;
    
    const quantity = parseInt(document.getElementById('quantity').value);
    const phoneNumber = '56938934201';
    
    let message = '¡Hola! Estoy interesado en comprar:\n\n';
    message += `*${currentProduct.name}*\n`;
    message += `Precio: ${currentProduct.price}\n`;
    message += `Cantidad: ${quantity}\n\n`;
    
    if (currentProduct.specs) {
        message += 'Especificaciones:\n';
        for (const [key, value] of Object.entries(currentProduct.specs)) {
            message += `• ${capitalizeFirst(key)}: ${value}\n`;
        }
    }
    
    message += '\n¿Podrían confirmar disponibilidad y método de pago?';
    
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    closeProductModal();
}

// Función para agregar al carrito desde el modal
function addToCartFromModal() {
    if (!currentProduct) return;
    
    const quantity = parseInt(document.getElementById('quantity').value);
    
    // Verificar si el producto ya está en el carrito
    const existingProductIndex = cart.findIndex(item => item.id === currentProduct.id);
    
    if (existingProductIndex !== -1) {
        // Si existe, sumar la cantidad
        cart[existingProductIndex].quantity += quantity;
        showNotification(`Se agregaron ${quantity} unidad(es) más de "${currentProduct.name}"`);
    } else {
        // Si no existe, agregar nuevo producto
        cart.push({
            ...currentProduct,
            quantity: quantity
        });
        showNotification(`"${currentProduct.name}" agregado al carrito (${quantity} unidad${quantity > 1 ? 'es' : ''})`);
    }
    
    updateCartCount();
    closeProductModal();
}

// Función para actualizar el contador del carrito
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
    
    // Animación del contador
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.style.animation = 'none';
    setTimeout(() => {
        cartIcon.style.animation = 'pulse 0.5s ease';
    }, 10);
}

// Función para mostrar notificación
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}

// Función para abrir/cerrar el carrito
function toggleCart() {
    const cartModal = document.getElementById('cartModal');
    if (cartModal.style.display === 'block') {
        closeCart();
    } else {
        openCart();
    }
}

// Función para abrir el carrito
function openCart() {
    renderCart();
    document.getElementById('cartModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Función para cerrar el carrito
function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Función para renderizar el carrito
function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Tu carrito está vacío</p>
                <p class="empty-cart-subtitle">Agrega productos para comenzar tu compra</p>
            </div>
        `;
        document.getElementById('cartTotal').textContent = '$0';
        return;
    }
    
    let total = 0;
    cartItemsContainer.innerHTML = cart.map((item, index) => {
        const price = parseFloat(item.price.replace('$', '').replace(',', ''));
        const itemTotal = price * item.quantity;
        total += itemTotal;
        
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price} × ${item.quantity}</div>
                    <div class="cart-item-subtotal">Subtotal: $${itemTotal.toLocaleString()}</div>
                </div>
                <div class="cart-item-controls">
                    <div class="cart-quantity-controls">
                        <button class="cart-qty-btn" onclick="updateCartQuantity(${index}, -1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="cart-quantity">${item.quantity}</span>
                        <button class="cart-qty-btn" onclick="updateCartQuantity(${index}, 1)">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${index})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    document.getElementById('cartTotal').textContent = `$${total.toLocaleString()}`;
}

// Función para actualizar cantidad en el carrito
function updateCartQuantity(index, change) {
    if (cart[index]) {
        cart[index].quantity += change;
        
        if (cart[index].quantity <= 0) {
            removeFromCart(index);
        } else if (cart[index].quantity > 10) {
            cart[index].quantity = 10;
            showNotification('Cantidad máxima: 10 unidades por producto');
        }
        
        updateCartCount();
        renderCart();
    }
}

// Función para eliminar del carrito
function removeFromCart(index) {
    const removedItem = cart[index];
    cart.splice(index, 1);
    updateCartCount();
    renderCart();
    showNotification(`"${removedItem.name}" eliminado del carrito`);
}

// Función para vaciar el carrito
function clearCart() {
    if (cart.length === 0) {
        showNotification('El carrito ya está vacío');
        return;
    }
    
    if (confirm('¿Estás seguro de que deseas vaciar el carrito?')) {
        cart = [];
        updateCartCount();
        renderCart();
        showNotification('Carrito vaciado');
    }
}

// Función para finalizar compra y enviar por WhatsApp
function checkout() {
    if (cart.length === 0) {
        showNotification('Tu carrito está vacío');
        return;
    }
    
    const phoneNumber = '56938934201';
    let message = '¡Hola! Me gustaría hacer el siguiente pedido:\n\n';
    message += '━━━━━━━━━━━━━━━━━━━━\n';
    
    let total = 0;
    cart.forEach((item, index) => {
        const price = parseFloat(item.price.replace('$', '').replace(',', ''));
        const itemTotal = price * item.quantity;
        total += itemTotal;
        
        message += `\n${index + 1}. *${item.name}*\n`;
        message += `   Precio unitario: ${item.price}\n`;
        message += `   Cantidad: ${item.quantity}\n`;
        message += `   Subtotal: $${itemTotal.toLocaleString()}\n`;
        
        // Agregar especificaciones clave
        if (item.specs) {
            if (item.specs.material) message += `   Material: ${item.specs.material}\n`;
            if (item.specs.peso) message += `   Peso: ${item.specs.peso}\n`;
        }
    });
    
    message += '\n━━━━━━━━━━━━━━━━━━━━\n';
    message += `\n*TOTAL: $${total.toLocaleString()}*\n\n`;
    message += '¿Podrían confirmar disponibilidad, método de pago y tiempo de entrega?\n\n';
    message += '¡Gracias!';
    
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    showNotification('Pedido enviado a WhatsApp');
}

// Cerrar modales al hacer clic fuera
window.onclick = function(event) {
    const productModal = document.getElementById('productModal');
    const cartModal = document.getElementById('cartModal');
    
    if (event.target === productModal) {
        closeProductModal();
    }
    if (event.target === cartModal) {
        closeCart();
    }
}

// Cerrar modales con tecla ESC
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeProductModal();
        closeCart();
    }
});

// Inicializar eventos de productos
document.addEventListener('DOMContentLoaded', function() {
    // Agregar event listeners a todas las tarjetas de productos
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            openProductModal(productId);
        });
        
        // Animaciones de entrada
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
    });
    
    // Intersection Observer para animaciones
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar todas las tarjetas de productos
    productCards.forEach((card, index) => {
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Observar elementos de información
    const infoItems = document.querySelectorAll('.info-item');
    infoItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-50px)';
        item.style.transition = `all 0.6s ease ${index * 0.15}s`;
        observer.observe(item);
    });

    // Observar características
    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        item.style.transition = `all 0.6s ease ${index * 0.2}s`;
        observer.observe(item);
    });

    // Animación de entrada para el título del hero
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(-30px)';
        setTimeout(() => {
            heroTitle.style.transition = 'all 1s ease';
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 300);
    }
    

    // Smooth scroll para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Animación de carga inicial
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });
});

console.log('Joyería Elegante - Sistema de carrito de compras inicializado correctamente');