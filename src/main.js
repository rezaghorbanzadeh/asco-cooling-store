import { initAssemblyScene } from './scene.js';
import { initHeroGlobe } from './heroGlobe.js';
import { VEHICLES, CATEGORIES, PRODUCTS, CUSTOMER_PROFILE, CUSTOMER_GARAGE, CUSTOMER_ORDERS, INITIAL_PRODUCT_REVIEWS, ARTICLES, INITIAL_ARTICLE_REVIEWS } from './data.js';
import { getRealisticPartSvg } from './icons.js';
import {
  toFa,
  renderProductCard,
  renderShopPage,
  renderAboutPage,
  renderCustomerPanel,
  renderSingleProductPage,
  renderBlogPage,
  renderSingleArticlePage,
} from './pages.js';

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================
  // 1. THREE.JS HERO GLOBE & SCROLL-ASSEMBLY INITIALIZATION
  // ==========================================================
  const heroGlobeCanvas = document.getElementById('asco-hero-globe');
  if (heroGlobeCanvas) {
    initHeroGlobe(heroGlobeCanvas);
  }
  const canvas = document.getElementById('isaco-3d-canvas');
  const assemblyStage = document.getElementById('assembly-stage');
  const progressBar = document.getElementById('assembly-progress-bar');
  const progressPercent = document.getElementById('assembly-progress-text');
  const statusBadge = document.getElementById('assembly-status-badge');
  const stageCards = document.querySelectorAll('.stage-card');
  const btnExplode = document.getElementById('btn-explode');
  const btnAssemble = document.getElementById('btn-assemble');
  const togglePhotoCardsBtn = document.getElementById('toggle-photo-cards-btn');

  let manualOverride = null;
  let showPhotoCards = true;

  const sceneCtrl = canvas
    ? initAssemblyScene({
        canvas,
        onProgressChange: (p) => {
          const pct = Math.round(p * 100);
          if (progressBar) progressBar.style.width = `${pct}%`;
          if (progressPercent) progressPercent.textContent = `${toFa(pct)}٪`;

          if (statusBadge) {
            if (pct < 25) {
              statusBadge.textContent = 'حالت دمونتاژ (نمای انفجاری)';
              statusBadge.className =
                'px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-200 border border-blue-400/30';
            } else if (pct < 85) {
              statusBadge.textContent = 'در حال مونتاژ قطعات...';
              statusBadge.className =
                'px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-200 border border-amber-400/30';
            } else {
              statusBadge.textContent = 'مونتاژ کامل و آماده کارکرد';
              statusBadge.className =
                'px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/25 text-emerald-200 border border-emerald-400/40';
            }
          }

          // Highlight active stage card
          stageCards.forEach((card, idx) => {
            const min = idx * 0.25;
            const max = (idx + 1) * 0.25 + 0.05;
            const isActive = p >= min && (p < max || (idx === 3 && p >= 0.75));
            card.classList.toggle('is-active', isActive);
          });
        },
      })
    : null;

  function updateScrollProgress() {
    if (!assemblyStage || !sceneCtrl || manualOverride !== null) return;
    const rect = assemblyStage.getBoundingClientRect();
    const scrollableHeight = assemblyStage.offsetHeight - window.innerHeight;
    if (scrollableHeight <= 0) return;

    const raw = -rect.top / scrollableHeight;
    const clamped = Math.max(0, Math.min(1, raw));
    sceneCtrl.setProgress(clamped);
  }

  window.addEventListener(
    'scroll',
    () => {
      if (manualOverride !== null) {
        manualOverride = null;
      }
      updateScrollProgress();
    },
    { passive: true }
  );

  // Stage card click/hover highlights the 3D part
  stageCards.forEach((card) => {
    const partKey = card.dataset.part;
    card.addEventListener('mouseenter', () => sceneCtrl?.setHighlight(partKey));
    card.addEventListener('mouseleave', () => sceneCtrl?.setHighlight(null));
    card.addEventListener('click', () => {
      const target = parseFloat(card.dataset.progress || '0');
      manualOverride = target;
      sceneCtrl?.setProgress(target);
      sceneCtrl?.setHighlight(partKey);
    });
  });

  btnExplode?.addEventListener('click', () => {
    manualOverride = 0;
    sceneCtrl?.setProgress(0);
  });

  btnAssemble?.addEventListener('click', () => {
    manualOverride = 1;
    sceneCtrl?.setProgress(1);
  });

  togglePhotoCardsBtn?.addEventListener('click', () => {
    showPhotoCards = !showPhotoCards;
    sceneCtrl?.setShowPhotoCards(showPhotoCards);
    togglePhotoCardsBtn.textContent = showPhotoCards
      ? 'عکس واقعی قطعات: روشن'
      : 'عکس واقعی قطعات: خاموش';
    togglePhotoCardsBtn.classList.toggle('bg-emerald-500/20', showPhotoCards);
    togglePhotoCardsBtn.classList.toggle('border-emerald-400/40', showPhotoCards);
    togglePhotoCardsBtn.classList.toggle('text-emerald-200', showPhotoCards);
    togglePhotoCardsBtn.classList.toggle('bg-slate-900/75', !showPhotoCards);
    togglePhotoCardsBtn.classList.toggle('border-white/15', !showPhotoCards);
    togglePhotoCardsBtn.classList.toggle('text-slate-300', !showPhotoCards);
  });

  updateScrollProgress();

  // ==========================================================
  // 2. STORE & MULTI-PAGE STATE
  // ==========================================================
  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }

  let currentPage = 'home';
  let selectedVehicle = 'all';
  let selectedCategory = 'all';
  let searchQuery = '';
  let sortBy = 'default';
  let onlyDiscounted = false;
  let wishlistIds = loadStorage('isaco_wishlist', [1, 5]);
  let cart = loadStorage('isaco_cart', []);
  let panelActiveTab = 'orders';
  let customerGarage = loadStorage('isaco_garage', [...CUSTOMER_GARAGE]);
  let customerOrders = loadStorage('isaco_orders', [...CUSTOMER_ORDERS]);
  let selectedProductId = 1;
  let singleProductQty = 1;
  let singleProductRating = 5;
  const productReviews = loadStorage('isaco_reviews', { ...INITIAL_PRODUCT_REVIEWS });
  let selectedBlogCategory = 'all';
  let selectedArticleId = 1;
  let singleArticleRating = 5;
  const articleReviews = loadStorage('isaco_article_reviews', { ...INITIAL_ARTICLE_REVIEWS });

  function getCartMap() {
    const map = {};
    cart.forEach((item) => {
      map[item.id] = item.qty;
    });
    return map;
  }

  let currentUser = loadStorage('isaco_user', null);

  const headerAuthBtn = document.getElementById('header-auth-btn');
  const headerAuthLabel = document.getElementById('header-auth-label');
  const authModal = document.getElementById('auth-modal');
  const closeAuthModalBtn = document.getElementById('close-auth-modal');
  const authTabLogin = document.getElementById('auth-tab-login');
  const authTabRegister = document.getElementById('auth-tab-register');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  function updateHeaderAuthUI() {
    if (!headerAuthBtn || !headerAuthLabel) return;
    if (currentUser) {
      headerAuthLabel.textContent = currentUser.fullName.split(' ')[0] || 'پروفایل من';
      headerAuthBtn.className =
        'flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-xl bg-emerald-50 hover:bg-isaco-green text-isaco-green hover:text-white border border-emerald-200 font-bold text-xs sm:text-sm transition-colors cursor-pointer';
    } else {
      headerAuthLabel.textContent = 'ورود / ثبت‌نام';
      headerAuthBtn.className =
        'flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-isaco-green border border-slate-200 font-bold text-xs sm:text-sm transition-colors cursor-pointer';
    }
  }

  function openAuthModal(tab = 'login') {
    if (!authModal) return;
    switchAuthTab(tab);
    authModal.classList.remove('hidden');
  }

  function closeAuthModal() {
    authModal?.classList.add('hidden');
  }

  function switchAuthTab(tab) {
    const isLogin = tab === 'login';
    loginForm?.classList.toggle('hidden', !isLogin);
    registerForm?.classList.toggle('hidden', isLogin);
    if (authTabLogin && authTabRegister) {
      authTabLogin.className = isLogin
        ? 'py-2 rounded-lg text-xs sm:text-sm font-bold bg-white text-isaco-blue shadow-xs cursor-pointer transition'
        : 'py-2 rounded-lg text-xs sm:text-sm font-bold text-slate-600 cursor-pointer transition';
      authTabRegister.className = !isLogin
        ? 'py-2 rounded-lg text-xs sm:text-sm font-bold bg-white text-isaco-green shadow-xs cursor-pointer transition'
        : 'py-2 rounded-lg text-xs sm:text-sm font-bold text-slate-600 cursor-pointer transition';
    }
  }

  headerAuthBtn?.addEventListener('click', () => {
    if (currentUser) {
      navigateTo('panel');
    } else {
      openAuthModal('login');
    }
  });

  closeAuthModalBtn?.addEventListener('click', closeAuthModal);
  authModal?.addEventListener('click', (e) => {
    if (e.target === authModal) closeAuthModal();
  });
  authTabLogin?.addEventListener('click', () => switchAuthTab('login'));
  authTabRegister?.addEventListener('click', () => switchAuthTab('register'));

  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = document.getElementById('login-phone')?.value.trim() || CUSTOMER_PROFILE.phone;
    currentUser = {
      fullName: CUSTOMER_PROFILE.fullName,
      phone,
    };
    saveStorage('isaco_user', currentUser);
    updateHeaderAuthUI();
    closeAuthModal();
    showToast(`خوش آمدید، ${currentUser.fullName}!`);
    navigateTo('panel');
  });

  registerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fullName = document.getElementById('reg-name')?.value.trim() || 'کاربر آسکو';
    const phone = document.getElementById('reg-phone')?.value.trim() || '09120000000';
    currentUser = { fullName, phone };
    saveStorage('isaco_user', currentUser);
    updateHeaderAuthUI();
    closeAuthModal();
    showToast(`ثبت‌نام با موفقیت انجام شد! خوش آمدید ${fullName}`);
    navigateTo('panel');
  });

  const pageViews = {
    home: document.getElementById('page-home'),
    shop: document.getElementById('page-shop'),
    about: document.getElementById('page-about'),
    panel: document.getElementById('page-panel'),
    product: document.getElementById('page-product'),
    blog: document.getElementById('page-blog'),
    article: document.getElementById('page-article'),
  };

  function bindCardActions(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('[data-add-cart]').forEach((btn) => {
      btn.addEventListener('click', () => addToCart(Number(btn.dataset.addCart)));
    });
    rootEl.querySelectorAll('[data-quick-view]').forEach((btn) => {
      btn.addEventListener('click', () => openProductModal(Number(btn.dataset.quickView)));
    });
    rootEl.querySelectorAll('[data-open-product]').forEach((btn) => {
      btn.addEventListener('click', () => openSingleProduct(Number(btn.dataset.openProduct)));
    });
    rootEl.querySelectorAll('[data-wishlist-id]').forEach((btn) => {
      btn.addEventListener('click', () => toggleWishlist(Number(btn.dataset.wishlistId)));
    });
  }

  function openSingleProduct(productId, updateHash = true) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    selectedProductId = productId;
    singleProductQty = 1;
    singleProductRating = 5;
    navigateTo('product', false);
    if (updateHash) {
      window.location.hash = `product-${productId}`;
    }
  }

  function renderSingleProduct() {
    const product = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];
    if (!product) return;
    const reviews = productReviews[product.id] || [];
    renderSingleProductPage(
      pageViews.product,
      product,
      {
        wishlistIds,
        cartMap: getCartMap(),
        reviews,
        selectedRating: singleProductRating,
        qty: singleProductQty,
      },
      {
        onNavigate: (page) => navigateTo(page),
        onQtyChange: (newQty) => {
          singleProductQty = newQty;
          renderSingleProduct();
        },
        onAddToCart: (id, qty) => {
          for (let i = 0; i < qty; i++) addToCart(id, i === 0);
        },
        onToggleWishlist: (id) => toggleWishlist(id),
        onRatingSelect: (rating) => {
          singleProductRating = rating;
          renderSingleProduct();
        },
        onSubmitReview: ({ author, car, text, rating }) => {
          const list = productReviews[product.id] || [];
          productReviews[product.id] = [
            {
              id: Date.now(),
              author,
              car,
              rating,
              date: 'هم‌اکنون',
              text,
              verified: true,
            },
            ...list,
          ];
          saveStorage('isaco_reviews', productReviews);
          singleProductRating = 5;
          showToast('امتیاز و دیدگاه شما با موفقیت ثبت شد!');
          renderSingleProduct();
        },
        bindCardActions,
      }
    );
  }

  function toggleWishlist(id) {
    if (wishlistIds.includes(id)) {
      wishlistIds = wishlistIds.filter((x) => x !== id);
      showToast('قطعه از لیست علاقه‌مندی‌ها حذف شد.');
    } else {
      wishlistIds = [...wishlistIds, id];
      showToast('قطعه به لیست علاقه‌مندی‌ها اضافه شد.');
    }
    saveStorage('isaco_wishlist', wishlistIds);
    renderProducts();
    if (currentPage === 'shop') renderShop();
    if (currentPage === 'panel') renderPanel();
    if (currentPage === 'product') renderSingleProduct();
  }

  function renderShop() {
    renderShopPage(
      pageViews.shop,
      {
        selectedVehicle,
        selectedCategory,
        searchQuery,
        sortBy,
        onlyDiscounted,
        wishlistIds,
        cartMap: getCartMap(),
      },
      {
        onSearch: (q) => {
          searchQuery = q;
          renderShop();
        },
        onVehicleChange: (v) => {
          selectedVehicle = v;
          renderShop();
        },
        onCategoryChange: (c) => {
          selectedCategory = c;
          renderShop();
        },
        onDiscountToggle: (checked) => {
          onlyDiscounted = checked;
          renderShop();
        },
        onSortChange: (val) => {
          sortBy = val;
          renderShop();
        },
        onReset: () => {
          selectedVehicle = 'all';
          selectedCategory = 'all';
          searchQuery = '';
          sortBy = 'default';
          onlyDiscounted = false;
          renderShop();
        },
        bindCardActions,
      }
    );
  }

  function renderAbout() {
    renderAboutPage(pageViews.about, {
      onNavigate: (page) => navigateTo(page),
    });
  }

  function renderPanel() {
    renderCustomerPanel(
      pageViews.panel,
      {
        user: currentUser,
        activeTab: panelActiveTab,
        garage: customerGarage,
        orders: customerOrders,
        wishlistIds,
        cartMap: getCartMap(),
      },
      {
        onOpenAuth: () => openAuthModal('login'),
        onLogout: () => {
          currentUser = null;
          try {
            localStorage.removeItem('isaco_user');
          } catch {}
          updateHeaderAuthUI();
          showToast('با موفقیت از حساب کاربری خارج شدید.');
          navigateTo('home');
        },
        onTabChange: (tab) => {
          panelActiveTab = tab;
          renderPanel();
        },
        onCopyTracking: (code) => {
          navigator.clipboard?.writeText(code).catch(() => {});
          showToast(`کد رهگیری ${code} کپی شد.`);
        },
        onGarageShop: (carModel) => {
          if (carModel.includes('۲۰۶') || carModel.includes('۲۰۷')) selectedVehicle = 'peugeot-206';
          else if (carModel.includes('دنا')) selectedVehicle = 'dena';
          else if (carModel.includes('سمند') || carModel.includes('سورن')) selectedVehicle = 'samand-ef7';
          else if (carModel.includes('تارا') || carModel.includes('رانا')) selectedVehicle = 'tara';
          else selectedVehicle = 'pars';
          navigateTo('shop');
        },
        onAddCar: ({ model, year, plate }) => {
          const engine = model.includes('EF7') || model.includes('دنا') ? 'EF7' : model.includes('تارا') || model.includes('۲۰۷') ? 'TU5P' : 'XU7';
          customerGarage.push({ id: Date.now(), model, year, engine, plate });
          saveStorage('isaco_garage', customerGarage);
          showToast(`خودرو «${model}» به گاراژ شما اضافه شد.`);
          renderPanel();
        },
        onGoShop: () => navigateTo('shop'),
        bindCardActions,
      }
    );
  }

  function navigateTo(page, updateHash = true) {
    if (!pageViews[page]) page = 'home';
    currentPage = page;

    Object.entries(pageViews).forEach(([key, el]) => {
      if (!el) return;
      el.classList.toggle('hidden', key !== page);
    });

    sceneCtrl?.setPaused(page !== 'home');

    document.querySelectorAll('.nav-link[data-nav-page]').forEach((btn) => {
      const isActive = btn.dataset.navPage === page;
      btn.classList.toggle('is-nav-active', isActive);
    });

    if (page === 'shop') renderShop();
    if (page === 'about') renderAbout();
    if (page === 'panel') renderPanel();
    if (page === 'product') renderSingleProduct();
    if (page === 'blog') renderBlog();
    if (page === 'article') renderSingleArticle();

    if (updateHash) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openArticlePage(articleId, updateHash = true) {
    selectedArticleId = Number(articleId) || 1;
    singleArticleRating = 5;
    navigateTo('article', false);
    if (updateHash) {
      window.location.hash = `article-${selectedArticleId}`;
    }
  }

  function renderBlog() {
    renderBlogPage(
      pageViews.blog,
      {
        selectedCategory: selectedBlogCategory,
        reviewsMap: articleReviews,
      },
      {
        onCategoryChange: (cat) => {
          selectedBlogCategory = cat;
          renderBlog();
        },
        onOpenArticle: (id) => openArticlePage(id),
      }
    );
  }

  function renderSingleArticle() {
    const article = ARTICLES.find((a) => a.id === selectedArticleId) || ARTICLES[0];
    if (!article) return;
    const reviews = articleReviews[article.id] || [];
    const relatedArticles = ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);
    renderSingleArticlePage(
      pageViews.article,
      article,
      {
        reviews,
        selectedRating: singleArticleRating,
        relatedArticles,
      },
      {
        onNavigate: (page) => navigateTo(page),
        onOpenArticle: (id) => openArticlePage(id),
        onRatingSelect: (rating) => {
          singleArticleRating = rating;
          renderSingleArticle();
        },
        onSubmitReview: ({ author, text, rating }) => {
          const list = articleReviews[article.id] || [];
          const newReview = {
            id: Date.now(),
            author,
            rating,
            date: '۱۴۰۵/۱۰/۱۰',
            text,
          };
          articleReviews[article.id] = [newReview, ...list];
          saveStorage('isaco_article_reviews', articleReviews);
          singleArticleRating = 5;
          showToast('امتیاز و دیدگاه شما درباره مقاله ثبت شد!');
          renderSingleArticle();
        },
      }
    );
  }

  document.querySelectorAll('[data-nav-page]').forEach((btn) => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.navPage));
  });

  document.querySelectorAll('[data-open-article]').forEach((el) => {
    el.addEventListener('click', () => openArticlePage(Number(el.dataset.openArticle)));
  });

  document.querySelector('[data-logo-home]')?.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('home');
  });

  document.querySelector('[data-go-verify]')?.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('home');
    setTimeout(() => {
      document.getElementById('verify-section')?.scrollIntoView({ behavior: 'smooth' });
      document.getElementById('verify-code-input')?.focus();
    }, 80);
  });

  document.getElementById('home-view-all-shop')?.addEventListener('click', () => {
    navigateTo('shop');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAuthModal();
      modal?.classList.add('hidden');
      toggleCart(false);
    }
  });

  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '');
    if (hash.startsWith('product-')) {
      const pid = Number(hash.replace('product-', ''));
      if (pid) openSingleProduct(pid, false);
      return;
    }
    if (hash.startsWith('article-')) {
      const aid = Number(hash.replace('article-', ''));
      if (aid) openArticlePage(aid, false);
      return;
    }
    if (['home', 'shop', 'about', 'panel', 'blog'].includes(hash) && hash !== currentPage) {
      navigateTo(hash, false);
    }
  });

  const vehicleContainer = document.getElementById('vehicle-filter-list');
  const categoryContainer = document.getElementById('category-filter-list');
  const productsGrid = document.getElementById('products-grid');
  const productsCount = document.getElementById('products-count');
  const searchInput = document.getElementById('global-search-input');
  const mobileSearchInput = document.getElementById('mobile-search-input');

  // Render Vehicle Selector Pills
  function renderVehicles() {
    if (!vehicleContainer) return;
    vehicleContainer.innerHTML = VEHICLES.map(
      (v) => `
      <button
        data-vehicle="${v.id}"
        class="vehicle-btn text-right px-4 py-3 rounded-xl border transition-all cursor-pointer flex flex-col gap-0.5 ${
          selectedVehicle === v.id
            ? 'bg-isaco-blue text-white border-isaco-blue shadow-md shadow-isaco-blue/20'
            : 'bg-white text-slate-700 border-slate-200 hover:border-isaco-green hover:bg-emerald-50/40'
        }"
      >
        <span class="font-bold text-sm">${v.name}</span>
        <span class="text-[11px] ${selectedVehicle === v.id ? 'text-blue-100' : 'text-slate-400'}">${v.subtitle}</span>
      </button>
    `
    ).join('');

    vehicleContainer.querySelectorAll('.vehicle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedVehicle = btn.dataset.vehicle;
        renderVehicles();
        renderProducts();
      });
    });
  }

  // Render Category Tabs
  function renderCategories() {
    if (!categoryContainer) return;
    categoryContainer.innerHTML = CATEGORIES.map(
      (c) => `
      <button
        data-category="${c.id}"
        class="category-btn px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
          selectedCategory === c.id
            ? 'bg-isaco-green text-white shadow-sm shadow-isaco-green/30'
            : 'bg-white text-slate-600 border border-slate-200 hover:border-isaco-blue hover:text-isaco-blue'
        }"
      >
        ${c.name}
      </button>
    `
    ).join('');

    categoryContainer.querySelectorAll('.category-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedCategory = btn.dataset.category;
        renderCategories();
        renderProducts();
      });
    });
  }

  // Render Products Grid
  function renderProducts() {
    if (!productsGrid) return;
    const filtered = PRODUCTS.filter((p) => {
      const matchVehicle = selectedVehicle === 'all' || p.vehicle === selectedVehicle;
      const matchCategory = selectedCategory === 'all' || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.vehicleLabel.toLowerCase().includes(q);
      return matchVehicle && matchCategory && matchSearch;
    });

    const featured = filtered.slice(0, 4);

    if (productsCount) {
      productsCount.textContent = `نمایش ${toFa(featured.length)} از ${toFa(filtered.length)} قطعه`;
    }

    if (filtered.length === 0) {
      productsGrid.innerHTML = `
        <div class="col-span-full py-14 text-center bg-white rounded-2xl border border-dashed border-slate-300">
          <p class="text-slate-600 font-bold text-lg mb-2">قطعه مورد نظر یافت نشد!</p>
          <p class="text-slate-400 text-sm mb-4">فیلتر خودرو یا عبارت جستجو را تغییر دهید.</p>
          <button id="reset-filters-btn" class="px-5 py-2 rounded-xl bg-isaco-blue text-white text-sm font-semibold hover:bg-isaco-blue-dark transition cursor-pointer">
            نمایش همه قطعات
          </button>
        </div>
      `;
      document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
        selectedVehicle = 'all';
        selectedCategory = 'all';
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        renderVehicles();
        renderCategories();
        renderProducts();
      });
      return;
    }

    const cartMap = getCartMap();
    productsGrid.innerHTML = featured
      .map((p) => renderProductCard(p, wishlistIds, cartMap))
      .join('');

    bindCardActions(productsGrid);
  }

  // Hero quick vehicle buttons
  document.querySelectorAll('[data-hero-vehicle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedVehicle = btn.dataset.heroVehicle;
      renderVehicles();
      renderProducts();
      document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Homepage visual categories, promo banners & article category shortcuts
  document.querySelectorAll('[data-quick-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedCategory = btn.dataset.quickCat || 'all';
      selectedVehicle = 'all';
      renderVehicles();
      renderCategories();
      renderProducts();
      document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  function handleSearchInput(val, fromInput) {
    searchQuery = val;
    if (searchInput && fromInput !== searchInput) searchInput.value = val;
    if (mobileSearchInput && fromInput !== mobileSearchInput) mobileSearchInput.value = val;
    renderProducts();
    if (currentPage === 'shop') renderShop();
  }

  function handleSearchSubmit(e) {
    if (e.key === 'Enter' && currentPage !== 'shop' && currentPage !== 'home') {
      navigateTo('shop');
    } else if (e.key === 'Enter' && currentPage === 'home' && searchQuery.trim()) {
      navigateTo('shop');
    }
  }

  searchInput?.addEventListener('input', (e) => handleSearchInput(e.target.value, searchInput));
  searchInput?.addEventListener('keydown', handleSearchSubmit);
  mobileSearchInput?.addEventListener('input', (e) => handleSearchInput(e.target.value, mobileSearchInput));
  mobileSearchInput?.addEventListener('keydown', handleSearchSubmit);

  // ==========================================================
  // 3. SHOPPING CART DRAWER
  // ==========================================================
  const cartDrawer = document.getElementById('cart-drawer');
  const cartBackdrop = document.getElementById('cart-backdrop');
  const cartItemsEl = document.getElementById('cart-items');
  const cartCountBadge = document.getElementById('cart-count-badge');
  const cartTotalEl = document.getElementById('cart-total');
  const cartShippingMsg = document.getElementById('cart-shipping-msg');
  const cartShippingBar = document.getElementById('cart-shipping-bar');
  const cartFooter = document.getElementById('cart-footer');
  const checkoutBtn = document.getElementById('checkout-btn');

  function toggleCart(open) {
    if (!cartDrawer || !cartBackdrop) return;
    if (open) {
      cartBackdrop.classList.remove('hidden');
      cartDrawer.classList.remove('-translate-x-full');
    } else {
      cartBackdrop.classList.add('hidden');
      cartDrawer.classList.add('-translate-x-full');
    }
  }

  document.getElementById('open-cart-btn')?.addEventListener('click', () => toggleCart(true));
  document.getElementById('close-cart-btn')?.addEventListener('click', () => toggleCart(false));
  cartBackdrop?.addEventListener('click', () => toggleCart(false));

  function showToast(message) {
    const toast = document.getElementById('toast-notification');
    const toastText = document.getElementById('toast-text');
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => {
      toast.classList.add('translate-y-20', 'opacity-0');
    }, 2800);
  }

  function addToCart(productId, notify = true) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    renderCart();
    renderProducts();
    if (currentPage === 'shop') renderShop();
    if (currentPage === 'product') renderSingleProduct();
    if (notify) {
      showToast(`«${product.name}» به سبد خرید اضافه شد.`);
    }
  }

  function renderCart() {
    saveStorage('isaco_cart', cart);
    cartFooter?.classList.toggle('hidden', cart.length === 0);
    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

    if (cartCountBadge) {
      cartCountBadge.textContent = toFa(totalQty);
    }

    if (cartTotalEl) {
      cartTotalEl.textContent = `${toFa(totalPrice)} تومان`;
    }

    const freeLimit = 3000000;
    const shipPct = Math.min(100, Math.round((totalPrice / freeLimit) * 100));
    if (cartShippingBar) {
      cartShippingBar.style.width = `${shipPct}%`;
    }

    if (cartShippingMsg) {
      if (totalPrice === 0) {
        cartShippingMsg.textContent = 'ارسال رایگان برای خریدهای بالای ۳ میلیون تومان';
      } else if (totalPrice >= freeLimit) {
        cartShippingMsg.textContent = 'تبریک! ارسال سفارش شما کاملاً رایگان است.';
      } else {
        const rem = freeLimit - totalPrice;
        cartShippingMsg.textContent = `${toFa(rem)} تومان تا ارسال رایگان باقی مانده است.`;
      }
    }

    if (!cartItemsEl) return;

    if (cart.length === 0) {
      cartItemsEl.innerHTML = `
        <div class="py-16 text-center text-slate-400 space-y-3">
          <p class="font-bold text-slate-700 text-base">سبد خرید شما خالی است</p>
          <p class="text-xs">قطعات مورد نیاز خود را از فروشگاه انتخاب کنید.</p>
          <button id="empty-cart-shop-btn" class="px-5 py-2.5 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white text-xs font-bold transition cursor-pointer">
            مشاهده فروشگاه قطعات
          </button>
        </div>
      `;
      document.getElementById('empty-cart-shop-btn')?.addEventListener('click', () => {
        toggleCart(false);
        navigateTo('shop');
      });
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
      <div class="flex gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
        <div class="w-16 h-14 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 p-1 overflow-hidden">
          <img src="${item.image || PRODUCTS.find((p) => p.id === item.id)?.image || ''}" alt="${item.name}" class="w-full h-full object-contain" />
        </div>
        <div class="flex-1 min-w-0">
          <div class="text-xs font-mono text-slate-400">${item.code}</div>
          <h4 class="text-sm font-bold text-slate-800 truncate">${item.name}</h4>
          <div class="text-xs font-bold text-isaco-blue mt-1">${toFa(item.price * item.qty)} تومان</div>
          <div class="flex items-center gap-2 mt-2">
            <button data-qty-inc="${item.id}" class="w-6 h-6 rounded bg-white border border-slate-300 text-slate-700 font-bold text-xs hover:bg-isaco-green hover:text-white cursor-pointer">+</button>
            <span class="text-xs font-bold px-1">${toFa(item.qty)}</span>
            <button data-qty-dec="${item.id}" class="w-6 h-6 rounded bg-white border border-slate-300 text-slate-700 font-bold text-xs hover:bg-red-500 hover:text-white cursor-pointer">-</button>
            <button data-remove="${item.id}" class="mr-auto text-[11px] text-red-500 hover:underline cursor-pointer">حذف</button>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    cartItemsEl.querySelectorAll('[data-qty-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = cart.find((i) => i.id === Number(btn.dataset.qtyInc));
        if (item) item.qty += 1;
        renderCart();
        renderProducts();
        if (currentPage === 'shop') renderShop();
      });
    });

    cartItemsEl.querySelectorAll('[data-qty-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.qtyDec);
        const item = cart.find((i) => i.id === id);
        if (item) {
          item.qty -= 1;
          if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
        }
        renderCart();
        renderProducts();
        if (currentPage === 'shop') renderShop();
      });
    });

    cartItemsEl.querySelectorAll('[data-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.remove);
        cart = cart.filter((i) => i.id !== id);
        renderCart();
        renderProducts();
        if (currentPage === 'shop') renderShop();
      });
    });
  }

  checkoutBtn?.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('ابتدا حداقل یک قطعه به سبد خرید اضافه کنید.');
      return;
    }
    const orderTotal = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
    const itemsSummary = cart.map((i) => (i.qty > 1 ? `${i.name} (${toFa(i.qty)} عدد)` : i.name)).join(' + ');
    const orderId = `ISC-${Math.floor(95000 + Math.random() * 4999)}`;
    const trackingCode = `TRK-${Math.floor(10000000 + Math.random() * 89999999)}`;

    customerOrders = [
      {
        id: orderId,
        date: 'امروز',
        items: itemsSummary,
        total: orderTotal,
        status: 'ثبت‌شده (در انتظار ارسال)',
        statusColor: 'blue',
        trackingCode,
      },
      ...customerOrders,
    ];
    saveStorage('isaco_orders', customerOrders);

    cart = [];
    renderCart();
    renderProducts();
    if (currentPage === 'shop') renderShop();
    cartFooter?.classList.add('hidden');

    if (cartItemsEl) {
      cartItemsEl.innerHTML = `
        <div class="py-10 px-4 text-center space-y-4">
          <div class="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 text-isaco-green border border-emerald-200 flex items-center justify-center text-2xl font-black">✓</div>
          <h4 class="text-lg font-black text-slate-900">سفارش شما با موفقیت ثبت شد!</h4>
          <p class="text-xs text-slate-500">کد سفارش: <strong dir="ltr" class="font-mono text-isaco-blue">${orderId}</strong></p>
          <p class="text-xs text-slate-500">کد رهگیری پستی: <strong dir="ltr" class="font-mono text-slate-700">${trackingCode}</strong></p>
          <button id="cart-go-orders" class="w-full py-3 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white text-xs font-bold transition cursor-pointer">
            پیگیری سفارش در پنل مشتریان
          </button>
        </div>
      `;
      document.getElementById('cart-go-orders')?.addEventListener('click', () => {
        toggleCart(false);
        panelActiveTab = 'orders';
        if (currentUser) {
          navigateTo('panel');
        } else {
          openAuthModal('login');
        }
      });
    }
    showToast(`سفارش ${orderId} ثبت شد!`);
  });

  // ==========================================================
  // 4. QUICK VIEW MODAL
  // ==========================================================
  const modal = document.getElementById('product-modal');
  const modalContent = document.getElementById('product-modal-body');

  function openProductModal(id) {
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p || !modal || !modalContent) return;

    modalContent.innerHTML = `
      <div class="flex items-start justify-between gap-4 mb-4">
        <div>
          <span class="inline-block px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-isaco-green border border-emerald-200 mb-2">
            ${p.warranty}
          </span>
          <h3 class="text-xl font-extrabold text-slate-900">${p.name}</h3>
          <div class="text-xs text-slate-500 mt-1">کد فنی آسکو: <span dir="ltr" class="font-mono font-bold text-isaco-blue">${p.code}</span></div>
        </div>
        <button id="close-modal-inner" class="p-2 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer">✕</button>
      </div>
      <div class="p-4 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mb-5 h-48 overflow-hidden">
        <img src="${p.image}" alt="${p.name}" class="w-full h-full object-contain" />
      </div>
      <div class="space-y-2.5 text-sm text-slate-600 mb-6">
        <div class="flex justify-between py-2 border-b border-slate-100">
          <span class="text-slate-400">تامین‌کننده / سازنده:</span>
          <span class="font-bold text-slate-800">${p.manufacturer || 'آسکو'}</span>
        </div>
        <div class="flex justify-between py-2 border-b border-slate-100">
          <span class="text-slate-400">جنس و متریال:</span>
          <span class="font-bold text-slate-800">${p.material || 'استاندارد شرکتی'}</span>
        </div>
        <div class="flex justify-between py-2 border-b border-slate-100">
          <span class="text-slate-400">خودروهای سازگار:</span>
          <span class="font-bold text-slate-800">${p.vehicleLabel}</span>
        </div>
        <div class="flex justify-between py-2 border-b border-slate-100">
          <span class="text-slate-400">وضعیت موجودی:</span>
          <span class="font-bold text-isaco-green">موجود (${toFa(p.stockCount || 10)} عدد در انبار)</span>
        </div>
        ${
          p.compatibilityList
            ? `<div class="flex flex-wrap gap-1.5 pt-1">${p.compatibilityList
                .map((c) => `<span class="text-[11px] px-2.5 py-1 rounded-lg bg-blue-50 text-isaco-blue font-semibold">${c}</span>`)
                .join('')}</div>`
            : ''
        }
        <p class="leading-relaxed pt-1">${p.specs}</p>
      </div>
      <div class="flex items-center justify-between gap-4">
        <div>
          <div class="text-xs text-slate-400">قیمت مصرف‌کننده:</div>
          <div class="text-xl font-black text-isaco-blue">${toFa(p.price)} تومان</div>
        </div>
        <button id="modal-add-btn" class="px-6 py-3 rounded-xl bg-isaco-green hover:bg-isaco-green-dark text-white font-bold text-sm transition cursor-pointer">
          افزودن به سبد خرید
        </button>
      </div>
    `;

    modal.classList.remove('hidden');
    document.getElementById('close-modal-inner')?.addEventListener('click', () => {
      modal.classList.add('hidden');
    });
    document.getElementById('modal-add-btn')?.addEventListener('click', () => {
      addToCart(p.id);
      modal.classList.add('hidden');
    });
  }

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });

  // ==========================================================
  // 5. HOLOGRAM & PART CODE VERIFICATION
  // ==========================================================
  const verifyForm = document.getElementById('verify-code-form');
  const verifyInput = document.getElementById('verify-code-input');
  const verifyResult = document.getElementById('verify-result');

  verifyForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = (verifyInput?.value || '').trim().toUpperCase();
    if (!verifyResult) return;

    if (val.length < 5) {
      verifyResult.className = 'mt-4 p-3 rounded-xl bg-red-500/15 border border-red-400/40 text-red-100 text-sm';
      verifyResult.textContent = 'لطفاً کد فنی یا شناسه هولوگرام معتبر (حداقل ۵ کاراکتر) وارد کنید.';
      verifyResult.classList.remove('hidden');
      return;
    }

    const matched = PRODUCTS.find((p) => p.code.toUpperCase() === val);
    verifyResult.className = 'mt-4 p-3.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-100 text-sm';
    if (matched) {
      verifyResult.innerHTML = `✅ <strong>اصالت تایید شد:</strong> ${matched.name} — تولید تحت لیسانس استاندارد آسکو (${matched.vehicleLabel}).`;
    } else {
      verifyResult.innerHTML = `✅ <strong>شناسه ${val} معتبر است:</strong> قطعه شرکتی تاییدشده با هولوگرام اصلی آسکو.`;
    }
    verifyResult.classList.remove('hidden');
  });

  // Initial Renders
  updateHeaderAuthUI();
  renderVehicles();
  renderCategories();
  renderProducts();
  renderCart();

  const initialHash = window.location.hash.replace('#', '');
  if (initialHash.startsWith('article-')) {
    const aid = Number(initialHash.replace('article-', ''));
    if (aid) {
      openArticlePage(aid, false);
    } else {
      navigateTo('blog', false);
    }
  } else if (initialHash.startsWith('product-')) {
    const pid = Number(initialHash.replace('product-', ''));
    if (pid) {
      openSingleProduct(pid, false);
    } else {
      navigateTo('home', false);
    }
  } else if (['home', 'shop', 'about', 'panel', 'blog'].includes(initialHash)) {
    navigateTo(initialHash, false);
  } else {
    navigateTo('home', false);
  }
});
