let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector ('.navbar');
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height  = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                let activeLink = document.querySelector('header nav a[href*="' + id + '"]');
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            })
        }
    })
}

if (menuIcon) {
    menuIcon.onclick = () => {
        menuIcon.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    }
}

/* ============ SHOPPING CART ============ */
window.addEventListener('load', () => {

    let cartBtn = document.querySelector('.extra-nav .bag');
    let cartSidebar = document.querySelector('.cart-sidebar');
    let cartOverlay = document.querySelector('.cart-overlay');
    let cartClose = document.querySelector('.cart-close');
    let cartItemsContainer = document.querySelector('.cart-items');
    let cartTotalPrice = document.querySelector('.cart-total-price');
    let cartCheckout = document.querySelector('.cart-checkout');
    let exploreBtns = document.querySelectorAll('.product-1 .action-price button, .product-2 .action-price button, .product-3 .action-price button');

    console.log('cartBtn:', cartBtn);
    console.log('cartSidebar:', cartSidebar);
    console.log('cartOverlay:', cartOverlay);
    console.log('cartClose:', cartClose);
    console.log('cartItemsContainer:', cartItemsContainer);
    console.log('cartTotalPrice:', cartTotalPrice);
    console.log('cartCheckout:', cartCheckout);
    console.log('exploreBtns:', exploreBtns);

    if (!cartBtn || !cartSidebar || !cartOverlay || !cartClose || !cartItemsContainer || !cartTotalPrice || !cartCheckout) {
        console.error('Salah satu elemen cart tidak ditemukan di DOM. Periksa class/struktur HTML.');
        return;
    }

    let cart = [];

    // Toggle cart sidebar
    function toggleCart() {
        cartSidebar.classList.toggle('active');
        cartOverlay.classList.toggle('active');
    }

    cartBtn.onclick = toggleCart;
    cartClose.onclick = toggleCart;
    cartOverlay.onclick = toggleCart;

    // Convert "Rp 130.500.000" -> 130500000
    function parsePrice(text) {
        return parseInt(text.replace(/[^0-9]/g, ''), 10);
    }

    // Convert 130500000 -> "Rp 130.500.000"
    function formatPrice(num) {
        return 'Rp ' + num.toLocaleString('id-ID');
    }

    // Add to cart
    function addToCart(product) {
        let existing = cart.find(item => item.name === product.name);

        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ ...product, qty: 1 });
        }

        renderCart();
        toggleCart();
    }

    // Render cart items
    function renderCart() {
        cartItemsContainer.innerHTML = '';

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="cart-empty">Keranjang Anda masih kosong.</p>';
            cartTotalPrice.textContent = formatPrice(0);
            return;
        }

        let total = 0;

        cart.forEach((item, index) => {
            let subtotal = item.price * item.qty;
            total += subtotal;

            let itemEl = document.createElement('div');
            itemEl.classList.add('cart-item');
            itemEl.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h1>${item.name}</h1>
                    <p class="cart-item-price">${formatPrice(item.price)}</p>
                    <div class="cart-item-qty">
                        <button class="cart-decrease" data-index="${index}">-</button>
                        <span>${item.qty}</span>
                        <button class="cart-increase" data-index="${index}">+</button>
                    </div>
                </div>
                <box-icon name="trash" class="cart-item-remove" data-index="${index}"></box-icon>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        cartTotalPrice.textContent = formatPrice(total);

        // Attach event listeners for qty buttons & remove
        document.querySelectorAll('.cart-increase').forEach(btn => {
            btn.onclick = () => {
                cart[btn.dataset.index].qty += 1;
                renderCart();
            };
        });

        document.querySelectorAll('.cart-decrease').forEach(btn => {
            btn.onclick = () => {
                let idx = btn.dataset.index;
                cart[idx].qty -= 1;
                if (cart[idx].qty <= 0) {
                    cart.splice(idx, 1);
                }
                renderCart();
            };
        });

        document.querySelectorAll('.cart-item-remove').forEach(icon => {
            icon.onclick = () => {
                cart.splice(icon.dataset.index, 1);
                renderCart();
            };
        });
    }

    // Bind "Explore" buttons as "Add to Cart"
    exploreBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            let section = btn.closest('section');
            let name = section.querySelector('.name').textContent.trim();
            let priceText = section.querySelector('.action-price h1').lastChild.textContent.trim();
            let image = section.querySelector('.right-side img').getAttribute('src');

            addToCart({
                name: name,
                price: parsePrice(priceText),
                image: image
            });
        });
    });

    // Checkout button
    cartCheckout.onclick = () => {
        if (cart.length === 0) {
            alert('Keranjang Anda masih kosong!');
            return;
        }
        alert('Terima kasih! Pesanan Anda sedang diproses.');
        cart = [];
        renderCart();
        toggleCart();
    };

});
