// Demo order: kept in localStorage, never sent anywhere.
(function () {
  const KEY = 'arabica_order';
  const items = new Map([...document.querySelectorAll('.menu-item')].map(el => [el.dataset.id, el]));
  const list = document.querySelector('.order-list');
  const empty = document.querySelector('.order-empty');
  const total = document.querySelector('.order-total');
  const submit = document.querySelector('.order-submit');
  const done = document.querySelector('.order-done');
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { cart = {}; }

  const money = n => n.toLocaleString('ru-RU') + '\u00a0₸';

  function change(id, step) {
    cart[id] = (cart[id] || 0) + step;
    if (cart[id] <= 0) delete cart[id];
    done.hidden = true;
    localStorage.setItem(KEY, JSON.stringify(cart));
    render();
  }

  function stepButton(id, step, name) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = step > 0 ? '+' : '−';
    b.setAttribute('aria-label', name + ' ' + (step > 0 ? '+1' : '−1'));
    b.addEventListener('click', () => {
      change(id, step);
      const again = list.querySelector(`[data-id="${id}"] button:${step > 0 ? 'last' : 'first'}-of-type`);
      if (again) again.focus();
    });
    return b;
  }

  function render() {
    list.replaceChildren();
    let sum = 0;
    Object.keys(cart).filter(id => items.has(id)).forEach(id => {
      const name = items.get(id).querySelector('.menu-name').textContent;
      sum += cart[id] * Number(items.get(id).dataset.price);
      const li = document.createElement('li');
      li.dataset.id = id;
      const label = document.createElement('span');
      label.className = 'order-name';
      label.textContent = name;
      const qty = document.createElement('span');
      qty.className = 'order-qty';
      qty.textContent = cart[id];
      li.append(label, stepButton(id, -1, name), qty, stepButton(id, 1, name));
      list.append(li);
    });
    items.forEach((el, id) => {
      const add = el.querySelector('.menu-add');
      add.classList.toggle('is-added', Boolean(cart[id]));
      add.firstElementChild.textContent = cart[id] || '+';
    });
    empty.hidden = sum > 0 || !done.hidden;
    total.hidden = submit.hidden = sum === 0;
    document.querySelector('.order-sum').textContent = money(sum);
  }

  items.forEach((el, id) => el.querySelector('.menu-add').addEventListener('click', () => change(id, 1)));
  submit.addEventListener('click', () => {
    cart = {};
    localStorage.removeItem(KEY);
    done.hidden = false;
    render();
  });
  document.addEventListener('langchange', render);
  render();
})();
