document.addEventListener('DOMContentLoaded', () => {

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

    // Add custom styled popup
    marker.bindPopup(`
      <div style="font-family: 'Plus Jakarta Sans', sans-serif; text-align: center; padding: 5px;">
        <h4 style="font-family: 'Marcellus', serif; color: #1E3F20; margin: 0 0 4px 0; font-size: 1.15rem;">Dar Zitoun</h4>
        <p style="margin: 0; color: #666; font-size: 0.85rem;">42 Rue Didouche Mourad, Algiers</p>
        <a href="https://maps.google.com/?q=36.7648,3.0526" target="_blank" style="display: inline-block; margin-top: 8px; color: #C85A32; text-decoration: none; font-weight: 600; font-size: 0.8rem;">Open in Google Maps</a>
      </div>
    `).openPopup();
  }

});
