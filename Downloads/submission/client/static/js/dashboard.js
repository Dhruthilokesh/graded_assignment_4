(function () {
  'use strict';
  var root = document.querySelector('[data-page="dashboard"]');
  if (!root) return;
  var U = UI, $ = U.$, esc = U.esc;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function countUp(el, to) {
    el.classList.remove('skeleton');
    if (reduce || to < 2) { el.textContent = to; return; }
    var start = performance.now(), dur = 700;
    (function tick(now) {
      var p = Math.min(1, (now - start) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }
  function share(n, total) { return total ? Math.round((n / total) * 100) : 0; }

  function render(d) {
    var total = d.total_students;
    $('#dash-error').hidden = true;
    countUp($('#hero-total'), total);
    $('#hero-depts').textContent = d.total_departments;
    $('#hero-sub').textContent = 'Live from the student records API';
    countUp($('#kpi-departments'), d.total_departments);
    countUp($('#kpi-students'), total);
    countUp($('#kpi-active'), d.active_students);
    countUp($('#kpi-inactive'), d.inactive_students);
    $('#kpi-departments-sub').textContent = d.active_departments + ' active, ' + d.inactive_departments + ' inactive';
    $('#kpi-students-sub').textContent = d.graduated_students + ' graduated';
    $('#kpi-active-sub').textContent = share(d.active_students, total) + '% of all students';
    $('#kpi-inactive-sub').textContent = share(d.inactive_students, total) + '% of all students';

    var parts = [
      ['Active', d.active_students, 'c-active', '#3ddbc9', '#0f9d8f'],
      ['Inactive', d.inactive_students, 'c-inactive', '#f0b45a', '#d58a1f'],
      ['Graduated', d.graduated_students, 'c-graduated', '#7fb2ff', '#1f5fbf']
    ];
    var bar = $('#split-bar');
    bar.innerHTML = parts.map(function (p) { return '<span class="' + p[2] + '" style="width:0" data-w="' + share(p[1], total) + '"></span>'; }).join('');
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      bar.querySelectorAll('span').forEach(function (s) { s.style.width = s.dataset.w + '%'; });
    }); });
    bar.setAttribute('aria-label', parts.map(function (p) { return p[0] + ' ' + p[1]; }).join(', '));
    $('#split-legend').innerHTML = parts.map(function (p) {
      return '<li><strong>' + p[1] + '</strong><span class="dot ' + p[2] + '"></span>' + p[0] + '</li>';
    }).join('');

    // donut
    var acc = 0, stops = [];
    parts.forEach(function (p) {
      var deg = total ? (p[1] / total) * 360 : 0;
      stops.push(p[4] + ' ' + acc + 'deg ' + (acc + deg) + 'deg'); acc += deg;
    });
    $('#donut').style.background = total ? 'conic-gradient(' + stops.join(',') + ')' : '#e8eef5';
    $('#donut').setAttribute('aria-label', parts.map(function (p) { return p[0] + ' ' + p[1]; }).join(', '));
    $('#donut-total').textContent = total;
    $('#donut-legend').innerHTML = parts.map(function (p) {
      return '<li><span class="dot" style="background:' + p[4] + '"></span>' + p[0] + ' <b>' + p[1] + '</b> <span class="muted">(' + share(p[1], total) + '%)</span></li>';
    }).join('');

    // department-wise bars
    var rows = d.department_wise_counts, max = Math.max.apply(null, rows.map(function (r) { return r.student_count; }).concat([1]));
    $('#dept-bars').innerHTML = rows.length ? rows.map(function (r) {
      return '<li><a class="bar-row" href="/students/?department=' + encodeURIComponent(r.id) + '"><span class="bar-label"><strong>' + esc(r.department_name) +
        '</strong><small>' + esc(r.department_code) + (r.is_active ? '' : ' · inactive') + '</small></span>' +
        '<span class="bar-track"><span class="bar-fill' + (r.is_active ? '' : ' is-off') + '" data-w="' + (r.student_count / max * 100) + '"></span></span>' +
        '<span class="bar-count">' + r.student_count + '</span></a></li>';
    }).join('') : '<li class="state"><h3>No departments yet</h3><p>Add a department to start enrolling students.</p><a class="btn btn-primary" href="/departments/add/">Add department</a></li>';
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      document.querySelectorAll('.bar-fill').forEach(function (b) { b.style.width = b.dataset.w + '%'; });
    }); });

    // recent registrations
    var rec = d.recent_students;
    $('#recent-body').innerHTML = rec.length ? rec.map(function (s) {
      return '<tr><td data-label="Roll number"><a href="' + U.Routes.stuDetail(s.id) + '">' + esc(s.roll_number) + '</a></td>' +
        '<td data-label="Student">' + esc(s.full_name) + '</td><td data-label="Department">' + esc(s.department_name) + '</td>' +
        '<td data-label="Admitted">' + U.formatDate(s.admission_date) + '</td><td data-label="Status">' + U.statusBadge(s.student_status) + '</td></tr>';
    }).join('') : '<tr><td colspan="5"><div class="state"><h3>No students registered</h3><p>Registered students will appear here.</p><a class="btn btn-primary" href="/students/register/">Register student</a></div></td></tr>';
  }

  function fail(err) {
    var box = $('#dash-error');
    box.hidden = false;
    box.innerHTML = U.icon('alert') + '<div><b>Dashboard figures could not be loaded.</b> ' + esc(err.message) +
      ' <button class="btn btn-ghost btn-sm" type="button" id="retry">Retry</button></div>';
    $('#retry').onclick = load;
    $('#hero-sub').textContent = 'Live figures unavailable';
    $('#dept-bars').innerHTML = '<li class="muted">Unavailable</li>';
    $('#recent-body').innerHTML = '<tr><td colspan="5" class="muted">Unavailable</td></tr>';
  }
  function load() { Api.get('/dashboard/summary/').then(render).catch(fail); }
  load();
})();
