/* ==========================================================================
   TinyTasks — Website JavaScript
   Navigation, Scroll Animations, Demo Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ─────── DOM References ───────
  const navbar      = document.getElementById('navbar');
  const navLinks    = document.getElementById('navLinks');
  const menuToggle  = document.getElementById('menuToggle');
  const navOverlay  = document.getElementById('navOverlay');
  const contactForm = document.getElementById('contactForm');

  // ─────── Sticky Navbar on Scroll ───────
  const handleNavScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', handleNavScroll);
  handleNavScroll(); // run once on load

  // ─────── Active Nav Link Highlight ───────
  const sections = document.querySelectorAll('.page-section');
  const allNavLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');

  const highlightActiveLink = () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    allNavLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', highlightActiveLink);

  // ─────── Mobile Menu Toggle ───────
  const toggleMobileMenu = () => {
    navLinks.classList.toggle('open');
    menuToggle.classList.toggle('active');
    navOverlay.classList.toggle('show');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  };

  menuToggle.addEventListener('click', toggleMobileMenu);
  navOverlay.addEventListener('click', toggleMobileMenu);

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });

  // ─────── Scroll Reveal Animations ───────
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ─────── AI Particles (Background Effect for AI Section) ───────
  const particlesContainer = document.getElementById('aiParticles');
  if (particlesContainer) {
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.className = 'ai-particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top  = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 4 + 's';
      particle.style.animationDuration = (3 + Math.random() * 3) + 's';
      // Randomise particle color
      const colors = [
        'rgba(124,92,252,.4)',
        'rgba(52,211,153,.4)',
        'rgba(96,165,250,.4)',
        'rgba(255,107,138,.3)'
      ];
      particle.style.background = colors[Math.floor(Math.random() * colors.length)];
      particlesContainer.appendChild(particle);
    }
  }

  // ─────── Demo Interaction: Post a Task ───────
  const demoTaskTitle  = document.getElementById('demoTaskTitle');
  const demoTaskDesc   = document.getElementById('demoTaskDesc');
  const demoPrice      = document.getElementById('demoPrice');
  const demoPostBtn    = document.getElementById('demoPostBtn');

  // AI-generated descriptions map
  const aiDescriptions = {
    'grocery':    'Pick up fresh groceries from the nearest supermarket including fruits, vegetables, and essentials.',
    'deliver':    'Deliver a package safely to the specified address within the estimated timeframe.',
    'clean':      'Perform a thorough cleaning of the specified area including dusting, mopping, and sanitizing.',
    'dog':        'Take the dog for a 30-minute walk in the neighborhood park with water and treats.',
    'pet':        'Provide attentive pet care including feeding, walking, and playtime for the specified duration.',
    'move':       'Help move household items carefully to the new location with proper handling.',
    'errand':     'Run the specified errand efficiently, providing updates along the way.',
    'event':      'Assist with event setup including decorations, seating, and logistics coordination.',
    'default':    'Complete the specified task efficiently with attention to detail and timely updates.'
  };

  const aiPrices = {
    'grocery':  '₹100 – ₹200',
    'deliver':  '₹50 – ₹100',
    'clean':    '₹200 – ₹500',
    'dog':      '₹80 – ₹150',
    'pet':      '₹80 – ₹200',
    'move':     '₹400 – ₹700',
    'errand':   '₹40 – ₹120',
    'event':    '₹250 – ₹500',
    'default':  '₹100 – ₹200'
  };

  // Generate AI description when user types
  let debounceTimer;
  if (demoTaskTitle) {
    demoTaskTitle.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        const val = demoTaskTitle.value.toLowerCase();
        let desc  = aiDescriptions.default;
        let price = aiPrices.default;

        for (const [key, value] of Object.entries(aiDescriptions)) {
          if (val.includes(key)) {
            desc  = value;
            price = aiPrices[key];
            break;
          }
        }

        // Animate typing effect
        if (val.length > 2) {
          typeText(demoTaskDesc, desc);
          demoPrice.value = price;
        } else {
          demoTaskDesc.value = '';
          demoPrice.value = '₹100 – ₹200';
        }
      }, 400);
    });
  }

  // Typing animation helper
  function typeText(element, text) {
    element.value = '';
    let i = 0;
    const interval = setInterval(() => {
      element.value += text[i];
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 20);
  }

  // Post Task button → trigger matching demo
  if (demoPostBtn) {
    demoPostBtn.addEventListener('click', () => {
      demoPostBtn.textContent = '✓ Task Posted!';
      demoPostBtn.style.background = 'var(--accent)';
      demoPostBtn.style.boxShadow = '0 4px 20px rgba(52,211,153,.35)';

      // Trigger matching animation
      setTimeout(triggerMatchDemo, 800);

      // Reset button after a few seconds
      setTimeout(() => {
        demoPostBtn.textContent = 'Post Task →';
        demoPostBtn.style.background = '';
        demoPostBtn.style.boxShadow = '';
      }, 4000);
    });
  }

  // ─────── Demo Interaction: AI Matching ───────
  const matchRing    = document.getElementById('matchRing');
  const matchResult  = document.getElementById('matchResult');
  const matchResult2 = document.getElementById('matchResult2');
  const matchProgress = document.getElementById('matchProgress');

  function triggerMatchDemo() {
    // Reset state
    if (matchResult)  matchResult.style.display  = 'none';
    if (matchResult2) matchResult2.style.display = 'none';
    if (matchRing) {
      matchRing.classList.remove('matched');
      matchRing.style.animation = 'spin 1.5s linear infinite';
    }

    // Show first match after 2s
    setTimeout(() => {
      if (matchRing) {
        matchRing.classList.add('matched');
        matchRing.style.animation = 'none';
        matchRing.innerHTML = '<span style="font-size:1.5rem;">✅</span>';
      }
      if (matchProgress) {
        matchProgress.querySelector('p:first-of-type').textContent = 'Match Found!';
        matchProgress.querySelector('p:last-of-type').textContent = 'Best match out of 127 taskers';
      }
      if (matchResult) {
        matchResult.style.display = 'flex';
        matchResult.style.animation = 'fadeInUp .4s var(--ease) both';
      }
    }, 2000);

    // Show second match after 3s
    setTimeout(() => {
      if (matchResult2) {
        matchResult2.style.display = 'flex';
        matchResult2.style.animation = 'fadeInUp .4s var(--ease) both';
      }
    }, 3000);

    // Reset after 6s
    setTimeout(() => {
      if (matchRing) {
        matchRing.innerHTML = '<span style="font-size:1.5rem;">🤖</span>';
        matchRing.classList.remove('matched');
        matchRing.style.animation = 'spin 1.5s linear infinite';
      }
      if (matchProgress) {
        matchProgress.querySelector('p:first-of-type').textContent = 'Finding the best tasker...';
        matchProgress.querySelector('p:last-of-type').textContent = 'Analyzing 127 nearby taskers';
      }
      if (matchResult)  matchResult.style.display  = 'none';
      if (matchResult2) matchResult2.style.display = 'none';
    }, 8000);
  }

  // ─────── Earnings Counter Animation ───────
  const earningsEl = document.getElementById('earningsCounter');
  let earningsCounted = false;

  if (earningsEl) {
    const earningsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !earningsCounted) {
          earningsCounted = true;
          animateCounter(earningsEl, 0, 8500, 2000);
        }
      });
    }, { threshold: 0.5 });
    earningsObserver.observe(earningsEl);
  }

  function animateCounter(el, start, end, duration) {
    const startTime = performance.now();
    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quad
      const eased = 1 - (1 - progress) * (1 - progress);
      const current = Math.floor(start + (end - start) * eased);
      el.textContent = '₹' + current.toLocaleString('en-IN');
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  // ─────── Contact Form ───────
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const formSuccess = document.getElementById('formSuccess');

      // Simple validation visual feedback
      const inputs = contactForm.querySelectorAll('input, textarea');
      let valid = true;
      inputs.forEach(input => {
        if (!input.value.trim()) {
          input.style.borderColor = 'var(--coral)';
          valid = false;
        } else {
          input.style.borderColor = 'var(--accent)';
        }
      });

      if (!valid) return;

      // Hide form, show success
      contactForm.style.display = 'none';
      formSuccess.classList.add('show');

      // Reset after 4s
      setTimeout(() => {
        formSuccess.classList.remove('show');
        contactForm.style.display = '';
        contactForm.reset();
        inputs.forEach(input => input.style.borderColor = '');
      }, 4000);
    });
  }

  // ─────── Smooth Scroll for all anchor links ───────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
