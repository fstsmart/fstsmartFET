document.addEventListener('DOMContentLoaded', () => {
  const loader = document.querySelector('.page-loader');
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const nav = document.querySelector('.main-nav');
  const reveals = document.querySelectorAll('.card, .timeline-item, .list-item, .product-card');
  const langButtons = document.querySelectorAll('.lang-btn');
  const langBlocks = document.querySelectorAll('[data-lang]');
  const contactForm = document.querySelector('#contactForm');

  if (loader) {
    window.setTimeout(() => loader.classList.add('hidden'), 700);
  }

  if (mobileBtn && nav) {
    mobileBtn.addEventListener('click', () => nav.classList.toggle('open'));
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  reveals.forEach((el) => obs.observe(el));

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.switch;
      langButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      langBlocks.forEach((block) => {
        block.classList.toggle('hidden', block.dataset.lang !== selected);
      });
    });
  });

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.querySelector('#name').value.trim();
      const company = document.querySelector('#company').value.trim();
      const email = document.querySelector('#email').value.trim();
      const country = document.querySelector('#country').value.trim();
      const type = document.querySelector('#inquiryType').value;
      const message = document.querySelector('#message').value.trim();

      if (!name || !email || !message) {
        alert('Please fill in Name, Work Email, and Message before submitting.');
        return;
      }

      const subject = encodeURIComponent('[FSTSMART Inquiry] ' + type);
      const body = encodeURIComponent(
        `Name: ${name}\nCompany: ${company}\nEmail: ${email}\nCountry/Region: ${country}\nInquiry Type: ${type}\n\nMessage:\n${message}`
      );
      window.location.href = `mailto:support@fstsmart.com?subject=${subject}&body=${body}`;
    });
  }

  const pathname = location.pathname;
  const page = pathname === '/' || pathname.endsWith('/index.html') ? 'home' : pathname.split('/').pop();
  document.querySelectorAll('.main-nav a[data-page]').forEach((link) => {
    if (link.getAttribute('data-page') === page) {
      link.classList.add('active');
    }
  });
});
