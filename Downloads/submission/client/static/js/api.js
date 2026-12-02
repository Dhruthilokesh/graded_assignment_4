/* Single API layer: every request in the client goes through the JavaScript Fetch API here. */
(function () {
  'use strict';
  var BASE = ((window.APP_CONFIG && window.APP_CONFIG.apiBase) || 'http://127.0.0.1:8000/api').replace(/\/+$/, '');

  function ApiError(status, data, message) {
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
    this.message = message;
  }
  ApiError.prototype = Object.create(Error.prototype);

  function messageFor(status, data) {
    if (data && typeof data.detail === 'string') return data.detail;
    if (status === 0) return 'Cannot reach the API at ' + BASE + '. Check that the backend is running.';
    if (status === 400) return 'Please correct the highlighted fields.';
    if (status === 404) return 'That record could not be found. It may have been deleted.';
    if (status === 405) return 'This action is not supported by the API.';
    if (status >= 500) return 'The server hit an unexpected error. Please try again.';
    return 'The request failed (HTTP ' + status + ').';
  }

  function query(params) {
    var q = new URLSearchParams();
    Object.keys(params || {}).forEach(function (k) {
      var v = params[k];
      if (v !== undefined && v !== null && String(v).trim() !== '') q.append(k, String(v).trim());
    });
    var s = q.toString();
    return s ? '?' + s : '';
  }

  async function request(method, path, body) {
    var opts = { method: method, headers: { 'Accept': 'application/json' } };
    if (body !== undefined) {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(body);
    }
    var res;
    try {
      res = await fetch(BASE + path, opts);
    } catch (e) {
      throw new ApiError(0, null, messageFor(0, null));
    }
    var data = null;
    if (res.status !== 204) {
      var text = await res.text();
      if (text) { try { data = JSON.parse(text); } catch (e) { data = null; } }
    }
    if (!res.ok) throw new ApiError(res.status, data, messageFor(res.status, data));
    return data;
  }

  window.Api = {
    base: BASE,
    ApiError: ApiError,
    get: function (path, params) { return request('GET', path + query(params)); },
    post: function (path, body) { return request('POST', path, body); },
    put: function (path, body) { return request('PUT', path, body); },
    patch: function (path, body) { return request('PATCH', path, body); },
    del: function (path) { return request('DELETE', path); }
  };
})();
