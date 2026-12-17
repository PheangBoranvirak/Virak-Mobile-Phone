const dict = {
      en: {
        promo_text: 'Same-day delivery in Phnom Penh & 1-year official warranty.', promo_cta: 'Shop Now',
        nav_home: 'Home', nav_phones: 'Phones', nav_tablets: 'Tablets', nav_contact: 'Contact',
        contact_title: 'CONTACT & PROJECT CREDITS', contact_sub: 'Reach our Phnom Penh store directly or view the SETEC Institute Web Development 1 project details.',
        designer_badge: 'Project Designer', designer_bio: 'Year 1, Semester 2 student studying Web Development 1 (Group SX9) at SETEC Institute.',
        teacher_badge: 'Course Instructor', newsletter_title: 'STAY UP TO DATE ABOUT OUR LATEST OFFERS', newsletter_btn: 'Subscribe to Newsletter',
        footer_desc: 'Quality phones, tablets, and accessories in Phnom Penh, Cambodia.'
      },
      kh: {
        promo_text: 'ដឹកជញ្ជូនរហ័សនៅភ្នំពេញ និងធានាផ្លូវការ ១ ឆ្នាំ។', promo_cta: 'ទិញឥឡូវ',
        nav_home: 'ទំព័រដើម', nav_phones: 'ទូរស័ព្ទ', nav_tablets: 'ថេប្លេត', nav_contact: 'ទំនាក់ទំនង',
        contact_title: 'ទំនាក់ទំនង និងព័ត៌មានគម្រោង', contact_sub: 'ទាក់ទងមកកាន់ហាង AGA Mobile Shop នៅភ្នំពេញ ឬមើលព័ត៌មានសិក្សានៅវិទ្យាស្ថាន SETEC។',
        designer_badge: 'អ្នករចនាគេហទំព័រ', designer_bio: 'និស្សិតឆ្នាំទី១ ឆមាសទី២ មុខវិជ្ជា Web Development 1 (ក្រុម SX9) នៅវិទ្យាស្ថាន SETEC។',
        teacher_badge: 'គ្រូបង្រៀន', newsletter_title: 'ទទួលបានព័ត៌មានប្រូម៉ូសិនថ្មីៗ', newsletter_btn: 'ចុះឈ្មោះទទួលព័ត៌មាន',
        footer_desc: 'ហាងលក់ទូរស័ព្ទ ថេប្លេត និងគ្រឿងបន្លាស់គុណភាពខ្ពស់នៅភ្នំពេញ។'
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
