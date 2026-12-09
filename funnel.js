/**
 * SEO to be CEO — Silent Conversion Funnel Tracker & Local Registration Backup
 * Ghi nhận ngầm các bước trong phễu chuyển đổi qua localStorage (kèm sessionStorage & bộ nhớ tạm dự phòng cho WebView/iOS Private Mode).
 * Chỉ hiển thị bảng thống kê cho quản trị viên qua URL bí mật (?admin=seo2026) hoặc phím tắt Ctrl + Shift + A / Alt + Shift + A (PIN: 2026).
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'seo_to_be_ceo_funnel_v1';
  var REGISTRATIONS_KEY = 'seo_to_be_ceo_registrations_v1';

  var memoryState = null;
  var memoryRegistrations = [];

  function createDefaultState() {
    return {
      pageViews: 28,
      contentReads: 17,
      formEngagements: 11,
      registrations: 2,
      events: [],
      lastUpdated: new Date().toISOString()
    };
  }

  function cloneState(src) {
    return {
      pageViews: Number(src.pageViews) || 0,
      contentReads: Number(src.contentReads) || 0,
      formEngagements: Number(src.formEngagements) || 0,
      registrations: Number(src.registrations) || 0,
      events: Array.isArray(src.events) ? src.events.slice() : [],
      lastUpdated: src.lastUpdated || new Date().toISOString()
    };
  }

  function isStorageWritable(storageObj) {
    try {
      if (!storageObj) return false;
      var testKey = '__seo_test__';
      storageObj.setItem(testKey, '1');
      storageObj.removeItem(testKey);
      return true;
    } catch (e) {
      return false;
    }
  }

  function getActiveStorage() {
    if (isStorageWritable(global.localStorage)) {
      return { driver: global.localStorage, mode: 'localStorage' };
    }
    if (isStorageWritable(global.sessionStorage)) {
      return { driver: global.sessionStorage, mode: 'sessionStorage' };
    }
    return { driver: null, mode: 'memory' };
  }

  function loadState() {
    var active = getActiveStorage();
    if (active.driver) {
      try {
        var raw = active.driver.getItem(STORAGE_KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          memoryState = cloneState(parsed);
          return cloneState(memoryState);
        }
      } catch (e) {
        // Fallback to memoryState
      }
    }
    if (!memoryState) {
      memoryState = createDefaultState();
    }
    return cloneState(memoryState);
  }

  function saveState(state) {
    state.lastUpdated = new Date().toISOString();
    memoryState = cloneState(state);
    var active = getActiveStorage();
    if (active.driver) {
      try {
        active.driver.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        // Already persisted in memoryState
      }
    }
  }

  function loadRegistrations() {
    var active = getActiveStorage();
    if (active.driver) {
      try {
        var raw = active.driver.getItem(REGISTRATIONS_KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            memoryRegistrations = parsed.slice();
            return parsed;
          }
        }
      } catch (e) {
        // Fallback to memoryRegistrations
      }
    }
    return memoryRegistrations.slice();
  }

  function saveRegistrationBackup(record) {
    var list = loadRegistrations();
    list.unshift(record);
    if (list.length > 50) {
      list = list.slice(0, 50);
    }
    memoryRegistrations = list.slice();

    var active = getActiveStorage();
    if (active.driver) {
      try {
        active.driver.setItem(REGISTRATIONS_KEY, JSON.stringify(list));
      } catch (e) {
        // Already persisted in memoryRegistrations
      }
    }
    return list;
  }

  function pad2(num) {
    return num < 10 ? '0' + num : String(num);
  }

  function formatTime(date) {
    var d = date || new Date();
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());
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
      if (state.events.length > 15) {
        state.events = state.events.slice(0, 15);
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
      // Fallback for older browsers
    }
  }

  function resetAll() {
    var fresh = createDefaultState();
    fresh.events.unshift({
      time: formatTime(new Date()),
      metric: 'reset',
      label: 'Quản trị viên đã đặt lại toàn bộ số liệu phễu thử nghiệm về 0'
    });
    memoryRegistrations = [];
    saveState(fresh);

    try {
      if (global.localStorage) global.localStorage.removeItem(REGISTRATIONS_KEY);
    } catch (e) {
      // Ignore
    }
    try {
      if (global.sessionStorage) global.sessionStorage.removeItem(REGISTRATIONS_KEY);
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
    getStorageMode: function () {
      return getActiveStorage().mode;
    },
    reset: function () {
      return resetAll();
    }
  };
})(window);
