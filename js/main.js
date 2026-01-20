document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const closeMenuBtnIcon = document.getElementById('close-menu-btn-icon');

    const toggleMenu = (show) => {
        if (mobileMenu) {
            if (show) {
                mobileMenu.classList.remove('translate-x-full');
                document.body.style.overflow = 'hidden';
            } else {
                mobileMenu.classList.add('translate-x-full');
                document.body.style.overflow = '';
            }
        }
    };

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', () => toggleMenu(true));
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', () => toggleMenu(false));
    if (closeMenuBtnIcon) closeMenuBtnIcon.addEventListener('click', () => toggleMenu(false));

    // Dark Mode Toggle
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const htmlElement = document.documentElement;

    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        htmlElement.classList.add('dark');
        htmlElement.classList.remove('light');
    } else if (savedTheme === 'light') {
        htmlElement.classList.remove('dark');
        htmlElement.classList.add('light');
    }

    if (darkModeToggle) {
        const updateIcon = () => {
            const icon = darkModeToggle.querySelector('span');
            if (icon) {
                icon.textContent = htmlElement.classList.contains('dark') ? 'light_mode' : 'dark_mode';
            }
        };

        darkModeToggle.addEventListener('click', () => {
            htmlElement.classList.toggle('dark');
            htmlElement.classList.toggle('light');
            const isDark = htmlElement.classList.contains('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            updateIcon();
        });

        updateIcon();
    }

    // Cart Sidepanel Toggle
    const cartBtn = document.getElementById('cart-btn');
    const cartPanel = document.getElementById('cart-panel');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartOverlay = document.getElementById('cart-overlay');

    const toggleCart = (show) => {
        if (cartPanel && cartOverlay) {
            if (show) {
                cartPanel.classList.remove('translate-x-full');
                cartOverlay.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            } else {
                cartPanel.classList.add('translate-x-full');
                cartOverlay.classList.add('hidden');
                document.body.style.overflow = '';
            }
        }
    };

    if (cartBtn) cartBtn.addEventListener('click', () => toggleCart(true));
    if (closeCartBtn) closeCartBtn.addEventListener('click', () => toggleCart(false));
    if (cartOverlay) cartOverlay.addEventListener('click', () => toggleCart(false));

    // Scroll Animations (Simple Reveal)
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top < windowHeight * 0.9) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // Product Gallery Functional (for product.html)
    const mainProductImage = document.getElementById('main-product-image');
    const thumbnails = document.querySelectorAll('.thumb-btn');

    if (mainProductImage && thumbnails.length > 0) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', () => {
                // Update main image src
                const newSrc = thumb.querySelector('img').src;
                mainProductImage.src = newSrc;

                // Update active state
                thumbnails.forEach(t => t.classList.remove('border-primary'));
                thumb.classList.add('border-primary');
            });
        });
    }

    // Quantity Selector (for product.html)
    const qtyMinus = document.getElementById('qty-minus');
    const qtyPlus = document.getElementById('qty-plus');
    const qtyInput = document.getElementById('qty-input');

    if (qtyMinus && qtyPlus && qtyInput) {
        qtyMinus.addEventListener('click', () => {
            const val = parseInt(qtyInput.value);
            if (val > 1) qtyInput.value = val - 1;
        });
        qtyPlus.addEventListener('click', () => {
            const val = parseInt(qtyInput.value);
            qtyInput.value = val + 1;
        });
    }

    // Add to Cart Simulation
    const addButtons = document.querySelectorAll('.add-to-cart-btn');
    addButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const label = btn.innerText;
            btn.innerText = 'Adding...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerText = label;
                btn.disabled = false;
                toggleCart(true); // Open cart to show it was added

                // If it's a real app, we'd update the cart UI here
            }, 600);
        });
    });
});
