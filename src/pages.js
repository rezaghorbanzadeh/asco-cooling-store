import { getRealisticPartSvg } from './icons.js';
import {
  VEHICLES,
  CATEGORIES,
  PRODUCTS,
  CUSTOMER_PROFILE,
  CUSTOMER_GARAGE,
  CUSTOMER_ORDERS,
  CUSTOMER_WARRANTIES,
  ARTICLE_CATEGORIES,
  ARTICLES,
} from './data.js';

export function toFa(num) {
  return new Intl.NumberFormat('fa-IR').format(num);
}

/**
 * Renders a realistic ASCO product card with technical specs, rating, discount,
 * stock indicator, wishlist toggle, and add-to-cart action.
 */
export function renderProductCard(p, wishlistIds = [], cartMap = {}) {
  const isWishlisted = wishlistIds.includes(p.id);
  const inCartQty = cartMap[p.id] || 0;
  const discountPct = p.oldPrice
    ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
    : 0;

  return `
    <article class="group relative bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between hover:border-isaco-green/70 hover:shadow-xl hover:shadow-isaco-blue/10 transition-all duration-300">
      <div>
        <!-- Top Badges -->
        <div class="flex items-center justify-between gap-2 mb-3">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-blue-50 text-isaco-blue border border-blue-100">
              ${p.badge}
            </span>
            ${
              discountPct > 0
                ? `<span class="px-2 py-1 rounded-lg text-[11px] font-black bg-rose-50 text-rose-600 border border-rose-200">${toFa(discountPct)}٪ تخفیف</span>`
                : ''
            }
          </div>
          <button
            data-wishlist-id="${p.id}"
            title="افزودن به علاقه‌مندی‌ها"
            class="w-8 h-8 rounded-lg border flex items-center justify-center transition cursor-pointer ${
              isWishlisted
                ? 'bg-rose-50 border-rose-200 text-rose-500'
                : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-rose-500 hover:border-rose-200'
            }"
          >
            <svg class="w-4 h-4" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
            </svg>
          </button>
        </div>

        <!-- Realistic Part Visual Stage -->
        <div
          data-open-product="${p.id}"
          class="relative h-40 rounded-2xl bg-white border border-slate-100 flex items-center justify-center mb-4 overflow-hidden cursor-pointer group-hover:border-blue-200 transition p-2"
        >
          <img
            src="${p.image}"
            alt="${p.name}"
            loading="lazy"
            class="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-300"
          />
          <span dir="ltr" class="absolute bottom-2 left-2 font-mono text-[10px] font-bold text-slate-600 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded-md border border-slate-200/80 shadow-xs">
            ${p.code}
          </span>
          <span class="absolute top-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50/95 border border-emerald-200 text-[10px] font-bold text-isaco-green">
            <span class="w-1.5 h-1.5 rounded-full bg-isaco-green"></span>
            موجود (${toFa(p.stockCount || 10)})
          </span>
        </div>

        <!-- Compatibility & Rating -->
        <div class="flex items-center justify-between gap-2 text-xs mb-1.5">
          <span class="text-isaco-green font-bold truncate">${p.vehicleLabel}</span>
          <span class="inline-flex items-center gap-1 text-amber-500 font-bold shrink-0">
            <span>★</span>
            <span class="text-slate-700">${toFa(p.rating || 4.8)}</span>
            <span class="text-slate-400 font-normal">(${toFa(p.reviewsCount || 20)})</span>
          </span>
        </div>

        <h3
          data-open-product="${p.id}"
          class="font-bold text-slate-800 text-base leading-snug mb-2 line-clamp-2 min-h-[2.75rem] hover:text-isaco-blue cursor-pointer transition"
        >
          ${p.name}
        </h3>

        <p class="text-xs text-slate-500 leading-relaxed mb-3 line-clamp-2 min-h-[2.25rem]">
          ${p.specs}
        </p>

        <!-- Material & Shipping Meta -->
        <div class="flex flex-wrap gap-1.5 mb-4">
          ${p.material ? `<span class="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium truncate max-w-[160px]">${p.material}</span>` : ''}
          ${p.price >= 3000000 ? `<span class="text-[10px] px-2 py-0.5 rounded-md bg-emerald-50 text-isaco-green border border-emerald-100 font-bold">ارسال رایگان</span>` : p.weight ? `<span class="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium">وزن: ${p.weight}</span>` : ''}
        </div>
      </div>

      <!-- Price & Actions -->
      <div class="pt-4 border-t border-slate-100">
        <div class="flex items-end justify-between mb-3">
          <div>
            ${
              p.oldPrice
                ? `<div class="text-xs text-slate-400 line-through tabular-nums">${toFa(p.oldPrice)} تومان</div>`
                : '<div class="text-xs text-isaco-green font-medium">قیمت مصوب شرکتی</div>'
            }
            <div class="text-lg font-black text-isaco-blue tabular-nums">
              ${toFa(p.price)} <span class="text-xs font-normal text-slate-500">تومان</span>
            </div>
          </div>
          <button
            data-open-product="${p.id}"
            class="text-xs font-bold text-slate-500 hover:text-isaco-blue px-2.5 py-1.5 rounded-lg hover:bg-blue-50 transition cursor-pointer"
          >
            مشاهده محصول
          </button>
        </div>

        <button
          data-add-cart="${p.id}"
          class="w-full py-2.5 px-4 rounded-xl ${
            inCartQty > 0 ? 'bg-isaco-green hover:bg-isaco-green-dark' : 'bg-isaco-blue hover:bg-isaco-green'
          } text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
          </svg>
          <span>${inCartQty > 0 ? `در سبد (${toFa(inCartQty)}) • افزودن بیشتر` : 'افزودن به سبد خرید'}</span>
        </button>
      </div>
    </article>
  `;
}

/**
 * Renders the dedicated Shop Page (#page-shop).
 */
export function renderShopPage(container, state, callbacks) {
  if (!container) return;

  const { selectedVehicle, selectedCategory, searchQuery, sortBy, onlyDiscounted, wishlistIds, cartMap = {} } = state;

  let filtered = PRODUCTS.filter((p) => {
    const matchVehicle = selectedVehicle === 'all' || p.vehicle === selectedVehicle;
    const matchCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchDiscount = !onlyDiscounted || Boolean(p.oldPrice);
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q) ||
      p.vehicleLabel.toLowerCase().includes(q) ||
      (p.material && p.material.toLowerCase().includes(q));
    return matchVehicle && matchCategory && matchDiscount && matchSearch;
  });

  if (sortBy === 'price-asc') {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filtered = [...filtered].sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  container.innerHTML = `
    <!-- Shop Hero Banner -->
    <div class="rounded-3xl bg-gradient-to-l from-isaco-blue-dark via-isaco-blue to-isaco-green-dark text-white p-7 sm:p-10 mb-8 shadow-xl shadow-isaco-blue/15 relative overflow-hidden">
      <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div class="space-y-2 max-w-2xl">
          <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-bold">
            فروشگاه آنلاین قطعات شرکتی آسکو
          </span>
          <h1 class="text-2xl sm:text-4xl font-black">فروشگاه تخصصی قطعات یدکی</h1>
          <p class="text-blue-100 text-sm sm:text-base">
            انتخاب هوشمند بر اساس مدل خودرو، سیستم فنی و کد قطعه — با تضمین هولوگرام اصلی و ارسال مستقیم از انبار مرکزی.
          </p>
        </div>
        <div class="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <input
            id="shop-search-input"
            type="text"
            value="${searchQuery}"
            placeholder="جستجو در فروشگاه (نام قطعه یا کد فنی)..."
            class="w-full sm:w-72 px-4 py-3 rounded-xl bg-white text-slate-900 text-sm focus:outline-none focus:ring-4 focus:ring-emerald-400/40"
          />
        </div>
      </div>
    </div>

    <!-- Vehicle Selector -->
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
      ${VEHICLES.map(
        (v) => `
        <button
          data-shop-vehicle="${v.id}"
          class="text-right px-4 py-3 rounded-xl border transition-all cursor-pointer flex flex-col gap-0.5 ${
            selectedVehicle === v.id
              ? 'bg-isaco-blue text-white border-isaco-blue shadow-md shadow-isaco-blue/20'
              : 'bg-white text-slate-700 border-slate-200 hover:border-isaco-green hover:bg-emerald-50/40'
          }"
        >
          <span class="font-bold text-sm">${v.name}</span>
          <span class="text-[11px] ${selectedVehicle === v.id ? 'text-blue-100' : 'text-slate-400'}">${v.subtitle}</span>
        </button>
      `
      ).join('')}
    </div>

    <!-- Filter & Sort Toolbar -->
    <div class="bg-white rounded-2xl border border-slate-200 p-4 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div class="flex flex-wrap gap-2">
        ${CATEGORIES.map(
          (c) => `
          <button
            data-shop-category="${c.id}"
            class="px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              selectedCategory === c.id
                ? 'bg-isaco-green text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-isaco-blue'
            }"
          >
            ${c.name}
          </button>
        `
        ).join('')}
      </div>

      <div class="flex flex-wrap items-center gap-3 shrink-0">
        <label class="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer select-none bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
          <input id="shop-discount-toggle" type="checkbox" ${onlyDiscounted ? 'checked' : ''} class="accent-isaco-green w-4 h-4 cursor-pointer" />
          <span>فقط تخفیف‌دارها</span>
        </label>

        <select id="shop-sort-select" class="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 focus:outline-none focus:border-isaco-blue cursor-pointer">
          <option value="default" ${sortBy === 'default' ? 'selected' : ''}>مرتب‌سازی: پیش‌فرض</option>
          <option value="rating" ${sortBy === 'rating' ? 'selected' : ''}>بیشترین امتیاز</option>
          <option value="price-asc" ${sortBy === 'price-asc' ? 'selected' : ''}>ارزان‌ترین</option>
          <option value="price-desc" ${sortBy === 'price-desc' ? 'selected' : ''}>گران‌ترین</option>
        </select>

        <span class="text-xs font-bold text-isaco-blue bg-blue-50 px-3 py-2 rounded-xl border border-blue-100">
          ${toFa(filtered.length)} محصول
        </span>
      </div>
    </div>

    <!-- Products Grid -->
    ${
      filtered.length === 0
        ? `
      <div class="py-16 text-center bg-white rounded-3xl border border-dashed border-slate-300">
        <p class="text-slate-700 font-bold text-lg mb-2">قطعه‌ای با این مشخصات یافت نشد!</p>
        <p class="text-slate-400 text-sm mb-5">فیلتر خودرو، دسته‌بندی یا عبارت جستجو را تغییر دهید.</p>
        <button id="shop-reset-btn" class="px-6 py-2.5 rounded-xl bg-isaco-blue text-white text-sm font-bold hover:bg-isaco-green transition cursor-pointer">
          بازنشانی فیلترها
        </button>
      </div>
    `
        : `
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        ${filtered.map((p) => renderProductCard(p, wishlistIds, cartMap)).join('')}
      </div>
    `
    }
  `;

  // Bind shop events
  container.querySelector('#shop-search-input')?.addEventListener('input', (e) => {
    callbacks.onSearch(e.target.value);
  });

  container.querySelectorAll('[data-shop-vehicle]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.onVehicleChange(btn.dataset.shopVehicle));
  });

  container.querySelectorAll('[data-shop-category]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.onCategoryChange(btn.dataset.shopCategory));
  });

  container.querySelector('#shop-discount-toggle')?.addEventListener('change', (e) => {
    callbacks.onDiscountToggle(e.target.checked);
  });

  container.querySelector('#shop-sort-select')?.addEventListener('change', (e) => {
    callbacks.onSortChange(e.target.value);
  });

  container.querySelector('#shop-reset-btn')?.addEventListener('click', () => {
    callbacks.onReset();
  });

  callbacks.bindCardActions(container);
}

/**
 * Renders the About Us Page (#page-about).
 */
export function renderAboutPage(container, callbacks) {
  if (!container) return;

  container.innerHTML = `
    <!-- About Hero -->
    <div class="bg-tech-grid border-b border-slate-200 py-14 lg:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-7 space-y-5">
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-isaco-blue/20 text-isaco-blue text-xs font-extrabold shadow-xs">
            درباره گروه صنعتی آسکو
          </span>
          <h1 class="text-3xl sm:text-5xl font-black text-slate-900 leading-tight">
            پیشرو در تامین و توزیع
            <span class="text-transparent bg-clip-text bg-gradient-to-l from-isaco-blue to-isaco-green">قطعات اصلی ایران‌خودرو</span>
          </h1>
          <p class="text-slate-600 text-base sm:text-lg leading-relaxed">
            آسکو استور به عنوان فروشگاه رسمی محصولات گروه صنعتی آسکو، با هدف حذف واسطه‌ها، تضمین اصالت فنی قطعات و ارائه اطلاعات شفاف مهندسی به رانندگان و تعمیرکاران حرفه‌ای سراسر کشور راه‌اندازی شده است.
          </p>
          <div class="flex flex-wrap gap-3 pt-2">
            <button data-go-page="shop" class="px-6 py-3 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white font-bold text-sm transition cursor-pointer shadow-md">
              مشاهده فروشگاه قطعات
            </button>
            <button data-go-page="panel" class="px-6 py-3 rounded-xl bg-white border-2 border-isaco-blue text-isaco-blue hover:bg-blue-50 font-bold text-sm transition cursor-pointer">
              ورود به پنل مشتریان
            </button>
          </div>
        </div>

        <div class="lg:col-span-5 grid grid-cols-2 gap-4">
          <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div class="text-3xl font-black text-isaco-blue">۱۵,۴۰۰+</div>
            <div class="text-xs font-bold text-slate-500 mt-1">کد فنی قطعه شرکتی</div>
          </div>
          <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div class="text-3xl font-black text-isaco-green">۷۰۰+</div>
            <div class="text-xs font-bold text-slate-500 mt-1">نمایندگی و شبکه توزیع</div>
          </div>
          <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div class="text-3xl font-black text-isaco-blue">۹۸.۶٪</div>
            <div class="text-xs font-bold text-slate-500 mt-1">رضایت مشتریان تاییدشده</div>
          </div>
          <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div class="text-3xl font-black text-isaco-green">۱۸ ماه</div>
            <div class="text-xs font-bold text-slate-500 mt-1">سقف گارانتی قطعات اصلی</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quality & Engineering Standards -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-12">
      <div class="text-center max-w-2xl mx-auto space-y-2">
        <span class="text-xs font-extrabold text-isaco-green">چرا آسکو استور؟</span>
        <h2 class="text-2xl sm:text-3xl font-black text-slate-900">استانداردهای کنترل کیفیت و تضمین اصالت</h2>
        <p class="text-sm text-slate-500">تمام قطعات پیش از ورود به انبار مرکزی تحت آزمون‌های ابعادی، متالورژی و هولوگرام امنیتی قرار می‌گیرند.</p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div class="bg-white p-6 rounded-2xl border border-slate-200 hover:border-isaco-green transition space-y-3">
          <div class="w-12 h-12 rounded-xl bg-blue-50 text-isaco-blue flex items-center justify-center font-black text-xl">۰۱</div>
          <h3 class="font-extrabold text-slate-900">هولوگرام سه‌بعدی اصالت</h3>
          <p class="text-xs text-slate-500 leading-relaxed">تمامی بسته‌بندی‌ها دارای برچسب هولوگرام امنیتی و کد فنی قابل استعلام در سامانه رسمی هستند.</p>
        </div>
        <div class="bg-white p-6 rounded-2xl border border-slate-200 hover:border-isaco-green transition space-y-3">
          <div class="w-12 h-12 rounded-xl bg-emerald-50 text-isaco-green flex items-center justify-center font-black text-xl">۰۲</div>
          <h3 class="font-extrabold text-slate-900">تست آزمایشگاهی و CNC</h3>
          <p class="text-xs text-slate-500 leading-relaxed">تمام رادیاتورها و مبدل‌های حرارتی مطابق استاندارد OEM و گواهینامه ISO در خط تولید آسکو تست نشتی می‌شوند.</p>
        </div>
        <div class="bg-white p-6 rounded-2xl border border-slate-200 hover:border-isaco-green transition space-y-3">
          <div class="w-12 h-12 rounded-xl bg-blue-50 text-isaco-blue flex items-center justify-center font-black text-xl">۰۳</div>
          <h3 class="font-extrabold text-slate-900">ارسال اکسپرس از انبار مرکزی</h3>
          <p class="text-xs text-slate-500 leading-relaxed">پردازش سفارش‌ها در کمتر از ۲ ساعت انجام شده و به سراسر کشور ارسال می‌گردد.</p>
        </div>
        <div class="bg-white p-6 rounded-2xl border border-slate-200 hover:border-isaco-green transition space-y-3">
          <div class="w-12 h-12 rounded-xl bg-emerald-50 text-isaco-green flex items-center justify-center font-black text-xl">۰۴</div>
          <h3 class="font-extrabold text-slate-900">مشاوره فنی رایگان</h3>
          <p class="text-xs text-slate-500 leading-relaxed">تیم کارشناسان مکانیک ما پیش از خرید، سازگاری دقیق قطعه با شماره شاسی خودروی شما را بررسی می‌کنند.</p>
        </div>
      </div>

      <!-- Contact & Warehouse Info -->
      <div class="rounded-3xl bg-slate-900 text-white p-8 sm:p-10 grid md:grid-cols-3 gap-8 items-center">
        <div class="md:col-span-2 space-y-3">
          <h3 class="text-xl sm:text-2xl font-black text-emerald-400">دفتر مرکزی و خدمات مشتریان آسکو</h3>
          <p class="text-sm text-slate-300 leading-relaxed">
            آدرس: تهران، پونک، بزرگراه اشرفی اصفهانی، نبش غروی شرقی، برج رونیکا پالاس، بلوک C، طبقه اول
          </p>
          <div class="flex flex-wrap gap-6 pt-2 text-sm">
            <div><span class="text-slate-400">تلفن پشتیبانی:</span> <span dir="ltr" class="font-bold text-white">۰۲۱ - ۴۸۰۰۳</span></div>
            <div><span class="text-slate-400">ایمیل سازمانی:</span> <span dir="ltr" class="font-mono text-emerald-300">info@Armco-VEC.com</span></div>
          </div>
        </div>
        <div class="flex md:justify-end">
          <button data-go-page="shop" class="px-7 py-3.5 rounded-xl bg-isaco-green hover:bg-emerald-500 text-white font-bold text-sm transition cursor-pointer shadow-lg">
            خرید آنلاین قطعات
          </button>
        </div>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-go-page]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.onNavigate(btn.dataset.goPage));
  });
}

/**
 * Renders the Customer Panel Page (#page-panel).
 */
export function renderCustomerPanel(container, panelState, callbacks) {
  if (!container) return;

  const { user, activeTab, garage, orders = CUSTOMER_ORDERS, wishlistIds, cartMap = {} } = panelState;
  if (!user) {
    container.innerHTML = `
      <div class="max-w-lg mx-auto bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 text-center shadow-sm space-y-4">
        <div class="w-16 h-16 mx-auto rounded-2xl bg-blue-50 text-isaco-blue flex items-center justify-center">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
          </svg>
        </div>
        <h2 class="text-2xl font-black text-slate-900">ورود به پنل مشتریان</h2>
        <p class="text-sm text-slate-500 leading-relaxed">
          برای مشاهده پروفایل کاربری، پیگیری سفارش‌ها، مدیریت گاراژ خودرو و گارانتی قطعات ابتدا وارد حساب خود شوید یا ثبت‌نام کنید.
        </p>
        <button id="panel-open-auth-btn" class="px-7 py-3 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white font-bold text-sm transition cursor-pointer shadow-md">
          ورود یا ثبت‌نام در آسکو استور
        </button>
      </div>
    `;
    container.querySelector('#panel-open-auth-btn')?.addEventListener('click', () => callbacks.onOpenAuth());
    return;
  }

  const displayName = user.fullName || CUSTOMER_PROFILE.fullName;
  const displayPhone = user.phone || CUSTOMER_PROFILE.phone;
  const wishlistedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  container.innerHTML = `
    <!-- Customer Header Card -->
    <div class="rounded-3xl bg-gradient-to-l from-isaco-blue-dark via-isaco-blue to-isaco-green-dark text-white p-6 sm:p-8 mb-8 shadow-xl">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center text-2xl font-black text-emerald-300 shrink-0">
            ${displayName.charAt(0)}
          </div>
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-black">${displayName}</h1>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-300/30">
                ${CUSTOMER_PROFILE.tier}
              </span>
            </div>
            <div class="text-xs sm:text-sm text-blue-100 mt-1 flex flex-wrap gap-3">
              <span>کد عضویت: <strong dir="ltr" class="font-mono text-white">${CUSTOMER_PROFILE.memberId}</strong></span>
              <span>•</span>
              <span>${CUSTOMER_PROFILE.city}</span>
              <span>•</span>
              <span dir="ltr">${displayPhone}</span>
            </div>
            <button id="panel-logout-btn" class="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/10 hover:bg-rose-500/80 text-xs font-bold text-white transition cursor-pointer">
              خروج از حساب کاربری
            </button>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-3 text-center">
          <div class="px-4 py-3 rounded-2xl bg-white/10 backdrop-blur-xs">
            <div class="text-xl font-black text-emerald-300">${toFa(CUSTOMER_PROFILE.points)}</div>
            <div class="text-[11px] text-blue-100">امتیاز باشگاه</div>
          </div>
          <div class="px-4 py-3 rounded-2xl bg-white/10 backdrop-blur-xs">
            <div class="text-xl font-black text-white tabular-nums">${toFa(orders.length)}</div>
            <div class="text-[11px] text-blue-100">سفارش فعال/قبلی</div>
          </div>
          <div class="px-4 py-3 rounded-2xl bg-white/10 backdrop-blur-xs">
            <div class="text-xl font-black text-white">${toFa(garage.length)}</div>
            <div class="text-[11px] text-blue-100">خودرو در گاراژ</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Panel Navigation Tabs -->
    <div class="flex flex-wrap gap-2 mb-6 border-b border-slate-200 pb-4">
      <button data-panel-tab="orders" class="px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
        activeTab === 'orders' ? 'bg-isaco-blue text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:border-isaco-blue'
      }">سفارش‌های من (${toFa(orders.length)})</button>

      <button data-panel-tab="garage" class="px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
        activeTab === 'garage' ? 'bg-isaco-blue text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:border-isaco-blue'
      }">گاراژ من (${toFa(garage.length)})</button>

      <button data-panel-tab="warranties" class="px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
        activeTab === 'warranties' ? 'bg-isaco-blue text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:border-isaco-blue'
      }">گارانتی و هولوگرام‌ها (${toFa(CUSTOMER_WARRANTIES.length)})</button>

      <button data-panel-tab="wishlist" class="px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
        activeTab === 'wishlist' ? 'bg-isaco-blue text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:border-isaco-blue'
      }">علاقه‌مندی‌ها (${toFa(wishlistedProducts.length)})</button>
    </div>

    <!-- Tab Body -->
    <div id="panel-tab-body">
      ${
        activeTab === 'orders'
          ? `
        <div class="space-y-4">
          ${orders.map(
            (o) => `
            <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-isaco-blue/40 transition">
              <div class="space-y-1.5">
                <div class="flex flex-wrap items-center gap-2">
                  <span dir="ltr" class="font-mono text-sm font-black text-isaco-blue">${o.id}</span>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    o.statusColor === 'emerald'
                      ? 'bg-emerald-50 text-isaco-green border border-emerald-200'
                      : 'bg-blue-50 text-isaco-blue border border-blue-200'
                  }">${o.status}</span>
                  <span class="text-xs text-slate-400">تاریخ: ${o.date}</span>
                </div>
                <div class="font-bold text-slate-800 text-sm sm:text-base">${o.items}</div>
                <div class="text-xs text-slate-500">کد رهگیری پستی: <span dir="ltr" class="font-mono font-bold text-slate-700">${o.trackingCode}</span></div>
              </div>
              <div class="flex items-center justify-between md:flex-col md:items-end gap-2 shrink-0">
                <div class="text-lg font-black text-isaco-blue">${toFa(o.total)} تومان</div>
                <button data-copy-track="${o.trackingCode}" class="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-isaco-blue hover:text-white text-xs font-bold text-slate-700 transition cursor-pointer">
                  کپی کد رهگیری
                </button>
              </div>
            </div>
          `
          ).join('')}
        </div>
      `
          : activeTab === 'garage'
          ? `
        <div class="grid md:grid-cols-2 gap-5 mb-6">
          ${garage
            .map(
              (car) => `
            <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <span class="text-xs font-bold text-isaco-green">خودروی ثبت‌شده</span>
                  <h3 class="text-lg font-black text-slate-900 mt-0.5">${car.model}</h3>
                  <div class="text-xs text-slate-500 mt-1">مدل ${car.year} • موتور <span dir="ltr" class="font-mono font-bold">${car.engine}</span></div>
                </div>
                <div class="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-black text-slate-700">
                  پلاک: ${car.plate}
                </div>
              </div>
              <div class="flex items-center gap-2 pt-3 border-t border-slate-100">
                <button data-garage-shop="${car.model}" class="flex-1 py-2 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white text-xs font-bold transition cursor-pointer">
                  مشاهده قطعات سازگار در فروشگاه
                </button>
              </div>
            </div>
          `
            )
            .join('')}
        </div>

        <form id="add-garage-form" class="bg-white rounded-2xl border border-slate-200 p-5">
          <h3 class="font-extrabold text-slate-900 text-base mb-4">افزودن خودروی جدید به گاراژ من</h3>
          <div class="grid sm:grid-cols-4 gap-3">
            <select id="garage-model" class="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm">
              <option value="پژو ۲۰۶ تیپ ۵">پژو ۲۰۶ تیپ ۵</option>
              <option value="پژو ۲۰۷i اتوماتیک">پژو ۲۰۷i اتوماتیک</option>
              <option value="سمند سورن EF7">سمند سورن EF7</option>
              <option value="دنا پلاس توربوشارژ">دنا پلاس توربوشارژ</option>
              <option value="تارا اتوماتیک V2">تارا اتوماتیک V2</option>
              <option value="پژو پارس XU7P">پژو پارس XU7P</option>
            </select>
            <input id="garage-year" type="text" placeholder="سال ساخت (مثلاً ۱۴۰۳)" class="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm" required />
            <input id="garage-plate" type="text" placeholder="شماره پلاک (مثلاً ۱۲ ج ۳۴۵ - ۱۱)" class="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm" required />
            <button type="submit" class="px-4 py-2.5 rounded-xl bg-isaco-green hover:bg-isaco-green-dark text-white font-bold text-sm transition cursor-pointer">
              ثبت خودرو در گاراژ
            </button>
          </div>
        </form>
      `
          : activeTab === 'warranties'
          ? `
        <div class="grid md:grid-cols-3 gap-4">
          ${CUSTOMER_WARRANTIES.map(
            (w) => `
            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <div class="flex items-center justify-between">
                <span dir="ltr" class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-isaco-blue">${w.code}</span>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-isaco-green border border-emerald-200">گارانتی فعال</span>
              </div>
              <h3 class="font-bold text-slate-900 text-sm">${w.part}</h3>
              <div class="text-xs text-slate-500 pt-2 border-t border-slate-100">
                اعتبار ضمانت‌نامه تا: <strong class="text-slate-800">${w.expire}</strong>
              </div>
            </div>
          `
          ).join('')}
        </div>
      `
          : `
        ${
          wishlistedProducts.length === 0
            ? `<div class="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
                <p class="font-bold text-slate-700 mb-2">لیست علاقه‌مندی‌های شما خالی است</p>
                <p class="text-xs text-slate-400 mb-4">روی آیکون قلب روی کارت هر محصول کلیک کنید تا اینجا ذخیره شود.</p>
                <button data-go-shop class="px-5 py-2.5 rounded-xl bg-isaco-blue text-white text-xs font-bold cursor-pointer">رفتن به فروشگاه</button>
              </div>`
            : `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                ${wishlistedProducts.map((p) => renderProductCard(p, wishlistIds, cartMap)).join('')}
              </div>`
        }
      `
      }
    </div>
  `;

  container.querySelectorAll('[data-panel-tab]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.onTabChange(btn.dataset.panelTab));
  });

  container.querySelectorAll('[data-copy-track]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.onCopyTracking(btn.dataset.copyTrack));
  });

  container.querySelectorAll('[data-garage-shop]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.onGarageShop(btn.dataset.garageShop));
  });

  container.querySelector('#add-garage-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const model = container.querySelector('#garage-model')?.value || 'پژو ۲۰۷';
    const year = container.querySelector('#garage-year')?.value.trim() || '۱۴۰۳';
    const plate = container.querySelector('#garage-plate')?.value.trim() || '۱۱ الف ۱۱۰ - ۱۱';
    callbacks.onAddCar({ model, year, plate });
  });

  container.querySelector('[data-go-shop]')?.addEventListener('click', () => callbacks.onGoShop());
  container.querySelector('#panel-logout-btn')?.addEventListener('click', () => callbacks.onLogout());

  callbacks.bindCardActions(container);
}

function renderStars(rating) {
  const full = Math.round(rating);
  return Array.from({ length: 5 }, (_, i) =>
    `<span class="${i < full ? 'text-amber-400' : 'text-slate-300'}">★</span>`
  ).join('');
}

/**
 * Renders the Single Product Page (#page-product) with full description,
 * interactive star rating, customer comments, and related products.
 */
export function renderSingleProductPage(container, product, state, callbacks) {
  if (!container || !product) return;

  const { wishlistIds, cartMap = {}, reviews, selectedRating, qty } = state;
  const isWishlisted = wishlistIds.includes(product.id);
  const discountPct = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  const totalReviewsCount = (product.reviewsCount || 0) + reviews.length;
  const avgRating =
    reviews.length > 0
      ? (
          ((product.rating || 4.8) * (product.reviewsCount || 10) +
            reviews.reduce((sum, r) => sum + r.rating, 0)) /
          ((product.reviewsCount || 10) + reviews.length)
        ).toFixed(1)
      : (product.rating || 4.8).toFixed(1);

  const primaryRelated = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.category === product.category || p.vehicle === product.vehicle)
  );
  const backfillRelated = PRODUCTS.filter(
    (p) => p.id !== product.id && !primaryRelated.some((m) => m.id === p.id)
  );
  const relatedProducts = [...primaryRelated, ...backfillRelated].slice(0, 4);

  container.innerHTML = `
    <!-- Breadcrumb -->
    <nav class="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 mb-6">
      <button data-sp-nav="home" class="hover:text-isaco-blue font-semibold cursor-pointer">صفحه اصلی</button>
      <span>/</span>
      <button data-sp-nav="shop" class="hover:text-isaco-blue font-semibold cursor-pointer">فروشگاه قطعات</button>
      <span>/</span>
      <span class="text-slate-800 font-bold truncate">${product.name}</span>
    </nav>

    <!-- Main Product Overview Card -->
    <div class="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm mb-8">
      <div class="grid lg:grid-cols-12 gap-8 items-start">
        <!-- Left/Top: Visual Stage -->
        <div class="lg:col-span-5">
          <div class="relative rounded-3xl bg-white border border-slate-200/80 p-6 flex items-center justify-center h-[320px] sm:h-[360px] overflow-hidden">
            <img
              src="${product.image}"
              alt="${product.name}"
              class="w-full h-full object-contain"
            />
            <span class="absolute top-4 right-4 px-3 py-1 rounded-xl text-xs font-bold bg-blue-50 text-isaco-blue border border-blue-100">
              ${product.badge}
            </span>
            ${
              discountPct > 0
                ? `<span class="absolute top-4 left-4 px-3 py-1 rounded-xl text-xs font-black bg-rose-50 text-rose-600 border border-rose-200">${toFa(discountPct)}٪ تخفیف</span>`
                : ''
            }
            <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs">
              <span dir="ltr" class="font-mono font-bold text-slate-600 bg-white/95 px-3 py-1 rounded-lg border border-slate-200 shadow-xs">
                ${product.code}
              </span>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 text-isaco-green border border-emerald-200 font-bold">
                <span class="w-2 h-2 rounded-full bg-isaco-green"></span>
                موجود (${toFa(product.stockCount || 10)} عدد)
              </span>
            </div>
          </div>
        </div>

        <!-- Right/Bottom: Product Info & Purchase Box -->
        <div class="lg:col-span-7 space-y-5">
          <div>
            <div class="flex flex-wrap items-center gap-3 text-xs mb-2">
              <span class="text-isaco-green font-extrabold">${product.vehicleLabel}</span>
              <span class="text-slate-300">|</span>
              <span class="inline-flex items-center gap-1 font-bold text-slate-700">
                <span class="text-amber-400 text-sm">★</span>
                <span>${toFa(avgRating)}</span>
                <span class="text-slate-400 font-normal">(${toFa(totalReviewsCount)} دیدگاه و امتیاز)</span>
              </span>
              <span class="text-slate-300">|</span>
              <span class="text-slate-500">تامین‌کننده: <strong class="text-slate-700">${product.manufacturer || 'آسکو'}</strong></span>
            </div>

            <h1 class="text-2xl sm:text-3xl font-black text-slate-900 leading-snug">
              ${product.name}
            </h1>
          </div>

          <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
            ${product.specs}
          </p>

          <!-- Compatibility Tags -->
          ${
            product.compatibilityList
              ? `<div>
                  <div class="text-xs font-bold text-slate-500 mb-2">خودروهای سازگار:</div>
                  <div class="flex flex-wrap gap-2">
                    ${product.compatibilityList
                      .map(
                        (car) =>
                          `<span class="px-3 py-1.5 rounded-xl bg-blue-50/80 border border-blue-100 text-isaco-blue text-xs font-bold">${car}</span>`
                      )
                      .join('')}
                  </div>
                </div>`
              : ''
          }

          <!-- Warranty Banner -->
          <div class="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-center gap-3 text-xs sm:text-sm text-isaco-green-dark font-bold">
            <svg class="w-5 h-5 text-isaco-green shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
            </svg>
            <span>${product.warranty} — تضمین ۱۰۰٪ اصالت هولوگرام</span>
          </div>

          <!-- Price & Add to Cart Box -->
          <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              ${
                product.oldPrice
                  ? `<div class="text-xs text-slate-400 line-through mb-0.5">${toFa(product.oldPrice)} تومان</div>`
                  : '<div class="text-xs text-isaco-green font-bold mb-0.5">قیمت مصوب شرکتی</div>'
              }
              <div class="text-2xl font-black text-isaco-blue">
                ${toFa(product.price * qty)} <span class="text-xs font-normal text-slate-500">تومان</span>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-3">
              <!-- Quantity -->
              <div class="flex items-center bg-white border border-slate-200 rounded-xl overflow-hidden">
                <button id="sp-qty-dec" class="w-9 h-10 font-bold text-slate-600 hover:bg-slate-100 cursor-pointer">-</button>
                <span class="px-3 text-sm font-black text-slate-900">${toFa(qty)}</span>
                <button id="sp-qty-inc" class="w-9 h-10 font-bold text-slate-600 hover:bg-slate-100 cursor-pointer">+</button>
              </div>

              <button
                id="sp-add-cart"
                class="px-6 py-3 rounded-xl bg-isaco-green hover:bg-isaco-green-dark text-white font-bold text-sm transition cursor-pointer shadow-md flex items-center gap-2"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
                <span>افزودن به سبد خرید</span>
              </button>

              <button
                id="sp-wishlist-btn"
                title="افزودن به علاقه‌مندی‌ها"
                class="w-11 h-11 rounded-xl border flex items-center justify-center transition cursor-pointer ${
                  isWishlisted
                    ? 'bg-rose-50 border-rose-200 text-rose-500'
                    : 'bg-white border-slate-200 text-slate-400 hover:text-rose-500'
                }"
              >
                <svg class="w-5 h-5" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Description & Technical Specs -->
    <div class="grid lg:grid-cols-12 gap-8 mb-10 items-start">
      <div class="lg:col-span-5 space-y-5">
        <div class="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 space-y-4">
          <h2 class="text-lg font-black text-slate-900 border-b border-slate-100 pb-3">توضیحات و مشخصات فنی قطعه</h2>
          <p class="text-sm text-slate-600 leading-relaxed">
            ${product.specs} این قطعه مطابق نقشه‌های مهندسی ایران‌خودرو تولید و پیش از عرضه در انبار مرکزی آسکو از نظر ابعاد، متالورژی و دوام حرارتی کنترل کیفیت شده است.
          </p>
          <div class="divide-y divide-slate-100 text-sm">
            <div class="py-2.5 flex justify-between">
              <span class="text-slate-400">کد فنی آسکو</span>
              <span dir="ltr" class="font-mono font-bold text-isaco-blue tabular-nums">${product.code}</span>
            </div>
            <div class="py-2.5 flex justify-between">
              <span class="text-slate-400">سازنده / تامین‌کننده</span>
              <span class="font-bold text-slate-800">${product.manufacturer || 'آسکو'}</span>
            </div>
            <div class="py-2.5 flex justify-between">
              <span class="text-slate-400">جنس و متریال</span>
              <span class="font-bold text-slate-800">${product.material || 'آلیاژ استاندارد'}</span>
            </div>
            <div class="py-2.5 flex justify-between">
              <span class="text-slate-400">وزن خالص</span>
              <span class="font-bold text-slate-800">${product.weight || 'استاندارد کارخانه'}</span>
            </div>
            <div class="py-2.5 flex justify-between">
              <span class="text-slate-400">ضمانت‌نامه</span>
              <span class="font-bold text-isaco-green">${product.warranty}</span>
            </div>
          </div>
        </div>

        <!-- Engineering & Installation Tips Box (eliminates desktop whitespace) -->
        <div class="rounded-3xl bg-gradient-to-br from-slate-900 to-isaco-blue-dark text-white p-6 space-y-3 shadow-md">
          <div class="flex items-center gap-2 text-emerald-300 text-xs font-bold">
            <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>نکته فنی و استاندارد نصب</span>
          </div>
          <h3 class="font-extrabold text-base">تضمین اصالت و مشاوره نصب رایگان</h3>
          <p class="text-xs text-blue-100 leading-relaxed">
            پیش از باز کردن پلمپ هولوگرام، کد فنی <span dir="ltr" class="font-mono font-bold text-emerald-300">${product.code}</span> را با دفترچه یا شماره شاسی خودرو تطبیق دهید. نصب در نمایندگی‌های مجاز شامل گارانتی کامل تعویض است.
          </p>
        </div>
      </div>

      <!-- Rating & Customer Comments -->
      <div class="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 class="text-lg font-black text-slate-900">امتیازدهی و نظرات مشتریان</h2>
            <p class="text-xs text-slate-500 mt-0.5">تجربه خرید و نصب خود را با سایر رانندگان به اشتراک بگذارید.</p>
          </div>
          <div class="flex items-center gap-3 bg-amber-50 border border-amber-200 px-4 py-2 rounded-2xl">
            <div class="text-2xl font-black text-amber-500">${toFa(avgRating)}</div>
            <div class="text-xs">
              <div class="text-amber-400 text-sm leading-none">${renderStars(Number(avgRating))}</div>
              <div class="text-slate-500 mt-1">از ${toFa(totalReviewsCount)} رای</div>
            </div>
          </div>
        </div>

        <!-- Interactive Rating + Comment Form -->
        <form id="sp-review-form" class="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <span class="text-xs font-bold text-slate-700">امتیاز شما به این قطعه:</span>
            <div id="sp-star-picker" class="flex items-center gap-1 text-2xl">
              ${[1, 2, 3, 4, 5]
                .map(
                  (star) => `
                <button type="button" data-star-val="${star}" class="cursor-pointer transition hover:scale-110 ${
                  star <= selectedRating ? 'text-amber-400' : 'text-slate-300'
                }">★</button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-3">
            <input id="sp-review-author" type="text" placeholder="نام و نام خانوادگی شما" required class="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-isaco-blue" />
            <input id="sp-review-car" type="text" placeholder="مدل خودرو (مثلاً پژو ۲۰۷)" class="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-isaco-blue" />
          </div>
          <textarea id="sp-review-text" rows="2" placeholder="نظر خود را درباره کیفیت و اصالت این قطعه بنویسید..." required class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-isaco-blue"></textarea>
          <div class="flex justify-end">
            <button type="submit" class="px-5 py-2.5 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white font-bold text-xs sm:text-sm transition cursor-pointer">
              ثبت امتیاز و دیدگاه
            </button>
          </div>
        </form>

        <!-- Comments List -->
        <div class="space-y-3">
          ${
            reviews.length === 0
              ? `<div class="text-center py-6 text-xs text-slate-400">هنوز دیدگاهی برای این قطعه ثبت نشده است. اولین نفر باشید!</div>`
              : reviews
                  .map(
                    (rev) => `
                <div class="p-4 rounded-2xl border border-slate-100 bg-slate-50/60 space-y-2">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                      <span class="font-bold text-slate-800 text-sm">${rev.author}</span>
                      ${
                        rev.verified
                          ? '<span class="px-2 py-0.5 rounded-md bg-emerald-50 text-isaco-green border border-emerald-200 text-[10px] font-bold">خریدار تاییدشده</span>'
                          : ''
                      }
                      ${rev.car ? `<span class="text-[11px] text-slate-400">(${rev.car})</span>` : ''}
                    </div>
                    <div class="flex items-center gap-2 text-xs">
                      <span class="text-amber-400">${renderStars(rev.rating)}</span>
                      <span class="text-slate-400">${rev.date}</span>
                    </div>
                  </div>
                  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${rev.text}</p>
                </div>
              `
                  )
                  .join('')
          }
        </div>
      </div>
    </div>

    <!-- Related Products -->
    <div class="space-y-5">
      <div class="flex items-center justify-between">
        <div>
          <span class="text-xs font-extrabold text-isaco-green">پیشنهاد سیستم هوشمند آسکو</span>
          <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">محصولات مرتبط</h2>
        </div>
        <button data-sp-nav="shop" class="text-xs sm:text-sm font-bold text-isaco-blue hover:text-isaco-green transition cursor-pointer">
          مشاهده همه قطعات ←
        </button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        ${relatedProducts.map((rp) => renderProductCard(rp, wishlistIds, cartMap)).join('')}
      </div>
    </div>
  `;

  container.querySelectorAll('[data-sp-nav]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.onNavigate(btn.dataset.spNav));
  });

  container.querySelector('#sp-qty-inc')?.addEventListener('click', () => callbacks.onQtyChange(qty + 1));
  container.querySelector('#sp-qty-dec')?.addEventListener('click', () => {
    if (qty > 1) callbacks.onQtyChange(qty - 1);
  });

  container.querySelector('#sp-add-cart')?.addEventListener('click', () => callbacks.onAddToCart(product.id, qty));
  container.querySelector('#sp-wishlist-btn')?.addEventListener('click', () => callbacks.onToggleWishlist(product.id));

  container.querySelectorAll('[data-star-val]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.onRatingSelect(Number(btn.dataset.starVal)));
  });

  container.querySelector('#sp-review-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const author = container.querySelector('#sp-review-author')?.value.trim();
    const car = container.querySelector('#sp-review-car')?.value.trim();
    const text = container.querySelector('#sp-review-text')?.value.trim();
    if (!author || !text) return;
    callbacks.onSubmitReview({ author, car, text, rating: selectedRating });
  });

  callbacks.bindCardActions(container);
}

/**
 * Renders the Technical Blog / Articles listing page (#page-blog).
 */
export function renderBlogPage(container, state, callbacks) {
  if (!container) return;
  const { selectedCategory = 'all', reviewsMap = {} } = state;

  const filtered =
    selectedCategory === 'all'
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === selectedCategory);

  const featured = ARTICLES[0];

  const getAvgRating = (article) => {
    const list = reviewsMap[article.id] || [];
    if (!list.length) return article.rating;
    const sum = list.reduce((acc, r) => acc + Number(r.rating || 5), 0);
    return (sum / list.length).toFixed(1);
  };

  container.innerHTML = `
    <!-- Blog Hero Header -->
    <div class="rounded-3xl bg-gradient-to-l from-isaco-blue-dark via-isaco-blue to-isaco-green-dark text-white p-7 sm:p-10 mb-8 shadow-xl relative overflow-hidden">
      <div class="absolute -left-16 -top-16 w-56 h-56 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none"></div>
      <div class="max-w-3xl relative z-10 space-y-3">
        <span class="inline-flex px-3 py-1 rounded-full bg-white/15 text-emerald-300 text-xs font-bold">مجله فنی و آموزشی آسکو</span>
        <h1 class="text-2xl sm:text-4xl font-black leading-tight">مقالات تخصصی نگهداری خودرو و راهنمای خرید قطعه اصل</h1>
        <p class="text-sm sm:text-base text-blue-100 leading-relaxed">
          مجموعه‌ای از آموزش‌های فنی، عیب‌یابی موتور، چکیده سرویس‌های دوره‌ای و تجربه‌های تعمیرکاران مجاز ایران‌خودرو.
        </p>
      </div>
    </div>

    <!-- Category Filter Pills -->
    <div class="flex flex-wrap items-center gap-2 mb-8">
      ${ARTICLE_CATEGORIES.map(
        (cat) => `
          <button
            data-blog-cat="${cat.id}"
            class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-isaco-blue text-white border-isaco-blue shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-isaco-blue hover:text-isaco-blue'
            }"
          >
            ${cat.name}
          </button>
        `
      ).join('')}
    </div>

    <!-- Featured Article (shown on 'all') -->
    ${
      selectedCategory === 'all' && featured
        ? `
      <article
        data-open-article="${featured.id}"
        class="group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl transition grid lg:grid-cols-12 mb-10 cursor-pointer"
      >
        <div class="lg:col-span-5 bg-slate-50 flex items-center justify-center p-6 border-b lg:border-b-0 lg:border-l border-slate-100">
          <img src="${featured.image}" alt="${featured.title}" class="w-full max-h-64 object-contain group-hover:scale-105 transition duration-300" />
        </div>
        <div class="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="px-2.5 py-1 rounded-lg bg-emerald-50 text-isaco-green font-bold">مقاله ویژه</span>
            <span class="px-2.5 py-1 rounded-lg bg-blue-50 text-isaco-blue font-bold">${featured.categoryLabel}</span>
            <span class="text-slate-400">زمان مطالعه: ${featured.readTime}</span>
            <span class="text-amber-500 font-bold">★ ${toFa(getAvgRating(featured))}</span>
          </div>
          <h2 class="text-xl sm:text-2xl font-black text-slate-900 group-hover:text-isaco-blue transition leading-snug">
            ${featured.title}
          </h2>
          <p class="text-sm text-slate-600 leading-relaxed">${featured.excerpt}</p>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div class="flex items-center gap-2.5">
              <div class="w-9 h-9 rounded-full bg-gradient-to-br from-isaco-blue to-isaco-green text-white text-xs font-black flex items-center justify-center">
                ${featured.author.initials}
              </div>
              <div>
                <div class="text-xs font-extrabold text-slate-900">${featured.author.name}</div>
                <div class="text-[11px] text-slate-400">${featured.date} • ${toFa(featured.views)} بازدید</div>
              </div>
            </div>
            <span class="inline-flex items-center gap-1.5 text-sm font-extrabold text-isaco-green">
              <span>مطالعه کامل مقاله</span>
              <span>←</span>
            </span>
          </div>
        </div>
      </article>
      `
        : ''
    }

    <!-- Articles Grid -->
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      ${filtered
        .map((a) => {
          const avg = getAvgRating(a);
          const count = (reviewsMap[a.id] || []).length;
          return `
            <article
              data-open-article="${a.id}"
              class="group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-lg transition flex flex-col cursor-pointer"
            >
              <div class="h-48 bg-slate-50 flex items-center justify-center p-4 border-b border-slate-100 relative">
                <img src="${a.image}" alt="${a.title}" loading="lazy" class="w-full h-full object-contain group-hover:scale-105 transition duration-300" />
                <span class="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-white/95 border border-slate-200 text-[11px] font-bold text-isaco-blue shadow-xs">
                  ${a.categoryLabel}
                </span>
              </div>
              <div class="p-5 flex-1 flex flex-col">
                <div class="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                  <span>زمان مطالعه: ${a.readTime}</span>
                  <span class="text-amber-500 font-bold">★ ${toFa(avg)} <span class="text-slate-400 font-normal">(${toFa(count)})</span></span>
                </div>
                <h3 class="font-extrabold text-slate-900 group-hover:text-isaco-blue text-base leading-snug mb-2 transition">
                  ${a.title}
                </h3>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 flex-1">
                  ${a.excerpt}
                </p>
                <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <span class="w-7 h-7 rounded-full bg-isaco-blue/10 text-isaco-blue text-[11px] font-black flex items-center justify-center">
                      ${a.author.initials}
                    </span>
                    <span class="text-xs font-bold text-slate-700">${a.author.name}</span>
                  </div>
                  <span class="text-xs font-extrabold text-isaco-green">خواندن ←</span>
                </div>
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;

  container.querySelectorAll('[data-blog-cat]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.onCategoryChange(btn.dataset.blogCat));
  });

  container.querySelectorAll('[data-open-article]').forEach((card) => {
    card.addEventListener('click', () => callbacks.onOpenArticle(Number(card.dataset.openArticle)));
  });
}

/**
 * Renders the Single Article detail page (#page-article) with excerpt,
 * structured body, author bio, interactive star rating, and user comments.
 */
export function renderSingleArticlePage(container, article, state, callbacks) {
  if (!container || !article) return;
  const { reviews = [], selectedRating = 5, relatedArticles = [] } = state;

  const avgRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + Number(r.rating || 5), 0) / reviews.length).toFixed(1)
    : article.rating;

  const starsHtml = [1, 2, 3, 4, 5]
    .map(
      (s) => `
        <button
          type="button"
          data-art-star="${s}"
          class="text-2xl leading-none transition hover:scale-110 cursor-pointer ${
            s <= selectedRating ? 'text-amber-400' : 'text-slate-300'
          }"
          aria-label="امتیاز ${s}"
        >★</button>
      `
    )
    .join('');

  container.innerHTML = `
    <!-- Breadcrumb -->
    <nav class="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-6">
      <button data-art-nav="home" class="hover:text-isaco-blue transition cursor-pointer">صفحه اصلی</button>
      <span>/</span>
      <button data-art-nav="blog" class="hover:text-isaco-blue transition cursor-pointer">مجله فنی</button>
      <span>/</span>
      <span class="text-slate-800 font-bold truncate max-w-xs">${article.title}</span>
    </nav>

    <div class="grid lg:grid-cols-12 gap-8 items-start">
      <!-- Main Article Content -->
      <article class="lg:col-span-8 space-y-6">
        <div class="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-5">
          <!-- Meta Chips -->
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="px-3 py-1 rounded-lg bg-blue-50 text-isaco-blue font-bold">${article.categoryLabel}</span>
            <span class="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 font-semibold">⏱ زمان مطالعه: ${article.readTime}</span>
            <span class="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 font-semibold">📅 ${article.date}</span>
            <span class="px-3 py-1 rounded-lg bg-amber-50 text-amber-600 font-bold">★ ${toFa(avgRating)} (${toFa(reviews.length)} نظر)</span>
            <span class="px-3 py-1 rounded-lg bg-slate-100 text-slate-500">${toFa(article.views)} بازدید</span>
          </div>

          <!-- Title -->
          <h1 class="text-2xl sm:text-3xl font-black text-slate-900 leading-snug">
            ${article.title}
          </h1>

          <!-- Hero Photo Stage -->
          <div class="h-64 sm:h-80 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center p-6">
            <img src="${article.image}" alt="${article.title}" class="w-full h-full object-contain" />
          </div>

          <!-- Abstract / Summary Box (چکیده مقاله) -->
          <div class="rounded-2xl bg-gradient-to-l from-blue-50 to-emerald-50 border border-blue-100 p-5 space-y-3">
            <div class="flex items-center gap-2 text-sm font-black text-isaco-blue">
              <span class="w-2 h-2 rounded-full bg-isaco-green"></span>
              <span>چکیده مقاله و نکات کلیدی</span>
            </div>
            <p class="text-sm text-slate-700 leading-relaxed">${article.excerpt}</p>
            <ul class="space-y-2 pt-1">
              ${article.takeaways
                .map(
                  (item) => `
                    <li class="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <span class="text-isaco-green font-black mt-0.5">✓</span>
                      <span>${item}</span>
                    </li>
                  `
                )
                .join('')}
            </ul>
          </div>

          <!-- Full Article Body -->
          <div class="space-y-6 pt-2">
            ${article.sections
              .map(
                (sec) => `
                  <section class="space-y-2">
                    <h2 class="text-lg sm:text-xl font-black text-slate-900">${sec.heading}</h2>
                    <p class="text-sm sm:text-[15px] text-slate-700 leading-8">${sec.body}</p>
                  </section>
                `
              )
              .join('')}
          </div>

          <!-- Pro Tip Callout -->
          <div class="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs sm:text-sm text-amber-900 leading-relaxed font-medium">
            ${article.tip}
          </div>

          <!-- Tags -->
          <div class="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-100">
            <span class="text-xs font-bold text-slate-500">برچسب‌ها:</span>
            ${article.tags
              .map(
                (t) => `<span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold">#${t}</span>`
              )
              .join('')}
          </div>
        </div>

        <!-- Author Bio Box -->
        <div class="rounded-3xl bg-white border border-slate-200/90 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-xs">
          <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-isaco-blue to-isaco-green text-white text-xl font-black flex items-center justify-center shrink-0">
            ${article.author.initials}
          </div>
          <div class="space-y-1">
            <div class="text-xs font-bold text-isaco-green">نویسنده مقاله</div>
            <div class="text-lg font-black text-slate-900">${article.author.name}</div>
            <div class="text-xs font-semibold text-isaco-blue">${article.author.role}</div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">${article.author.bio}</p>
          </div>
        </div>

        <!-- User Comments & Star Rating Section -->
        <div class="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 class="text-xl font-black text-slate-900">نظرات و امتیازدهی کاربران</h2>
              <p class="text-xs text-slate-500 mt-0.5">تجربه یا سوال فنی خود را درباره این مقاله بنویسید.</p>
            </div>
            <div class="px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200 text-center">
              <div class="text-lg font-black text-amber-600">★ ${toFa(avgRating)} / ۵</div>
              <div class="text-[11px] text-amber-700 font-semibold">${toFa(reviews.length)} دیدگاه ثبت‌شده</div>
            </div>
          </div>

          <!-- Add Comment Form -->
          <form id="art-review-form" class="rounded-2xl bg-slate-50 border border-slate-200/80 p-5 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs sm:text-sm font-extrabold text-slate-800">امتیاز شما به این مقاله:</span>
              <div class="flex items-center gap-1">${starsHtml}</div>
            </div>
            <div class="grid sm:grid-cols-2 gap-3">
              <input
                id="art-review-author"
                type="text"
                required
                placeholder="نام و نام خانوادگی"
                class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-isaco-blue"
              />
              <input
                id="art-review-car"
                type="text"
                placeholder="مدل خودرو (اختیاری)"
                class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-isaco-blue"
              />
            </div>
            <textarea
              id="art-review-text"
              rows="3"
              required
              placeholder="دیدگاه یا پرسش فنی خود را بنویسید..."
              class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-isaco-blue"
            ></textarea>
            <button type="submit" class="px-6 py-2.5 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white font-bold text-sm transition cursor-pointer shadow-sm">
              ثبت دیدگاه و امتیاز
            </button>
          </form>

          <!-- Comments List -->
          <div class="space-y-3">
            ${
              reviews.length
                ? reviews
                    .map(
                      (r) => `
                        <div class="rounded-2xl border border-slate-200/80 p-4 space-y-2">
                          <div class="flex flex-wrap items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                              <span class="font-extrabold text-sm text-slate-900">${r.author}</span>
                              <span class="text-[11px] text-slate-400">${r.date}</span>
                            </div>
                            <span class="text-amber-400 text-sm tracking-tight">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
                          </div>
                          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${r.text}</p>
                        </div>
                      `
                    )
                    .join('')
                : `<p class="text-sm text-slate-400 text-center py-4">هنوز دیدگاهی ثبت نشده است. اولین نفر باشید!</p>`
            }
          </div>
        </div>
      </article>

      <!-- Sidebar: Quick Info & Related Articles -->
      <aside class="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
        <div class="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-3">
          <div class="text-sm font-black text-slate-900">اطلاعات سریع مقاله</div>
          <div class="text-xs text-slate-600 flex items-center justify-between py-2 border-b border-slate-100">
            <span>نویسنده</span>
            <span class="font-bold text-slate-900">${article.author.name}</span>
          </div>
          <div class="text-xs text-slate-600 flex items-center justify-between py-2 border-b border-slate-100">
            <span>زمان مطالعه</span>
            <span class="font-bold text-isaco-blue">${article.readTime}</span>
          </div>
          <div class="text-xs text-slate-600 flex items-center justify-between py-2 border-b border-slate-100">
            <span>میانگین امتیاز</span>
            <span class="font-bold text-amber-500">★ ${toFa(avgRating)}</span>
          </div>
          <div class="text-xs text-slate-600 flex items-center justify-between pt-2">
            <span>دسته‌بندی</span>
            <span class="font-bold text-isaco-green">${article.categoryLabel}</span>
          </div>
          <button data-art-nav="blog" class="w-full mt-2 py-2.5 rounded-xl bg-slate-100 hover:bg-isaco-blue hover:text-white text-slate-700 text-xs font-bold transition cursor-pointer">
            بازگشت به همه مقالات
          </button>
        </div>

        <div class="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-4">
          <div class="text-sm font-black text-slate-900">مقالات مرتبط</div>
          <div class="space-y-3">
            ${relatedArticles
              .map(
                (rel) => `
                  <button
                    data-open-article="${rel.id}"
                    class="w-full flex items-center gap-3 p-2 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition text-right cursor-pointer"
                  >
                    <div class="w-16 h-16 rounded-xl bg-slate-50 border border-slate-100 p-1.5 shrink-0 flex items-center justify-center">
                      <img src="${rel.image}" alt="${rel.title}" class="w-full h-full object-contain" />
                    </div>
                    <div class="min-w-0">
                      <div class="text-xs font-extrabold text-slate-900 leading-snug line-clamp-2">${rel.title}</div>
                      <div class="text-[11px] text-slate-400 mt-1">${rel.readTime} • ${rel.date}</div>
                    </div>
                  </button>
                `
              )
              .join('')}
          </div>
        </div>
      </aside>
    </div>
  `;

  container.querySelectorAll('[data-art-nav]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.onNavigate(btn.dataset.artNav));
  });

  container.querySelectorAll('[data-open-article]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.onOpenArticle(Number(btn.dataset.openArticle)));
  });

  container.querySelectorAll('[data-art-star]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.onRatingSelect(Number(btn.dataset.artStar)));
  });

  container.querySelector('#art-review-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const author = container.querySelector('#art-review-author')?.value.trim();
    const text = container.querySelector('#art-review-text')?.value.trim();
    if (!author || !text) return;
    callbacks.onSubmitReview({ author, text, rating: selectedRating });
  });
}
