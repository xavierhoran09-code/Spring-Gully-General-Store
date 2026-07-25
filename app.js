// Spring Gully General Store - Application Logic

document.addEventListener('DOMContentLoaded', () => {
  // --- Navigation & Routing ---
  const views = document.querySelectorAll('.page-view');
  const navLinks = document.querySelectorAll('.nav-link');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const header = document.querySelector('header');

  function handleRoute() {
    let hash = window.location.hash || '#home';
    
    // Close mobile menu on navigate
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');

    // Deactivate all views and links
    views.forEach(view => view.classList.remove('active'));
    navLinks.forEach(link => link.classList.remove('active'));

    // Find active view
    const targetView = document.querySelector(hash);
    if (targetView) {
      targetView.classList.add('active');
      
      // Highlight matching navigation link
      const matchingLink = document.querySelector(`.nav-link[href="${hash}"]`);
      if (matchingLink) {
        matchingLink.classList.add('active');
      }
      
      // Scroll to top
      window.scrollTo(0, 0);
    } else {
      // Fallback
      document.querySelector('#home').classList.add('active');
      document.querySelector('.nav-link[href="#home"]').classList.add('active');
    }
  }

  // Listen for routing changes
  window.addEventListener('hashchange', handleRoute);
  // Run on initial load
  handleRoute();

  // Scroll effect on Header
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Hamburger Toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // Close mobile menu if clicked outside
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      hamburger.classList.remove('open');
      navMenu.classList.remove('open');
    }
  });


  // --- Menu Filter System ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const menuCategories = document.querySelectorAll('.menu-category-section');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from buttons
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      // Show/Hide categories
      menuCategories.forEach(category => {
        if (filterValue === 'all' || category.id === `cat-${filterValue}`) {
          category.style.display = 'block';
        } else {
          category.style.display = 'none';
        }
      });
    });
  });


  // --- Gallery Lightbox Modal ---
  const galleryItems = document.querySelectorAll('.gallery-item');
  const modal = document.querySelector('.modal');
  const modalImg = document.querySelector('.modal-content');
  const modalClose = document.querySelector('.modal-close');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img) {
        modalImg.src = img.src;
        modalImg.alt = img.alt;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Disable scroll
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = ''; // Re-enable scroll
  }

  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
      closeModal();
    }
  });


  // --- Contact & Enquiry Form Handling ---
  const contactForm = document.getElementById('enquiry-form');
  const submitAlert = document.getElementById('submit-alert');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Get values
      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const subject = document.getElementById('form-subject').value;
      const message = document.getElementById('form-message').value;

      if (name && email && message) {
        // Simulate successful API send
        submitAlert.textContent = `Thank you, ${name}! Your enquiry has been received. We will get back to you shortly.`;
        submitAlert.className = 'submit-alert success';
        submitAlert.style.display = 'block';

        // Clear form
        contactForm.reset();

        // Scroll response into view
        submitAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Auto hide success alert after 8 seconds
        setTimeout(() => {
          submitAlert.style.display = 'none';
        }, 8000);
      }
    });
  }
});
