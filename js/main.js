'use strict';

(() => {
  const projects = {
    thruoo: {
      title: 'Thruoo CRM',
      context: 'Go Grow Company / Multi-tenant business platform',
      summary: 'A CRM foundation for independent businesses, with Sales, Accounting, and HR modules built on isolated tenant workspaces.',
      tags: ['Laravel', 'MySQL', 'Multi-tenancy', 'RBAC'],
      challenge: 'Support several businesses on the same platform while keeping their data separate and controlling what each user can access.',
      contributions: [
        'Designed a subdomain-based multi-tenant architecture with a separate database for each tenant.',
        'Implemented role-based access control across tenant workspaces.',
        'Built Sales, Accounting, and HR modules on top of the multi-tenant foundation.'
      ],
      note: 'This is a summary of my backend contribution. Source code is not linked for this company project.'
    },
    staymatch: {
      title: 'StayMatch',
      context: 'Go Grow Company / Real estate rental & negotiation',
      summary: 'A rental platform that brings customers and owners together, from the first conversation to negotiation, booking, and payment.',
      tags: ['Laravel', 'MySQL', 'REST APIs', 'Fawry', 'Firebase'],
      challenge: 'Bring multiple roles, rental workflows, negotiation, and wallet transactions together in a coherent backend for mobile and dashboard users.',
      contributions: [
        'Built Customer and Owner roles with role switching, plus Admin, Support, and Editor dashboard roles.',
        'Implemented rental booking and price negotiation between customers and owners.',
        'Integrated Fawry and built wallet charging options, balances, status flows, and transaction history.',
        'Developed real-time customer-to-owner chat, database notifications, Firebase push notifications, and real-time updates.',
        'Built dashboard management for users, properties, bookings, negotiations, and transactions.'
      ],
      note: 'This is a summary of my backend contribution. Source code is not linked for this company project.'
    },
    catalog: {
      title: 'Yo Catalog',
      context: 'Go Grow Company / Scheduled messaging & invitations',
      summary: 'A platform for scheduling multimedia messages and sending invitations to registered and non-registered users.',
      tags: ['Laravel', 'MySQL', 'Queues & jobs', 'Fawry', 'Firebase'],
      challenge: 'Coordinate scheduled message delivery, different recipient types, and payment methods while processing work in the background.',
      contributions: [
        'Built scheduling for text, images, audio, and video messages.',
        'Implemented invitations through SMS, email, and WhatsApp, alongside social login.',
        'Integrated Fawry payments through cards, Fawry codes, and smart wallets.',
        'Used queues and jobs for background processing, plus database and Firebase push notifications.'
      ],
      note: 'This is a summary of my backend contribution. Source code is not linked for this company project.'
    },
    hayah: {
      title: 'Hayah Home',
      context: 'Freelance / Child rehabilitation platform',
      summary: 'A mobile backend and dedicated dashboards supporting parents and doctors as they manage child rehabilitation plans.',
      tags: ['Laravel', 'Filament', 'REST APIs', 'Paymob', 'Firebase'],
      challenge: 'Support structured child onboarding, rehabilitation workflows, subscriptions, and distinct tools for doctors and administrators.',
      contributions: [
        'Built secure RESTful APIs for parent and doctor workflows.',
        'Designed multi-step child onboarding to collect structured medical and developmental information.',
        'Implemented subscription plans with Paymob payments and Firebase notifications for updates and reminders.',
        'Built Admin and Doctor dashboards with Filament for users, plans, subscriptions, payments, configuration, and rehabilitation workflows.'
      ],
      note: 'This is a summary of my freelance contribution. A public source repository is not linked for this client project.'
    },
    itqan: {
      title: 'Itqan CRM',
      context: 'Freelance / Enhancements & maintenance',
      summary: 'Focused improvements to an existing CRM, making everyday work clearer and the backend more consistent.',
      tags: ['CRM', 'Search', 'Roles & permissions', 'Maintenance'],
      challenge: 'Improve an existing system through targeted feature work, bug fixes, and data consistency improvements.',
      contributions: [
        'Implemented a Notes System.',
        'Fixed and optimized search behavior.',
        'Refined roles and permissions.',
        'Improved data consistency and backend stability.'
      ],
      note: 'This is a summary of my freelance contribution. A public source repository is not linked for this client project.'
    }
  };

  const menu = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.navigation');
  const setMenu = (isOpen) => {
    navigation.classList.toggle('is-open', isOpen);
    menu.setAttribute('aria-expanded', String(isOpen));
    menu.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.site-header')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
  window.matchMedia('(min-width: 641px)').addEventListener('change', () => setMenu(false));

  const projectElements = [...document.querySelectorAll('.project[data-category]')];
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const projectGrid = document.querySelector('.project-grid');
  const moreProjects = document.querySelector('.more-projects');
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;
      let visible = 0;
      projectElements.forEach((project) => {
        const matches = selected === 'all' || project.dataset.category === selected;
        project.hidden = !matches;
        if (matches) visible += 1;
      });
      filterButtons.forEach((filter) => {
        const active = filter === button;
        filter.classList.toggle('is-active', active);
        filter.setAttribute('aria-pressed', String(active));
      });
      projectGrid.hidden = ![...projectGrid.children].some((project) => !project.hidden);
      moreProjects.hidden = ![...moreProjects.children].some((project) => !project.hidden);
      document.querySelector('#work-count').textContent = `${visible} ${selected === 'all' ? 'selected ' : ''}project${visible === 1 ? '' : 's'}`;
    });
  });

  const dialog = document.querySelector('#project-dialog');
  let dialogTrigger = null;
  const setText = (selector, text) => { document.querySelector(selector).textContent = text; };
  const fillList = (selector, items) => {
    const list = document.querySelector(selector);
    list.replaceChildren(...items.map((text) => {
      const item = document.createElement('li');
      item.textContent = text;
      return item;
    }));
  };
  document.querySelectorAll('[data-project]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const project = projects[trigger.dataset.project];
      if (!project || typeof dialog.showModal !== 'function') return;
      dialogTrigger = trigger;
      setText('#dialog-context', project.context);
      setText('#dialog-title', project.title);
      setText('#dialog-summary', project.summary);
      setText('#dialog-challenge', project.challenge);
      setText('#dialog-note', project.note);
      fillList('#dialog-tags', project.tags);
      fillList('#dialog-contributions', project.contributions);
      document.body.classList.add('dialog-open');
      dialog.showModal();
      dialog.scrollTop = 0;
    });
    // Keep preview images visible even when JavaScript is unavailable.
    trigger.removeAttribute('disabled');
  });
  document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  document.querySelector('#dialog-contact').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outside) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    if (dialogTrigger && document.contains(dialogTrigger)) dialogTrigger.focus({ preventScroll: true });
  });

  document.querySelector('.copy-email').addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    const address = 'ahmedalfawakhry45@gmail.com';
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(address);
      status.textContent = 'Email address copied.';
    } catch {
      status.textContent = `Select and copy: ${address}`;
    }
  });

  if ('IntersectionObserver' in window) {
    const links = [...navigation.querySelectorAll('a[href^="#"]')];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
  }

  setText('#year', String(new Date().getFullYear()));
  document.documentElement.classList.add('js');
})();
