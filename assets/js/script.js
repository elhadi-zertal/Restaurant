document.addEventListener('DOMContentLoaded', () => {

  // --- Translation Dictionary ---
  const translations = {
    en: {
      nav_home: "Home",
      nav_story: "Our Story",
      nav_menu: "Menu",
      nav_gallery: "Gallery",
      nav_contact: "Find Us",
      hero_welcome: "Welcome to Dar Zitoun",
      hero_title: "Dar Zitoun",
      hero_tagline: "Authentic Algerian Flavors in the Heart of Algiers",
      hero_cta: "See Our Menu",
      about_tag: "Since 2012",
      about_title: "The House of Olive",
      about_p1: "Named after the timeless olive tree, <strong>Dar Zitoun</strong> stands as a tribute to the rich culinary heritage of Algeria. Located in the bustling heart of Algiers on Rue Didouche Mourad, our restaurant blends age-old recipes with contemporary culinary artistry.",
      about_p2: "Every dish we serve is a story of tradition, crafted with hand-pressed olive oil from the Kabylie mountains, aromatic spices from the gates of the Sahara, and fresh produce sourced daily. Under the shade of hospitality, we invite you to gather, share, and savor the true soul of Algerian gastronomy.",
      menu_tag: "Culinary Delights",
      menu_title: "Our Menu",
      menu_decor_subtitle: "قائمة الطعام",
      menu_tab_starters: "Starters",
      menu_tab_mains: "Main Dishes",
      menu_tab_desserts: "Desserts",
      menu_item_bourek: "Bourek Annabi",
      menu_item_bourek_desc: "Crispy brick pastry filled with spiced minced beef, mashed potatoes, fresh herbs, and a soft-runny egg yolk.",
      menu_item_shorba: "Shorba Frik",
      menu_item_shorba_desc: "A rich, slow-simmered traditional soup of cracked green wheat, tender lamb, chickpeas, and fresh coriander.",
      menu_item_hmiss: "Hmiss & Kesra",
      menu_item_hmiss_desc: "Flame-roasted sweet peppers and tomatoes mashed with garlic and cold-pressed olive oil, served with warm traditional flatbread.",
      menu_item_couscous: "Couscous Royal",
      menu_item_couscous_desc: "Steamed, hand-rolled semolina topped with tender lamb shank, slow-cooked chicken, merguez, and seasonal vegetables in a rich broth.",
      menu_item_tajine: "Tajine Zitoun",
      menu_item_tajine_desc: "Succulent chicken slow-cooked with green olives, fresh mushrooms, and baby carrots in a delicate lemon and saffron sauce.",
      menu_item_rechta: "Rechta Algéroise",
      menu_item_rechta_desc: "Silky, hand-stretched noodles topped with chicken, turnips, and chickpeas, simmered in a light cinnamon-infused white sauce.",
      menu_item_baklawa: "Baklawa",
      menu_item_baklawa_desc: "Delicate layers of crispy filo pastry filled with roasted almonds and walnuts, sweetened with pure honey and orange blossom water.",
      menu_item_qalb: "Qalb el Louz",
      menu_item_qalb_desc: "Classic Algiers semolina cake, rich with ground almonds, deeply soaked in honey syrup and scented with orange blossom.",
      menu_item_tamina: "Tamina",
      menu_item_tamina_desc: "Traditional toasted semolina sweet made with honey and butter, decorated with a dusting of cinnamon and toasted almonds.",
      gallery_tag: "Visual Feasts",
      gallery_title: "Our Gallery",
      gallery_decor_subtitle: "المعرض",
      gallery_img1: "Annabian Bourek",
      gallery_img2: "Traditional Shorba Frik",
      gallery_img3: "Tajine Zitoun",
      gallery_img4: "Couscous Royal",
      gallery_img5: "Algerian Baklawa",
      gallery_img6: "Algerian Mint Tea",
      contact_tag: "Reserve & Visit",
      contact_title: "Gather at Dar Zitoun",
      contact_address_title: "Our Address",
      contact_address: "42 Rue Didouche Mourad,<br>Algiers 16000, Algeria",
      contact_phone_title: "Phone Number",
      contact_hours_title: "Opening Hours",
      contact_hours: "Saturday – Thursday: 12:00 PM – 11:00 PM<br>Friday: 4:00 PM – 11:00 PM",
      contact_whatsapp_btn: "WhatsApp Order & Booking",
      contact_whatsapp_href: "https://wa.me/21300000000?text=Hello%20Dar%20Zitoun,%20I'd%20like%20to%20place%20an%20order/reserve%20a%20table.",
      footer_tagline: "Authentic Algerian Flavors in the Heart of Algiers",
      footer_links_title: "Quick Links",
      footer_social_title: "Connect With Us",
      footer_copyright: "&copy; 2026 Dar Zitoun. All Rights Reserved. Crafted with passion.",
      footer_credit: "Authentic Algerian Gastronomy"
    },
    ar: {
      nav_home: "الرئيسية",
      nav_story: "قصتنا",
      nav_menu: "القائمة",
      nav_gallery: "المعرض",
      nav_contact: "موقعنا",
      hero_welcome: "مرحباً بكم في دار الزيتون",
      hero_title: "دار الزيتون",
      hero_tagline: "نكهات جزائرية أصيلة في قلب الجزائر العاصمة",
      hero_cta: "عرض قائمة الطعام",
      about_tag: "منذ عام 2012",
      about_title: "بيت الزيتون",
      about_p1: "سميت <strong>دار الزيتون</strong> تيمناً بشجرة الزيتون المباركة، وهي بمثابة تحية للتراث الطهي الغني للجزائر. يقع مطعمنا في قلب الجزائر العاصمة النابض بالحياة في شارع ديدوش مراد، ويمزج بين الوصفات القديمة وفن الطهي المعاصر.",
      about_p2: "كل طبق نقدمه هو قصة تقليد، محضر بزيت زيتون معصور يدوياً من جبال جرجرة بمنطقة القبائل، وتوابل عطرية من أبواب الصحراء، وخضار طازجة تصلنا يومياً. تحت ظلال الضيافة، ندعوكم للاجتماع والمشاركة وتذوق الروح الحقيقية لفن الطهي الجزائري.",
      menu_tag: "روائع الطهي",
      menu_title: "قائمة الطعام",
      menu_decor_subtitle: "Our Menu",
      menu_tab_starters: "المقبلات",
      menu_tab_mains: "الأطباق الرئيسية",
      menu_tab_desserts: "الحلويات",
      menu_item_bourek: "بوراك عنابي",
      menu_item_bourek_desc: "ديول مقرمش محشو باللحم المفروم المتبل، البطاطا المهروسة، الأعشاب الطازجة، وصفار بيض سائل.",
      menu_item_shorba: "شوربة فريك",
      menu_item_shorba_desc: "حساء تقليدي غني مطبوخ ببطء من الفريك الأخضر، لحم الضأن الطري، الحمص، والكزبرة الطازجة.",
      menu_item_hmiss: "حميس وكسرة",
      menu_item_hmiss_desc: "فلفل حلو وحار مشوي على اللهب مهروس مع الثوم وزيت الزيتون البكر، يقدم مع خبز الكسرة التقليدي الدافئ.",
      menu_item_couscous: "كسكسي رويال",
      menu_item_couscous_desc: "كسكسي محضر يدوياً ومطهو على البخار، يعلوه كتف لحم ضأن طري، دجاج مطهو ببطء، مرقاز، وخضار موسمية في مرق لذيذ.",
      menu_item_tajine: "طاجين زيتون",
      menu_item_tajine_desc: "دجاج طري مطهو ببطء مع الزيتون الأخضر، الفطر الطازج، والجزر الصغير في صلصة الليمون والزعفران الدقيقة.",
      menu_item_rechta: "رشتة عاصمية",
      menu_item_rechta_desc: "رشتة عاصمية تقليدية مغطاة بالدجاج الطري، اللفت، والحمص، مطهوة في مرق أبيض خفيف معطر بالقرفة.",
      menu_item_baklawa: "بقلاوة جزائرية",
      menu_item_baklawa_desc: "طبقات رقيقة من عجينة الفيلو المقرمشة محشوة باللوز والجوز المحمص، محلاة بالعسل الصافي وماء زهر البرتقال.",
      menu_item_qalb: "قلب اللوز",
      menu_item_qalb_desc: "حلوى قلب اللوز العاصمية التقليدية بالسميد واللوز، مشبعة بشراب العسل المعطر بماء زهر البرتقال.",
      menu_item_tamina: "طمينة تقليدية",
      menu_item_tamina_desc: "حلوى الطمينة التقليدية المصنوعة من السميد المحمص، العسل الصافي، والزبدة الذائبة، ومزينة بالقرفة واللوز المحمص.",
      gallery_tag: "ولائم بصرية",
      gallery_title: "المعرض",
      gallery_decor_subtitle: "Our Gallery",
      gallery_img1: "بوراك عنابي",
      gallery_img2: "شوربة فريك تقليدية",
      gallery_img3: "طاجين زيتون",
      gallery_img4: "كسكسي رويال",
      gallery_img5: "بقلاوة جزائرية",
      gallery_img6: "شاي بالنعناع جزائري",
      contact_tag: "احجز وتفضل بزيارتنا",
      contact_title: "اجتمعوا في دار الزيتون",
      contact_address_title: "عنواننا",
      contact_address: "42 شارع ديدوش مراد،<br>الجزائر العاصمة 16000، الجزائر",
      contact_phone_title: "رقم الهاتف",
      contact_hours_title: "أوقات العمل",
      contact_hours: "السبت – الخميس: 12:00 ظهراً – 11:00 مساءً<br>الجمعة: 4:00 عصراً – 11:00 مساءً",
      contact_whatsapp_btn: "الطلب والحجز عبر واتساب",
      contact_whatsapp_href: "https://wa.me/21300000000?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D8%AF%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B2%D9%8A%D8%AA%D9%85%D9%86%D8%8C%20%D8%A3%D9%88%D8%AF%20%D8%AA%D9%82%D8%AF%D9%8A%D9%85%20%D8%B7%D9%84%D8%A8%2F%D8%AD%D8%AC%D8%B2%20%D8%B7%D8%A7%D9%88%D9%84%D8%A9.",
      footer_tagline: "نكهات جزائرية أصيلة في قلب الجزائر العاصمة",
      footer_links_title: "روابط سريعة",
      footer_social_title: "تواصل معنا",
      footer_copyright: "&copy; 2026 دار الزيتون. جميع الحقوق محفوظة. صنع بكل حب.",
      footer_credit: "فن الطهي الجزائري الأصيل"
    }
  };

  let currentMapMarker = null;

  // --- Sticky Navigation Bar ---
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  // Run once on load to handle pre-scrolled states
  handleScroll();


  // --- Mobile Hamburger Menu ---
  const hamburger = document.getElementById('hamburger-menu');
  const navLinks = document.getElementById('nav-links');
  const navLinkItems = document.querySelectorAll('.nav-link');

  const toggleMenu = () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  };

  const closeMenu = () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  };

  hamburger.addEventListener('click', toggleMenu);

  // Close menu when clicking a link
  navLinkItems.forEach(item => {
    item.addEventListener('click', () => {
      closeMenu();
    });
  });

  // Close menu when clicking outside the navbar
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && navLinks.classList.contains('active')) {
      closeMenu();
    }
  });


  // --- Active Link Highlighter on Scroll ---
  const sections = document.querySelectorAll('section, header');
  const navItems = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      // Offset matches header height + padding
      if (window.scrollY >= (sectionTop - 120)) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${current}`) {
        item.classList.add('active');
      }
    });
  });


  // --- Menu Tab Switcher ---
  const tabButtons = document.querySelectorAll('.menu-tab-btn');
  const menuGrids = document.querySelectorAll('.menu-grid');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const target = button.getAttribute('data-target');

      // Update active button
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Update active grid with a smooth fade
      menuGrids.forEach(grid => {
        grid.style.display = 'none';
        grid.classList.remove('active');
      });

      const activeGrid = document.getElementById(`${target}-grid`);
      if (activeGrid) {
        activeGrid.style.display = 'grid';
        // Force reflow
        activeGrid.offsetHeight;
        activeGrid.classList.add('active');
      }
    });
  });


  // --- Scroll-Triggered Reveal Animations ---
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12, // triggers when 12% of the element is visible
    rootMargin: '0px 0px -50px 0px' // offset to trigger slightly before screen edge
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });


  // --- Leaflet Interactive Map Initialization ---
  const mapElement = document.getElementById('map');
  if (mapElement) {
    // Latitude and Longitude for Rue Didouche Mourad, Algiers
    const algiersCoords = [36.7648, 3.0526];
    
    // Initialize map
    const map = L.map('map', {
      center: algiersCoords,
      zoom: 16,
      scrollWheelZoom: false, // Prevents scroll hijacking
      zoomControl: true
    });

    // Add Voyager themed modern map tiles from CartoDB
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a> contributors &copy; <a href=\"https://carto.com/attributions\">CARTO</a>',
      maxZoom: 20
    }).addTo(map);

    // Custom Golden-bordered Olive Circle Icon for Map
    const customIcon = L.divIcon({
      className: 'custom-map-marker',
      html: `<div style="
        background-color: #1E3F20; 
        border: 2px solid #D4AF37; 
        width: 40px; 
        height: 40px; 
        border-radius: 50%; 
        display: flex; 
        align-items: center; 
        justify-content: center;
        box-shadow: 0 4px 10px rgba(0,0,0,0.3);
      ">
        <svg viewBox="0 0 100 100" width="20" height="20">
          <path d="M50 20 C40 35, 45 45, 50 65 C55 45, 60 35, 50 20 Z" fill="#D4AF37" />
        </svg>
      </div>`,
      iconSize: [40, 40],
      iconAnchor: [20, 20],
      popupAnchor: [0, -20]
    });

    // Add marker
    const marker = L.marker(algiersCoords, { icon: customIcon }).addTo(map);
    currentMapMarker = marker;

    // Create empty popup container to set dynamically
    marker.bindPopup('', { minWidth: 200 });
  }


  // --- Dynamic Language Translation Logic ---
  const setLanguage = (lang) => {
    // Translate HTML texts
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        // Use innerHTML for paragraphs or descriptions with formatting/bold tags, textContent otherwise
        if (key.startsWith('about_p') || key.includes('desc') || key === 'contact_address' || key === 'contact_hours' || key === 'footer_copyright') {
          element.innerHTML = translations[lang][key];
        } else {
          element.textContent = translations[lang][key];
        }
      }
    });

    // Translate links/attributes (e.g., WhatsApp message parameters)
    document.querySelectorAll('[data-i18n-href]').forEach(element => {
      const key = element.getAttribute('data-i18n-href');
      if (translations[lang] && translations[lang][key]) {
        element.setAttribute('href', translations[lang][key]);
      }
    });

    // Update document language tag and direction for RTL/LTR support
    const isArabic = lang === 'ar';
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;

    // Toggle button display text
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.textContent = isArabic ? 'English' : 'عربي';
      langBtn.setAttribute('aria-label', isArabic ? 'Switch to English' : 'تغيير اللغة إلى العربية');
    }

    // Update Leaflet Map Marker popup in the correct language
    if (currentMapMarker) {
      const popupContent = isArabic
        ? `
          <div style="font-family: 'Amiri', serif; text-align: center; padding: 5px; direction: rtl;">
            <h4 style="color: #1E3F20; margin: 0 0 4px 0; font-size: 1.25rem; font-weight: 700;">دار الزيتون</h4>
            <p style="margin: 0; color: #666; font-size: 0.95rem;">42 شارع ديدوش مراد، الجزائر العاصمة</p>
            <a href="https://maps.google.com/?q=36.7648,3.0526" target="_blank" style="display: inline-block; margin-top: 8px; color: #C85A32; text-decoration: none; font-weight: 600; font-size: 0.85rem;">افتح في خرائط جوجل</a>
          </div>
        `
        : `
          <div style="font-family: 'Plus Jakarta Sans', sans-serif; text-align: center; padding: 5px; direction: ltr;">
            <h4 style="font-family: 'Marcellus', serif; color: #1E3F20; margin: 0 0 4px 0; font-size: 1.15rem;">Dar Zitoun</h4>
            <p style="margin: 0; color: #666; font-size: 0.85rem;">42 Rue Didouche Mourad, Algiers</p>
            <a href="https://maps.google.com/?q=36.7648,3.0526" target="_blank" style="display: inline-block; margin-top: 8px; color: #C85A32; text-decoration: none; font-weight: 600; font-size: 0.8rem;">Open in Google Maps</a>
          </div>
        `;
      currentMapMarker.setPopupContent(popupContent);
      
      // Refresh popup content if it's currently open
      if (currentMapMarker.isPopupOpen()) {
        currentMapMarker.closePopup().openPopup();
      }
    }
  };

  // --- Setup Language Toggle Listener ---
  const langToggleBtn = document.getElementById('lang-toggle');
  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      const currentLang = document.documentElement.lang || 'en';
      const nextLang = currentLang === 'en' ? 'ar' : 'en';
      setLanguage(nextLang);
      localStorage.setItem('preferredLang', nextLang);
    });
  }

  // --- Load Preferred Language ---
  const savedLang = localStorage.getItem('preferredLang') || 'en';
  setLanguage(savedLang);

});
