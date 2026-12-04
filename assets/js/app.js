/**
 * SEO to be CEO — Main Application Logic
 * Kết nối dữ liệu trung tâm (window.SEO_DATA) với giao diện và bộ đếm phễu (window.SEO_FUNNEL).
 */
(function (global) {
  'use strict';

  var DATA = global.SEO_DATA;
  var FUNNEL = global.SEO_FUNNEL;

  if (!DATA || !FUNNEL) {
    return;
  }

  var state = {
    activeFilter: 'Tất cả',
    activeSampleId: DATA.diagnosticSamples[0].id,
    activeArticleId: null,
    directFormTracked: false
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
     1. Render Static/Data-driven Sections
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

  function renderArticles() {
    var container = document.getElementById('articles-grid');
    if (!container) return;

    var filtered = DATA.articles.filter(function (art) {
      if (state.activeFilter === 'Tất cả') return true;
      return art.category === state.activeFilter || art.tags.indexOf(state.activeFilter) !== -1;
    });

    container.innerHTML = filtered
      .map(function (art) {
        return (
          '<article class="article-card">' +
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
          '<span class="read-time">Chủ đề: ' +
          escapeHtml(art.tags.join(' • ')) +
          '</span>' +
          '<button type="button" class="btn-read-article js-open-article" data-article-id="' +
          escapeHtml(art.id) +
          '">Đọc bài viết →</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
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

    var stepsHtml = sample.nextSteps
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
      '<p class="diag-status"><strong>Hiện trạng:</strong> ' +
      escapeHtml(sample.currentStatus) +
      '</p>' +
      '</div>' +
      '</div>' +
      '<div class="diag-grid">' +
      '<div class="diag-box">' +
      '<h4>3 lỗi hiển thị &amp; tìm kiếm thường gặp</h4>' +
      '<div class="error-list">' +
      errorsHtml +
      '</div>' +
      '</div>' +
      '<div class="diag-box">' +
      '<h4>Bộ từ khóa / chủ đề gợi ý</h4>' +
      '<div class="keyword-chips">' +
      keywordsHtml +
      '</div>' +
      '<h4>Bước làm tiếp theo</h4>' +
      '<ol class="next-steps-list">' +
      stepsHtml +
      '</ol>' +
      '</div>' +
      '</div>' +
      '<div class="optimization-box">' +
      '<h4>' +
      escapeHtml(sample.sampleOptimization.title) +
      '</h4>' +
      '<div class="before-after-grid">' +
      baHtml +
      '</div>' +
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

  function renderPricing() {
    var grid = document.getElementById('pricing-grid');
    if (!grid) return;

    grid.innerHTML = DATA.packages
      .map(function (pkg) {
        var featuresHtml = pkg.features
          .map(function (feat) {
            return '<li>' + escapeHtml(feat) + '</li>';
          })
          .join('');

        return (
          '<article class="pricing-card ' +
          (pkg.featured ? 'featured' : '') +
          '">' +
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
          (pkg.featured ? 'btn-primary' : 'btn-outline') +
          ' btn-block js-select-package" data-package-id="' +
          escapeHtml(pkg.id) +
          '" data-source="Bảng giá ' +
          escapeHtml(pkg.code) +
          '">' +
          escapeHtml(pkg.ctaLabel) +
          '</button>' +
          '</article>'
        );
      })
      .join('');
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
     2. Unified Form Navigation & Pre-fill Helper
     ========================================================= */
  function navigateToFormWithSelection(options) {
    var opts = options || {};
    var form = document.getElementById('registration-form');
    var confirmCard = document.getElementById('registration-confirmation');
    var platformSelect = document.getElementById('platform-select');
    var needSelect = document.getElementById('need-select');
    var packageSelect = document.getElementById('package-select');
    var contextBanner = document.getElementById('form-context-banner');
    var contextText = document.getElementById('form-context-text');
    var registerSection = document.getElementById('dang-ky');

    if (form && confirmCard) {
      form.hidden = false;
      confirmCard.hidden = true;
    }

    if (opts.packageId && packageSelect) {
      packageSelect.value = opts.packageId;
      updatePackageHelper();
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
    FUNNEL.trackFormEngagement(opts.funnelLabel || 'Mở form đăng ký');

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
    document.body.style.overflow = 'hidden';

    FUNNEL.trackContentRead('Đọc bài: ' + article.title.slice(0, 48) + '...');
  }

  function closeArticleModal() {
    var modal = document.getElementById('article-modal');
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  /* =========================================================
     4. Funnel Demo Modal
     ========================================================= */
  function renderFunnelModalContent() {
    var stats = FUNNEL.getStats();
    var statsGrid = document.getElementById('funnel-stats-grid');
    var ratesBox = document.getElementById('funnel-rates-box');
    var eventsList = document.getElementById('funnel-events-list');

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
    document.body.style.overflow = 'hidden';
  }

  function closeFunnelModal() {
    var modal = document.getElementById('funnel-modal');
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  /* =========================================================
     5. Form Submission & Validation
     ========================================================= */
  function bindRegistrationForm() {
    var form = document.getElementById('registration-form');
    var projectInput = document.getElementById('project-name');
    var projectError = document.getElementById('project-name-error');
    var platformSelect = document.getElementById('platform-select');
    var needSelect = document.getElementById('need-select');
    var packageSelect = document.getElementById('package-select');
    var contactInput = document.getElementById('contact-input');
    var confirmCard = document.getElementById('registration-confirmation');
    var confirmGrid = document.getElementById('confirm-summary-grid');
    var btnNewReg = document.getElementById('btn-new-registration');

    if (!form) return;

    packageSelect.addEventListener('change', updatePackageHelper);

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
      var contactVal = contactInput.value.trim() || 'Ẩn danh (không cung cấp liên hệ)';
      var refCode = 'STBC-' + String(Math.floor(1000 + Math.random() * 9000));

      FUNNEL.trackRegistration(
        'Đăng ký: ' + selectedPkg.code + ' • ' + selectedPlatform + ' (' + projectName + ')'
      );

      var priceDisplay = selectedPkg.priceLabel + (selectedPkg.unitLabel === '/gói' ? '/gói' : '');

      confirmGrid.innerHTML =
        '<div class="confirm-row"><span>Mã phiếu thử nghiệm</span><strong>' +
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

    if (btnNewReg) {
      btnNewReg.addEventListener('click', function () {
        form.reset();
        populateRegistrationFormSelects();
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
     6. Global Event Listeners & Mobile Menu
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
        renderArticles();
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

    // Delegated clicks for packages, samples, articles, and funnel modal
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

      var articleBtn = e.target.closest('.js-open-article');
      if (articleBtn) {
        openArticleModal(articleBtn.getAttribute('data-article-id'));
        return;
      }

      var funnelBtn = e.target.closest('.js-open-funnel');
      if (funnelBtn) {
        openFunnelModal();
      }
    });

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
          packageId: 'pkg-0',
          need: 'Cả hai',
          contextMessage: article
            ? 'Áp dụng kiến thức từ bài: "' + article.title.slice(0, 62) + '..."'
            : 'Áp dụng từ bài viết Kiến thức SEO',
          funnelLabel: 'Áp dụng từ bài viết -> Mở form'
        });
      });
    }

    // Funnel Modal controls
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

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeArticleModal();
        closeFunnelModal();
      }
    });
  }

  /* =========================================================
     7. Initialize
     ========================================================= */
  document.addEventListener('DOMContentLoaded', function () {
    renderPainPoints();
    renderArticles();
    renderDiagnosticTabs();
    renderDiagnosticPanel();
    renderPricing();
    renderCommitments();
    renderProcess();
    populateRegistrationFormSelects();
    bindRegistrationForm();
    bindEvents();

    FUNNEL.trackPageView();
  });
})(window);
