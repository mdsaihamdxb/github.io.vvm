'use strict';

(() => {
  // Both enquiry forms use the same contact list and recipient preference.
  const launcher = $('#waLauncher');
  const panel = $('#waPanel');
  const draft = $('#chatDraft');
  const contacts = $('#chatTo');
  const recipient = $('#recipient');
  const prompts = all('[data-message]');
  const link = $('#openChat');
  let topic = 'price';

  for (const option of recipient.options) {
    contacts.add(new Option(option.textContent.split('·').pop().trim(), option.value));
  }

  function priceQuestion() {
    if (hero) {
      if (hero.getBoundingClientRect().bottom < innerHeight * .45) {
        return 'Hi Vyshak, can you help me check prices and availability for some electrical items?';
      }
      const name = products[Number(hero.dataset.slide || '0')].name;
      return 'Hi Vyshak, is the ' + name + ' in stock? Please share the price.';
    }
    const filter = Number($('#category').value);
    const matches = all('#items .product');
    if (matches.length === 1) {
      const p = products[Number(matches[0].dataset.detail)];
      return 'Hi Vyshak, is the ' + p.name + ' in stock? Please share the price.';
    }
    const subject = [brands[$('#maker').value]?.name,families[filter],query.value.trim().slice(0,120)].filter(Boolean).join(' ') || 'your electrical products';
    return 'Hi Vyshak, could you share prices and availability for ' + subject + '?';
  }
  function refreshLink() {
    link.href = whatsAppURL(contacts.value, draft.value);
  }
  function indicateTopic(name) {
    topic = name;
    prompts.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.message === name)));
  }
  function fillMessage(name) {
    const suggestions = {
      price: priceQuestion(),
      visit: 'Hi Vyshak, what time is your shop in Deira open today?',
      items: ['Hi Vyshak, could you quote for these items?',
        ...Array.from(selected, ([item, count]) => '• ' + item + ' × ' + count)].join('\n')
    };
    indicateTopic(name);
    draft.value = suggestions[name];
    draft.scrollTop = 0;
    refreshLink();
  }
  launcher.addEventListener('click', () => {
    contacts.value = recipient.value || contacts.options[0].value;
    const quotePrompt = $('[data-message="items"]');
    quotePrompt.hidden = !selected.size;
    quotePrompt.textContent = 'My quote (' + selected.size + ')';
    // Reopen an edited draft as-is. Update stock suggestions to the visible product.
    if (topic) fillMessage(topic === 'items' && !selected.size ? 'price' : topic);
    else refreshLink();
    launcher.setAttribute('aria-expanded','true');
    panel.showModal();
    panel.scrollTop = 0;
  });
  for (const button of prompts) {
    button.addEventListener('click', () => fillMessage(button.dataset.message));
  }
  contacts.addEventListener('change', () => {
    recipient.value = contacts.value;
    recipient.dispatchEvent(new Event('input', {bubbles:true}));
    refreshLink();
  });
  draft.addEventListener('input', () => {
    indicateTopic(null);
    refreshLink();
  });
  panel.addEventListener('close', () => {
    launcher.setAttribute('aria-expanded','false');
    launcher.focus({preventScroll:true});
  });
})();

(() => {
  // Reveal each section and each filtered batch only as it comes into view.
  if (!('IntersectionObserver' in window)) return;
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const el = entry.target;
      if (!entry.isIntersecting) continue;
      el.classList.add('inView');
      reveal.unobserve(el);
    }
  }, {threshold:0.035, rootMargin:"90px 0px"});
  function watch(elements, columns) {
    elements.forEach((el, i) => {
      el.style.setProperty('--stagger', (i % columns) * 55 + 'ms');
      el.classList.add('enter');
      reveal.observe(el);
    });
  }
  watch(all('.heading,.identity,.copy,.portrait,.ownerTitle,.ownerActions,footer .wrap'), 1);
  watch(all('.tile'), innerWidth <= 730 ? 2 : innerWidth <= 1150 ? 3 : 6);
  watch(all('.ownerDetails > *'), innerWidth <= 730 ? 1 : 2);
  watch(all('.maker'), innerWidth<730?2:7);
  const items = $('#items');
  if (items) {
    let cards = [];
    const refresh = () => {
      cards.forEach(card => reveal.unobserve(card));
      cards = all('.product');
      watch(cards, innerWidth <= 930 ? 2 : innerWidth <= 1150 ? 3 : 4);
    };
    items.addEventListener('catalogchange', refresh);
    refresh();
  }

  // Give cards a small amount of depth without changing tap targets or layout.
  const deck = items || $('.categories');
  let active, frame;
  function reset() {
    cancelAnimationFrame(frame);
    if (active) {
      active.classList.remove('lit');
      for (const key of ['--mx','--my','--rx','--ry']) active.style.removeProperty(key);
    }
    active=null;
  }
  deck.addEventListener('pointermove', event => {
    if (reduce.matches || event.pointerType !== 'mouse') return;
    const card = event.target.closest('.product,.tile');
    if (card !== active) reset();
    if (!card) return;
    active = card;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const box = card.getBoundingClientRect();
      const x = (event.clientX-box.left)/box.width;
      const y = (event.clientY-box.top)/box.height;
      card.style.setProperty('--mx', x*100+'%');
      card.style.setProperty('--my', y*100+'%');
      card.style.setProperty('--rx', (0.5-y)*8+'deg');
      card.style.setProperty('--ry', (x-0.5)*9+'deg');
      card.classList.add('lit');
    });
  },{passive:true});
  deck.addEventListener('pointerleave',reset);
  deck.addEventListener('focusout',reset);
  reduce.addEventListener('change', reset);
  document.addEventListener('pointerdown', event => {
    const control = event.target.closest('.maker, .tile, .product, .controls button, .btn, .filters button, .suggestions button');
    if (!control || !event.isPrimary || event.button!==0 || reduce.matches) return;
    const bounds=control.getBoundingClientRect();
    const spark=document.createElement('span');
    spark.className='tapLight';
    spark.setAttribute('aria-hidden','true');
    spark.style.left=event.clientX-bounds.left+'px';
    spark.style.top=event.clientY-bounds.top+'px';
    control.append(spark);
    spark.addEventListener('animationend',()=>spark.remove(),{once:true});
    setTimeout(()=>spark.remove(),800);
  }, {passive:true});
})();
