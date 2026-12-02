(function () {
  'use strict';
  var root = document.querySelector('[data-page="student-list"]');
  if (!root) return;
  var U = UI, $ = U.$, esc = U.esc, COLS = 10;
  var tbody = $('#stu-body'), search = $('#stu-search'), deptSel = $('#stu-dept'), statusSel = $('#stu-status'), count = $('#stu-count');
  var seq = 0, cache = {};

  function row(s) {
    return '<tr><td data-label="Roll number"><a href="' + U.Routes.stuDetail(s.id) + '"><b>' + esc(s.roll_number) + '</b></a></td>' +
      '<td data-label="Name"><div class="cell-person"><span class="avatar tone-blue" aria-hidden="true">' + esc(U.initials(s.first_name, s.last_name)) + '</span><b>' + esc(s.full_name) + '</b></div></td>' +
      '<td data-label="Email">' + esc(s.email) + '</td><td data-label="Phone">' + esc(s.phone_number) + '</td>' +
      '<td data-label="Department"><span class="code-chip">' + esc(s.department_code) + '</span> ' + esc(s.department_name) + (s.department_is_active ? '' : ' <span class="muted">(inactive)</span>') + '</td>' +
      '<td data-label="Course">' + esc(s.course_name) + '</td><td data-label="Percentage" class="num pct">' + U.pct(s.percentage) + '</td>' +
      '<td data-label="Admitted">' + U.formatDate(s.admission_date) + '</td><td data-label="Status">' + U.statusBadge(s.student_status) + '</td>' +
      '<td class="actions-cell"><div class="row-actions">' +
      '<a class="btn btn-ghost btn-sm" href="' + U.Routes.stuDetail(s.id) + '" aria-label="View ' + esc(s.full_name) + '">' + U.icon('eye') + 'View</a>' +
      '<a class="btn btn-ghost btn-sm" href="' + U.Routes.stuEdit(s.id) + '" aria-label="Edit ' + esc(s.full_name) + '">' + U.icon('edit') + 'Edit</a>' +
      '<button class="btn btn-danger-outline btn-sm" type="button" data-id="' + s.id + '" aria-label="Delete ' + esc(s.full_name) + '">' + U.icon('trash') + 'Delete</button>' +
      '</div></td></tr>';
  }

  async function load() {
    var mine = ++seq;
    U.tableLoading(tbody, COLS);
    try {
      var rows = await Api.get('/students/', { search: search.value, department: deptSel.value, status: statusSel.value });
      if (mine !== seq) return;
      cache = {}; rows.forEach(function (r) { cache[r.id] = r; });
      count.textContent = 'Showing ' + rows.length + (rows.length === 1 ? ' student' : ' students');
      if (!rows.length) {
        var filtered = search.value.trim() || deptSel.value || statusSel.value;
        U.tableMessage(tbody, COLS, filtered
          ? '<h3>No matching students</h3><p>Adjust the search or filters to see more results.</p>'
          : '<h3>No students yet</h3><p>Register your first student to get started.</p><a class="btn btn-primary" href="/students/register/">Register student</a>');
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
    var btn = ev.target.closest('button[data-id]');
    if (!btn) return;
    var s = cache[btn.dataset.id];
    var ok = await U.confirmDialog({ title: 'Delete student?', message: 'Delete ' + s.full_name + ' (' + s.roll_number + ') permanently? This cannot be undone.', confirmText: 'Delete student' });
    if (!ok) return;
    try { await Api.del('/students/' + s.id + '/'); U.toast('success', s.full_name + ' was deleted.', 'Student deleted'); load(); }
    catch (e) { U.toast('error', e.message, 'Could not delete student'); }
  });

  async function init() {
    var params = new URLSearchParams(window.location.search);
    search.value = params.get('search') || '';
    statusSel.value = params.get('status') || '';
    try {
      var depts = await Api.get('/departments/');   // department filter is populated dynamically
      deptSel.innerHTML = '<option value="">All departments</option>' + depts.map(function (d) {
        return '<option value="' + esc(d.id) + '">' + esc(d.department_code) + ' – ' + esc(d.department_name) + (d.is_active ? '' : ' (inactive)') + '</option>';
      }).join('');
      deptSel.value = params.get('department') || '';
    } catch (e) { U.toast('error', e.message, 'Could not load departments'); }
    load();
  }
  search.addEventListener('input', U.debounce(load, 300));
  deptSel.addEventListener('change', load);
  statusSel.addEventListener('change', load);
  init();
})();
