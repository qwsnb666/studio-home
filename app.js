/* Miura Studio — front-end demo logic.
   No network requests: the enquiry form validates locally and shows a confirmation state. */
(function () {
  'use strict';

  var form = document.getElementById('enquiry');
  if (!form) return;

  var confirmBox = document.getElementById('confirm');
  var confirmName = document.getElementById('confirm-name');
  var confirmList = document.getElementById('confirm-list');
  var againBtn = document.getElementById('again');

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setError(id, message) {
    var input = document.getElementById(id);
    var err = document.getElementById(id + '-err');
    if (!input || !err) return;
    if (message) {
      err.textContent = message;
      err.hidden = false;
      input.setAttribute('aria-invalid', 'true');
    } else {
      err.textContent = '';
      err.hidden = true;
      input.removeAttribute('aria-invalid');
    }
  }

  function validate() {
    var ok = true;

    var name = document.getElementById('name').value.trim();
    if (!name) { setError('name', 'Please tell us your name.'); ok = false; }
    else setError('name', '');

    var email = document.getElementById('email').value.trim();
    if (!email) { setError('email', 'Please add an email address.'); ok = false; }
    else if (!EMAIL_RE.test(email)) { setError('email', 'That email does not look right.'); ok = false; }
    else setError('email', '');

    var business = document.getElementById('business').value;
    if (!business) { setError('business', 'Choose a business type.'); ok = false; }
    else setError('business', '');

    var message = document.getElementById('message').value.trim();
    if (!message) { setError('message', 'Tell us a little about what you need.'); ok = false; }
    else setError('message', '');

    return ok;
  }

  function row(dl, label, value) {
    var dt = document.createElement('dt');
    dt.textContent = label;
    var dd = document.createElement('dd');
    dd.textContent = value;
    dl.appendChild(dt);
    dl.appendChild(dd);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();               // 演示表单：绝不发网络请求
    if (!validate()) {
      var firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    confirmName.textContent = document.getElementById('name').value.trim();
    confirmList.textContent = '';
    row(confirmList, 'Email', document.getElementById('email').value.trim());
    row(confirmList, 'Business', document.getElementById('business').value);
    row(confirmList, 'Needs', document.getElementById('message').value.trim());

    form.hidden = true;
    confirmBox.hidden = false;
  });

  if (againBtn) {
    againBtn.addEventListener('click', function () {
      form.reset();
      ['name', 'email', 'business', 'message'].forEach(function (id) { setError(id, ''); });
      confirmBox.hidden = true;
      form.hidden = false;
      document.getElementById('name').focus();
    });
  }

  // 输入时清掉该字段的旧报错
  Array.prototype.forEach.call(form.querySelectorAll('input, select, textarea'), function (el) {
    el.addEventListener('input', function () {
      if (el.getAttribute('aria-invalid') === 'true') setError(el.id, '');
    });
    el.addEventListener('change', function () {
      if (el.getAttribute('aria-invalid') === 'true') setError(el.id, '');
    });
  });
})();
