(function () {
  'use strict';
  var root = document.querySelector('[data-page="student-profile"]');
  if (!root) return;
  var U = UI, $ = U.$, esc = U.esc, id = root.dataset.id, stateBox = $('#detail-state'), body = $('#detail-body'), stu = null;

  function fact(l, v) { return '<div><dt>' + l + '</dt><dd>' + v + '</dd></div>'; }

  function show(s) {
    stu = s;
    $('#p-initials').textContent = U.initials(s.first_name, s.last_name);
    $('#p-name').textContent = s.full_name;
    $('#p-roll').textContent = 'Roll number ' + s.roll_number;
    $('#p-badge').innerHTML = U.statusBadge(s.student_status);
    $('#p-edit').href = U.Routes.stuEdit(s.id);
    $('#p-facts').innerHTML = fact('Email', esc(s.email)) + fact('Phone', esc(s.phone_number)) +
      fact('Date of birth', U.formatDate(s.date_of_birth)) + fact('Gender', esc(s.gender)) +
      fact('Course', esc(s.course_name)) + fact('Percentage', U.pct(s.percentage)) +
      fact('Admission date', U.formatDate(s.admission_date)) + fact('Address', esc(s.address));
    $('#p-dept').innerHTML = '<a href="' + U.Routes.deptDetail(s.department) + '"><b>' + esc(s.department_name) + '</b></a> <span class="code-chip">' + esc(s.department_code) + '</span>';
    $('#p-dept-note').innerHTML = s.department_is_active ? '' :
      '<p class="alert alert-warn">' + U.icon('alert') + '<span>This department is inactive. The student stays enrolled; transfer them to an active department below if needed.</span></p>';
    $('#status-select').value = s.student_status;
  }

  async function loadTransferTargets() {
    var sel = $('#transfer-select');
    try {
      var depts = await Api.get('/departments/', { is_active: 'true' });
      var targets = depts.filter(function (d) { return d.id !== stu.department; });
      sel.innerHTML = targets.length
        ? '<option value="">Choose an active department</option>' + targets.map(function (d) { return '<option value="' + esc(d.id) + '">' + esc(d.department_code) + ' – ' + esc(d.department_name) + '</option>'; }).join('')
        : '<option value="">No other active departments</option>';
      $('#transfer-btn').disabled = !targets.length;
    } catch (e) { sel.innerHTML = '<option value="">Unavailable</option>'; $('#transfer-btn').disabled = true; U.toast('error', e.message, 'Could not load departments'); }
  }

  async function load() {
    stateBox.innerHTML = '<div class="card"><div class="state">Loading student…</div></div>'; body.hidden = true;
    try {
      show(await Api.get('/students/' + id + '/'));
      stateBox.innerHTML = ''; body.hidden = false;
      loadTransferTargets();
    } catch (e) {
      U.panelState(stateBox, e.status === 404
        ? '<h3>Student not found</h3><p>' + esc(e.message) + '</p><a class="btn btn-primary" href="/students/">Back to students</a>'
        : U.errorState(e, 'retry'));
      var r = $('#retry'); if (r) r.onclick = load;
    }
  }

  $('#transfer-btn').addEventListener('click', async function () {
    var btn = this, target = $('#transfer-select').value;
    if (!target) { U.toast('error', 'Choose an active department to transfer to.', 'No department selected'); return; }
    U.setBusy(btn, true, 'Transferring…');
    try {
      show(await Api.patch('/students/' + id + '/', { department: Number(target) }));
      U.toast('success', stu.full_name + ' now belongs to ' + stu.department_name + '.', 'Student transferred');
      loadTransferTargets();
    } catch (e) {
      var msg = e.data && e.data.department ? [].concat(e.data.department).join(' ') : e.message;
      U.toast('error', msg, 'Transfer failed');
    } finally { U.setBusy(btn, false); }
  });

  $('#status-btn').addEventListener('click', async function () {
    var btn = this;
    U.setBusy(btn, true, 'Updating…');
    try {
      show(await Api.patch('/students/' + id + '/', { student_status: $('#status-select').value }));
      U.toast('success', stu.full_name + ' is now ' + stu.student_status + '.', 'Status updated');
    } catch (e) { U.toast('error', e.message, 'Could not update status'); }
    finally { U.setBusy(btn, false); }
  });

  $('#p-delete').addEventListener('click', async function () {
    var ok = await U.confirmDialog({ title: 'Delete student?', message: 'Delete ' + stu.full_name + ' (' + stu.roll_number + ') permanently? This cannot be undone.', confirmText: 'Delete student' });
    if (!ok) return;
    try { await Api.del('/students/' + id + '/'); U.flash('success', stu.full_name + ' was deleted.'); window.location.href = '/students/'; }
    catch (e) { U.toast('error', e.message, 'Could not delete student'); }
  });
  load();
})();
