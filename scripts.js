    // ── Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });

    // ── Mobile menu
    const hamburger = document.getElementById('hamburger');
    const navMobile = document.getElementById('navMobile');
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navMobile.classList.toggle('open');
      document.body.style.overflow = navMobile.classList.contains('open') ? 'hidden' : '';
    });
    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMobile.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // ── Scroll reveal
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));

    // ── Form submission
    document.getElementById('submitBtn').addEventListener('click', () => {
      const name    = document.getElementById('fname').value.trim();
      const email   = document.getElementById('femail').value.trim();
      const message = document.getElementById('fmessage').value.trim();

      if (!name || !email || !message) {
        // Shake animation on empty fields
        const btn = document.getElementById('submitBtn');
        btn.style.animation = 'none';
        btn.style.transform = 'translateX(0)';
        let i = 0;
        const shake = setInterval(() => {
          btn.style.transform = i % 2 === 0 ? 'translateX(-6px)' : 'translateX(6px)';
          i++;
          if (i > 6) { clearInterval(shake); btn.style.transform = ''; }
        }, 60);
        return;
      }

      // Success state
      document.getElementById('formContent').style.display = 'none';
      const success = document.getElementById('formSuccess');
      success.style.display = 'block';
      success.style.animation = 'fadeUp 0.6s ease both';
    });

    // ── Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon   = document.getElementById('themeIcon');
    let isLight = false;
    themeToggle.addEventListener('click', () => {
      isLight = !isLight;
      document.body.classList.toggle('light', isLight);
      themeIcon.className = isLight ? 'fas fa-moon' : 'fas fa-sun';
    });

    // ── Active nav link highlight on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks  = document.querySelectorAll('.nav-links a:not(.nav-cta)');
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const top = section.offsetTop - 100;
        if (window.scrollY >= top) current = section.getAttribute('id');
      });
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--white)' : '';
      });
    });