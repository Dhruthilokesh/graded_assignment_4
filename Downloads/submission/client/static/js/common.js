/* Shared UI helpers: safe rendering, toasts, confirm dialog, validation, table states. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return ESC[c]; }); }

  var Routes = {
    deptDetail: function (id) { return '/departments/' + id + '/'; },
    deptEdit: function (id) { return '/departments/' + id + '/edit/'; },
    stuDetail: function (id) { return '/students/' + id + '/'; },
    stuEdit: function (id) { return '/students/' + id + '/edit/'; }
  };

  function icon(name) { return '<svg class="ico" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }

  /* ---------- toasts ---------- */
  function toast(type, message, title) {
    var box = $('#toasts');
    var el = document.createElement('div');
    el.className = 'toast toast-' + type;
    el.setAttribute('role', type === 'error' ? 'alert' : 'status');
    var body = document.createElement('div');
    var b = document.createElement('b');
    b.textContent = title || (type === 'success' ? 'Done' : type === 'error' ? 'Something went wrong' : 'Notice');
    var s = document.createElement('span');
    s.textContent = message;
    body.appendChild(b); body.appendChild(s);
    var x = document.createElement('button');
    x.type = 'button'; x.setAttribute('aria-label', 'Dismiss'); x.textContent = '×';
    x.onclick = function () { el.remove(); };
    el.appendChild(body); el.appendChild(x);
    box.appendChild(el);
    setTimeout(function () { el.remove(); }, type === 'error' ? 8000 : 4500);
  }
  function flash(type, message) { try { sessionStorage.setItem('flash', JSON.stringify([type, message])); } catch (e) {} }
  function showFlash() {
    try {
      var f = sessionStorage.getItem('flash');
      if (f) { sessionStorage.removeItem('flash'); var a = JSON.parse(f); toast(a[0], a[1]); }
    } catch (e) {}
  }

  /* ---------- confirm dialog ---------- */
  function confirmDialog(o) {
    var d = $('#confirm-dialog');
    $('#confirm-title').textContent = o.title;
    $('#confirm-message').textContent = o.message;
    var ok = $('#confirm-ok');
    ok.textContent = o.confirmText || 'Confirm';
    ok.className = 'btn ' + (o.danger === false ? 'btn-primary' : 'btn-danger');
    return new Promise(function (resolve) {
      d.addEventListener('close', function h() {
        d.removeEventListener('close', h);
        resolve(d.returnValue === 'ok');
      });
      d.returnValue = 'cancel';
      d.showModal();
    });
  }

  /* ---------- formatting ---------- */
  function formatDate(iso) {
    if (!iso) return '—';
    var d = new Date(String(iso).slice(0, 10) + 'T00:00:00');
    return isNaN(d) ? esc(iso) : d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }
  function initials(first, last) { return ((first || '?')[0] + (last || '')[0]).toUpperCase(); }
  function statusBadge(s) { return '<span class="badge badge-' + esc(String(s).toLowerCase()) + '">' + esc(s) + '</span>'; }
  function deptBadge(active) { return statusBadge(active ? 'Active' : 'Inactive'); }
  function pct(v) { return Number(v).toFixed(2).replace(/\.?0+$/, '') + '%'; }
  function debounce(fn, ms) { var t; return function () { var a = arguments; clearTimeout(t); t = setTimeout(function () { fn.apply(null, a); }, ms); }; }
  function today() { return new Date().toISOString().slice(0, 10); }

  /* ---------- table / panel states ---------- */
  function tableLoading(tbody, cols) {
    var row = '<tr class="sk-row">' + new Array(cols + 1).join('<td><span class="skeleton">&nbsp;</span></td>') + '</tr>';
    tbody.innerHTML = new Array(5).join(row);
  }
  function tableMessage(tbody, cols, html) {
    tbody.innerHTML = '<tr><td colspan="' + cols + '"><div class="state">' + html + '</div></td></tr>';
  }
  function errorState(err, retryId) {
    return '<h3>' + (err && err.status === 0 ? 'Can’t reach the API' : 'Couldn’t load data') + '</h3><p>' +
      esc(err && err.message ? err.message : 'Unexpected error.') + '</p><button class="btn btn-ghost" type="button" id="' + retryId + '">Try again</button>';
  }
  function panelState(el, html) { el.innerHTML = '<div class="card"><div class="state">' + html + '</div></div>'; }

  /* ---------- buttons ---------- */
  function setBusy(btn, busy, label) {
    if (busy) { btn.dataset.label = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="spinner" aria-hidden="true"></span>' + esc(label || 'Saving…'); }
    else { btn.disabled = false; if (btn.dataset.label) btn.innerHTML = btn.dataset.label; }
  }

  /* ---------- form errors & validation ---------- */
  function errBox(input) {
    var field = input.closest('.field') || input.parentNode;
    var box = field.querySelector('.field-error');
    if (!box) { box = document.createElement('div'); box.className = 'field-error'; box.setAttribute('role', 'alert'); field.appendChild(box); }
    return box;
  }
  function setError(form, name, msg) {
    var input = form.elements[name];
    if (!input) return false;
    input.classList.add('invalid'); input.setAttribute('aria-invalid', 'true');
    errBox(input).textContent = Array.isArray(msg) ? msg.join(' ') : String(msg);
    return true;
  }
  function clearErrors(form) {
    $$('.invalid', form).forEach(function (i) { i.classList.remove('invalid'); i.removeAttribute('aria-invalid'); });
    $$('.field-error', form).forEach(function (b) { b.remove(); });
  }
  /* Show backend field errors beside their inputs; return messages that had no matching field. */
  function showApiErrors(form, data) {
    var rest = [], first = null;
    if (data && typeof data === 'object') {
      Object.keys(data).forEach(function (k) {
        var msg = data[k];
        if (k !== 'detail' && k !== 'non_field_errors' && setError(form, k, msg)) { first = first || form.elements[k]; }
        else rest.push(Array.isArray(msg) ? msg.join(' ') : String(msg));
      });
    }
    if (first) first.focus();
    return rest;
  }
  var V = {
    required: function (label) { return function (v) { return String(v).trim() ? '' : label + ' is required.'; }; },
    max: function (n, label) { return function (v) { return String(v).trim().length > n ? label + ' must be ' + n + ' characters or fewer.' : ''; }; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address.'; },
    digits10: function (label) { return function (v) { return /^\d{10}$/.test(v.trim()) ? '' : label + ' must be exactly 10 digits.'; }; },
    notFuture: function (label) { return function (v) { return v && v > today() ? label + ' cannot be in the future.' : ''; }; },
    minAge: function (n) {
      return function (v) {
        if (!v) return '';
        var b = new Date(v + 'T00:00:00'), t = new Date();
        var age = t.getFullYear() - b.getFullYear() - ((t.getMonth() < b.getMonth() || (t.getMonth() === b.getMonth() && t.getDate() < b.getDate())) ? 1 : 0);
        return age < n ? 'Student must be at least ' + n + ' years old.' : '';
      };
    },
    percent: function (v) { var n = Number(v); return (v.trim() === '' || isNaN(n) || n < 0 || n > 100) ? 'Percentage must be between 0 and 100.' : ''; },
    pattern: function (re, msg) { return function (v) { return re.test(v.trim()) ? '' : msg; }; }
  };
  /* rules: { fieldName: [validatorFn, ...] } - returns true when all pass. */
  function validate(form, rules) {
    clearErrors(form);
    var firstBad = null;
    Object.keys(rules).forEach(function (name) {
      var input = form.elements[name];
      if (!input) return;
      for (var i = 0; i < rules[name].length; i++) {
        var m = rules[name][i](String(input.value));
        if (m) { setError(form, name, m); firstBad = firstBad || input; break; }
      }
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }
  function clearOnInput(form) {
    form.addEventListener('input', function (e) {
      var t = e.target;
      if (t.classList && t.classList.contains('invalid')) {
        t.classList.remove('invalid'); t.removeAttribute('aria-invalid');
        var b = (t.closest('.field') || t.parentNode).querySelector('.field-error');
        if (b) b.remove();
      }
    });
  }
  function digitsOnly(input) { input.addEventListener('input', function () { input.value = input.value.replace(/\D/g, '').slice(0, 10); }); }

  /* ---------- chrome: mobile nav, API status ---------- */
  function initChrome() {
    var sb = $('#sidebar'), scrim = $('#scrim'), btn = $('#menu-toggle');
    function set(open) {
      sb.classList.toggle('is-open', open); scrim.hidden = !open; btn.setAttribute('aria-expanded', String(open));
    }
    btn.addEventListener('click', function () { set(!sb.classList.contains('is-open')); });
    scrim.addEventListener('click', function () { set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    var pill = $('#api-status');
    Api.get('/').then(function () { pill.dataset.state = 'online'; pill.textContent = 'API connected'; })
      .catch(function (e) {
        if (e.status === 0) { pill.dataset.state = 'offline'; pill.textContent = 'API offline'; }
        else { pill.dataset.state = 'online'; pill.textContent = 'API reachable'; }
      });
    showFlash();
  }
  document.addEventListener('DOMContentLoaded', initChrome);

  window.UI = {
    $: $, $$: $$, esc: esc, Routes: Routes, icon: icon, toast: toast, flash: flash, confirmDialog: confirmDialog,
    formatDate: formatDate, initials: initials, statusBadge: statusBadge, deptBadge: deptBadge, pct: pct,
    debounce: debounce, today: today, tableLoading: tableLoading, tableMessage: tableMessage,
    errorState: errorState, panelState: panelState, setBusy: setBusy, setError: setError,
    clearErrors: clearErrors, showApiErrors: showApiErrors, V: V, validate: validate,
    clearOnInput: clearOnInput, digitsOnly: digitsOnly
  };
})();
