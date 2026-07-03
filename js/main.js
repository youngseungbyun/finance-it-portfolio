(() => {
  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.classList.toggle('is-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Contact reveal
  const revealPhoneBtn = document.getElementById('reveal-phone-btn');
  const contactDetails = document.getElementById('contact-details');

  if (revealPhoneBtn && contactDetails) {
    revealPhoneBtn.addEventListener('click', () => {
      contactDetails.hidden = false;
      revealPhoneBtn.hidden = true;
    });
  }

  // Copy phone number
  const copyBtn = document.getElementById('copy-phone-btn');
  const phoneEl = document.getElementById('contact-phone');

  if (copyBtn && phoneEl) {
    copyBtn.addEventListener('click', async () => {
      const number = phoneEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(number);
        const original = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBtn.textContent = original;
        }, 1800);
      } catch (err) {
        copyBtn.textContent = 'Copy failed';
      }
    });
  }
})();
