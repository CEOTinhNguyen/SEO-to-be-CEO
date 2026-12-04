/**
 * SEO to be CEO — Conversion Funnel Tracker (localStorage)
 * Lưu trữ thống kê phễu chuyển đổi phục vụ demo & chụp ảnh minh chứng báo cáo học phần.
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'seo_to_be_ceo_funnel_v1';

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
      if (state.events.length > 8) {
        state.events = state.events.slice(0, 8);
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
      label: 'Đã đặt lại toàn bộ số liệu phễu thử nghiệm về 0'
    });
    saveState(fresh);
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
    trackRegistration: function (label) {
      return recordEvent('registrations', label || 'Gửi đăng ký tư vấn / thử nghiệm thành công');
    },
    getStats: function () {
      return loadState();
    },
    reset: function () {
      return resetAll();
    }
  };
})(window);
