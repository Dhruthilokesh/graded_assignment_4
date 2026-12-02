(function () {
  'use strict';
  var root = document.querySelector('[data-page="student-form"]');
  if (!root) return;
  var U = UI, V = U.V, $ = U.$, esc = U.esc;
  var id = root.dataset.id, form = $('#stu-form'), stateBox = $('#form-state'), saveBtn = $('#save-btn'), hint = $('#dept-hint');
  var textFields = ['roll_number', 'first_name', 'last_name', 'email', 'phone_number', 'date_of_birth', 'gender', 'address',
    'admission_date', 'course_name', 'student_status'];
  var rules = {
    roll_number: [V.required('Roll number'), V.max(20, 'Roll number')],
    first_name: [V.required('First name'), V.max(50, 'First name')],
    last_name: [V.required('Last name'), V.max(50, 'Last name')],
    email: [V.required('Email'), V.email],
    phone_number: [V.required('Phone number'), V.digits10('Phone number')],
    date_of_birth: [V.required('Date of birth'), V.notFuture('Date of birth'), V.minAge(16)],
    gender: [V.required('Gender')],
    address: [V.required('Address')],
    admission_date: [V.required('Admission date'), V.notFuture('Admission date')],
    course_name: [V.required('Course'), V.max(100, 'Course')],
    percentage: [V.percent],
    department: [V.required('Department')]
  };
  U.clearOnInput(form); U.digitsOnly(form.elements.phone_number);
  form.elements.date_of_birth.max = U.today(); form.elements.admission_date.max = U.today();

  function fillDepartments(active, current) {
    var opts = ['<option value="">Select a department</option>'];
    active.forEach(function (d) { opts.push('<option value="' + esc(d.id) + '">' + esc(d.department_code) + ' – ' + esc(d.department_name) + '</option>'); });
    var inList = current && active.some(function (d) { return d.id === current.department; });
    if (current && !inList) {
      opts.push('<option value="' + esc(current.department) + '">' + esc(current.department_code) + ' – ' + esc(current.department_name) + ' (inactive, current)</option>');
      hint.innerHTML = '<span class="alert alert-warn" style="margin-top:6px">' + U.icon('alert') + '<span>This student’s department is inactive. You can keep it, or move the student to an active department.</span></span>';
    } else if (!active.length) {
      hint.innerHTML = 'No active departments available. <a href="/departments/add/">Add or activate a department</a> first.';
    }
    form.elements.department.innerHTML = opts.join('');
    if (current) form.elements.department.value = String(current.department);
  }

  async function init() {
    stateBox.innerHTML = '<div class="card"><div class="state">Loading form…</div></div>';
    try {
      var calls = [Api.get('/departments/', { is_active: 'true' })];
      if (id) calls.push(Api.get('/students/' + id + '/'));
      var res = await Promise.all(calls), student = res[1] || null;
      fillDepartments(res[0], student);
      if (student) {
        textFields.forEach(function (f) { form.elements[f].value = student[f] == null ? '' : student[f]; });
        form.elements.percentage.value = student.percentage;
      }
      stateBox.innerHTML = ''; form.hidden = false;
      form.elements[id ? 'first_name' : 'roll_number'].focus();
    } catch (e) {
      U.panelState(stateBox, e.status === 404
        ? '<h3>Student not found</h3><p>' + esc(e.message) + '</p><a class="btn btn-primary" href="/students/">Back to students</a>'
        : U.errorState(e, 'retry'));
      var r = $('#retry'); if (r) r.onclick = init;
    }
  }

  function payload() {
    var p = {};
    textFields.forEach(function (f) { p[f] = form.elements[f].value.trim(); });
    p.percentage = form.elements.percentage.value.trim();
    p.department = Number(form.elements.department.value);
    return p;
  }

  form.addEventListener('submit', async function (ev) {
    ev.preventDefault();
    if (!U.validate(form, rules)) { U.toast('error', 'Please fix the highlighted fields.', 'Form not saved'); return; }
    U.setBusy(saveBtn, true);
    try {
      var saved = id ? await Api.put('/students/' + id + '/', payload()) : await Api.post('/students/', payload());
      U.flash('success', saved.full_name + ' was ' + (id ? 'updated.' : 'registered.'));
      window.location.href = id ? '/students/' + id + '/' : '/students/';
    } catch (e) {
      U.setBusy(saveBtn, false);
      var rest = e.status === 400 ? U.showApiErrors(form, e.data) : [e.message];
      U.toast('error', rest.length ? rest.join(' ') : 'Please fix the highlighted fields.', 'Student not saved');
    }
  });
  init();
})();
