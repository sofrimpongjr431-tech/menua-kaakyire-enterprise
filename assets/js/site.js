(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });
  }
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  document.querySelectorAll('[data-whatsapp-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      let message;
      if (form.dataset.whatsappForm === 'bulk') {
        message = [
          'Hello Menua Kaakyire Enterprise, I would like to make a project / bulk enquiry.',
          `Name: ${data.get('name')}`,
          `Phone: ${data.get('phone')}`,
          `Customer type: ${data.get('role')}`,
          `Products required: ${data.get('products')}`,
          data.get('quantity') ? `Estimated quantity: ${data.get('quantity')}` : '',
          data.get('notes') ? `Project details: ${data.get('notes')}` : ''
        ].filter(Boolean).join('\n');
      } else {
        message = [
          'Hello Menua Kaakyire Enterprise, I have an enquiry.',
          `Name: ${data.get('name')}`,
          data.get('phone') ? `Phone: ${data.get('phone')}` : '',
          `Topic: ${data.get('topic')}`,
          `Message: ${data.get('message')}`
        ].filter(Boolean).join('\n');
      }
      const url = `https://wa.me/233207082954?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      const status = form.querySelector('.form-success');
      if (status) status.textContent = 'Your message is ready in WhatsApp. Review it there, then tap Send.';
    });
  });
})();

