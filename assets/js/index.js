const cart = [];
    function addToCart(name, priceStr) {
      const price = parseInt(String(priceStr).replace(/[^0-9]/g, ''), 10) || 0;
      cart.push({ name, price });
      document.getElementById('cart-count').textContent = cart.length;
      showToast('Added ' + name + ' to cart');
    }
    function openCartModal() {
      const list = document.getElementById('cart-items-list');
      if (cart.length === 0) {
        list.innerHTML = '<p class="font-body text-body-md text-light-on-surface-variant">Your cart is currently empty. Click any product to add it.</p>';
        document.getElementById('cart-total').textContent = '$0';
      } else {
        let total = 0;
        list.innerHTML = cart.map(item => {
          total += item.price;
          return '<div class="flex items-center justify-between py-2"><span class="font-title text-title-lg">' + item.name + '</span><span class="font-mono text-mono-price tabular-nums">$' + item.price + '</span></div>';
        }).join('');
        document.getElementById('cart-total').textContent = '$' + total.toLocaleString();
      }
      document.getElementById('cart-modal').showModal();
    }
    let toastTimer;
    function showToast(msg) {
      const t = document.getElementById('toast');
      document.getElementById('toast-msg').textContent = msg;
      t.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { t.hidden = true; }, 2400);
    }
    function openSpecs(title, brand, price, oldPrice, img, desc) {
      const modal = document.getElementById('spec-modal');
      document.getElementById('spec-modal-title').textContent = title;
      document.getElementById('spec-modal-brand').textContent = brand;
      document.getElementById('spec-modal-price').textContent = price;
      document.getElementById('spec-modal-old').textContent = oldPrice || '';
      document.getElementById('spec-modal-img').src = img;
      document.getElementById('spec-modal-desc').textContent = desc;
      document.getElementById('spec-modal-add').onclick = () => { addToCart(title, price); modal.close(); };
      modal.showModal();
    }
    document.getElementById('search-input').addEventListener('input', function (e) {
      const q = e.target.value.toLowerCase().trim();
      document.querySelectorAll('.product-card').forEach(card => {
        card.hidden = q.length > 0 && !card.dataset.name.toLowerCase().includes(q);
      });
    });
    const dict = {
      en: {
        promo_text: 'Same-day delivery in Phnom Penh & 1-year official warranty.', promo_cta: 'Shop Now',
        nav_home: 'Home', nav_phones: 'Phones', nav_tablets: 'Tablets', nav_contact: 'Contact',
        hero_title: 'FIND TECH THAT MATCHES YOUR LIFE',
        hero_desc: 'Browse through our curated collection of sealed-box smartphones, tablets, and studio accessories backed by official warranty in Phnom Penh.',
        hero_cta: 'Shop Now', stat_brands: 'Official Brands', stat_models: 'Flagship Models', stat_customers: 'Happy Customers',
        new_arrivals: 'NEW ARRIVALS', top_selling: 'TOP SELLING', view_all: 'View All',
        browse_cat: 'BROWSE BY DEVICE', cat_flagships: 'Flagships', cat_tablets: 'Tablets & iPads', cat_audio: 'Audio & Gaming', cat_accessories: 'Accessories',
        reviews_title: 'OUR HAPPY CUSTOMERS', newsletter_title: 'STAY UP TO DATE ABOUT OUR LATEST OFFERS', newsletter_btn: 'Subscribe to Newsletter',
        btn_add: 'Add to Cart', footer_desc: 'Quality phones, tablets, and accessories in Phnom Penh, Cambodia.'
      },
      kh: {
        promo_text: 'ដឹកជញ្ជូនរហ័សនៅភ្នំពេញ និងធានាផ្លូវការ ១ ឆ្នាំ។', promo_cta: 'ទិញឥឡូវ',
        nav_home: 'ទំព័រដើម', nav_phones: 'ទូរស័ព្ទ', nav_tablets: 'ថេប្លេត', nav_contact: 'ទំនាក់ទំនង',
        hero_title: 'ស្វែងរកបច្ចេកវិទ្យាដែលសាកសមនឹងអ្នក',
        hero_desc: 'ជ្រើសរើសស្មាតហ្វូន ថេប្លេត និងគ្រឿងបន្លាស់ប្រអប់ថ្មីសុទ្ធជាមួយការធានាផ្លូវការនៅភ្នំពេញ។',
        hero_cta: 'ទិញឥឡូវ', stat_brands: 'ម៉ាកផ្លូវការ', stat_models: 'ម៉ូដែលថ្មីៗ', stat_customers: 'អតិថិជនពេញចិត្ត',
        new_arrivals: 'ផលិតផលថ្មីៗ', top_selling: 'លក់ដាច់បំផុត', view_all: 'មើលទាំងអស់',
        browse_cat: 'ស្វែងរកតាមប្រភេទ', cat_flagships: 'ទូរស័ព្ទកំពូល', cat_tablets: 'ថេប្លេត & iPad', cat_audio: 'កាស និងហ្គេម', cat_accessories: 'គ្រឿងបន្លាស់',
        reviews_title: 'មតិអតិថិជន', newsletter_title: 'ទទួលបានព័ត៌មានប្រូម៉ូសិនថ្មីៗ', newsletter_btn: 'ចុះឈ្មោះទទួលព័ត៌មាន',
        btn_add: 'បន្ថែមទៅកន្ត្រក', footer_desc: 'ហាងលក់ទូរស័ព្ទ ថេប្លេត និងគ្រឿងបន្លាស់គុណភាពខ្ពស់នៅភ្នំពេញ។'
      }
    };
    function setLanguage(lang) {
      document.body.classList.toggle('kh-mode', lang === 'kh');
      document.getElementById('lang-en').className = lang === 'en' ? 'px-2.5 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm cursor-pointer' : 'px-2.5 py-1 rounded-full text-light-on-surface-variant font-label text-label-sm cursor-pointer';
      document.getElementById('lang-kh').className = lang === 'kh' ? 'px-2.5 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm cursor-pointer' : 'px-2.5 py-1 rounded-full text-light-on-surface-variant font-label text-label-sm cursor-pointer';
      document.querySelectorAll('[data-i18n]').forEach(el => {
        if (dict[lang][el.dataset.i18n]) el.textContent = dict[lang][el.dataset.i18n];
      });
    }
