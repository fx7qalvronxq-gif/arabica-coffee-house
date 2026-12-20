// Demo form: checks the fields, sends nothing.
(function () {
  const form = document.querySelector('.contacts-form');
  const done = form.querySelector('.form-done');
  const fields = [...form.querySelectorAll('input, textarea')];

  function check(el) {
    const bad = !el.value.trim();
    el.setAttribute('aria-invalid', bad);
    document.getElementById('e-' + el.name).hidden = !bad;
    return !bad;
  }

  fields.forEach(el => el.addEventListener('input', () => {
    done.hidden = true;
    if (el.getAttribute('aria-invalid') === 'true') check(el);
  }));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const wrong = fields.filter(el => !check(el));
    if (wrong.length) { wrong[0].focus(); return; }
    form.reset();
    done.hidden = false;
  });
})();
