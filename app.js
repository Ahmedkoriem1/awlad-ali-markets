let currentLang = 'ar';
let activeCategory = 'all';
let searchQuery = '';
let cart = JSON.parse(localStorage.getItem('awlad_ali_cart')) || [];

const uiText = {
  ar: {
    storeName: 'أسواق أولاد علي',
    storeTagline: 'كل احتياجات بيتك في مكان واحد',
    searchPlaceholder: 'ابحث عن منتج (حليب، تونة، سناكس...)',
    cartBtn: 'السلة',
    heroBadge: 'إدارة أ/ علي محمود • خدمة توصيل سريعة',
    heroTitle: 'أهلاً بكم في أسواق أولاد علي',
    heroDesc: 'تشكيلة متكاملة من الألبان والجبن، البقالة، المعلبات، السناكس، والمشروبات المحلية والمستوردة بأفضل جودة وأسرع خدمة.',
    browseBtn: 'تصفح الأقسام والمنتجات',
    contactOwnerBtn: 'تواصل مع الإدارة',
    feat1Title: 'توصيل سريع لباب البيت',
    feat1Desc: 'اطلب أونلاين عبر واتساب ويصلك طلبك في أسرع وقت.',
    feat2Title: 'منتجات طازجة يومياً',
    feat2Desc: 'ألبان وجبن ولانشون وبيض طازج بأعلى معايير الجودة.',
    feat3Title: 'تنوع محلي ومستورد',
    feat3Desc: 'كل ما تحتاجه من السلع الأساسية والسناكس والمشروبات.',
    categoriesTitle: 'أقسام السوبر ماركت',
    categoriesSub: 'اضغط على أي كارت لعرض منتجات القسم',
    allProductsTitle: 'جميع المنتجات',
    productsSub: 'أضف احتياجاتك للسلة وأرسل الطلب مباشرة عبر واتساب',
    showAllBtn: 'عرض كل الأقسام',
    managementTitle: 'إدارة الأسواق والتواصل المباشر',
    managementSub: 'يسعدنا استقبال طلباتكم واستفساراتكم على مدار اليوم',
    ownerRole: 'المؤسس والمدير العام (Founder & CEO)',
    ownerName: 'أ/ علي محمود',
    ownerBio: 'إدارة أسواق أولاد علي — توفير أفضل السلع الغذائية والمنتجات اليومية بأعلى جودة.',
    fathyRole: 'إدارة المبيعات والطلبات (Operations & Orders)',
    fathyName: 'أ/ فتحي',
    fathyBio: 'متابعة طلبات العملاء وتجهيز الأوردرات والتوصيل السريع لجميع المناطق.',
    devLabel: 'تصميم وتطوير المنصة • Web & App Developer',
    devTagline: 'تطوير المواقع والتطبيقات التجارية الاحترافية — اطلب موقعك الخاص الآن',
    footerDesc: 'إدارة أ/ علي محمود — خدمة متميزة وتوصيل سريع لجميع الطلبات.',
    cartTitle: 'سلة المشتريات',
    checkoutTitle: 'بيانات التوصيل',
    namePlaceholder: 'الاسم بالكامل',
    phonePlaceholder: 'رقم الموبايل',
    addressPlaceholder: 'العنوان بالتفصيل',
    sendOrderBtn: 'إرسال الطلب عبر واتساب 🚀',
    addToCart: 'أضف للسلة +',
    addedMsg: 'تمت الإضافة ✓',
    viewSection: 'تصفح القسم ←',
    emptyCart: 'السلة فارغة حالياً، أضف منتجاتك أولاً 🛒',
    noResults: 'لا توجد منتجات مطابقة لبحثك حالياً.'
  },
  en: {
    storeName: 'Awlad Ali Markets',
    storeTagline: 'All your home needs in one place',
    searchPlaceholder: 'Search products (milk, tuna, snacks...)',
    cartBtn: 'Cart',
    heroBadge: 'Managed by Mr. Ali Mahmoud • Fast Delivery',
    heroTitle: 'Welcome to Awlad Ali Markets',
    heroDesc: 'A complete selection of dairy, cheese, groceries, canned goods, snacks, and local & imported beverages with top quality.',
    browseBtn: 'Browse Categories & Products',
    contactOwnerBtn: 'Contact Management',
    feat1Title: 'Fast Doorstep Delivery',
    feat1Desc: 'Order online via WhatsApp and receive your order quickly.',
    feat2Title: 'Daily Fresh Products',
    feat2Desc: 'Fresh dairy, cheese, cold cuts, and eggs with high quality.',
    feat3Title: 'Local & Imported Variety',
    feat3Desc: 'Everything you need from essentials to snacks and drinks.',
    categoriesTitle: 'Supermarket Categories',
    categoriesSub: 'Click any card to filter section products',
    allProductsTitle: 'All Products',
    productsSub: 'Add items to your cart and send your order directly via WhatsApp',
    showAllBtn: 'Show All Categories',
    managementTitle: 'Management & Direct Contact',
    managementSub: 'We are happy to receive your orders and inquiries all day',
    ownerRole: 'Founder & CEO',
    ownerName: 'Mr. Ali Mahmoud',
    ownerBio: 'Management of Awlad Ali Markets — providing the finest groceries and daily essentials.',
    fathyRole: 'Operations & Orders Manager',
    fathyName: 'Mr. Fathy',
    fathyBio: 'Following up on customer orders, preparation, and fast delivery to all areas.',
    devLabel: 'Platform Design & Development • Web & App Developer',
    devTagline: 'Professional Commercial Websites & Apps — Order your custom website now',
    footerDesc: 'Managed by Mr. Ali Mahmoud — Excellent service and fast delivery.',
    cartTitle: 'Shopping Cart',
    checkoutTitle: 'Delivery Details',
    namePlaceholder: 'Full Name',
    phonePlaceholder: 'Mobile Number',
    addressPlaceholder: 'Detailed Address',
    sendOrderBtn: 'Send Order via WhatsApp 🚀',
    addToCart: 'Add to Cart +',
    addedMsg: 'Added ✓',
    viewSection: 'Browse Section →',
    emptyCart: 'Your cart is empty, add items first 🛒',
    noResults: 'No matching products found.'
  }
};

function saveCart() {
  localStorage.setItem('awlad_ali_cart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartCount').textContent = totalQty;
}

function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  grid.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card ${activeCategory === cat.id ? 'active' : ''}" onclick="selectCategory('${cat.id}')">
      <img src="${cat.image}" alt="${cat.name[currentLang]}" loading="lazy" />
      <div class="category-card-body">
        <h3>${cat.name[currentLang]}</h3>
        <span>${uiText[currentLang].viewSection}</span>
      </div>
    </div>
  `).join('');
}

function selectCategory(catId) {
  activeCategory = catId;
  renderCategories();
  renderProducts();
  document.getElementById('productsSection').scrollIntoView({ behavior: 'smooth' });
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const titleEl = document.getElementById('activeCategoryTitle');

  if (activeCategory === 'all') {
    titleEl.textContent = uiText[currentLang].allProductsTitle;
  } else {
    const foundCat = CATEGORIES.find(c => c.id === activeCategory);
    titleEl.textContent = foundCat ? foundCat.name[currentLang] : uiText[currentLang].allProductsTitle;
  }

  const filtered = PRODUCTS.filter(item => {
    const matchesCat = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      item.name.ar.toLowerCase().includes(searchQuery) ||
      item.name.en.toLowerCase().includes(searchQuery) ||
      item.desc.ar.toLowerCase().includes(searchQuery) ||
      item.desc.en.toLowerCase().includes(searchQuery);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#64748b;padding:24px;">${uiText[currentLang].noResults}</p>`;
    return;
  }

  grid.innerHTML = filtered.map(prod => {
    const catObj = CATEGORIES.find(c => c.id === prod.category);
    const catLabel = catObj ? catObj.name[currentLang] : '';
    return `
      <div class="product-card">
        <div class="product-img-wrap">
          <img src="${prod.image}" alt="${prod.name[currentLang]}" loading="lazy" />
          <span class="product-cat-badge">${catLabel}</span>
        </div>
        <div class="product-body">
          <h3>${prod.name[currentLang]}</h3>
          <p>${prod.desc[currentLang]}</p>
          <button class="btn-add" onclick="addToCart('${prod.id}', this)">${uiText[currentLang].addToCart}</button>
        </div>
      </div>
    `;
  }).join('');
}

function addToCart(prodId, btnEl) {
  const existing = cart.find(i => i.id === prodId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: prodId, qty: 1 });
  }
  saveCart();
  renderCart();

  if (btnEl) {
    const originalText = uiText[currentLang].addToCart;
    btnEl.textContent = uiText[currentLang].addedMsg;
    btnEl.style.background = '#16a34a';
    setTimeout(() => {
      btnEl.textContent = originalText;
      btnEl.style.background = '';
    }, 800);
  }
}

function changeQty(prodId, delta) {
  const idx = cart.findIndex(i => i.id === prodId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart();
  renderCart();
}

function renderCart() {
  const container = document.getElementById('cartItems');
  if (cart.length === 0) {
    container.innerHTML = `<p style="text-align:center;color:#64748b;margin-top:40px;">${uiText[currentLang].emptyCart}</p>`;
    return;
  }

  container.innerHTML = cart.map(item => {
    const prod = PRODUCTS.find(p => p.id === item.id);
    if (!prod) return '';
    return `
      <div class="cart-item">
        <div>
          <strong>${prod.name[currentLang]}</strong>
          <div style="font-size:0.8rem;color:#64748b;">${prod.desc[currentLang]}</div>
        </div>
        <div class="qty-controls">
          <button onclick="changeQty('${item.id}', -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="changeQty('${item.id}', 1)">+</button>
        </div>
      </div>
    `;
  }).join('');
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('langToggle').textContent = currentLang === 'ar' ? 'EN' : 'عربي';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (uiText[currentLang][key]) {
      el.textContent = uiText[currentLang][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (uiText[currentLang][key]) {
      el.placeholder = uiText[currentLang][key];
    }
  });

  renderCategories();
  renderProducts();
  renderCart();
}

document.getElementById('langToggle').addEventListener('click', () => {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  applyLanguage();
});

document.getElementById('searchInput').addEventListener('input', e => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderProducts();
});

document.getElementById('resetFilterBtn').addEventListener('click', () => {
  activeCategory = 'all';
  searchQuery = '';
  document.getElementById('searchInput').value = '';
  renderCategories();
  renderProducts();
});

const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');

document.getElementById('cartOpenBtn').addEventListener('click', () => {
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('open');
});

function closeCart() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('open');
}

document.getElementById('cartCloseBtn').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

document.getElementById('checkoutForm').addEventListener('submit', e => {
  e.preventDefault();
  if (cart.length === 0) {
    alert(uiText[currentLang].emptyCart);
    return;
  }

  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();
  const targetPhone = document.getElementById('waTarget').value;

  const lines = cart.map((item, index) => {
    const prod = PRODUCTS.find(p => p.id === item.id);
    const title = prod ? prod.name.ar : item.id;
    return `${index + 1}. ${title} — الكمية: (${item.qty})`;
  }).join('\n');

  const message =
    `🛒 *طلب جديد من موقع أسواق أولاد علي*\n` +
    `━━━━━━━━━━━━━━\n` +
    `👤 *الاسم:* ${name}\n` +
    `📞 *الموبايل:* ${phone}\n` +
    `📍 *العنوان:* ${address}\n` +
    `━━━━━━━━━━━━━━\n` +
    `📦 *الطلبات:*\n${lines}\n` +
    `━━━━━━━━━━━━━━\n` +
    `تم الإرسال عبر منصة أسواق أولاد علي`;

  const waUrl = `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, '_blank');
});

updateCartBadge();
applyLanguage();