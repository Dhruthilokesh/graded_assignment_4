(function () {
  'use strict';
  var root = document.querySelector('[data-page="department-form"]');
  if (!root) return;
  var U = UI, V = U.V, $ = U.$;
  var id = root.dataset.id, form = $('#dept-form'), stateBox = $('#form-state'), saveBtn = $('#save-btn');
  var rules = {
    department_name: [V.required('Department name'), V.max(100, 'Department name')],
    department_code: [V.required('Department code'), V.max(10, 'Department code'), V.pattern(/^[A-Za-z0-9_-]+$/, 'Use letters, digits, hyphen or underscore only.')],
    hod_name: [V.required('Head of department'), V.max(100, 'Head of department')],
    email: [V.required('Email'), V.email],
    contact_number: [V.required('Contact number'), V.digits10('Contact number')],
    established_date: [V.required('Established date'), V.notFuture('Established date')]
  };
  var fields = ['department_name', 'department_code', 'description', 'hod_name', 'email', 'contact_number', 'established_date'];

  U.clearOnInput(form); U.digitsOnly(form.elements.contact_number);
  form.elements.established_date.max = U.today();

  function payload() {
    var p = {};
    fields.forEach(function (f) { p[f] = form.elements[f].value.trim(); });
    p.department_code = p.department_code.toUpperCase();
    p.is_active = form.elements.is_active.value === 'true';
    return p;
  }

  async function init() {
    if (!id) { form.hidden = false; form.elements.department_name.focus(); return; }
    stateBox.innerHTML = '<div class="card"><div class="state">Loading department…</div></div>';
    try {
      var d = await Api.get('/departments/' + id + '/');
      fields.forEach(function (f) { form.elements[f].value = d[f] == null ? '' : d[f]; });
      form.elements.is_active.value = String(d.is_active);
      stateBox.innerHTML = ''; form.hidden = false;
    } catch (e) {
      U.panelState(stateBox, e.status === 404
        ? '<h3>Department not found</h3><p>' + U.esc(e.message) + '</p><a class="btn btn-primary" href="/departments/">Back to departments</a>'
        : U.errorState(e, 'retry'));
      var r = $('#retry'); if (r) r.onclick = init;
    }
  }

  form.addEventListener('submit', async function (ev) {
    ev.preventDefault();
    if (!U.validate(form, rules)) { U.toast('error', 'Please fix the highlighted fields.', 'Form not saved'); return; }
    U.setBusy(saveBtn, true);
    try {
      var saved = id ? await Api.put('/departments/' + id + '/', payload()) : await Api.post('/departments/', payload());
      U.flash('success', '“' + saved.department_name + '” was ' + (id ? 'updated.' : 'created.'));
      window.location.href = '/departments/';
    } catch (e) {
      U.setBusy(saveBtn, false);
      var rest = e.status === 400 ? U.showApiErrors(form, e.data) : [e.message];
      U.toast('error', rest.length ? rest.join(' ') : 'Please fix the highlighted fields.', 'Department not saved');
    }
  });
  init();
})();
