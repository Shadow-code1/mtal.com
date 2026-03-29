    // Shopping Cart System
        const cart = {
            items: {
                1: { name: "NOT FASHION EXPRESSION (BLACK)", price: "₦15,000", quantity: 0 },
                2: { name: "NOT FASHION EXPRESSION (WHITE)", price: "₦15,000", quantity: 0 }
            },
            totalItems: 0,
            
            updateDisplay: function() {
                // Update quantity displays
                for (const [id, item] of Object.entries(this.items)) {
                    const display = document.getElementById(`quantity-${id}`);
                    if (display) {
                        display.textContent = item.quantity;
                    }
                }
                
                // Update cart count
                const cartCount = document.getElementById('cartCount');
                this.totalItems = Object.values(this.items).reduce((sum, item) => sum + item.quantity, 0);
                cartCount.textContent = this.totalItems;
                
                // Update cart modal
                this.updateCartModal();
            },
            
            updateCartModal: function() {
                const cartItems = document.getElementById('cartItems');
                const totalItemsDisplay = document.getElementById('totalItems');
                
                // Clear current items
                cartItems.innerHTML = '';
                
                // Update total items
                totalItemsDisplay.textContent = this.totalItems;
                
                // Add cart items or empty message
                if (this.totalItems === 0) {
                    cartItems.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
                } else {
                    for (const [id, item] of Object.entries(this.items)) {
                        if (item.quantity > 0) {
                            const cartItem = document.createElement('div');
                            cartItem.className = 'cart-item';
                            cartItem.innerHTML = `
                                <div class="item-name">${item.name}</div>
                                <div class="item-quantity">
                                    <button class="quantity-btn minus-modal" data-product="${id}">-</button>
                                    <span>${item.quantity}</span>
                                    <button class="quantity-btn plus-modal" data-product="${id}">+</button>
                                </div>
                                <div class="item-total">${item.quantity} item${item.quantity > 1 ? 's' : ''}</div>
                            `;
                            cartItems.appendChild(cartItem);
                        }
                    }
                }
            },
            
            addItem: function(productId) {
                if (this.items[productId]) {
                    this.items[productId].quantity++;
                    this.updateDisplay();
                    this.showAddToCartAnimation(productId);
                }
            },
            
            removeItem: function(productId) {
                if (this.items[productId] && this.items[productId].quantity > 0) {
                    this.items[productId].quantity--;
                    this.updateDisplay();
                }
            },
            
            setItem: function(productId, quantity) {
                if (this.items[productId]) {
                    this.items[productId].quantity = quantity;
                    this.updateDisplay();
                }
            },
            
            showAddToCartAnimation: function(productId) {
                const cartBtn = document.getElementById('cartBtn');
                cartBtn.style.animation = 'cartBounce 0.3s ease';
                setTimeout(() => {
                    cartBtn.style.animation = '';
                }, 300);
            },
            
            getOrderMessage: function() {
                let message = "Hello! I want to order from MTAL:\n\n";
                let hasItems = false;
                let totalPrice = 0;
                
                for (const [id, item] of Object.entries(this.items)) {
                    if (item.quantity > 0) {
                        hasItems = true;
                        const itemPrice = parseInt(item.price.replace(/[^\d]/g, '')) || 15000;
                        const subtotal = itemPrice * item.quantity;
                        totalPrice += subtotal;
                        
                        message += `- ${item.name}: ${item.quantity} item${item.quantity > 1 ? 's' : ''} (${item.price} each)\n`;
                    }
                }
                
                if (!hasItems) {
                    return "Hello! I want to order from MTAL.";
                }
                
                message += `\nTotal: ${this.totalItems} item${this.totalItems > 1 ? 's' : ''}`;
                message += `\nTotal Price: ₦${totalPrice.toLocaleString()}`;
                message += `\n\nPlease let me know how to proceed with payment and delivery.`;
                
                return encodeURIComponent(message);
            }
        };

        // DOM Elements
        const cartBtn = document.getElementById('cartBtn');
        const cartModal = document.getElementById('cartModal');
        const closeCart = document.getElementById('closeCart');
        const orderNowBtn = document.getElementById('orderNowBtn');
        const tiktokBtn = document.getElementById('tiktokBtn');
        const floatingElements = document.querySelectorAll('.floating');
        const heroImage = document.querySelector('.hero-image');
        const navLinks = document.querySelectorAll('.nav-link');

        // Initialize cart display
        cart.updateDisplay();

        // Quantity Button Handlers
        document.querySelectorAll('.quantity-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = this.dataset.product;
                const isPlus = this.classList.contains('plus');
                const isMinus = this.classList.contains('minus');
                
                if (isPlus) {
                    cart.addItem(productId);
                } else if (isMinus) {
                    cart.removeItem(productId);
                }
            });
        });

        // Add to Cart Button Handlers
        document.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = this.dataset.product;
                const quantityDisplay = document.getElementById(`quantity-${productId}`);
                const quantity = parseInt(quantityDisplay.textContent);
                
                if (quantity === 0) {
                    // If quantity is 0, add 1
                    cart.addItem(productId);
                } else {
                    // Add the displayed quantity to cart
                    cart.setItem(productId, quantity);
                }
                
                // Show cart modal
                cartModal.style.display = 'block';
                document.body.style.overflow = 'hidden';
                
                // Close modal after 3 seconds if user doesn't interact
                setTimeout(() => {
                    if (cartModal.style.display === 'block') {
                        cartModal.style.display = 'none';
                        document.body.style.overflow = 'auto';
                    }
                }, 3000);
            });
        });

        // Cart Modal Handlers
        cartBtn.addEventListener('click', function() {
            cartModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });

        closeCart.addEventListener('click', function() {
            cartModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });

        // Close modal when clicking outside
        cartModal.addEventListener('click', function(e) {
            if (e.target === cartModal) {
                cartModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });

        // Order Now Button Handler
        orderNowBtn.addEventListener('click', function() {
            const phoneNumber = "2347040852893";
            const message = cart.getOrderMessage();
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
            
            window.open(whatsappUrl, '_blank');
            cartModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });

        // Dynamic event delegation for modal quantity buttons
        document.addEventListener('click', function(e) {
            if (e.target.classList.contains('minus-modal') || e.target.classList.contains('plus-modal')) {
                const productId = e.target.dataset.product;
                const isPlus = e.target.classList.contains('plus-modal');
                
                if (isPlus) {
                    cart.addItem(productId);
                } else {
                    cart.removeItem(productId);
                }
            }
        });

        // Particle Effect Function
        function createParticle(rect) {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.width = '8px';
            particle.style.height = '8px';
            particle.style.backgroundColor = '#f0f3f5';
            particle.style.borderRadius = '50%';
            particle.style.left = rect.left + rect.width / 2 + 'px';
            particle.style.top = rect.top + rect.height / 2 + 'px';
            particle.style.zIndex = '10000';
            particle.style.pointerEvents = 'none';
            
            document.body.appendChild(particle);
            
            const angle = Math.random() * Math.PI * 2;
            const velocity = 3 + Math.random() * 3;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            let opacity = 1;
            let posX = 0;
            let posY = 0;
            
            function animate() {
                posX += vx;
                posY += vy;
                opacity -= 0.03;
                
                particle.style.transform = `translate(${posX}px, ${posY}px)`;
                particle.style.opacity = opacity;
                
                if (opacity > 0) {
                    requestAnimationFrame(animate);
                } else {
                    particle.remove();
                }
            }
            
            animate();
        }

        // TikTok Particle Effect Function
        function createTikTokParticle(rect) {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.width = '6px';
            particle.style.height = '6px';
            particle.style.backgroundColor = Math.random() > 0.5 ? '#FF0050' : '#00F2EA';
            particle.style.borderRadius = '50%';
            particle.style.left = rect.left + rect.width / 2 + 'px';
            particle.style.top = rect.top + rect.height / 2 + 'px';
            particle.style.zIndex = '10000';
            particle.style.pointerEvents = 'none';
            
            document.body.appendChild(particle);
            
            const angle = Math.random() * Math.PI * 2;
            const velocity = 2 + Math.random() * 2;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            let opacity = 1;
            let posX = 0;
            let posY = 0;
            
            function animate() {
                posX += vx;
                posY += vy;
                opacity -= 0.05;
                
                particle.style.transform = `translate(${posX}px, ${posY}px)`;
                particle.style.opacity = opacity;
                
                if (opacity > 0) {
                    requestAnimationFrame(animate);
                } else {
                    particle.remove();
                }
            }
            
            animate();
        }

        // TikTok Button Hover Effect
        tiktokBtn.addEventListener('mouseenter', function() {
            const rect = this.getBoundingClientRect();
            
            // Create TikTok particles on hover
            for (let i = 0; i < 15; i++) {
                setTimeout(() => {
                    createTikTokParticle(rect);
                }, i * 50);
            }
        });

        // TikTok Button Click Effect
        tiktokBtn.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            
            // Create explosion of TikTok particles on click
            for (let i = 0; i < 30; i++) {
                createTikTokParticle(rect);
            }
        });

        // Parallax Effect for Hero Image
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            if (heroImage) {
                heroImage.style.transform = `translateY(${scrolled * 0.1 - 50}px)`;
            }
        });

        // Floating Animation Delay
        floatingElements.forEach((el, index) => {
            el.style.animationDelay = `${index * 0.2}s`;
        });

        // Smooth Scrolling for CTA Button and Nav Links
        document.querySelector('.cta-button').addEventListener('click', function() {
            const productsSection = document.querySelector('.products');
            if (productsSection) {
                productsSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });

        // Smooth scrolling for navigation links
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            const scrolled = window.pageYOffset;
            
            if (scrolled > 100) {
                header.style.background = 'rgba(51, 51, 51, 0.98)';
                header.style.padding = '1rem 3rem';
                if (window.innerWidth <= 768) {
                    header.style.padding = '0.8rem 1.5rem';
                }
                if (window.innerWidth <= 480) {
                    header.style.padding = '0.6rem 1rem';
                }
            } else {
                header.style.background = 'rgba(51, 51, 51, 0.95)';
                header.style.padding = '1.5rem 3rem';
                if (window.innerWidth <= 768) {
                    header.style.padding = '1rem 1.5rem';
                }
                if (window.innerWidth <= 480) {
                    header.style.padding = '0.8rem 1rem';
                }
            }
        });

        // Auto-play TikTok animation on page load
        document.addEventListener('DOMContentLoaded', function() {
            setTimeout(() => {
                tiktokBtn.classList.add('animated');
            }, 1000);
        });

        // Escape key to close cart modal
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && cartModal.style.display === 'block') {
                cartModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });

        // Touch event for better mobile experience
        document.addEventListener('touchstart', function() {}, {passive: true});

        // Prevent zoom on double tap for mobile
        let lastTouchEnd = 0;
        document.addEventListener('touchend', function(event) {
            const now = (new Date()).getTime();
            if (now - lastTouchEnd <= 300) {
                event.preventDefault();
            }
            lastTouchEnd = now;
        }, false);

        // Handle viewport height for mobile browsers
        function setViewportHeight() {
            let vh = window.innerHeight * 0.01;
            document.documentElement.style.setProperty('--vh', `${vh}px`);
        }

        setViewportHeight();
        window.addEventListener('resize', setViewportHeight);
        window.addEventListener('orientationchange', setViewportHeight);