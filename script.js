// Interactions du portfolio SKYREZ.
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Écran de chargement discret, présent sur toutes les pages.
const loader = document.querySelector('.site-loader');
if (loader) {
  const hideLoader = () => {
    loader.classList.add('is-hidden');
    window.setTimeout(() => loader.remove(), 650);
  };
  if (document.readyState === 'complete') window.setTimeout(hideLoader, 450);
  else window.addEventListener('load', () => window.setTimeout(hideLoader, 350), { once: true });
  // Sécurité : ne jamais laisser l'écran bloqué.
  window.setTimeout(hideLoader, 2200);
}

// Formulaire de contact : envoi par e-mail via Web3Forms.
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  const endpoint = 'https://api.web3forms.com/submit';
  const status = document.querySelector('#contact-status');
  const messageBox = document.querySelector('#contact-message');
  const button = contactForm.querySelector('button[type="submit"]');
  // hCaptcha ne fonctionne pas en local : on le retire pendant les tests.
  const isLocal = ['localhost', '127.0.0.1'].includes(location.hostname);
  if (isLocal) contactForm.querySelector('.h-captcha').remove();
  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(contactForm));
    data.access_key = '6866e136-905d-4278-a31c-11a2cdc8df35';
    data.subject = `Portfolio : message de ${data.name}`;
    if (!isLocal && !data['h-captcha-response']) {
      status.textContent = (document.documentElement.lang === 'en' ? 'Tick the anti-robot box before sending.' : 'Coche la case anti-robot avant d’envoyer.');
      return;
    }
    button.disabled = true;
    status.textContent = (document.documentElement.lang === 'en' ? 'Sending...' : 'Envoi en cours...');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message);
      contactForm.reset();
      messageBox.hidden = true;
      status.textContent = (document.documentElement.lang === 'en' ? 'Message sent, thank you!' : 'Message envoyé, merci !');
    } catch {
      messageBox.value = `${data.message}\n\nDe : ${data.name} (${data.reply})`;
      messageBox.hidden = false;
      status.textContent = (document.documentElement.lang === 'en' ? 'Sending failed. Copy the text below and send it on Discord.' : 'Envoi impossible. Copie le texte ci-dessous et envoie-le sur Discord.');
    } finally {
      button.disabled = false;
      window.hcaptcha?.reset();
    }
  });
}

// Menu ☰ : les pages à choisir.
const topbar = document.querySelector('.topbar');
const nav = topbar && topbar.querySelector('nav');
if (nav) {
  const burger = document.createElement('button');
  burger.type = 'button';
  burger.className = 'burger';
  burger.setAttribute('aria-label', 'Menu');
  burger.setAttribute('aria-expanded', 'false');
  burger.innerHTML = '<i></i><i></i><i></i>';
  topbar.appendChild(burger);
  const setOpen = open => {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
  };
  burger.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  document.addEventListener('click', event => {
    if (!topbar.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setOpen(false);
  });
}

// Changement de langue.
if (nav) {
  const page = location.pathname.split('/').pop() || 'index.html';
  const en = document.documentElement.lang === 'en';
  nav.insertAdjacentHTML('beforeend', en ? `<a href="../${page}">Français</a>` : `<a href="en/${page}">English</a>`);
}
