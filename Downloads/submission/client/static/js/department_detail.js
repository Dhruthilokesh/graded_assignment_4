(function () {
  'use strict';
  var root = document.querySelector('[data-page="department-detail"]');
  if (!root) return;
  var U = UI, $ = U.$, esc = U.esc, id = root.dataset.id, stateBox = $('#detail-state'), body = $('#detail-body'), dept = null;

  function fact(l, v) { return '<div><dt>' + l + '</dt><dd>' + v + '</dd></div>'; }

  async function load() {
    stateBox.innerHTML = '<div class="card"><div class="state">Loading department…</div></div>'; body.hidden = true;
    try {
      var res = await Promise.all([Api.get('/departments/' + id + '/'), Api.get('/departments/' + id + '/students/')]);
      dept = res[0]; var students = res[1];
      stateBox.innerHTML = ''; body.hidden = false;
      $('#d-code').textContent = dept.department_code.slice(0, 3);
      $('#d-name').textContent = dept.department_name;
      $('#d-hod').textContent = 'Head of department: ' + dept.hod_name;
      $('#d-badge').innerHTML = U.deptBadge(dept.is_active);
      $('#d-edit').href = U.Routes.deptEdit(dept.id);
      $('#d-facts').innerHTML = fact('Code', esc(dept.department_code)) + fact('Email', esc(dept.email)) +
        fact('Contact number', esc(dept.contact_number)) + fact('Established', U.formatDate(dept.established_date)) +
        fact('Students', dept.student_count) + fact('Description', esc(dept.description) || '<span class="muted">No description</span>');
      $('#d-count').textContent = students.length + (students.length === 1 ? ' student' : ' students');
      $('#d-students').innerHTML = students.length ? students.map(function (s) {
        return '<tr><td data-label="Roll number">' + esc(s.roll_number) + '</td><td data-label="Name"><b>' + esc(s.full_name) + '</b></td>' +
          '<td data-label="Course">' + esc(s.course_name) + '</td><td data-label="Percentage" class="num pct">' + U.pct(s.percentage) + '</td>' +
          '<td data-label="Status">' + U.statusBadge(s.student_status) + '</td><td class="actions-cell"><div class="row-actions">' +
          '<a class="btn btn-ghost btn-sm" href="' + U.Routes.stuDetail(s.id) + '">' + U.icon('eye') + 'View</a></div></td></tr>';
      }).join('') : '<tr><td colspan="6"><div class="state"><h3>No students yet</h3><p>Students registered to this department will be listed here.</p><a class="btn btn-primary" href="/students/register/">Register student</a></div></td></tr>';
    } catch (e) {
      U.panelState(stateBox, e.status === 404
        ? '<h3>Department not found</h3><p>' + esc(e.message) + '</p><a class="btn btn-primary" href="/departments/">Back to departments</a>'
        : U.errorState(e, 'retry'));
      var r = $('#retry'); if (r) r.onclick = load;
    }
  }

  $('#d-delete').addEventListener('click', async function () {
    var ok = await U.confirmDialog({ title: 'Delete department?', message: 'Delete “' + dept.department_name + '” permanently? This is blocked while it still has students.', confirmText: 'Delete department' });
    if (!ok) return;
    try { await Api.del('/departments/' + dept.id + '/'); U.flash('success', '“' + dept.department_name + '” was deleted.'); window.location.href = '/departments/'; }
    catch (e) { U.toast('error', e.message, 'Could not delete department'); }
  });
  load();
})();
