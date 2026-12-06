/**
 * =========================================================================
 * CẤU HÌNH NHẬN THÔNG BÁO KHI CÓ NGƯỜI ĐĂNG KÝ FORM (DỄ DÀNG THAY ĐỔI)
 * =========================================================================
 * Hướng dẫn dán link nhận thông báo về Email hoặc Google Sheets của bạn:
 *
 * Cách 1 — Dùng Formspree (Gửi thẳng về Email cá nhân, miễn phí, không cần code):
 *   1. Truy cập https://formspree.io -> tạo Form mới -> copy Endpoint URL.
 *   2. Dán URL vào `endpointUrl` bên dưới, ví dụ:
 *      endpointUrl: 'https://formspree.io/f/xabcdefg'
 *
 * Cách 2 — Dùng Google Apps Script Webhook (Lưu thẳng vào Google Sheets):
 *   1. Mở Google Sheets -> Tiện ích mở rộng -> Apps Script -> tạo hàm doPost(e).
 *   2. Triển khai (Deploy) dưới dạng Web App (Who has access: Anyone).
 *   3. Copy URL có dạng .../exec và dán vào `endpointUrl` bên dưới, ví dụ:
 *      endpointUrl: 'https://script.google.com/macros/s/AKfycb.../exec'
 *
 * Lưu ý: Khi để trống `endpointUrl: ''`, form vẫn hoạt động bình thường
 * và tự động lưu dữ liệu dự phòng vào localStorage của trình duyệt.
 * =========================================================================
 */
var NOTIFICATION_CONFIG = {
  // Dán Formspree URL hoặc Google Apps Script Web App URL của bạn vào giữa cặp dấu nháy đơn:
  endpointUrl: '',
  // 'auto' (tự nhận diện Formspree / Google Sheets), 'formspree', hoặc 'google_sheets'
  provider: 'auto',
  // Thời gian chờ tối đa khi gửi ra ngoài (ms)
  timeoutMs: 8000
};

/**
 * SEO to be CEO — Main Application Logic
 * Kết nối dữ liệu trung tâm (window.SEO_DATA) với giao diện và bộ đếm phễu ngầm (window.SEO_FUNNEL).
 */
(function (global) {
  'use strict';

  var DATA = global.SEO_DATA;
  var FUNNEL = global.SEO_FUNNEL;

  if (!DATA || !FUNNEL) {
    return;
  }

  // Cấu hình truy cập Admin ẩn (không hiển thị ngoài giao diện công khai)
  var ADMIN_CONFIG = {
    urlParam: 'admin',
    urlSecret: 'seo2026',
    pinCode: '2026'
  };

  var state = {
    activeFilter: 'Tất cả',
    activeSampleId: DATA.diagnosticSamples[0].id,
    activeArticleId: null,
    activeCaseStudyId: null,
    selectedPackageId: null, // Không khóa cứng gói nào mặc định
    directFormTracked: false,
    isAdminUnlocked: false
  };

  var marqueeState = {
    rafId: null,
    isPaused: false,
    isDragging: false,
    didDrag: false,
    startX: 0,
    startScrollLeft: 0,
    floatScrollLeft: 0,
    resumeTimer: null,
    speedPxPerFrame: 0.7
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getIconSvg(iconName) {
    if (iconName === 'wallet') {
      return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>';
    }
    if (iconName === 'search') {
      return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M8 11h6"/></svg>';
    }
    return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
  }

  /* =========================================================
     1. Render Sections from Central Data
     ========================================================= */
  function renderPainPoints() {
    var container = document.getElementById('pain-points-grid');
    if (!container) return;

    container.innerHTML = DATA.painPoints
      .map(function (item) {
        return (
          '<article class="pain-card">' +
          '<div class="pain-icon" aria-hidden="true">' +
          getIconSvg(item.icon) +
          '</div>' +
          '<h3>' +
          escapeHtml(item.title) +
          '</h3>' +
          '<p>' +
          escapeHtml(item.description) +
          '</p>' +
          '</article>'
        );
      })
      .join('');
  }

  function buildArticleCardHtml(art) {
    return (
      '<article class="article-card js-open-article" data-article-id="' +
      escapeHtml(art.id) +
      '" tabindex="0" role="button" aria-label="Đọc bài viết: ' +
      escapeHtml(art.title) +
      '">' +
      '<div>' +
      '<div class="article-meta">' +
      '<span class="badge-topic">' +
      escapeHtml(art.category) +
      '</span>' +
      '<span class="read-time">' +
      escapeHtml(art.readTime) +
      '</span>' +
      '</div>' +
      '<h3>' +
      escapeHtml(art.title) +
      '</h3>' +
      '<p>' +
      escapeHtml(art.excerpt) +
      '</p>' +
      '</div>' +
      '<div class="article-footer">' +
      '<span class="read-time">' +
      escapeHtml(art.tags.join(' • ')) +
      '</span>' +
      '<span class="btn-read-article">Đọc bài viết →</span>' +
      '</div>' +
      '</article>'
    );
  }

  function renderArticlesMarquee() {
    var viewport = document.getElementById('articles-marquee');
    var track = document.getElementById('articles-track');
    if (!viewport || !track) return;

    var filtered = DATA.articles.filter(function (art) {
      if (state.activeFilter === 'Tất cả') return true;
      return art.category === state.activeFilter || art.tags.indexOf(state.activeFilter) !== -1;
    });

    // Nhân đôi danh sách thẻ để cuộn ngang vô tận mượt mà (hỗ trợ cả khi đang lọc chủ đề)
    var loopItems = filtered.concat(filtered);
    if (filtered.length <= 3) {
      loopItems = loopItems.concat(filtered);
    }

    track.innerHTML = loopItems.map(buildArticleCardHtml).join('');
    track.setAttribute('data-loop-factor', filtered.length <= 3 ? '3' : '2');
    marqueeState.floatScrollLeft = 0;
    viewport.scrollLeft = 0;
  }

  function startArticlesMarqueeLoop() {
    var viewport = document.getElementById('articles-marquee');
    var track = document.getElementById('articles-track');
    if (!viewport || !track) return;

    var prefersReducedMotion =
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function step() {
      if (!prefersReducedMotion && !marqueeState.isPaused && !marqueeState.isDragging) {
        var factor = Number(track.getAttribute('data-loop-factor')) || 2;
        var singleSetWidth = track.scrollWidth / factor;
        if (singleSetWidth > 0) {
          marqueeState.floatScrollLeft += marqueeState.speedPxPerFrame;
          if (marqueeState.floatScrollLeft >= singleSetWidth) {
            marqueeState.floatScrollLeft -= singleSetWidth;
          }
          viewport.scrollLeft = marqueeState.floatScrollLeft;
        }
      }
      marqueeState.rafId = global.requestAnimationFrame(step);
    }

    if (marqueeState.rafId) {
      global.cancelAnimationFrame(marqueeState.rafId);
    }
    marqueeState.floatScrollLeft = viewport.scrollLeft || 0;
    marqueeState.rafId = global.requestAnimationFrame(step);

    // Tạm dừng khi di chuột vào (hover)
    viewport.addEventListener('mouseenter', function () {
      marqueeState.isPaused = true;
    });
    viewport.addEventListener('mouseleave', function () {
      marqueeState.isDragging = false;
      marqueeState.floatScrollLeft = viewport.scrollLeft;
      marqueeState.isPaused = false;
    });

    // Tạm dừng khi vuốt/chạm trên điện thoại hoặc focus bàn phím
    viewport.addEventListener(
      'touchstart',
      function () {
        if (marqueeState.resumeTimer) clearTimeout(marqueeState.resumeTimer);
        marqueeState.isPaused = true;
      },
      { passive: true }
    );
    viewport.addEventListener(
      'touchend',
      function () {
        if (marqueeState.resumeTimer) clearTimeout(marqueeState.resumeTimer);
        marqueeState.resumeTimer = setTimeout(function () {
          marqueeState.floatScrollLeft = viewport.scrollLeft;
          marqueeState.isPaused = false;
        }, 1200);
      },
      { passive: true }
    );

    viewport.addEventListener('focusin', function () {
      marqueeState.isPaused = true;
    });
    viewport.addEventListener('focusout', function () {
      marqueeState.floatScrollLeft = viewport.scrollLeft;
      marqueeState.isPaused = false;
    });

    // Hỗ trợ kéo chuột ngang trên desktop mà không nhầm thành click mở bài
    viewport.addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      marqueeState.isDragging = true;
      marqueeState.didDrag = false;
      marqueeState.startX = e.pageX;
      marqueeState.startScrollLeft = viewport.scrollLeft;
    });

    global.addEventListener('mousemove', function (e) {
      if (!marqueeState.isDragging) return;
      var dx = e.pageX - marqueeState.startX;
      if (Math.abs(dx) > 6) {
        marqueeState.didDrag = true;
      }
      viewport.scrollLeft = marqueeState.startScrollLeft - dx;
      marqueeState.floatScrollLeft = viewport.scrollLeft;
    });

    global.addEventListener('mouseup', function () {
      if (!marqueeState.isDragging) return;
      marqueeState.isDragging = false;
      marqueeState.floatScrollLeft = viewport.scrollLeft;
      setTimeout(function () {
        marqueeState.didDrag = false;
      }, 60);
    });
  }

  function renderDiagnosticTabs() {
    var tabsContainer = document.getElementById('diagnostic-tabs');
    if (!tabsContainer) return;

    tabsContainer.innerHTML = DATA.diagnosticSamples
      .map(function (sample) {
        var isActive = sample.id === state.activeSampleId;
        return (
          '<button type="button" role="tab" aria-selected="' +
          (isActive ? 'true' : 'false') +
          '" class="tab-btn ' +
          (isActive ? 'active' : '') +
          '" data-sample-id="' +
          escapeHtml(sample.id) +
          '">' +
          escapeHtml(sample.tabLabel) +
          '</button>'
        );
      })
      .join('');
  }

  function renderDiagnosticPanel() {
    var panel = document.getElementById('diagnostic-panel');
    if (!panel) return;

    var sample = DATA.getSampleById(state.activeSampleId);

    var errorsHtml = sample.errors
      .map(function (err) {
        return (
          '<div class="error-item">' +
          '<strong>' +
          escapeHtml(err.title) +
          '</strong>' +
          '<p>' +
          escapeHtml(err.detail) +
          '</p>' +
          '</div>'
        );
      })
      .join('');

    var keywordsHtml = sample.keywords
      .map(function (kw) {
        return '<span class="kw-chip">' + escapeHtml(kw) + '</span>';
      })
      .join('');

    var baHtml = sample.sampleOptimization.items
      .map(function (item) {
        return (
          '<div class="ba-card">' +
          '<span class="ba-title">' +
          escapeHtml(item.label) +
          '</span>' +
          '<div class="ba-compare">' +
          '<div class="ba-col before"><small>Trước tối ưu</small>' +
          escapeHtml(item.before) +
          '</div>' +
          '<div class="ba-col after"><small>Sau khi SEO to be CEO tối ưu mẫu</small>' +
          escapeHtml(item.after) +
          '</div>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    var maintainHtml = (sample.selfMaintainSteps || [])
      .map(function (step) {
        return '<li>' + escapeHtml(step) + '</li>';
      })
      .join('');

    panel.innerHTML =
      '<div class="diag-header">' +
      '<div>' +
      '<span class="badge-topic">' +
      escapeHtml(sample.contextBadge) +
      '</span>' +
      '<h3>' +
      escapeHtml(sample.scenarioName) +
      '</h3>' +
      '<p class="diag-status"><strong>1. Hiện trạng:</strong> ' +
      escapeHtml(sample.currentStatus) +
      '</p>' +
      '</div>' +
      '</div>' +
      '<div class="diag-grid">' +
      '<div class="diag-box">' +
      '<h4>Điểm nghẽn hiển thị &amp; tìm kiếm</h4>' +
      '<div class="error-list">' +
      errorsHtml +
      '</div>' +
      '</div>' +
      '<div class="diag-box">' +
      '<h4>2. Bộ từ khóa mục tiêu gợi ý</h4>' +
      '<div class="keyword-chips">' +
      keywordsHtml +
      '</div>' +
      '<p class="diag-status" style="font-size:0.86rem;">Bộ từ khóa được chọn theo ý định tìm kiếm thực tế của sinh viên, ít cạnh tranh và dễ chuyển đổi thành tin nhắn hoặc đơn hàng.</p>' +
      '</div>' +
      '</div>' +
      '<div class="optimization-box">' +
      '<h4>3. ' +
      escapeHtml(sample.sampleOptimization.title) +
      '</h4>' +
      '<div class="before-after-grid">' +
      baHtml +
      '</div>' +
      '</div>' +
      '<div class="self-maintain-box">' +
      '<h4>4. Phần sinh viên tự duy trì sau bàn giao</h4>' +
      '<ol class="next-steps-list">' +
      maintainHtml +
      '</ol>' +
      '</div>' +
      '<div class="diag-footer">' +
      '<span class="diag-hint">Nền tảng liên kết tự động: <strong>' +
      escapeHtml(sample.targetPlatform) +
      '</strong></span>' +
      '<button type="button" class="btn btn-primary js-use-sample" data-sample-id="' +
      escapeHtml(sample.id) +
      '">' +
      escapeHtml(sample.ctaLabel) +
      '</button>' +
      '</div>';
  }

  function renderCaseStudies() {
    var track = document.getElementById('case-study-track');
    if (!track || !DATA.caseStudies) return;

    track.innerHTML = DATA.caseStudies
      .map(function (cs) {
        return (
          '<article class="case-card js-open-case-study" data-case-id="' +
          escapeHtml(cs.id) +
          '" tabindex="0" role="button" aria-label="Xem Case Study ngành: ' +
          escapeHtml(cs.industryName) +
          '">' +
          '<div>' +
          '<div class="case-card-top">' +
          '<span class="case-industry-badge">Ngành ' +
          escapeHtml(cs.industryNumber) +
          ' • ' +
          escapeHtml(cs.industryName) +
          '</span>' +
          '</div>' +
          '<span class="case-sim-label">' +
          escapeHtml(cs.simulationLabel) +
          '</span>' +
          '<h3>' +
          escapeHtml(cs.title) +
          '</h3>' +
          '<div class="case-pillars">' +
          '<div class="case-pillar">' +
          '<strong>1. Hành vi tìm kiếm đặc thù</strong>' +
          '<p>' +
          escapeHtml(cs.searchBehavior.summary) +
          '</p>' +
          '</div>' +
          '<div class="case-pillar">' +
          '<strong>2. Điểm nghẽn chung của ngành</strong>' +
          '<p>' +
          escapeHtml(cs.industryBottleneck.summary) +
          '</p>' +
          '</div>' +
          '<div class="case-pillar">' +
          '<strong>3. Hướng tiếp cận SEO &amp; bài học</strong>' +
          '<p>' +
          escapeHtml(cs.seoApproach.summary) +
          '</p>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '<div class="case-card-footer">' +
          '<span class="case-platforms-text">' +
          escapeHtml(cs.platforms.join(' • ')) +
          '</span>' +
          '<span class="btn-read-article">Xem phân tích →</span>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function bindCaseStudyCarousel() {
    var viewport = document.getElementById('case-study-viewport');
    var prevBtn = document.getElementById('case-prev-btn');
    var nextBtn = document.getElementById('case-next-btn');
    if (!viewport || !prevBtn || !nextBtn) return;

    function getStepWidth() {
      var firstCard = viewport.querySelector('.case-card');
      return firstCard ? firstCard.offsetWidth + 20 : 388;
    }

    function updateArrowButtons() {
      var maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      prevBtn.disabled = viewport.scrollLeft <= 4;
      nextBtn.disabled = viewport.scrollLeft >= maxScroll - 4;
    }

    prevBtn.addEventListener('click', function () {
      viewport.scrollBy({ left: -getStepWidth(), behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', function () {
      viewport.scrollBy({ left: getStepWidth(), behavior: 'smooth' });
    });

    viewport.addEventListener('scroll', updateArrowButtons, { passive: true });
    global.addEventListener('resize', updateArrowButtons);
    setTimeout(updateArrowButtons, 80);
  }

  function openCaseStudyModal(caseId) {
    var cs = DATA.getCaseStudyById(caseId);
    if (!cs) return;

    state.activeCaseStudyId = cs.id;

    var modal = document.getElementById('case-study-modal');
    var metaEl = document.getElementById('case-modal-meta');
    var bodyEl = document.getElementById('case-modal-body');
    if (!modal || !metaEl || !bodyEl) return;

    metaEl.innerHTML =
      '<span class="case-industry-badge">Ngành ' +
      escapeHtml(cs.industryNumber) +
      ' • ' +
      escapeHtml(cs.industryName) +
      '</span>' +
      '<span class="case-sim-label" style="margin-bottom:0;">' +
      escapeHtml(cs.simulationLabel) +
      '</span>';

    bodyEl.innerHTML =
      '<h2 class="article-modal-title" id="case-modal-title">' +
      escapeHtml(cs.title) +
      '</h2>' +
      '<p class="read-time" style="margin:-8px 0 18px;">Nền tảng trọng tâm: <strong>' +
      escapeHtml(cs.platforms.join(' • ')) +
      '</strong></p>' +
      '<div class="case-modal-pillars">' +
      '<section class="case-modal-box">' +
      '<h4>1. Hành vi tìm kiếm đặc thù của ngành</h4>' +
      '<p>' +
      escapeHtml(cs.searchBehavior.detail) +
      '</p>' +
      '</section>' +
      '<section class="case-modal-box">' +
      '<h4>2. Điểm nghẽn chung của ngành</h4>' +
      '<p>' +
      escapeHtml(cs.industryBottleneck.detail) +
      '</p>' +
      '</section>' +
      '<section class="case-modal-box accent">' +
      '<h4>3. Hướng tiếp cận SEO &amp; Bài học cốt lõi</h4>' +
      '<p>' +
      escapeHtml(cs.seoApproach.detail) +
      '</p>' +
      '</section>' +
      '</div>';

    modal.hidden = false;
    marqueeState.isPaused = true;
    document.body.style.overflow = 'hidden';

    FUNNEL.trackContentRead('Xem Case Study: ' + cs.industryName);
  }

  function closeCaseStudyModal() {
    var modal = document.getElementById('case-study-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    marqueeState.isPaused = false;
    document.body.style.overflow = '';
  }

  function renderPricing() {
    var grid = document.getElementById('pricing-grid');
    if (!grid) return;

    grid.innerHTML = DATA.packages
      .map(function (pkg) {
        var isSelected = state.selectedPackageId === pkg.id;
        var featuresHtml = pkg.features
          .map(function (feat) {
            return '<li>' + escapeHtml(feat) + '</li>';
          })
          .join('');

        return (
          '<article class="pricing-card ' +
          (isSelected ? 'is-selected' : '') +
          '" data-package-id="' +
          escapeHtml(pkg.id) +
          '">' +
          '<span class="pkg-selected-pill">✓ Đang chọn</span>' +
          '<span class="pkg-badge">' +
          escapeHtml(pkg.badge) +
          '</span>' +
          '<h3 class="pkg-name">' +
          escapeHtml(pkg.name) +
          '</h3>' +
          '<div class="pkg-price-row">' +
          '<span class="pkg-price">' +
          escapeHtml(pkg.priceLabel) +
          '</span>' +
          '<span class="pkg-unit">' +
          escapeHtml(pkg.unitLabel) +
          '</span>' +
          '</div>' +
          '<p class="pkg-summary">' +
          escapeHtml(pkg.summary) +
          '</p>' +
          '<ul class="pkg-features">' +
          featuresHtml +
          '</ul>' +
          '<button type="button" class="btn ' +
          (isSelected ? 'btn-primary' : 'btn-outline') +
          ' btn-block js-select-package" data-package-id="' +
          escapeHtml(pkg.id) +
          '" data-source="Bảng giá ' +
          escapeHtml(pkg.code) +
          '">' +
          (isSelected ? '✓ Đã chọn gói này — Đi tới đăng ký' : escapeHtml(pkg.ctaLabel)) +
          '</button>' +
          '</article>'
        );
      })
      .join('');
  }

  function syncPricingSelectionVisual(packageId) {
    state.selectedPackageId = packageId || null;
    var cards = document.querySelectorAll('#pricing-grid .pricing-card');
    cards.forEach(function (card) {
      var cardPkgId = card.getAttribute('data-package-id');
      var isSelected = cardPkgId === state.selectedPackageId;
      card.classList.toggle('is-selected', isSelected);

      var btn = card.querySelector('.js-select-package');
      if (btn) {
        var pkg = DATA.getPackageById(cardPkgId);
        btn.classList.toggle('btn-primary', isSelected);
        btn.classList.toggle('btn-outline', !isSelected);
        btn.textContent = isSelected ? '✓ Đã chọn gói này — Đi tới đăng ký' : pkg.ctaLabel;
      }
    });
  }

  function renderCommitments() {
    var box = document.getElementById('commitment-box');
    if (!box) return;

    var doHtml = DATA.commitments.doList
      .map(function (item) {
        return '<li>' + escapeHtml(item) + '</li>';
      })
      .join('');

    var dontHtml = DATA.commitments.dontList
      .map(function (item) {
        return '<li>' + escapeHtml(item) + '</li>';
      })
      .join('');

    box.innerHTML =
      '<div class="commitment-header">' +
      '<h3>Khung Cam kết Minh bạch Phạm vi &amp; Đạo đức Nghề nghiệp</h3>' +
      '<span class="badge-topic">Không hứa hẹn thứ hạng ảo</span>' +
      '</div>' +
      '<div class="commitment-cols">' +
      '<div class="commit-col do">' +
      '<h4>✓ SEO to be CEO cam kết thực hiện</h4>' +
      '<ul>' +
      doHtml +
      '</ul>' +
      '</div>' +
      '<div class="commit-col dont">' +
      '<h4>✕ SEO to be CEO nói KHÔNG với</h4>' +
      '<ul>' +
      dontHtml +
      '</ul>' +
      '</div>' +
      '</div>';
  }

  function renderProcess() {
    var grid = document.getElementById('process-grid');
    if (!grid) return;

    grid.innerHTML = DATA.processSteps
      .map(function (step) {
        return (
          '<article class="process-card">' +
          '<div class="process-number">' +
          escapeHtml(step.step) +
          '</div>' +
          '<h3>' +
          escapeHtml(step.title) +
          '</h3>' +
          '<p>' +
          escapeHtml(step.description) +
          '</p>' +
          '</article>'
        );
      })
      .join('');
  }

  function populateRegistrationFormSelects() {
    var platformSelect = document.getElementById('platform-select');
    var needSelect = document.getElementById('need-select');
    var packageSelect = document.getElementById('package-select');

    if (platformSelect) {
      platformSelect.innerHTML = DATA.platforms
        .map(function (p) {
          return '<option value="' + escapeHtml(p.value) + '">' + escapeHtml(p.label) + '</option>';
        })
        .join('');
    }

    if (needSelect) {
      needSelect.innerHTML = DATA.needs
        .map(function (n) {
          return '<option value="' + escapeHtml(n.value) + '">' + escapeHtml(n.label) + '</option>';
        })
        .join('');
      needSelect.value = 'Cả hai';
    }

    if (packageSelect) {
      packageSelect.innerHTML = DATA.packages
        .map(function (pkg) {
          var suffix = pkg.unitLabel === '/gói' ? '/gói' : '';
          return (
            '<option value="' +
            escapeHtml(pkg.id) +
            '">' +
            escapeHtml(pkg.name + ' (' + pkg.priceLabel + suffix + ')') +
            '</option>'
          );
        })
        .join('');
      updatePackageHelper();
    }
  }

  function updatePackageHelper() {
    var packageSelect = document.getElementById('package-select');
    var helper = document.getElementById('selected-package-helper');
    if (!packageSelect || !helper) return;

    var pkg = DATA.getPackageById(packageSelect.value);
    helper.textContent = 'Đang chọn: ' + pkg.badge + ' • ' + pkg.priceLabel + (pkg.unitLabel === '/gói' ? '/gói' : '');
  }

  /* =========================================================
     2. Form Pre-fill & Pricing Sync
     ========================================================= */
  function applySelectionToForm(options) {
    var opts = options || {};
    var form = document.getElementById('registration-form');
    var confirmCard = document.getElementById('registration-confirmation');
    var platformSelect = document.getElementById('platform-select');
    var needSelect = document.getElementById('need-select');
    var packageSelect = document.getElementById('package-select');
    var contextBanner = document.getElementById('form-context-banner');
    var contextText = document.getElementById('form-context-text');

    if (form && confirmCard && opts.reopenForm !== false) {
      form.hidden = false;
      confirmCard.hidden = true;
    }

    if (opts.packageId && packageSelect) {
      packageSelect.value = opts.packageId;
      updatePackageHelper();
      syncPricingSelectionVisual(opts.packageId);
    }

    if (opts.platform && platformSelect) {
      platformSelect.value = opts.platform;
    }

    if (opts.need && needSelect) {
      needSelect.value = opts.need;
    }

    if (opts.contextMessage && contextBanner && contextText) {
      contextText.textContent = opts.contextMessage;
      contextBanner.hidden = false;
    }

    state.directFormTracked = true;
    FUNNEL.trackFormEngagement(opts.funnelLabel || 'Chọn gói / mở form đăng ký');
  }

  function navigateToFormWithSelection(options) {
    applySelectionToForm(options);

    var registerSection = document.getElementById('dang-ky');
    if (registerSection) {
      registerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    var projectInput = document.getElementById('project-name');
    if (projectInput) {
      setTimeout(function () {
        projectInput.focus({ preventScroll: true });
      }, 450);
    }
  }

  /* =========================================================
     3. Article Modal Reader
     ========================================================= */
  function openArticleModal(articleId) {
    var article = DATA.getArticleById(articleId);
    if (!article) return;

    state.activeArticleId = article.id;

    var modal = document.getElementById('article-modal');
    var metaEl = document.getElementById('article-modal-meta');
    var bodyEl = document.getElementById('article-modal-body');

    if (!modal || !metaEl || !bodyEl) return;

    metaEl.innerHTML =
      '<span class="badge-topic">' +
      escapeHtml(article.category) +
      '</span>' +
      '<span class="read-time">' +
      escapeHtml(article.readTime) +
      '</span>';

    var sectionsHtml = article.sections
      .map(function (sec) {
        var parasHtml = (sec.paragraphs || [])
          .map(function (p) {
            return '<p>' + escapeHtml(p) + '</p>';
          })
          .join('');
        var exampleHtml = sec.example
          ? '<div class="article-example-box"><strong>Ví dụ thực tế:</strong> ' +
            escapeHtml(sec.example) +
            '</div>'
          : '';
        return (
          '<section class="article-section">' +
          '<h4>' +
          escapeHtml(sec.heading) +
          '</h4>' +
          parasHtml +
          exampleHtml +
          '</section>'
        );
      })
      .join('');

    bodyEl.innerHTML =
      '<h2 class="article-modal-title" id="article-modal-title">' +
      escapeHtml(article.title) +
      '</h2>' +
      sectionsHtml +
      '<div class="article-takeaway"><strong>Tóm tắt áp dụng ngay:</strong> ' +
      escapeHtml(article.takeaway) +
      '</div>';

    modal.hidden = false;
    marqueeState.isPaused = true;
    document.body.style.overflow = 'hidden';

    FUNNEL.trackContentRead('Đọc bài: ' + article.title.slice(0, 48) + '...');
  }

  function closeArticleModal() {
    var modal = document.getElementById('article-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    marqueeState.isPaused = false;
    document.body.style.overflow = '';
  }

  /* =========================================================
     4. Hidden Admin Funnel & PIN Modal
     ========================================================= */
  function renderFunnelModalContent() {
    var stats = FUNNEL.getStats();
    var backups = FUNNEL.getRegistrationsBackup();
    var statsGrid = document.getElementById('funnel-stats-grid');
    var ratesBox = document.getElementById('funnel-rates-box');
    var eventsList = document.getElementById('funnel-events-list');
    var regsList = document.getElementById('funnel-registrations-list');
    var backupCountEl = document.getElementById('funnel-backup-count');

    if (statsGrid) {
      statsGrid.innerHTML =
        '<div class="funnel-stat-card"><span>1. Lượt xem trang</span><strong>' +
        stats.pageViews +
        '</strong></div>' +
        '<div class="funnel-stat-card"><span>2. Lượt đọc bài / mẫu chẩn đoán</span><strong>' +
        stats.contentReads +
        '</strong></div>' +
        '<div class="funnel-stat-card"><span>3. Lượt chọn gói / mở form</span><strong>' +
        stats.formEngagements +
        '</strong></div>' +
        '<div class="funnel-stat-card highlight"><span>4. Lượt gửi đăng ký thành công</span><strong>' +
        stats.registrations +
        '</strong></div>';
    }

    if (ratesBox) {
      var readRate = stats.pageViews > 0 ? Math.min(100, Math.round((stats.contentReads / stats.pageViews) * 100)) : 0;
      var formRate =
        stats.pageViews > 0 ? Math.min(100, Math.round((stats.formEngagements / stats.pageViews) * 100)) : 0;
      var regRate =
        stats.formEngagements > 0
          ? Math.min(100, Math.round((stats.registrations / stats.formEngagements) * 100))
          : 0;

      ratesBox.innerHTML =
        '<div class="rate-row">' +
        '<div class="rate-label-line"><span>Tỷ lệ tương tác nội dung / lượt xem</span><span>' +
        readRate +
        '%</span></div>' +
        '<div class="rate-bar-track"><div class="rate-bar-fill" style="width:' +
        readRate +
        '%"></div></div>' +
        '</div>' +
        '<div class="rate-row">' +
        '<div class="rate-label-line"><span>Tỷ lệ mở form hoặc chọn gói / lượt xem</span><span>' +
        formRate +
        '%</span></div>' +
        '<div class="rate-bar-track"><div class="rate-bar-fill" style="width:' +
        formRate +
        '%"></div></div>' +
        '</div>' +
        '<div class="rate-row">' +
        '<div class="rate-label-line"><span>Tỷ lệ hoàn tất đăng ký / lượt mở form</span><span>' +
        regRate +
        '%</span></div>' +
        '<div class="rate-bar-track"><div class="rate-bar-fill" style="width:' +
        regRate +
        '%"></div></div>' +
        '</div>';
    }

    if (backupCountEl) {
      backupCountEl.textContent = String(backups.length);
    }

    if (regsList) {
      if (!backups.length) {
        regsList.innerHTML = '<li><span>Chưa có bản đăng ký nào được lưu cục bộ.</span></li>';
      } else {
        regsList.innerHTML = backups
          .map(function (reg) {
            return (
              '<li><time>' +
              escapeHtml(reg.refCode || 'N/A') +
              '</time><span><strong>' +
              escapeHtml(reg.projectName) +
              '</strong> • ' +
              escapeHtml(reg.packageCode + ' (' + reg.packagePrice + ')') +
              ' • ' +
              escapeHtml(reg.platform) +
              (reg.contact ? ' • LH: ' + escapeHtml(reg.contact) : '') +
              '</span></li>'
            );
          })
          .join('');
      }
    }

    if (eventsList) {
      if (!stats.events || stats.events.length === 0) {
        eventsList.innerHTML = '<li><span>Chưa có sự kiện nào được ghi nhận.</span></li>';
      } else {
        eventsList.innerHTML = stats.events
          .map(function (ev) {
            return (
              '<li><time>' +
              escapeHtml(ev.time) +
              '</time><span>' +
              escapeHtml(ev.label) +
              '</span></li>'
            );
          })
          .join('');
      }
    }
  }

  function openFunnelModal() {
    var modal = document.getElementById('funnel-modal');
    if (!modal) return;
    renderFunnelModalContent();
    modal.hidden = false;
    marqueeState.isPaused = true;
    document.body.style.overflow = 'hidden';
  }

  function closeFunnelModal() {
    var modal = document.getElementById('funnel-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    marqueeState.isPaused = false;
    document.body.style.overflow = '';
  }

  function openAdminPinModal() {
    var modal = document.getElementById('admin-pin-modal');
    var pinInput = document.getElementById('admin-pin-input');
    var pinError = document.getElementById('admin-pin-error');
    if (!modal || !pinInput) return;

    pinInput.value = '';
    if (pinError) pinError.textContent = '';
    modal.hidden = false;
    marqueeState.isPaused = true;
    document.body.style.overflow = 'hidden';
    setTimeout(function () {
      pinInput.focus();
    }, 60);
  }

  function closeAdminPinModal() {
    var modal = document.getElementById('admin-pin-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    marqueeState.isPaused = false;
    document.body.style.overflow = '';
  }

  function checkAdminAccessOnLoad() {
    try {
      var params = new URLSearchParams(global.location.search);
      var hashMatches =
        global.location.hash &&
        global.location.hash.indexOf(ADMIN_CONFIG.urlParam + '=' + ADMIN_CONFIG.urlSecret) !== -1;
      if (params.get(ADMIN_CONFIG.urlParam) === ADMIN_CONFIG.urlSecret || hashMatches) {
        state.isAdminUnlocked = true;
        setTimeout(openFunnelModal, 250);
      }
    } catch (e) {
      // Ignore malformed search params
    }
  }

  /* =========================================================
     5. External Notification Dispatch + Local Backup
     ========================================================= */
  function detectProvider(url) {
    if (NOTIFICATION_CONFIG.provider && NOTIFICATION_CONFIG.provider !== 'auto') {
      return NOTIFICATION_CONFIG.provider;
    }
    if (url.indexOf('formspree.io') !== -1) return 'formspree';
    if (url.indexOf('script.google.com') !== -1) return 'google_sheets';
    return 'generic';
  }

  function sendNotificationWebhook(payload) {
    var url = (NOTIFICATION_CONFIG && NOTIFICATION_CONFIG.endpointUrl ? NOTIFICATION_CONFIG.endpointUrl : '').trim();
    if (!url) {
      return Promise.resolve({
        sentExternal: false,
        mode: 'local_only',
        message: 'Đã ghi nhận thông tin dự án và lưu dự phòng cục bộ trên trình duyệt.'
      });
    }

    var provider = detectProvider(url);
    var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timeoutId = controller
      ? setTimeout(function () {
          controller.abort();
        }, NOTIFICATION_CONFIG.timeoutMs || 8000)
      : null;

    var fetchOptions;
    if (provider === 'google_sheets') {
      // Google Apps Script Web App nhận text/plain ổn định hơn để tránh lỗi CORS preflight
      fetchOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined
      };
    } else {
      fetchOptions = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined
      };
    }

    return fetch(url, fetchOptions)
      .then(function (res) {
        if (timeoutId) clearTimeout(timeoutId);
        if (!res.ok) {
          throw new Error('HTTP ' + res.status);
        }
        return {
          sentExternal: true,
          mode: provider,
          message: 'Đã gửi thông báo đăng ký trực tiếp tới hệ thống quản trị & lưu dự phòng an toàn.'
        };
      })
      .catch(function () {
        if (timeoutId) clearTimeout(timeoutId);
        if (provider === 'google_sheets') {
          return fetch(url, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload)
          })
            .then(function () {
              return {
                sentExternal: true,
                mode: 'google_sheets_nocors',
                message: 'Đã gửi thông báo đăng ký sang Google Sheets & lưu dự phòng cục bộ.'
              };
            })
            .catch(function () {
              return {
                sentExternal: false,
                mode: 'backup_fallback',
                message:
                  'Đã lưu dự phòng thông tin đăng ký trên trình duyệt. (Chưa kết nối được tới webhook ngoài).'
              };
            });
        }
        return {
          sentExternal: false,
          mode: 'backup_fallback',
          message:
            'Đã lưu dự phòng thông tin đăng ký trên trình duyệt. (Chưa kết nối được tới webhook ngoài hoặc bị chặn CORS).'
        };
      });
  }

  /* =========================================================
     6. Form Submission & Validation
     ========================================================= */
  function bindRegistrationForm() {
    var form = document.getElementById('registration-form');
    var projectInput = document.getElementById('project-name');
    var projectError = document.getElementById('project-name-error');
    var platformSelect = document.getElementById('platform-select');
    var needSelect = document.getElementById('need-select');
    var packageSelect = document.getElementById('package-select');
    var contactInput = document.getElementById('contact-input');
    var submitBtn = document.getElementById('btn-submit-registration');
    var confirmCard = document.getElementById('registration-confirmation');
    var deliveryStatusEl = document.getElementById('confirm-delivery-status');
    var confirmGrid = document.getElementById('confirm-summary-grid');
    var btnNewReg = document.getElementById('btn-new-registration');

    if (!form) return;

    packageSelect.addEventListener('change', function () {
      updatePackageHelper();
      syncPricingSelectionVisual(packageSelect.value);
    });

    form.addEventListener('focusin', function () {
      if (!state.directFormTracked) {
        state.directFormTracked = true;
        FUNNEL.trackFormEngagement('Tương tác trực tiếp form đăng ký');
      }
    });

    projectInput.addEventListener('input', function () {
      if (projectInput.value.trim().length >= 2) {
        projectError.textContent = '';
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var projectName = projectInput.value.trim();
      if (projectName.length < 2) {
        projectError.textContent = 'Vui lòng nhập tên dự án hoặc ý tưởng (tối thiểu 2 ký tự).';
        projectInput.focus();
        return;
      }
      projectError.textContent = '';

      var selectedPkg = DATA.getPackageById(packageSelect.value);
      var selectedPlatform = platformSelect.value;
      var selectedNeed = needSelect.value;
      var rawContact = contactInput.value.trim();
      var contactVal = rawContact || 'Ẩn danh (không cung cấp liên hệ)';
      var refCode = 'STBC-' + String(Math.floor(1000 + Math.random() * 9000));
      var priceDisplay = selectedPkg.priceLabel + (selectedPkg.unitLabel === '/gói' ? '/gói' : '');

      var payload = {
        refCode: refCode,
        submittedAt: new Date().toISOString(),
        projectName: projectName,
        platform: selectedPlatform,
        packageId: selectedPkg.id,
        packageCode: selectedPkg.code,
        packageName: selectedPkg.name,
        packagePrice: priceDisplay,
        need: selectedNeed,
        contact: rawContact || 'Ẩn danh'
      };

      var originalBtnText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Đang gửi đăng ký...';
      }

      // Luôn lưu dự phòng vào localStorage & cập nhật bộ đếm phễu ngầm
      FUNNEL.trackRegistration(
        'Đăng ký: ' + selectedPkg.code + ' • ' + selectedPlatform + ' (' + projectName + ')',
        payload
      );

      sendNotificationWebhook(payload).then(function (deliveryResult) {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }

        if (deliveryStatusEl) {
          deliveryStatusEl.textContent = deliveryResult.message;
        }

        confirmGrid.innerHTML =
          '<div class="confirm-row"><span>Mã phiếu đăng ký</span><strong>' +
          escapeHtml(refCode) +
          '</strong></div>' +
          '<div class="confirm-row"><span>Tên dự án / ý tưởng</span><strong>' +
          escapeHtml(projectName) +
          '</strong></div>' +
          '<div class="confirm-row"><span>Nền tảng ưu tiên</span><strong>' +
          escapeHtml(selectedPlatform) +
          '</strong></div>' +
          '<div class="confirm-row"><span>Gói quan tâm</span><strong>' +
          escapeHtml(selectedPkg.name + ' (' + priceDisplay + ')') +
          '</strong></div>' +
          '<div class="confirm-row"><span>Nhu cầu</span><strong>' +
          escapeHtml(selectedNeed) +
          '</strong></div>' +
          '<div class="confirm-row"><span>Liên hệ (bảo mật)</span><strong>' +
          escapeHtml(contactVal) +
          '</strong></div>';

        form.hidden = true;
        confirmCard.hidden = false;
      });
    });

    if (btnNewReg) {
      btnNewReg.addEventListener('click', function () {
        form.reset();
        populateRegistrationFormSelects();
        syncPricingSelectionVisual(null);
        var contextBanner = document.getElementById('form-context-banner');
        if (contextBanner) contextBanner.hidden = true;
        confirmCard.hidden = true;
        form.hidden = false;
        state.directFormTracked = false;
        projectInput.focus();
      });
    }
  }

  /* =========================================================
     7. Global Event Listeners & Shortcuts
     ========================================================= */
  function bindEvents() {
    // Mobile drawer
    var menuToggle = document.getElementById('mobile-menu-toggle');
    var mobileDrawer = document.getElementById('mobile-nav-drawer');

    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener('click', function () {
        var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!expanded));
        mobileDrawer.hidden = expanded;
      });

      mobileDrawer.addEventListener('click', function (e) {
        if (e.target.classList.contains('mobile-nav-link') || e.target.closest('.js-select-package')) {
          menuToggle.setAttribute('aria-expanded', 'false');
          mobileDrawer.hidden = true;
        }
      });
    }

    // Article filter pills
    var filterBar = document.getElementById('article-filters');
    if (filterBar) {
      filterBar.addEventListener('click', function (e) {
        var btn = e.target.closest('.filter-pill');
        if (!btn) return;
        state.activeFilter = btn.getAttribute('data-filter');
        filterBar.querySelectorAll('.filter-pill').forEach(function (pill) {
          pill.classList.toggle('active', pill === btn);
        });
        renderArticlesMarquee();
      });
    }

    // Diagnostic tabs
    var diagTabs = document.getElementById('diagnostic-tabs');
    if (diagTabs) {
      diagTabs.addEventListener('click', function (e) {
        var btn = e.target.closest('.tab-btn');
        if (!btn) return;
        var sampleId = btn.getAttribute('data-sample-id');
        if (sampleId === state.activeSampleId) return;
        state.activeSampleId = sampleId;
        renderDiagnosticTabs();
        renderDiagnosticPanel();
        var sample = DATA.getSampleById(sampleId);
        FUNNEL.trackContentRead('Xem mẫu chẩn đoán: ' + sample.shortTitle);
      });
    }

    // Delegated clicks for packages, pricing cards, samples, and articles
    document.addEventListener('click', function (e) {
      var pkgBtn = e.target.closest('.js-select-package');
      if (pkgBtn) {
        var pkgId = pkgBtn.getAttribute('data-package-id') || 'pkg-0';
        var source = pkgBtn.getAttribute('data-source') || 'Chọn gói';
        var pkg = DATA.getPackageById(pkgId);
        navigateToFormWithSelection({
          packageId: pkg.id,
          need: pkg.defaultNeed,
          contextMessage: 'Đang chọn: ' + pkg.name + ' (' + pkg.priceLabel + ')',
          funnelLabel: source + ' (' + pkg.code + ')'
        });
        return;
      }

      // Click trực tiếp lên thẻ bảng giá (ngoài nút CTA) để làm nổi bật thẻ & đồng bộ xuống form
      var pricingCard = e.target.closest('#pricing-grid .pricing-card');
      if (pricingCard) {
        var cardPkgId = pricingCard.getAttribute('data-package-id');
        var cardPkg = DATA.getPackageById(cardPkgId);
        applySelectionToForm({
          packageId: cardPkg.id,
          need: cardPkg.defaultNeed,
          contextMessage: 'Đang chọn: ' + cardPkg.name + ' (' + cardPkg.priceLabel + ')',
          funnelLabel: 'Chọn thẻ bảng giá: ' + cardPkg.code
        });
        return;
      }

      var sampleBtn = e.target.closest('.js-use-sample');
      if (sampleBtn) {
        var sampleId = sampleBtn.getAttribute('data-sample-id');
        var sample = DATA.getSampleById(sampleId);
        navigateToFormWithSelection({
          platform: sample.targetPlatform,
          packageId: sample.recommendedPackageId,
          need: sample.recommendedNeed,
          contextMessage:
            'Đang dùng gợi ý từ "' +
            sample.shortTitle +
            '" (tự động chọn nền tảng: ' +
            sample.targetPlatform +
            ')',
          funnelLabel: 'Dùng mẫu chẩn đoán: ' + sample.shortTitle
        });
        return;
      }

      var articleCard = e.target.closest('.js-open-article');
      if (articleCard) {
        if (marqueeState.didDrag) return;
        openArticleModal(articleCard.getAttribute('data-article-id'));
        return;
      }

      var caseCard = e.target.closest('.js-open-case-study');
      if (caseCard) {
        openCaseStudyModal(caseCard.getAttribute('data-case-id'));
      }
    });

    // Hỗ trợ Enter/Space trên thẻ bài viết & thẻ Case Study cho accessibility
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        var focusedArticle = document.activeElement && document.activeElement.closest('.js-open-article');
        if (focusedArticle && e.target === focusedArticle) {
          e.preventDefault();
          openArticleModal(focusedArticle.getAttribute('data-article-id'));
          return;
        }
        var focusedCase = document.activeElement && document.activeElement.closest('.js-open-case-study');
        if (focusedCase && e.target === focusedCase) {
          e.preventDefault();
          openCaseStudyModal(focusedCase.getAttribute('data-case-id'));
        }
      }
    });

    // Case Study Modal controls
    var caseClose = document.getElementById('case-modal-close');
    var caseCloseBtn = document.getElementById('case-modal-close-btn');
    var caseApplyBtn = document.getElementById('case-modal-apply-btn');
    var caseModal = document.getElementById('case-study-modal');

    if (caseClose) caseClose.addEventListener('click', closeCaseStudyModal);
    if (caseCloseBtn) caseCloseBtn.addEventListener('click', closeCaseStudyModal);
    if (caseModal) {
      caseModal.addEventListener('click', function (e) {
        if (e.target === caseModal) closeCaseStudyModal();
      });
    }
    if (caseApplyBtn) {
      caseApplyBtn.addEventListener('click', function () {
        var cs = DATA.getCaseStudyById(state.activeCaseStudyId);
        closeCaseStudyModal();
        navigateToFormWithSelection({
          platform: cs ? cs.recommendedPlatform : 'TikTok',
          packageId: state.selectedPackageId || 'pkg-0',
          need: 'Cả hai',
          contextMessage: cs
            ? 'Áp dụng hướng tiếp cận Case Study: "' + cs.industryName + '"'
            : 'Áp dụng từ Case Study ngành nghề',
          funnelLabel: 'Áp dụng từ Case Study -> Mở form'
        });
      });
    }

    // Article Modal controls
    var artClose = document.getElementById('article-modal-close');
    var artCloseBtn = document.getElementById('article-modal-close-btn');
    var artApplyBtn = document.getElementById('article-modal-apply-btn');
    var artModal = document.getElementById('article-modal');

    if (artClose) artClose.addEventListener('click', closeArticleModal);
    if (artCloseBtn) artCloseBtn.addEventListener('click', closeArticleModal);
    if (artModal) {
      artModal.addEventListener('click', function (e) {
        if (e.target === artModal) closeArticleModal();
      });
    }
    if (artApplyBtn) {
      artApplyBtn.addEventListener('click', function () {
        var article = DATA.getArticleById(state.activeArticleId);
        closeArticleModal();
        navigateToFormWithSelection({
          platform: article ? article.recommendedPlatform : 'TikTok',
          packageId: state.selectedPackageId || 'pkg-0',
          need: 'Cả hai',
          contextMessage: article
            ? 'Áp dụng kiến thức từ bài: "' + article.title.slice(0, 62) + '..."'
            : 'Áp dụng từ bài viết Kiến thức SEO',
          funnelLabel: 'Áp dụng từ bài viết -> Mở form'
        });
      });
    }

    // Admin PIN Modal controls
    var pinModal = document.getElementById('admin-pin-modal');
    var pinClose = document.getElementById('admin-pin-close');
    var pinCancel = document.getElementById('admin-pin-cancel');
    var pinForm = document.getElementById('admin-pin-form');
    var pinInput = document.getElementById('admin-pin-input');
    var pinError = document.getElementById('admin-pin-error');

    if (pinClose) pinClose.addEventListener('click', closeAdminPinModal);
    if (pinCancel) pinCancel.addEventListener('click', closeAdminPinModal);
    if (pinModal) {
      pinModal.addEventListener('click', function (e) {
        if (e.target === pinModal) closeAdminPinModal();
      });
    }
    if (pinForm) {
      pinForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var entered = pinInput ? pinInput.value.trim() : '';
        if (entered === ADMIN_CONFIG.pinCode) {
          state.isAdminUnlocked = true;
          closeAdminPinModal();
          openFunnelModal();
        } else if (pinError) {
          pinError.textContent = 'Mã PIN quản trị chưa đúng.';
          if (pinInput) pinInput.focus();
        }
      });
    }

    // Hidden Funnel Modal controls
    var funnelModal = document.getElementById('funnel-modal');
    var funnelClose = document.getElementById('funnel-modal-close');
    var funnelDone = document.getElementById('funnel-modal-done-btn');
    var funnelReset = document.getElementById('funnel-reset-btn');

    if (funnelClose) funnelClose.addEventListener('click', closeFunnelModal);
    if (funnelDone) funnelDone.addEventListener('click', closeFunnelModal);
    if (funnelModal) {
      funnelModal.addEventListener('click', function (e) {
        if (e.target === funnelModal) closeFunnelModal();
      });
    }
    if (funnelReset) {
      funnelReset.addEventListener('click', function () {
        FUNNEL.reset();
        renderFunnelModalContent();
      });
    }

    global.addEventListener('seoFunnelUpdated', function () {
      var modal = document.getElementById('funnel-modal');
      if (modal && !modal.hidden) {
        renderFunnelModalContent();
      }
    });

    // Phím tắt ẩn Ctrl + Shift + A hoặc Alt + Shift + A cho Quản trị viên & Escape để đóng Modal
    document.addEventListener('keydown', function (e) {
      var isKeyA = e.code === 'KeyA' || (e.key && e.key.toLowerCase() === 'a');
      var isAdminCombo = ((e.ctrlKey || e.metaKey) && e.shiftKey && isKeyA) || (e.altKey && e.shiftKey && isKeyA);
      if (isAdminCombo) {
        e.preventDefault();
        e.stopPropagation();
        if (state.isAdminUnlocked) {
          openFunnelModal();
        } else {
          openAdminPinModal();
        }
        return;
      }

      if (e.key === 'Escape') {
        closeArticleModal();
        closeCaseStudyModal();
        closeFunnelModal();
        closeAdminPinModal();
      }
    });

    // Kênh mở Admin dự phòng ẩn (nhấn 5 lần liên tiếp vào dòng bản quyền ở Footer)
    var footerCopyright = document.querySelector('.footer-bottom span:first-child');
    if (footerCopyright) {
      var secretClicks = 0;
      var secretTimer = null;
      footerCopyright.addEventListener('click', function () {
        secretClicks += 1;
        if (secretTimer) clearTimeout(secretTimer);
        secretTimer = setTimeout(function () {
          secretClicks = 0;
        }, 1800);
        if (secretClicks >= 5) {
          secretClicks = 0;
          if (state.isAdminUnlocked) {
            openFunnelModal();
          } else {
            openAdminPinModal();
          }
        }
      });
    }
  }

  /* =========================================================
     8. Initialize
     ========================================================= */
  document.addEventListener('DOMContentLoaded', function () {
    renderPainPoints();
    renderArticlesMarquee();
    startArticlesMarqueeLoop();
    renderDiagnosticTabs();
    renderDiagnosticPanel();
    renderCaseStudies();
    bindCaseStudyCarousel();
    renderPricing();
    renderCommitments();
    renderProcess();
    populateRegistrationFormSelects();
    bindRegistrationForm();
    bindEvents();

    FUNNEL.trackPageView();
    checkAdminAccessOnLoad();
  });
})(window);
