/**
 * KRAVE BY ARI — APPLICATION LOGIC
 * High-performance vanilla JS state management for shopping cart,
 * modals, search, toast notifications, and WhatsApp ordering.
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- MENU DATA & STATE ---
  let initialCart = [];
  try {
    const saved = localStorage.getItem('krave_cart');
    if (saved) {
      initialCart = JSON.parse(saved);
      if (!Array.isArray(initialCart)) initialCart = [];
    }
  } catch (err) {
    initialCart = [];
  }

  const state = {
    cart: initialCart,
    deliveryMethod: 'delivery', // 'delivery' or 'pickup'
    deliveryFee: 2000,
    deliveryTimePref: 'asap', // 'asap' or 'scheduled'
    menuItems: [
      // 🌟 POPULAR PICKS & REFERENCE TREATS
      {
        id: 101,
        name: 'Whole Wheat Loaf',
        price: 4500,
        desc: 'Nutritious, fiber-rich, and wholesome loaves.',
        img: 'assets/images/whole_wheat_loaf.jpg',
        category: 'banana-bread',
        stock: 40
      },
      {
        id: 102,
        name: 'Sweet Berry Muffin',
        price: 6500,
        desc: 'Soft muffin filled with fresh, juicy blueberries.',
        img: 'assets/images/sweet_berry_muffin.jpg',
        category: 'pastries',
        stock: 40
      },
      {
        id: 103,
        name: 'Red Velvet Treat',
        price: 7000,
        desc: 'Rich, moist red velvet with creamy frosting.',
        img: 'assets/images/red_velvet_treat.jpg',
        category: 'pastries',
        stock: 40
      },
      {
        id: 104,
        name: 'Frosted Bliss Donut',
        price: 5000,
        desc: 'Soft blue donut with vibrant pink sprinkles delight.',
        img: 'assets/images/frosted_bliss_donut.jpg',
        category: 'pastries',
        stock: 10
      },

      // 🥞 BREAKFAST & QUICK BITES: Pancakes
      {
        id: 1,
        name: 'Oreo Pancakes',
        price: 5000,
        desc: '4 fluffy pancakes, sausages, eggs & sweet syrup',
        img: 'assets/images/pancakes_breakfast.jpg',
        category: 'breakfast'
      },
      {
        id: 2,
        name: 'Vanilla Pancakes',
        price: 4500,
        desc: '4 classic golden pancakes, sausages, eggs & syrup',
        img: 'assets/images/pancakes_breakfast.jpg',
        category: 'breakfast'
      },
      {
        id: 3,
        name: 'Chocolate Pancakes',
        price: 5000,
        desc: '4 rich chocolate pancakes, sausages, eggs & syrup',
        img: 'assets/images/pancakes_breakfast.jpg',
        category: 'breakfast'
      },

      // 🥪 BREAKFAST & QUICK BITES: Sandwiches, Fries & Extras
      {
        id: 4,
        name: 'Egg Sandwich',
        price: 3500,
        desc: 'Toasted gourmet sandwich with seasoned savory egg',
        img: 'assets/images/sandwiches_fries.jpg',
        category: 'breakfast'
      },
      {
        id: 5,
        name: 'Chicken Sandwich',
        price: 4500,
        desc: 'Tender seasoned chicken breast in toasted artisan bread',
        img: 'assets/images/sandwiches_fries.jpg',
        category: 'breakfast'
      },
      {
        id: 6,
        name: 'Fries & Peppered Chicken',
        price: 7000,
        desc: 'Golden crispy french fries paired with spicy glazed peppered chicken',
        img: 'assets/images/sandwiches_fries.jpg',
        category: 'breakfast'
      },
      {
        id: 7,
        name: 'Extra: Fried Chicken',
        price: 1500,
        desc: 'Crispy seasoned savory chicken piece',
        img: 'assets/images/sandwiches_fries.jpg',
        category: 'breakfast'
      },
      {
        id: 8,
        name: 'Extra: Small Turkey',
        price: 2000,
        desc: 'Succulent seasoned peppered small turkey cut',
        img: 'assets/images/small_chops_platter.jpg',
        category: 'breakfast'
      },
      {
        id: 9,
        name: 'Extra: Big Turkey',
        price: 2500,
        desc: 'Hearty succulent peppered big turkey piece',
        img: 'assets/images/small_chops_platter.jpg',
        category: 'breakfast'
      },

      // 🍚 RICE & MEALS
      {
        id: 32,
        name: 'Suya Rice with Turkey',
        price: 10000,
        desc: 'Smoky suya-spiced rice served with succulent grilled turkey',
        img: 'assets/images/suya_rice_turkey.jpg',
        category: 'meals'
      },

      // 🥟 SMALL CHOPS PACKS (Real Photos)
      {
        id: 10,
        name: 'Small Chops — Mini Pack',
        price: 4000,
        desc: '2 Samosa • 2 Spring Rolls • 5 Puff Puff • 1 Peppered Meat',
        img: 'assets/images/small_chops_mini_4k.jpg',
        category: 'small-chops'
      },
      {
        id: 11,
        name: 'Small Chops — Midi Pack',
        price: 7500,
        desc: '5 Samosa • 5 Spring Rolls • 7 Puff Puff • 1 Savory Chicken',
        img: 'assets/images/small_chops_midi_7500.jpg',
        category: 'small-chops'
      },
      {
        id: 12,
        name: 'Small Chops — Standard Pack',
        price: 12000,
        desc: '8 Samosa • 8 Spring Rolls • 12 Puff Puff • 1 Big Chicken',
        img: 'assets/images/small_chops_family_15k.jpg',
        category: 'small-chops'
      },
      {
        id: 13,
        name: 'Small Chops — Family Pack',
        price: 15000,
        desc: '10 Samosa • 10 Spring Rolls • 12 Puff Puff • 2 Big Chicken',
        img: 'assets/images/small_chops_family_15k.jpg',
        category: 'small-chops'
      },

      // 🍌 BANANA BREAD
      {
        id: 14,
        name: 'Banana Bread — Mini Loaf',
        price: 2200,
        desc: 'Moist artisan banana loaf freshly baked with real bananas',
        img: 'assets/images/banana_bread_loaf.jpg',
        category: 'banana-bread'
      },
      {
        id: 15,
        name: 'Banana Bread — Midi Loaf',
        price: 4100,
        desc: 'Generous artisan loaf baked fresh, ultra-rich & moist',
        img: 'assets/images/banana_bread_loaf.jpg',
        category: 'banana-bread'
      },
      {
        id: 16,
        name: 'Banana Bread Topping — Chocolate Chips',
        price: 500,
        desc: 'Gourmet rich dark chocolate chips topping',
        img: 'assets/images/banana_bread_loaf.jpg',
        category: 'banana-bread'
      },
      {
        id: 17,
        name: 'Banana Bread Topping — Peanuts',
        price: 500,
        desc: 'Golden roasted crunchy crushed peanuts topping',
        img: 'assets/images/banana_bread_loaf.jpg',
        category: 'banana-bread'
      },
      {
        id: 18,
        name: 'Banana Bread Topping — Coconut Flakes',
        price: 500,
        desc: 'Toasted tropical sweet coconut flakes topping',
        img: 'assets/images/banana_bread_loaf.jpg',
        category: 'banana-bread'
      },

      // 🥐 PASTRIES
      {
        id: 19,
        name: 'Nigerian Meat Pie',
        price: 1500,
        desc: 'Flaky golden crust packed with seasoned minced beef & diced potatoes',
        img: 'assets/images/meat_pie_pastry.jpg',
        category: 'pastries'
      },
      {
        id: 20,
        name: 'Nigerian Chicken Pie',
        price: 2000,
        desc: 'Buttery flaky pastry filled with tender spiced savory chicken chunks',
        img: 'assets/images/meat_pie_pastry.jpg',
        category: 'pastries'
      },
      {
        id: 33,
        name: 'Box of 3 Meat Pies',
        price: 4500,
        desc: '3 freshly baked flaky golden Nigerian meat pies in a box',
        img: 'assets/images/meat_pie_pastry.jpg',
        category: 'pastries'
      },

      // 🥤 MILKSHAKES
      {
        id: 21,
        name: 'Vanilla Milkshake',
        price: 6000,
        desc: 'Ultra-creamy handcrafted vanilla bean shake with whipped cream',
        img: 'assets/images/milkshakes_luxury.jpg',
        category: 'drinks'
      },
      {
        id: 22,
        name: 'Banana Milkshake',
        price: 6500,
        desc: 'Fresh ripe bananas blended thick with rich dairy cream',
        img: 'assets/images/milkshakes_luxury.jpg',
        category: 'drinks'
      },
      {
        id: 23,
        name: 'Strawberry Milkshake',
        price: 6500,
        desc: 'Luscious strawberry puree blended with gourmet cream & drizzle',
        img: 'assets/images/milkshakes_luxury.jpg',
        category: 'drinks'
      },
      {
        id: 24,
        name: 'Oreo Milkshake',
        price: 7000,
        desc: 'Crushed Oreo cookies blended with thick premium ice cream',
        img: 'assets/images/milkshakes_luxury.jpg',
        category: 'drinks'
      },
      {
        id: 34,
        name: 'Milkshake — Small Bottle',
        price: 5000,
        desc: 'Chilled creamy handcrafted milkshake in a small bottle',
        img: 'assets/images/milkshake_small_bottle.jpg',
        category: 'drinks'
      },
      {
        id: 35,
        name: 'Milkshake — Big Bottle',
        price: 7000,
        desc: 'Generous chilled creamy handcrafted milkshake in a big bottle',
        img: 'assets/images/milkshake_big_bottle.jpg',
        category: 'drinks'
      },

      // 🍹 FRESH JUICES
      {
        id: 25,
        name: 'Fresh Pineapple Juice',
        price: 3000,
        desc: '100% freshly pressed chilled tropical pineapple juice',
        img: 'assets/images/fresh_juices_bottles.jpg',
        category: 'drinks'
      },
      {
        id: 26,
        name: 'Fresh Orange Juice',
        price: 3000,
        desc: 'Pure freshly squeezed cold citrus orange juice',
        img: 'assets/images/fresh_juices_bottles.jpg',
        category: 'drinks'
      },
      {
        id: 27,
        name: 'Fresh Banana Juice',
        price: 3000,
        desc: 'Smooth and nutritious chilled natural banana juice',
        img: 'assets/images/fresh_juices_bottles.jpg',
        category: 'drinks'
      },
      {
        id: 36,
        name: 'Juice',
        price: 2000,
        desc: 'Chilled refreshing fruit juice bottle',
        img: 'assets/images/fresh_juice_branded.jpg',
        category: 'drinks'
      },

      // 🎁 COMBO DEALS
      {
        id: 28,
        name: 'Combo: 2 Meat Pies + Any Milkshake',
        price: 8500,
        desc: '2 warm flaky meat pies paired with any thick milkshake of your choice',
        img: 'assets/images/meat_pie_pastry.jpg',
        category: 'combos'
      },
      {
        id: 29,
        name: 'Combo: 2 Chicken Pies + Any Milkshake',
        price: 9500,
        desc: '2 delicious chicken pies paired with any luxury milkshake of choice',
        img: 'assets/images/meat_pie_pastry.jpg',
        category: 'combos'
      },
      {
        id: 30,
        name: 'Combo: Mini Banana Bread + Pineapple Juice',
        price: 5000,
        desc: 'Freshly baked mini banana bread loaf with chilled fresh pineapple juice',
        img: 'assets/images/banana_bread_loaf.jpg',
        category: 'combos'
      },
      {
        id: 31,
        name: 'Combo: Midi Banana Bread + Any Juice of Choice',
        price: 6800,
        desc: 'Generous midi banana loaf paired with any fresh pressed juice of your choice',
        img: 'assets/images/banana_bread_loaf.jpg',
        category: 'combos'
      },
      {
        id: 37,
        name: 'Combo: Meat Pie & Juice',
        price: 4000,
        desc: '1 flaky golden meat pie paired with a chilled bottle of juice',
        img: 'assets/images/combo_meatpie_juice.jpg',
        category: 'combos'
      }
    ]
  };


  // Format currency in Nigerian Naira
  const formatNaira = (amount) => {
    return '₦' + Number(amount).toLocaleString('en-NG');
  };

  // --- DOM ELEMENTS ---
  const cartBadges = document.querySelectorAll('.cart-badge');
  const cartTriggers = document.querySelectorAll('.cart-trigger');
  const cartDrawer = document.getElementById('cart-drawer');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const cartEmptyState = document.getElementById('cart-empty-state');
  const cartItemsList = document.getElementById('cart-items-list');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const drawerItemsCount = document.getElementById('drawer-items-count');
  const checkoutBtn = document.getElementById('checkout-btn');
  const exploreTreatsBtn = document.getElementById('explore-treats-btn');

  // Modals
  const orderModal = document.getElementById('order-modal');
  const closeOrderModal = document.getElementById('close-order-modal');
  const orderForm = document.getElementById('order-form');
  const modalOrderItems = document.getElementById('modal-order-items');
  const modalTotalAmount = document.getElementById('modal-total-amount');

  const searchModal = document.getElementById('search-modal');
  const searchTrigger = document.getElementById('search-trigger');
  const closeSearchModal = document.getElementById('close-search-modal');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  const fullMenuModal = document.getElementById('full-menu-modal');
  const closeFullMenuModal = document.getElementById('close-full-menu-modal');
  const menuExplorerGrid = document.getElementById('menu-explorer-grid');
  const menuFilterBtns = document.querySelectorAll('.menu-filter-btn');

  const storyModal = document.getElementById('story-modal');
  const ourStoryBtn = document.getElementById('our-story-btn');
  const closeStoryModal = document.getElementById('close-story-modal');
  const closeStoryBtn = document.getElementById('close-story-btn');

  // Mobile Navigation
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  // Action Buttons
  const navOrderBtn = document.getElementById('nav-order-btn');
  const mobileOrderBtn = document.getElementById('mobile-order-btn');
  const heroOrderBtn = document.getElementById('hero-order-btn');
  const ctaOrderBtn = document.getElementById('cta-order-btn');
  const heroViewMenuBtn = document.getElementById('hero-view-menu-btn');
  const viewFullMenuBtn = document.getElementById('view-full-menu-btn');

  const newsletterForm = document.getElementById('newsletter-form');
  const toastContainer = document.getElementById('toast-container');

  // --- TOAST NOTIFICATIONS ---
  function showToast(message) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>🧁</span><span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  // --- BACKGROUND SCROLL LOCK (PREVENTS SCROLLING UNDER MODALS & DRAWERS) ---
  let savedScrollY = 0;
  let activeModalCount = 0;

  function lockBodyScroll() {
    if (activeModalCount === 0) {
      savedScrollY = window.pageYOffset || document.documentElement.scrollTop;
      document.body.style.top = `-${savedScrollY}px`;
      document.body.classList.add('modal-open');
    }
    activeModalCount++;
  }

  function unlockBodyScroll() {
    activeModalCount = Math.max(0, activeModalCount - 1);
    if (activeModalCount === 0) {
      document.body.classList.remove('modal-open');
      const top = document.body.style.top;
      document.body.style.top = '';
      if (top) {
        window.scrollTo(0, -parseInt(top, 10));
      }
    }
  }

  // Automatic listener on all dialog elements for backdrop clicks and closing
  document.querySelectorAll('dialog.app-modal').forEach(dialog => {
    dialog.addEventListener('close', () => unlockBodyScroll());
    dialog.addEventListener('cancel', () => unlockBodyScroll());
    dialog.addEventListener('click', (e) => {
      // If clicked on backdrop outside dialog content, close it
      if (e.target === dialog) {
        dialog.close();
      }
    });
  });

  const saveCart = () => {
    try {
      localStorage.setItem('krave_cart', JSON.stringify(state.cart));
    } catch (e) {}
  };

  // --- CART FUNCTIONS ---
  function updateCartUI() {
    const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    // Update Badges across all pages
    cartBadges.forEach(badge => {
      badge.textContent = totalItems;
      badge.style.transform = 'scale(1.35)';
      setTimeout(() => {
        badge.style.transform = 'scale(1)';
      }, 200);
    });

    if (drawerItemsCount) {
      drawerItemsCount.textContent = `${totalItems} ${totalItems === 1 ? 'treat' : 'treats'}`;
    }
    if (cartSubtotal) {
      cartSubtotal.textContent = formatNaira(subtotal);
    }

    // Render drawer items
    if (state.cart.length === 0) {
      if (cartEmptyState) cartEmptyState.style.display = 'flex';
      if (cartItemsList) cartItemsList.style.display = 'none';
      const drawerCheckoutDirect = document.getElementById('drawer-checkout-direct');
      if (drawerCheckoutDirect) {
        drawerCheckoutDirect.style.pointerEvents = 'none';
        drawerCheckoutDirect.style.opacity = '0.5';
      }
      if (checkoutBtn) {
        checkoutBtn.disabled = true;
        checkoutBtn.style.opacity = '0.5';
      }
    } else {
      if (cartEmptyState) cartEmptyState.style.display = 'none';
      if (cartItemsList) {
        cartItemsList.style.display = 'flex';
        cartItemsList.innerHTML = state.cart.map(item => `
          <div class="cart-item" data-id="${item.id}">
            <img src="${item.img}" alt="${item.name}" class="cart-item-img" />
            <div class="cart-item-info">
              <h4 class="cart-item-title">${item.name}</h4>
              <p class="cart-item-price">${formatNaira(item.price)}</p>
              <div class="cart-qty-ctrl">
                <button class="qty-btn dec-qty" aria-label="Decrease quantity" data-id="${item.id}">-</button>
                <span class="qty-num">${item.qty}</span>
                <button class="qty-btn inc-qty" aria-label="Increase quantity" data-id="${item.id}">+</button>
              </div>
            </div>
            <button class="cart-item-remove" aria-label="Remove item" data-id="${item.id}">✕</button>
          </div>
        `).join('');
      }
      const drawerCheckoutDirect = document.getElementById('drawer-checkout-direct');
      if (drawerCheckoutDirect) {
        drawerCheckoutDirect.style.pointerEvents = 'auto';
        drawerCheckoutDirect.style.opacity = '1';
      }
      if (checkoutBtn) {
        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = '1';
      }
    }

    renderCartPage();
    renderCheckoutPage();
  }

  function addToCart(product) {
    const existing = state.cart.find(item => item.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        id: product.id,
        name: product.name,
        price: Number(product.price),
        img: product.img,
        desc: product.desc || '',
        qty: 1
      });
    }
    saveCart();
    updateCartUI();
    showToast(`Added ${product.name} to your bag!`);
  }

  function openCart() {
    if (cartDrawer && !cartDrawer.classList.contains('active')) {
      cartDrawer.classList.add('active');
      if (drawerOverlay) drawerOverlay.classList.add('active');
      lockBodyScroll();
    }
  }

  function closeCart() {
    if (cartDrawer && cartDrawer.classList.contains('active')) {
      cartDrawer.classList.remove('active');
      if (drawerOverlay) drawerOverlay.classList.remove('active');
      unlockBodyScroll();
    }
  }

  // Cart Triggers (Both Desktop and Mobile)
  const allCartTriggers = document.querySelectorAll('#cart-trigger, #mobile-cart-trigger, .cart-trigger, .mobile-cart-btn');
  allCartTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      // If on cart.html, smooth scroll to top instead of opening drawer
      if (window.location.pathname.includes('cart.html')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      openCart();
    });
  });

  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeCart);

  if (exploreTreatsBtn) {
    exploreTreatsBtn.addEventListener('click', () => {
      closeCart();
      window.location.href = 'menu.html';
    });
  }

  // --- MOBILE NAVIGATION DRAWER TOGGLE ---
  if (mobileToggle && mobileNavDrawer) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mobileNavDrawer.classList.toggle('open');
      mobileToggle.classList.toggle('open', isOpen);
      if (isOpen) {
        lockBodyScroll();
      } else {
        unlockBodyScroll();
      }
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (mobileNavDrawer.classList.contains('open')) {
          mobileToggle.classList.remove('open');
          mobileNavDrawer.classList.remove('open');
          unlockBodyScroll();
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (mobileNavDrawer.classList.contains('open') && !mobileNavDrawer.contains(e.target) && !mobileToggle.contains(e.target)) {
        mobileToggle.classList.remove('open');
        mobileNavDrawer.classList.remove('open');
        unlockBodyScroll();
      }
    });
  }

  // Drawer Cart Items Click (Qty & Remove)
  if (cartItemsList) {
    cartItemsList.addEventListener('click', (e) => {
      const incBtn = e.target.closest('.inc-qty');
      const decBtn = e.target.closest('.dec-qty');
      const delBtn = e.target.closest('.cart-item-remove');

      if (incBtn) {
        const id = parseInt(incBtn.dataset.id, 10);
        const item = state.cart.find(i => i.id === id);
        if (item) {
          item.qty += 1;
          saveCart();
          updateCartUI();
        }
      } else if (decBtn) {
        const id = parseInt(decBtn.dataset.id, 10);
        const item = state.cart.find(i => i.id === id);
        if (item) {
          item.qty -= 1;
          if (item.qty <= 0) {
            state.cart = state.cart.filter(i => i.id !== id);
          }
          saveCart();
          updateCartUI();
        }
      } else if (delBtn) {
        const id = parseInt(delBtn.dataset.id, 10);
        state.cart = state.cart.filter(i => i.id !== id);
        saveCart();
        updateCartUI();
        showToast('Item removed from bag');
      }
    });
  }

  // Product Cards: Add to Cart button listener with tactile feedback
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.btn-add-cart');
    if (addBtn) {
      e.preventDefault();
      const id = parseInt(addBtn.dataset.id, 10);
      const name = addBtn.dataset.name;
      const price = parseInt(addBtn.dataset.price, 10);
      const img = addBtn.dataset.img;
      const desc = addBtn.dataset.desc || '';
      addToCart({ id, name, price, img, desc });

      // Visual feedback pulse on the button
      addBtn.style.transform = 'scale(0.85)';
      setTimeout(() => {
        addBtn.style.transform = 'scale(1.15)';
        setTimeout(() => {
          addBtn.style.transform = '';
        }, 140);
      }, 90);
    }
  });

  // --- DEDICATED CART PAGE LOGIC (cart.html) ---
  function renderCartPage() {
    const itemsContainer = document.getElementById('cart-screen-items-container');
    const subtotalEl = document.getElementById('cart-screen-subtotal');
    const deliveryEl = document.getElementById('cart-screen-delivery');
    const totalEl = document.getElementById('cart-screen-total');
    const contentEl = document.getElementById('cart-screen-content');
    const emptyEl = document.getElementById('cart-screen-empty-state');
    const badgeEl = document.getElementById('cart-nav-badge');

    if (!itemsContainer) return;

    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const deliveryFee = state.cart.length > 0 ? (state.deliveryMethod === 'pickup' ? 0 : state.deliveryFee) : 0;
    const grandTotal = subtotal + deliveryFee;

    if (badgeEl) badgeEl.textContent = totalCount;

    if (state.cart.length === 0) {
      if (emptyEl) emptyEl.style.display = 'flex';
      if (contentEl) contentEl.style.display = 'none';
    } else {
      if (emptyEl) emptyEl.style.display = 'none';
      if (contentEl) contentEl.style.display = 'block';

      itemsContainer.innerHTML = state.cart.map(item => `
        <div class="cart-screen-card" data-id="${item.id}">
          <div class="cart-card-thumb">
            <img src="${item.img}" alt="${item.name}" />
          </div>
          <div class="cart-card-info">
            <div class="cart-card-top-row">
              <div class="cart-card-title-group">
                <h4 class="cart-card-name">${item.name}</h4>
                <span class="cart-card-subtitle">${item.desc || 'Freshly prepared daily'}</span>
              </div>
              <button class="cart-card-delete-btn" data-id="${item.id}" aria-label="Remove ${item.name}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </div>
            <div class="cart-card-action-row">
              <span class="cart-card-price">${formatNaira(item.price * item.qty)}</span>
              <div class="cart-screen-qty-pill">
                <button class="screen-qty-btn dec-screen-qty" data-id="${item.id}">–</button>
                <span class="screen-qty-val">${item.qty}</span>
                <button class="screen-qty-btn inc-screen-qty" data-id="${item.id}">+</button>
              </div>
            </div>
          </div>
        </div>
      `).join('');

      if (subtotalEl) subtotalEl.textContent = formatNaira(subtotal);
      if (deliveryEl) deliveryEl.textContent = formatNaira(deliveryFee);
      if (totalEl) totalEl.textContent = formatNaira(grandTotal);
    }
  }

  // Cart Page Click Listeners
  const cartItemsContainer = document.getElementById('cart-screen-items-container');
  if (cartItemsContainer) {
    cartItemsContainer.addEventListener('click', (e) => {
      const incBtn = e.target.closest('.inc-screen-qty');
      const decBtn = e.target.closest('.dec-screen-qty');
      const delBtn = e.target.closest('.cart-card-delete-btn');

      if (incBtn) {
        const id = parseInt(incBtn.dataset.id, 10);
        const item = state.cart.find(i => i.id === id);
        if (item) {
          item.qty += 1;
          saveCart();
          updateCartUI();
        }
      } else if (decBtn) {
        const id = parseInt(decBtn.dataset.id, 10);
        const item = state.cart.find(i => i.id === id);
        if (item) {
          item.qty -= 1;
          if (item.qty <= 0) {
            state.cart = state.cart.filter(i => i.id !== id);
          }
          saveCart();
          updateCartUI();
        }
      } else if (delBtn) {
        const id = parseInt(delBtn.dataset.id, 10);
        state.cart = state.cart.filter(i => i.id !== id);
        saveCart();
        updateCartUI();
        showToast('Item removed from cart');
      }
    });
  }

  // Clear All Button on Cart Page
  const clearAllBtn = document.getElementById('clear-all-cart-btn');
  if (clearAllBtn) {
    clearAllBtn.addEventListener('click', () => {
      if (state.cart.length === 0) return;
      state.cart = [];
      saveCart();
      updateCartUI();
      showToast('Cleared all items from your cart 🗑️');
    });
  }

  // --- DEDICATED CHECKOUT PAGE LOGIC (checkout.html) ---
  function renderCheckoutPage() {
    const summaryList = document.getElementById('checkout-summary-list');
    const subtotalEl = document.getElementById('checkout-screen-subtotal');
    const deliveryEl = document.getElementById('checkout-screen-delivery');
    const totalEl = document.getElementById('checkout-screen-total');
    const submitBtnTotal = document.getElementById('checkout-submit-total');

    if (!summaryList && !subtotalEl) return;

    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const deliveryFee = state.deliveryMethod === 'pickup' ? 0 : state.deliveryFee;
    const grandTotal = subtotal + deliveryFee;

    if (summaryList) {
      if (state.cart.length > 0) {
        summaryList.innerHTML = state.cart.map(item => `
          <div class="checkout-summary-row">
            <span>${item.qty}x ${item.name}</span>
            <span class="checkout-summary-price">${formatNaira(item.price * item.qty)}</span>
          </div>
        `).join('');
      } else {
        summaryList.innerHTML = '<p class="checkout-empty-notice">Your bag is currently empty. <a href="menu.html">Explore our menu</a></p>';
      }
    }

    if (subtotalEl) subtotalEl.textContent = formatNaira(subtotal);
    if (deliveryEl) deliveryEl.textContent = state.deliveryMethod === 'pickup' ? 'Free (Pickup)' : formatNaira(deliveryFee);
    if (totalEl) totalEl.textContent = formatNaira(grandTotal);
    if (submitBtnTotal) submitBtnTotal.textContent = ` (${formatNaira(grandTotal)})`;
  }

  // Checkout Page Form & Toggles
  const toggleDeliveryBtn = document.getElementById('toggle-delivery-btn');
  const togglePickupBtn = document.getElementById('toggle-pickup-btn');
  const addressFieldWrap = document.getElementById('delivery-address-field-wrap');
  const addressInput = document.getElementById('checkout-address');

  if (toggleDeliveryBtn && togglePickupBtn) {
    toggleDeliveryBtn.addEventListener('click', () => {
      state.deliveryMethod = 'delivery';
      toggleDeliveryBtn.classList.add('active');
      togglePickupBtn.classList.remove('active');
      if (addressFieldWrap) addressFieldWrap.style.display = 'block';
      if (addressInput) addressInput.required = true;
      renderCheckoutPage();
    });

    togglePickupBtn.addEventListener('click', () => {
      state.deliveryMethod = 'pickup';
      togglePickupBtn.classList.add('active');
      toggleDeliveryBtn.classList.remove('active');
      if (addressFieldWrap) addressFieldWrap.style.display = 'none';
      if (addressInput) addressInput.required = false;
      renderCheckoutPage();
    });
  }

  // Checkout Delivery Time Radio Selector
  const timeRadioAsap = document.getElementById('time-asap');
  const timeRadioLater = document.getElementById('time-later');
  const scheduledWrap = document.getElementById('scheduled-date-wrap');
  const scheduledDateInput = document.getElementById('scheduled-date');

  if (timeRadioAsap && timeRadioLater) {
    timeRadioAsap.addEventListener('change', () => {
      if (timeRadioAsap.checked) {
        state.deliveryTimePref = 'asap';
        if (scheduledWrap) scheduledWrap.style.display = 'none';
        if (scheduledDateInput) scheduledDateInput.required = false;
      }
    });

    timeRadioLater.addEventListener('change', () => {
      if (timeRadioLater.checked) {
        state.deliveryTimePref = 'scheduled';
        if (scheduledWrap) scheduledWrap.style.display = 'block';
        if (scheduledDateInput) {
          scheduledDateInput.required = true;
          const today = new Date().toISOString().split('T')[0];
          scheduledDateInput.min = today;
          if (!scheduledDateInput.value) scheduledDateInput.value = today;
        }
      }
    });
  }

  // Handle Checkout Page Form Submission
  const checkoutPageForm = document.getElementById('checkout-page-form');
  if (checkoutPageForm) {
    checkoutPageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (state.cart.length === 0) {
        showToast('Please add items to your cart before proceeding!');
        return;
      }

      const name = document.getElementById('checkout-name').value.trim();
      const phone = document.getElementById('checkout-phone').value.trim();
      const address = state.deliveryMethod === 'delivery' ? (document.getElementById('checkout-address') ? document.getElementById('checkout-address').value.trim() : '') : 'Pickup at Ari Patisserie Kitchen';
      const notes = document.getElementById('checkout-notes') ? document.getElementById('checkout-notes').value.trim() : '';
      const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
      const deliveryFee = state.deliveryMethod === 'pickup' ? 0 : state.deliveryFee;
      const grandTotal = subtotal + deliveryFee;

      const isAsap = state.deliveryTimePref === 'asap';
      const scheduledDateVal = document.getElementById('scheduled-date') ? document.getElementById('scheduled-date').value : '';

      let itemsSummary = state.cart.map(i => `• ${i.qty}x ${i.name} (${formatNaira(i.price * i.qty)})`).join('\n');

      const whatsappText = encodeURIComponent(
        `*🎂 New Order Checkout — Krave by Ari*\n\n` +
        `*Order Type:* ${state.deliveryMethod === 'pickup' ? '🛍️ In-Store Pickup' : '🚚 Doorstep Delivery'}\n` +
        `*Customer Name:* ${name}\n` +
        `*Phone / WhatsApp:* ${phone}\n` +
        (state.deliveryMethod === 'delivery' ? `*Delivery Address:* ${address}\n` : `*Pickup Location:* Ari Patisserie Kitchen\n`) +
        `*Delivery Time:* ${isAsap ? '⚡ As Soon As Possible (Same-Day Express Dispatch)' : `📅 Scheduled Date: ${scheduledDateVal}`}\n\n` +
        `*Order Items:*\n${itemsSummary}\n\n` +
        `*Subtotal:* ${formatNaira(subtotal)}\n` +
        `*Delivery Fee:* ${state.deliveryMethod === 'pickup' ? 'Free (Pickup)' : formatNaira(deliveryFee)}\n` +
        `*Total Amount:* ${formatNaira(grandTotal)}\n` +
        (notes ? `\n*Additional Notes:* ${notes}\n` : '\n') +
        `Please confirm preparation availability and payment account details!`
      );

      showToast('Opening WhatsApp to complete your payment & order! 📱');

      setTimeout(() => {
        window.open(`https://wa.me/2348160128286?text=${whatsappText}`, '_blank');
      }, 400);
    });
  }


  // --- CHECKOUT & ORDER MODAL (WHATSAPP INTEGRATION) ---
  function openOrderModal() {
    closeCart();
    if (!orderModal) return;

    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    if (modalTotalAmount) modalTotalAmount.textContent = formatNaira(subtotal);

    if (modalOrderItems) {
      if (state.cart.length > 0) {
        modalOrderItems.innerHTML = state.cart.map(item => `
          <div class="modal-order-item-row">
            <span>${item.qty}x ${item.name}</span>
            <span style="font-weight:600;">${formatNaira(item.price * item.qty)}</span>
          </div>
        `).join('');
      } else {
        modalOrderItems.innerHTML = '<p style="color:#888;">No items in cart yet. You can still message Chef Ari with custom specifications!</p>';
      }
    }

    // Allow and default to same-day delivery (today's date)
    const dateInput = document.getElementById('order-date');
    if (dateInput) {
      const today = new Date();
      const todayStr = today.toISOString().split('T')[0];
      dateInput.min = todayStr;
      if (!dateInput.value) {
        dateInput.value = todayStr;
      }
    }

    orderModal.showModal();
    lockBodyScroll();
  }

  if (checkoutBtn) checkoutBtn.addEventListener('click', openOrderModal);
  if (closeOrderModal) closeOrderModal.addEventListener('click', () => orderModal.close());

  // Book Chef Service buttons across page
  const mobileNavOrderBtn = document.getElementById('mobile-nav-order-btn');
  [navOrderBtn, mobileOrderBtn, mobileNavOrderBtn, heroOrderBtn].forEach(btn => {
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        // Close mobile nav drawer if open
        if (mobileNavDrawer && mobileNavDrawer.classList.contains('open')) {
          if (mobileToggle) mobileToggle.classList.remove('open');
          mobileNavDrawer.classList.remove('open');
          unlockBodyScroll();
        }
        const chefSection = document.getElementById('chef-services');
        if (chefSection) {
          chefSection.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.location.href = 'index.html#chef-services';
        }
      });
    }
  });

  if (ctaOrderBtn) {
    ctaOrderBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const chefSection = document.getElementById('chef-services');
      if (chefSection) {
        chefSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        openOrderModal();
      }
    });
  }

  // Handle Order Form Submission
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('order-name').value.trim();
      const phone = document.getElementById('order-phone').value.trim();
      const date = document.getElementById('order-date').value;
      const address = document.getElementById('order-address').value.trim();
      const notes = document.getElementById('order-notes').value.trim();
      const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

      const todayStr = new Date().toISOString().split('T')[0];
      const isSameDay = (date === todayStr);

      let itemsSummary = state.cart.map(i => `• ${i.qty}x ${i.name} (${formatNaira(i.price * i.qty)})`).join('\n');
      if (!itemsSummary) itemsSummary = 'Custom dessert inquiry';

      const whatsappText = encodeURIComponent(
        `*🎂 New Order Request — Krave by Ari*\n\n` +
        `*Customer Name:* ${name}\n` +
        `*Phone / WhatsApp:* ${phone}\n` +
        `*Preferred Delivery Date:* ${date}\n` +
        `*Delivery Address:* ${address}\n\n` +
        `*Order Items:*\n${itemsSummary}\n\n` +
        `*Subtotal:* ${formatNaira(subtotal)}\n` +
        (notes ? `*Custom Notes / Requirements:* ${notes}\n\n` : '\n') +
        `Please confirm order availability and dispatch schedule!`
      );

      orderModal.close();
      showToast('Opening WhatsApp to send your order! 📱');

      setTimeout(() => {
        window.open(`https://wa.me/2348160128286?text=${whatsappText}`, '_blank');
      }, 500);
    });
  }

  // --- FULL MENU EXPLORER MODAL ---
  function renderMenuExplorer(category = 'all') {
    if (!menuExplorerGrid) return;
    const filtered = category === 'all' 
      ? state.menuItems 
      : state.menuItems.filter(item => item.category === category);

    menuExplorerGrid.innerHTML = filtered.map(item => `
      <div class="product-card menu-explorer-item-card" style="display:flex; flex-direction:row; min-height:130px; overflow:hidden;">
        <img src="${item.img}" alt="${item.name}" style="width:130px; min-width:130px; height:100%; object-fit:cover;" />
        <div class="product-details" style="padding:0.85rem; justify-content:space-between; flex:1; display:flex; flex-direction:column;">
          <div>
            <h4 class="product-name" style="font-size:0.95rem; font-weight:700; margin-bottom:0.25rem;">${item.name}</h4>
            <p class="product-caption" style="margin-bottom:0.5rem; font-size:0.8rem; line-height:1.35; color:#666;">${item.desc}</p>
          </div>
          <div class="product-action-row" style="padding-top:0.25rem; display:flex; align-items:center; justify-content:space-between;">
            <span class="product-price" style="font-size:1.05rem; font-weight:800; color:var(--deep-pink);">${formatNaira(item.price)}</span>
            <button class="btn-add-cart" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}" data-img="${item.img}" aria-label="Add to bag">
              <img src="assets/images/icon_cart_add.svg" alt="+" width="16" height="16" />
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function openMenuExplorer(category = 'all') {
    renderMenuExplorer(category);
    menuFilterBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === category);
    });
    if (fullMenuModal) {
      fullMenuModal.showModal();
      lockBodyScroll();
    }
  }

  if (heroViewMenuBtn) {
    heroViewMenuBtn.addEventListener('click', () => openMenuExplorer('all'));
  }
  if (viewFullMenuBtn) {
    viewFullMenuBtn.addEventListener('click', () => openMenuExplorer('all'));
  }
  if (closeFullMenuModal) {
    closeFullMenuModal.addEventListener('click', () => fullMenuModal.close());
  }

  menuFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      menuFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMenuExplorer(btn.dataset.filter);
    });
  });

  // Clicking on Specialty cards opens the menu filtered to that category
  document.querySelectorAll('.specialty-card').forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.dataset.category;
      openMenuExplorer(cat);
    });
  });

  // --- DEDICATED MENU PAGE RENDERER (menu.html) ---
  const dedicatedMenuGrid = document.getElementById('dedicated-menu-grid');
  const pageCategoryFilters = document.querySelectorAll('.page-category-btn');

  function renderDedicatedPageMenu(category = 'all') {
    if (!dedicatedMenuGrid) return;
    const filtered = category === 'all'
      ? state.menuItems
      : state.menuItems.filter(item => item.category === category);

    dedicatedMenuGrid.innerHTML = filtered.map(item => `
      <article class="menu-page-card" data-category="${item.category}">
        <div class="menu-card-img-wrap">
          <img src="${item.img}" alt="${item.name}" class="menu-card-img" loading="lazy" />
        </div>
        <div class="menu-card-content">
          <div class="menu-card-meta">
            <span class="menu-card-cat-label">${item.category.replace('-', ' ').toUpperCase()}</span>
            <h3 class="menu-card-title">${item.name}</h3>
            <p class="menu-card-desc">${item.desc}</p>
          </div>
          <div class="menu-card-bottom">
            <div class="menu-card-price-box">
              <span class="price-label">Price</span>
              <span class="menu-card-price">${formatNaira(item.price)}</span>
            </div>
            <button class="btn-add-cart btn-menu-add" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}" data-img="${item.img}" aria-label="Add ${item.name} to bag">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m15 11-1 9"></path>
                <path d="m19 11-4-7"></path>
                <path d="M2 11h20"></path>
                <path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8c.9 0 1.8-.7 2-1.6l1.6-7.4"></path>
                <path d="m4.5 15.5h15"></path>
                <path d="m5 11 4-7"></path>
                <path d="m9 11 1 9"></path>
              </svg>
              <span>Add to Bag</span>
            </button>
          </div>
        </div>
      </article>
    `).join('');
  }

  if (dedicatedMenuGrid) {
    renderDedicatedPageMenu('all');
    pageCategoryFilters.forEach(btn => {
      btn.addEventListener('click', () => {
        pageCategoryFilters.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderDedicatedPageMenu(btn.dataset.category);
      });
    });
  }

  // --- SEARCH MODAL ---
  function renderSearchResults(query = '') {
    if (!searchResults) return;
    const cleanQuery = query.toLowerCase().trim();
    if (!cleanQuery) {
      searchResults.innerHTML = '<p style="font-size:0.875rem; color:#999; text-align:center; padding:1.5rem 0;">Type to search our delicious meals & treats...</p>';
      return;
    }

    const matches = state.menuItems.filter(item => 
      item.name.toLowerCase().includes(cleanQuery) || 
      item.desc.toLowerCase().includes(cleanQuery) ||
      item.category.toLowerCase().includes(cleanQuery)
    );

    if (matches.length === 0) {
      searchResults.innerHTML = '<p style="font-size:0.875rem; color:#999; text-align:center; padding:1.5rem 0;">No matching treats found. Try "pancake", "samosa", "banana bread", "meat pie", or "milkshake"!</p>';
      return;
    }

    searchResults.innerHTML = matches.map(item => `
      <div class="search-result-item" data-id="${item.id}">
        <img src="${item.img}" alt="${item.name}" />
        <div style="flex:1;">
          <h4 style="font-size:0.95rem; font-weight:700;">${item.name}</h4>
          <p style="font-size:0.8rem; color:#888;">${item.desc}</p>
        </div>
        <span style="font-weight:800; color:var(--deep-pink); font-size:0.95rem;">${formatNaira(item.price)}</span>
        <button class="btn-add-cart" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}" data-img="${item.img}" style="margin-left:0.5rem;" aria-label="Add to bag">
          <img src="assets/images/icon_cart_add.svg" alt="+" width="16" height="16" />
        </button>
      </div>
    `).join('');
  }


  document.querySelectorAll('#search-trigger, #mobile-search-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      if (searchModal) {
        searchModal.showModal();
        lockBodyScroll();
        renderSearchResults('');
        if (searchInput) {
          searchInput.value = '';
          setTimeout(() => searchInput.focus(), 100);
        }
      }
    });
  });

  if (closeSearchModal) {
    closeSearchModal.addEventListener('click', () => searchModal.close());
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderSearchResults(e.target.value);
    });
  }

  // --- STORY MODAL ---
  if (ourStoryBtn) {
    ourStoryBtn.addEventListener('click', () => {
      if (storyModal) {
        storyModal.showModal();
        lockBodyScroll();
      }
    });
  }
  if (closeStoryModal) {
    closeStoryModal.addEventListener('click', () => storyModal.close());
  }
  if (closeStoryBtn) {
    closeStoryBtn.addEventListener('click', () => storyModal.close());
  }



  // --- NEWSLETTER FORM ---
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletter-email');
      if (emailInput && emailInput.value) {
        showToast('Thank you for subscribing to our sweet newsletter! 💌');
        emailInput.value = '';
      }
    });
  }

  // --- CHEF SERVICES BOOKING VIA WHATSAPP ---
  document.addEventListener('click', (e) => {
    const bookChefBtn = e.target.closest('.btn-book-chef');
    if (bookChefBtn) {
      const serviceName = bookChefBtn.dataset.service || 'Private Chef & Catering Services';
      const text = encodeURIComponent(
        `*👩🏽‍🍳 Chef Services Inquiry — Krave by Ari*\n\n` +
        `Hello Chef Ari! I would like to inquire about booking your Chef Services for: *${serviceName}*.\n\n` +
        `Please share your availability, customized menu options, and booking packages!`
      );
      showToast('Opening WhatsApp to contact Chef Ari directly! 👩🏽‍🍳');
      setTimeout(() => {
        window.open(`https://wa.me/2348160128286?text=${text}`, '_blank');
      }, 400);
    }
  });

  // Initialize UI
  updateCartUI();
});
