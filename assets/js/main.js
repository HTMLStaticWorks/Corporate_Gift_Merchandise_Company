/**
 * GiftHub - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // Navbar Scroll Effect
  // ==========================================================================
  const header = document.querySelector('.header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ==========================================================================
  // Mobile Drawer Toggle
  // ==========================================================================
  const hamburger = document.querySelector('.hamburger');
  const drawer = document.querySelector('.nav-drawer');
  const closeBtn = document.querySelector('.drawer-close');
  const overlay = document.querySelector('.drawer-overlay');

  function toggleDrawer() {
    drawer.classList.toggle('open');
    overlay.classList.toggle('open');
  }

  if (hamburger && drawer && closeBtn && overlay) {
    hamburger.addEventListener('click', toggleDrawer);
    closeBtn.addEventListener('click', toggleDrawer);
    overlay.addEventListener('click', toggleDrawer);
  }

  // ==========================================================================
  // Theme Toggle (Dark / Light)
  // ==========================================================================
  const themeToggles = document.querySelectorAll('.theme-toggle');
  
  // Check local storage or system preference
  const currentTheme = localStorage.getItem('theme') || 
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  
  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    updateThemeIcons('dark');
  }

  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const newTheme = isDark ? 'light' : 'dark';
      
      if (newTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      
      localStorage.setItem('theme', newTheme);
      updateThemeIcons(newTheme);
    });
  });

  function updateThemeIcons(theme) {
    // Swaps Phosphor icon classes
    themeToggles.forEach(toggle => {
      const icon = toggle.querySelector('i');
      if (icon) {
        if (theme === 'dark') {
          icon.className = 'ph ph-sun';
        } else {
          icon.className = 'ph ph-moon';
        }
      }
    });
  }

  // ==========================================================================
  // RTL Toggle
  // ==========================================================================
  const rtlToggles = document.querySelectorAll('.rtl-toggle');
  // Direction persists across pages, so switching on login carries into register/dashboard
  let isRTL = localStorage.getItem('dir') === 'rtl';
  document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');

  rtlToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      isRTL = !isRTL;
      document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
      localStorage.setItem('dir', isRTL ? 'rtl' : 'ltr');
    });
  });

  // ==========================================================================
  // Password Reveal Toggles
  // ==========================================================================
  document.querySelectorAll('.password-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const input = toggle.parentElement.querySelector('input');
      if (!input) return;

      const reveal = input.type === 'password';
      input.type = reveal ? 'text' : 'password';
      toggle.querySelector('i').className = reveal ? 'ph ph-eye-slash' : 'ph ph-eye';
      toggle.setAttribute('aria-label', reveal ? 'Hide password' : 'Show password');
    });
  });

  // ==========================================================================
  // Form Validation (Generic)
  // ==========================================================================
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      let isValid = true;
      const requiredFields = form.querySelectorAll('[required]');
      
      requiredFields.forEach(field => {
        const isEmpty = !field.value.trim();
        const isUnchecked = field.type === 'checkbox' && !field.checked;
        // Honour native constraints too, so email/url/number formats are checked
        const failsConstraint = typeof field.checkValidity === 'function' && !field.checkValidity();

        if (isEmpty || isUnchecked || failsConstraint) {
          isValid = false;
          field.classList.add('form-error');
        } else {
          field.classList.remove('form-error');
        }
      });

      // Password Match Validation
      const password = form.querySelector('input[name="password"]');
      const confirmPassword = form.querySelector('input[name="confirm_password"]');
      
      if (password && confirmPassword && password.value !== confirmPassword.value) {
        isValid = false;
        confirmPassword.classList.add('form-error');
        // The message sits after the field wrapper when the input has a reveal button
        const group = confirmPassword.closest('.form-group') || form;
        const errMsg = group.querySelector('.error-message');
        if (errMsg) {
          errMsg.textContent = 'Passwords do not match';
        }
      }

      if (!isValid) {
        e.preventDefault(); // Prevent submit if invalid
      }
    });

    // Clear error on input
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        input.classList.remove('form-error');
      });
    });
  });

  // ==========================================================================
  // Scroll Animations (Intersection Observer)
  // ==========================================================================
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.visibility = 'visible';
        entry.target.classList.add('fade-in-up');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.animate-on-scroll').forEach((el) => {
    el.style.visibility = 'hidden';
    observer.observe(el);
  });

  // ==========================================================================
  // Helper: single-select chip groups
  // ==========================================================================
  function initChipGroup(root, onChange) {
    const chips = root.querySelectorAll('.chip');
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => {
          c.classList.remove('active');
          c.setAttribute('aria-pressed', 'false');
        });
        chip.classList.add('active');
        chip.setAttribute('aria-pressed', 'true');
        onChange(chip);
      });
    });
  }

  function activeChip(root) {
    return root.querySelector('.chip.active') || root.querySelector('.chip');
  }

  // ==========================================================================
  // Interactive 1: Bulk Quote Estimator (index.html)
  // ==========================================================================
  const estimator = document.querySelector('[data-estimator]');
  if (estimator) {
    const productGroup = estimator.querySelector('[data-group="product"]');
    const brandingGroup = estimator.querySelector('[data-group="branding"]');
    const slider = estimator.querySelector('[data-qty]');
    const qtyOut = estimator.querySelector('[data-qty-out]');
    const unitOut = estimator.querySelector('[data-unit-out]');
    const brandingOut = estimator.querySelector('[data-branding-out]');
    const setupOut = estimator.querySelector('[data-setup-out]');
    const totalOut = estimator.querySelector('[data-total-out]');
    const tierOut = estimator.querySelector('[data-tier-out]');
    const savingsOut = estimator.querySelector('[data-savings-out]');

    const money = (n) => '$' + Math.round(n).toLocaleString('en-US');

    // Volume discount tiers: [minimum quantity, discount rate]
    const tiers = [[1000, 0.22], [500, 0.16], [250, 0.11], [100, 0.06], [0, 0]];

    function tierFor(qty) {
      return tiers.find(([min]) => qty >= min)[1];
    }

    function render() {
      const product = activeChip(productGroup);
      const branding = activeChip(brandingGroup);
      const qty = parseInt(slider.value, 10);

      const base = parseFloat(product.dataset.price);
      const brandCost = parseFloat(branding.dataset.price);
      const setup = parseFloat(branding.dataset.setup);

      const discount = tierFor(qty);
      const listUnit = base + brandCost;
      const unit = listUnit * (1 - discount);
      const total = unit * qty + setup;
      const saved = (listUnit - unit) * qty;

      slider.style.setProperty('--fill', ((qty - slider.min) / (slider.max - slider.min)) * 100 + '%');

      qtyOut.textContent = qty.toLocaleString('en-US') + ' units';
      unitOut.textContent = money(unit) + ' / unit';
      brandingOut.textContent = branding.dataset.label;
      setupOut.textContent = setup ? money(setup) : 'Waived';
      totalOut.textContent = money(total);
      tierOut.textContent = discount ? Math.round(discount * 100) + '% volume tier' : 'Standard pricing';
      savingsOut.textContent = saved > 0 ? 'You save ' + money(saved) + ' at this volume' : 'Order 100+ to unlock volume pricing';
    }

    initChipGroup(productGroup, render);
    initChipGroup(brandingGroup, render);
    slider.addEventListener('input', render);
    render();
  }

  // ==========================================================================
  // Interactive 2: Testimonial Carousel (home2.html)
  // ==========================================================================
  const carousel = document.querySelector('[data-carousel]');
  if (carousel) {
    const track = carousel.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const dotsWrap = carousel.querySelector('.carousel-dots');
    const prev = carousel.querySelector('[data-carousel-prev]');
    const next = carousel.querySelector('[data-carousel-next]');
    let index = 0;
    let timer = null;

    const dots = slides.map((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
      dot.addEventListener('click', () => { goTo(i); restart(); });
      dotsWrap.appendChild(dot);
      return dot;
    });

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      const rtl = document.documentElement.getAttribute('dir') === 'rtl';
      track.style.transform = 'translateX(' + (rtl ? index * 100 : index * -100) + '%)';
      dots.forEach((d, di) => d.classList.toggle('active', di === index));
      slides.forEach((s, si) => s.setAttribute('aria-hidden', si !== index));
    }

    function restart() {
      clearInterval(timer);
      timer = setInterval(() => goTo(index + 1), 7000);
    }

    prev.addEventListener('click', () => { goTo(index - 1); restart(); });
    next.addEventListener('click', () => { goTo(index + 1); restart(); });
    carousel.addEventListener('mouseenter', () => clearInterval(timer));
    carousel.addEventListener('mouseleave', restart);

    // Keyboard support
    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { goTo(index + 1); restart(); }
      if (e.key === 'ArrowLeft') { goTo(index - 1); restart(); }
    });

    goTo(0);
    restart();
  }

  // ==========================================================================
  // Interactive 3: Live Branding Configurator (customization.html)
  // ==========================================================================
  const configurator = document.querySelector('[data-configurator]');
  if (configurator) {
    const productGroup = configurator.querySelector('[data-group="item"]');
    const finishGroup = configurator.querySelector('[data-group="finish"]');
    const positionGroup = configurator.querySelector('[data-group="position"]');
    const stageImg = configurator.querySelector('[data-stage-img]');
    const mark = configurator.querySelector('.config-mark');
    const itemOut = configurator.querySelector('[data-item-out]');
    const finishOut = configurator.querySelector('[data-finish-out]');
    const moqOut = configurator.querySelector('[data-moq-out]');

    function render() {
      const item = activeChip(productGroup);
      const finish = activeChip(finishGroup);
      const position = activeChip(positionGroup);

      stageImg.src = item.dataset.img;
      stageImg.alt = item.dataset.label + ' with custom branding preview';
      mark.dataset.finish = finish.dataset.finish;
      mark.dataset.position = position.dataset.position;

      itemOut.textContent = item.dataset.label;
      finishOut.textContent = finish.dataset.label;
      moqOut.textContent = item.dataset.moq;
    }

    initChipGroup(productGroup, render);
    initChipGroup(finishGroup, render);
    initChipGroup(positionGroup, render);
    render();
  }

  // ==========================================================================
  // Stats Counting Animation
  // ==========================================================================
  const counters = document.querySelectorAll('.hero-meta-value');
  
  counters.forEach(counter => {
    const target = parseFloat(counter.getAttribute('data-target'));
    const suffix = counter.getAttribute('data-suffix') || '';
    const hasDecimal = counter.getAttribute('data-decimal') === 'true';
    const duration = 2000; // 2 seconds
    let startTime = null;

    function animate(currentTime) {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      let value = progress * target;
      if (hasDecimal) {
        counter.textContent = value.toFixed(1) + suffix;
      } else {
        counter.textContent = Math.floor(value) + suffix;
      }
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        if (hasDecimal) {
          counter.textContent = target.toFixed(1) + suffix;
        } else {
          counter.textContent = target + suffix;
        }
      }
    }
    
    // Trigger animation
    requestAnimationFrame(animate);
  });

  // ==========================================================================
  // Back to Top Button
  // ==========================================================================
  const backToTopBtn = document.createElement('button');
  backToTopBtn.id = 'back-to-top';
  backToTopBtn.className = 'back-to-top-btn';
  backToTopBtn.setAttribute('aria-label', 'Back to Top');
  backToTopBtn.innerHTML = '<i class="ph ph-arrow-up"></i>';
  document.body.appendChild(backToTopBtn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});
