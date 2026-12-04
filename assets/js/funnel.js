/**
 * SEO to be CEO — Silent Conversion Funnel Tracker & Local Registration Backup
 * Ghi nhận ngầm các bước trong phễu chuyển đổi qua localStorage.
 * Chỉ hiển thị bảng thống kê cho quản trị viên qua URL bí mật (?admin=seo2026) hoặc phím tắt Ctrl + Shift + A (PIN: 2026).
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'seo_to_be_ceo_funnel_v1';
  var REGISTRATIONS_KEY = 'seo_to_be_ceo_registrations_v1';

  function createDefaultState() {
    return {
      pageViews: 0,
      contentReads: 0,
      formEngagements: 0,
      registrations: 0,
      events: [],
      lastUpdated: new Date().toISOString()
    };
  }

  function loadState() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      var parsed = JSON.parse(raw);
      return {
        pageViews: Number(parsed.pageViews) || 0,
        contentReads: Number(parsed.contentReads) || 0,
        formEngagements: Number(parsed.formEngagements) || 0,
        registrations: Number(parsed.registrations) || 0,
        events: Array.isArray(parsed.events) ? parsed.events : [],
        lastUpdated: parsed.lastUpdated || new Date().toISOString()
      };
    } catch (e) {
      return createDefaultState();
    }
  }

  function saveState(state) {
    try {
      state.lastUpdated = new Date().toISOString();
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota or private mode errors safely
    }
  }

  function loadRegistrations() {
    try {
      var raw = global.localStorage.getItem(REGISTRATIONS_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveRegistrationBackup(record) {
    try {
      var list = loadRegistrations();
      list.unshift(record);
      if (list.length > 50) {
        list = list.slice(0, 50);
      }
      global.localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(list));
      return list;
    } catch (e) {
      return [];
    }
  }

  function formatTime(date) {
    var d = date || new Date();
    var hh = String(d.getHours()).padStart(2, '0');
    var mm = String(d.getMinutes()).padStart(2, '0');
    var ss = String(d.getSeconds()).padStart(2, '0');
    return hh + ':' + mm + ':' + ss;
  }

  function recordEvent(metricKey, description) {
    var state = loadState();
    if (Object.prototype.hasOwnProperty.call(state, metricKey)) {
      state[metricKey] += 1;
    }
    if (description) {
      state.events.unshift({
        time: formatTime(new Date()),
        metric: metricKey,
        label: description
      });
      if (state.events.length > 12) {
        state.events = state.events.slice(0, 12);
      }
    }
    saveState(state);
    dispatchUpdate(state);
    return state;
  }

  function dispatchUpdate(state) {
    try {
      global.dispatchEvent(new CustomEvent('seoFunnelUpdated', { detail: state }));
    } catch (e) {
      // Fallback if CustomEvent fails
    }
  }

  function resetAll() {
    var fresh = createDefaultState();
    fresh.events.unshift({
      time: formatTime(new Date()),
      metric: 'reset',
      label: 'Quản trị viên đã đặt lại toàn bộ số liệu phễu thử nghiệm về 0'
    });
    saveState(fresh);
    try {
      global.localStorage.removeItem(REGISTRATIONS_KEY);
    } catch (e) {
      // Ignore
    }
    dispatchUpdate(fresh);
    return fresh;
  }

  global.SEO_FUNNEL = {
    trackPageView: function () {
      return recordEvent('pageViews', 'Truy cập trang chủ SEO to be CEO');
    },
    trackContentRead: function (label) {
      return recordEvent('contentReads', label || 'Đọc bài viết / Xem mẫu chẩn đoán');
    },
    trackFormEngagement: function (label) {
      return recordEvent('formEngagements', label || 'Chọn gói hoặc mở form đăng ký');
    },
    trackRegistration: function (label, record) {
      if (record) {
        saveRegistrationBackup(record);
      }
      return recordEvent('registrations', label || 'Gửi đăng ký tư vấn / thử nghiệm thành công');
    },
    getStats: function () {
      return loadState();
    },
    getRegistrationsBackup: function () {
      return loadRegistrations();
    },
    reset: function () {
      return resetAll();
    }
  };
})(window);
