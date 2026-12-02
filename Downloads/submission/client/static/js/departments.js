(function () {
  'use strict';
  var root = document.querySelector('[data-page="department-list"]');
  if (!root) return;
  var U = UI, $ = U.$, esc = U.esc, COLS = 8;
  var tbody = $('#dept-body'), search = $('#dept-search'), status = $('#dept-status'), count = $('#dept-count'), seq = 0;

  function row(d) {
    return '<tr><td data-label="Code"><span class="code-chip">' + esc(d.department_code) + '</span></td>' +
      '<td data-label="Department"><b>' + esc(d.department_name) + '</b></td>' +
      '<td data-label="Head of department">' + esc(d.hod_name) + '</td>' +
      '<td data-label="Email">' + esc(d.email) + '</td>' +
      '<td data-label="Contact">' + esc(d.contact_number) + '</td>' +
      '<td data-label="Students" class="num">' + d.student_count + '</td>' +
      '<td data-label="Status">' + U.deptBadge(d.is_active) + '</td>' +
      '<td class="actions-cell"><div class="row-actions">' +
      '<a class="btn btn-ghost btn-sm" href="' + U.Routes.deptDetail(d.id) + '" aria-label="View ' + esc(d.department_name) + '">' + U.icon('eye') + 'View</a>' +
      '<a class="btn btn-ghost btn-sm" href="' + U.Routes.deptEdit(d.id) + '" aria-label="Edit ' + esc(d.department_name) + '">' + U.icon('edit') + 'Edit</a>' +
      '<button class="btn btn-ghost btn-sm" type="button" data-act="toggle" data-id="' + d.id + '" aria-label="' + (d.is_active ? 'Deactivate ' : 'Activate ') + esc(d.department_name) + '">' + U.icon('power') + (d.is_active ? 'Deactivate' : 'Activate') + '</button>' +
      '<button class="btn btn-danger-outline btn-sm" type="button" data-act="delete" data-id="' + d.id + '" aria-label="Delete ' + esc(d.department_name) + '">' + U.icon('trash') + 'Delete</button>' +
      '</div></td></tr>';
  }

  var cache = {};
  async function load() {
    var mine = ++seq;
    U.tableLoading(tbody, COLS);
    try {
      var rows = await Api.get('/departments/', { search: search.value, is_active: status.value });
      if (mine !== seq) return;
      cache = {}; rows.forEach(function (r) { cache[r.id] = r; });
      count.textContent = rows.length + (rows.length === 1 ? ' department' : ' departments');
      if (!rows.length) {
        var filtered = search.value.trim() || status.value;
        U.tableMessage(tbody, COLS, filtered
          ? '<h3>No matching departments</h3><p>Try a different name, code or status.</p>'
          : '<h3>No departments yet</h3><p>Add your first department to begin enrolling students.</p><a class="btn btn-primary" href="/departments/add/">Add department</a>');
        return;
      }
      tbody.innerHTML = rows.map(row).join('');
    } catch (e) {
      if (mine !== seq) return;
      count.textContent = '';
      U.tableMessage(tbody, COLS, U.errorState(e, 'retry'));
      $('#retry').onclick = load;
    }
  }

  tbody.addEventListener('click', async function (ev) {
    var btn = ev.target.closest('button[data-act]');
    if (!btn) return;
    var d = cache[btn.dataset.id];
    if (!d) return;
    try {
      if (btn.dataset.act === 'delete') {
        var ok = await U.confirmDialog({ title: 'Delete department?', message: 'Delete “' + d.department_name + '” permanently? Departments that still have students cannot be deleted.', confirmText: 'Delete department' });
        if (!ok) return;
        await Api.del('/departments/' + d.id + '/');
        U.toast('success', '“' + d.department_name + '” was deleted.', 'Department deleted');
      } else {
        if (d.is_active) {
          var yes = await U.confirmDialog({ title: 'Deactivate department?', message: 'Students already in “' + d.department_name + '” stay assigned, but no new students or transfers can be added to it.', confirmText: 'Deactivate', danger: false });
          if (!yes) return;
        }
        await Api.patch('/departments/' + d.id + '/', { is_active: !d.is_active });
        U.toast('success', '“' + d.department_name + '” is now ' + (d.is_active ? 'inactive' : 'active') + '.', 'Status updated');
      }
      load();
    } catch (e) { U.toast('error', e.message, btn.dataset.act === 'delete' ? 'Could not delete department' : 'Could not update status'); }
  });

  search.addEventListener('input', U.debounce(load, 300));
  status.addEventListener('change', load);
  load();
})();
