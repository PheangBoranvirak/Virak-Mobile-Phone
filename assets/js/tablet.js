let cartCount = 0;
    let activeBrand = 'all';
    let activeStorage = 'all';
    function addToCart(name) {
      cartCount++;
      document.getElementById('cart-count').textContent = cartCount;
      showToast('Added ' + name + ' to cart');
    }
    let toastTimer;
    function showToast(msg) {
      const t = document.getElementById('toast');
      document.getElementById('toast-msg').textContent = msg;
      t.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { t.hidden = true; }, 2400);
    }
    function openSpecs(title, brand, price, img, desc) {
      const modal = document.getElementById('spec-modal');
      document.getElementById('spec-modal-title').textContent = title;
      document.getElementById('spec-modal-brand').textContent = brand;
      document.getElementById('spec-modal-price').textContent = price;
      document.getElementById('spec-modal-img').src = img;
      document.getElementById('spec-modal-desc').textContent = desc;
      document.getElementById('spec-modal-add').onclick = () => { addToCart(title); modal.close(); };
      modal.showModal();
    }
    function applyAllFilters() {
      const q = document.getElementById('search-input').value.toLowerCase().trim();
      let visible = 0;
      document.querySelectorAll('.tablet-card').forEach(card => {
        const bOk = activeBrand === 'all' || card.dataset.brand === activeBrand;
        const sOk = activeStorage === 'all' || card.dataset.storage === activeStorage;
        const qOk = q.length === 0 || card.dataset.name.toLowerCase().includes(q);
        const show = bOk && sOk && qOk;
        card.hidden = !show;
        if (show) visible++;
      });
      document.getElementById('model-count').textContent = 'Showing ' + visible + ' Products';
    }
    function filterTablets(brand, btn) {
      activeBrand = brand;
      document.querySelectorAll('.brand-btn').forEach(b => b.className = 'brand-btn flex items-center justify-between text-left font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface cursor-pointer');
      btn.className = 'brand-btn flex items-center justify-between text-left font-body text-body-md text-light-on-surface font-semibold cursor-pointer';
      applyAllFilters();
    }
    function filterStorage(storage, btn) {
      activeStorage = storage;
      document.querySelectorAll('.storage-chip').forEach(c => c.className = 'storage-chip px-3.5 py-1.5 rounded-full bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-container-high font-label text-label-sm cursor-pointer');
      btn.className = 'storage-chip px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm cursor-pointer';
      applyAllFilters();
    }
    function resetFilters() {
      activeBrand = 'all';
      activeStorage = 'all';
      document.getElementById('search-input').value = '';
      applyAllFilters();
    }
    document.getElementById('search-input').addEventListener('input', applyAllFilters);
    const dict = {
      en: { promo_text: 'Same-day delivery in Phnom Penh & 1-year official warranty.', promo_cta: 'Shop Now', nav_home: 'Home', nav_phones: 'Phones', nav_tablets: 'Tablets', nav_contact: 'Contact', filters_title: 'Filters', apply_filter: 'Reset Filters', tablets_title: 'Tablets & iPads', btn_add: 'Add to Cart', newsletter_title: 'STAY UP TO DATE ABOUT OUR LATEST OFFERS', newsletter_btn: 'Subscribe to Newsletter', footer_desc: 'Quality phones, tablets, and accessories in Phnom Penh, Cambodia.' },
      kh: { promo_text: 'ដឹកជញ្ជូនរហ័សនៅភ្នំពេញ និងធានាផ្លូវការ ១ ឆ្នាំ។', promo_cta: 'ទិញឥឡូវ', nav_home: 'ទំព័រដើម', nav_phones: 'ទូរស័ព្ទ', nav_tablets: 'ថេប្លេត', nav_contact: 'ទំនាក់ទំនង', filters_title: 'តម្រង', apply_filter: 'កំណត់ឡើងវិញ', tablets_title: 'ថេប្លេត និង iPad', btn_add: 'បន្ថែមទៅកន្ត្រក', newsletter_title: 'ទទួលបានព័ត៌មានប្រូម៉ូសិនថ្មីៗ', newsletter_btn: 'ចុះឈ្មោះទទួលព័ត៌មាន', footer_desc: 'ហាងលក់ទូរស័ព្ទ ថេប្លេត និងគ្រឿងបន្លាស់គុណភាពខ្ពស់នៅភ្នំពេញ។' }
    };
    function setLanguage(lang) {
      document.body.classList.toggle('kh-mode', lang === 'kh');
      document.getElementById('lang-en').className = lang === 'en' ? 'px-2.5 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm cursor-pointer' : 'px-2.5 py-1 rounded-full text-light-on-surface-variant font-label text-label-sm cursor-pointer';
      document.getElementById('lang-kh').className = lang === 'kh' ? 'px-2.5 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm cursor-pointer' : 'px-2.5 py-1 rounded-full text-light-on-surface-variant font-label text-label-sm cursor-pointer';
      document.querySelectorAll('[data-i18n]').forEach(el => {
        if (dict[lang][el.dataset.i18n]) el.textContent = dict[lang][el.dataset.i18n];
      });
    }
