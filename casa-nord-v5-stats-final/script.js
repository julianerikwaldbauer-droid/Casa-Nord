window.history.scrollRestoration = 'manual';
window.addEventListener('load', () => window.scrollTo(0, 0));

const header = document.querySelector('[data-header]');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const current = window.scrollY;
  if (current > 160 && current > lastScroll) header.classList.add('hidden');
  else header.classList.remove('hidden');
  lastScroll = current;
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const end = Number(el.dataset.count);
    const start = performance.now();
    const duration = 1400;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.round(eased * end);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    statObserver.unobserve(el);
  });
}, { threshold: 0.55 });
document.querySelectorAll('[data-count]').forEach(el => statObserver.observe(el));

document.querySelectorAll('.faq-item').forEach(button => {
  button.addEventListener('click', () => {
    const panel = button.nextElementSibling;
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.faq-item').forEach(item => {
      item.setAttribute('aria-expanded', 'false');
      item.nextElementSibling.style.maxHeight = null;
    });
    if (!isOpen) {
      button.setAttribute('aria-expanded', 'true');
      panel.style.maxHeight = panel.scrollHeight + 'px';
    }
  });
});

const inquiryForm = document.querySelector('[data-inquiry-form]');
if (inquiryForm) {
  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(inquiryForm);
    const subject = encodeURIComponent('CASA NORD Project Inquiry');
    const body = encodeURIComponent([
      `Name: ${formData.get('name') || ''}`,
      `Email: ${formData.get('email') || ''}`,
      `Location: ${formData.get('location') || ''}`,
      `Project type: ${formData.get('type') || ''}`,
      `Budget: ${formData.get('budget') || ''}`,
      '',
      'Short brief:',
      formData.get('message') || ''
    ].join('\n'));

    const status = inquiryForm.querySelector('[data-form-status]');
    if (status) status.textContent = 'Opening your email client...';
    window.location.href = `mailto:studio@casanord.com?subject=${subject}&body=${body}`;
  });
}
