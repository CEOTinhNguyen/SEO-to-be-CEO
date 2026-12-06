/**
 * =========================================================================
 * CẤU HÌNH API WEB3FORMS GỬI THÔNG BÁO ĐĂNG KÝ VỀ EMAIL
 * =========================================================================
 * Đổi Access Key bên dưới nếu bạn muốn gửi thông báo về một địa chỉ Email khác
 * tại https://web3forms.com
 * =========================================================================
 */
const WEB3FORMS_ACCESS_KEY = "11bf5286-6b5b-44ec-ac5f-6be67e211170";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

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

  function getArticleThumbSvg(articleId) {
    var visuals = {
      'art-1':
        '<svg viewBox="0 0 320 180" fill="none" aria-hidden="true">' +
        '<rect width="320" height="180" fill="#F0FDFA"/>' +
        '<rect x="24" y="24" width="272" height="132" rx="14" fill="#FFFFFF" stroke="#CCFBF1" stroke-width="2"/>' +
        '<rect x="42" y="44" width="170" height="26" rx="13" fill="#0A2540"/>' +
        '<circle cx="56" cy="57" r="5" stroke="#2DD4BF" stroke-width="2"/>' +
        '<line x1="60" y1="61" x2="64" y2="65" stroke="#2DD4BF" stroke-width="2" stroke-linecap="round"/>' +
        '<rect x="72" y="54" width="112" height="6" rx="3" fill="#5EEAD4"/>' +
        '<path d="M46 126L88 102L126 112L172 82L218 90L268 58" stroke="#0D9488" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="268" cy="58" r="6" fill="#0A2540" stroke="#5EEAD4" stroke-width="2.5"/>' +
        '<rect x="42" y="136" width="84" height="8" rx="4" fill="#CBD5E1"/>' +
        '<rect x="136" y="136" width="60" height="8" rx="4" fill="#99F6E4"/>' +
        '</svg>',
      'art-2':
        '<svg viewBox="0 0 320 180" fill="none" aria-hidden="true">' +
        '<rect width="320" height="180" fill="#0A2540"/>' +
        '<rect x="24" y="26" width="80" height="128" rx="12" fill="#12365C" stroke="#2DD4BF" stroke-width="1.5"/>' +
        '<circle cx="64" cy="64" r="16" fill="#0D9488"/>' +
        '<polygon points="60,57 72,64 60,71" fill="#FFFFFF"/>' +
        '<rect x="38" y="94" width="52" height="7" rx="3.5" fill="#5EEAD4"/>' +
        '<rect x="38" y="108" width="40" height="6" rx="3" fill="#94A3B8"/>' +
        '<rect x="122" y="26" width="174" height="128" rx="12" fill="#FFFFFF"/>' +
        '<rect x="138" y="42" width="142" height="22" rx="6" fill="#F1F5F9"/>' +
        '<circle cx="152" cy="53" r="5" stroke="#0D9488" stroke-width="2"/>' +
        '<rect x="164" y="50" width="84" height="6" rx="3" fill="#0A2540"/>' +
        '<rect x="138" y="76" width="142" height="12" rx="4" fill="#CCFBF1"/>' +
        '<rect x="138" y="96" width="110" height="8" rx="4" fill="#CBD5E1"/>' +
        '<rect x="138" y="112" width="128" height="8" rx="4" fill="#E2E8F0"/>' +
        '</svg>',
      'art-3':
        '<svg viewBox="0 0 320 180" fill="none" aria-hidden="true">' +
        '<rect width="320" height="180" fill="#F8FAFC"/>' +
        '<circle cx="96" cy="90" r="46" fill="#0A2540"/>' +
        '<circle cx="96" cy="90" r="22" fill="#0D9488"/>' +
        '<circle cx="96" cy="90" r="8" fill="#FFFFFF"/>' +
        '<path d="M156 62H272M156 90H252M156 118H232" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M156 62H238" stroke="#0D9488" stroke-width="8" stroke-linecap="round"/>' +
        '<rect x="244" y="50" width="44" height="24" rx="12" fill="#CCFBF1"/>' +
        '<text x="266" y="66" text-anchor="middle" fill="#0F766E" font-size="11" font-weight="700">1-2</text>' +
        '</svg>',
      'art-4':
        '<svg viewBox="0 0 320 180" fill="none" aria-hidden="true">' +
        '<rect width="320" height="180" fill="#F0FDFA"/>' +
        '<rect x="44" y="22" width="232" height="136" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
        '<rect x="64" y="38" width="18" height="18" rx="5" fill="#0D9488"/>' +
        '<path d="M69 47L72 50L78 44" stroke="#FFF" stroke-width="2" stroke-linecap="round"/>' +
        '<rect x="92" y="43" width="150" height="8" rx="4" fill="#0A2540"/>' +
        '<rect x="64" y="68" width="18" height="18" rx="5" fill="#0D9488"/>' +
        '<path d="M69 77L72 80L78 74" stroke="#FFF" stroke-width="2" stroke-linecap="round"/>' +
        '<rect x="92" y="73" width="132" height="8" rx="4" fill="#475569"/>' +
        '<rect x="64" y="98" width="18" height="18" rx="5" fill="#0D9488"/>' +
        '<path d="M69 107L72 110L78 104" stroke="#FFF" stroke-width="2" stroke-linecap="round"/>' +
        '<rect x="92" y="103" width="160" height="8" rx="4" fill="#475569"/>' +
        '<rect x="64" y="128" width="18" height="18" rx="5" fill="#99F6E4"/>' +
        '<rect x="92" y="133" width="118" height="8" rx="4" fill="#94A3B8"/>' +
        '</svg>',
      'art-5':
        '<svg viewBox="0 0 320 180" fill="none" aria-hidden="true">' +
        '<rect width="320" height="180" fill="#0F2F52"/>' +
        '<rect x="26" y="34" width="84" height="32" rx="16" fill="#1E4B7A"/>' +
        '<text x="68" y="54" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="700">Sản phẩm</text>' +
        '<rect x="118" y="34" width="88" height="32" rx="16" fill="#0D9488"/>' +
        '<text x="162" y="54" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">Ngân sách</text>' +
        '<rect x="214" y="34" width="80" height="32" rx="16" fill="#1E4B7A"/>' +
        '<text x="254" y="54" text-anchor="middle" fill="#5EEAD4" font-size="11" font-weight="700">Khu vực</text>' +
        '<path d="M160 76V96" stroke="#5EEAD4" stroke-width="2.5" stroke-linecap="round"/>' +
        '<rect x="44" y="104" width="232" height="44" rx="22" fill="#FFFFFF"/>' +
        '<circle cx="70" cy="126" r="8" stroke="#0D9488" stroke-width="2.5"/>' +
        '<line x1="76" y1="132" x2="82" y2="138" stroke="#0D9488" stroke-width="2.5" stroke-linecap="round"/>' +
        '<rect x="94" y="121" width="156" height="10" rx="5" fill="#0A2540"/>' +
        '</svg>',
      'art-6':
        '<svg viewBox="0 0 320 180" fill="none" aria-hidden="true">' +
        '<rect width="320" height="180" fill="#F8FAFC"/>' +
        '<rect x="32" y="28" width="256" height="124" rx="14" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>' +
        '<rect x="52" y="46" width="160" height="14" rx="7" fill="#0D9488"/>' +
        '<rect x="52" y="70" width="216" height="8" rx="4" fill="#CBD5E1"/>' +
        '<rect x="52" y="84" width="190" height="8" rx="4" fill="#E2E8F0"/>' +
        '<rect x="52" y="108" width="104" height="28" rx="8" fill="#0A2540"/>' +
        '<text x="104" y="126" text-anchor="middle" fill="#5EEAD4" font-size="11" font-weight="700">CTR +45%</text>' +
        '<rect x="168" y="108" width="100" height="28" rx="8" fill="#F0FDFA" stroke="#0D9488"/>' +
        '<text x="218" y="126" text-anchor="middle" fill="#0F766E" font-size="11" font-weight="700">Đúng Intent</text>' +
        '</svg>',
      'art-7':
        '<svg viewBox="0 0 320 180" fill="none" aria-hidden="true">' +
        '<rect width="320" height="180" fill="#F0FDFA"/>' +
        '<rect x="36" y="24" width="248" height="32" rx="8" fill="#0A2540"/>' +
        '<text x="58" y="45" fill="#5EEAD4" font-size="13" font-weight="800">H1</text>' +
        '<rect x="90" y="36" width="150" height="8" rx="4" fill="#FFFFFF"/>' +
        '<rect x="56" y="68" width="228" height="26" rx="7" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.5"/>' +
        '<text x="74" y="85" fill="#0D9488" font-size="12" font-weight="800">H2</text>' +
        '<rect x="104" y="77" width="130" height="7" rx="3.5" fill="#0A2540"/>' +
        '<rect x="76" y="104" width="208" height="22" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>' +
        '<text x="92" y="119" fill="#64748B" font-size="11" font-weight="700">H3</text>' +
        '<rect x="120" y="112" width="115" height="6" rx="3" fill="#94A3B8"/>' +
        '<rect x="76" y="134" width="208" height="22" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>' +
        '<text x="92" y="149" fill="#64748B" font-size="11" font-weight="700">H3</text>' +
        '<rect x="120" y="142" width="96" height="6" rx="3" fill="#94A3B8"/>' +
        '</svg>',
      'art-8':
        '<svg viewBox="0 0 320 180" fill="none" aria-hidden="true">' +
        '<rect width="320" height="180" fill="#0A2540"/>' +
        '<rect x="32" y="26" width="144" height="96" rx="12" fill="#12365C" stroke="#5EEAD4" stroke-width="1.5"/>' +
        '<circle cx="72" cy="60" r="12" fill="#2DD4BF"/>' +
        '<path d="M46 106L84 74L114 96L138 78L164 106H46Z" fill="#0D9488"/>' +
        '<rect x="32" y="132" width="144" height="24" rx="6" fill="#FFFFFF"/>' +
        '<text x="104" y="148" text-anchor="middle" fill="#0A2540" font-size="10" font-weight="700">ALT: qua-tang.jpg</text>' +
        '<rect x="192" y="26" width="96" height="130" rx="14" fill="#FFFFFF"/>' +
        '<rect x="206" y="42" width="68" height="22" rx="6" fill="#CCFBF1"/>' +
        '<text x="240" y="57" text-anchor="middle" fill="#0F766E" font-size="10" font-weight="800">HOOK</text>' +
        '<circle cx="240" cy="96" r="16" fill="#0A2540"/>' +
        '<polygon points="236,89 248,96 236,103" fill="#5EEAD4"/>' +
        '<rect x="212" y="124" width="56" height="6" rx="3" fill="#94A3B8"/>' +
        '</svg>',
      'art-9':
        '<svg viewBox="0 0 320 180" fill="none" aria-hidden="true">' +
        '<rect width="320" height="180" fill="#F8FAFC"/>' +
        '<rect x="28" y="24" width="264" height="132" rx="14" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>' +
        '<rect x="54" y="102" width="26" height="34" rx="4" fill="#CCFBF1"/>' +
        '<rect x="94" y="84" width="26" height="52" rx="4" fill="#5EEAD4"/>' +
        '<rect x="134" y="68" width="26" height="68" rx="4" fill="#0D9488"/>' +
        '<rect x="174" y="48" width="26" height="88" rx="4" fill="#0A2540"/>' +
        '<rect x="216" y="48" width="58" height="24" rx="8" fill="#F0FDFA" stroke="#0D9488"/>' +
        '<text x="245" y="64" text-anchor="middle" fill="#0F766E" font-size="10" font-weight="800">CTR ↑</text>' +
        '<rect x="216" y="82" width="58" height="24" rx="8" fill="#0A2540"/>' +
        '<text x="245" y="98" text-anchor="middle" fill="#5EEAD4" font-size="10" font-weight="800">Clicks</text>' +
        '</svg>',
      'art-10':
        '<svg viewBox="0 0 320 180" fill="none" aria-hidden="true">' +
        '<rect width="320" height="180" fill="#F0FDFA"/>' +
        '<path d="M24 120H296M80 24V156M220 24V156" stroke="#CCFBF1" stroke-width="4"/>' +
        '<circle cx="150" cy="88" r="46" fill="rgba(13,148,136,0.14)" stroke="#0D9488" stroke-dasharray="5 4" stroke-width="2"/>' +
        '<path d="M150 42C132 42 118 56 118 74C118 98 150 124 150 124C150 124 182 98 182 74C182 56 168 42 150 42Z" fill="#0A2540"/>' +
        '<circle cx="150" cy="74" r="11" fill="#5EEAD4"/>' +
        '<rect x="96" y="136" width="108" height="22" rx="11" fill="#FFFFFF" stroke="#0D9488"/>' +
        '<text x="150" y="151" text-anchor="middle" fill="#0F766E" font-size="10" font-weight="700">Khu vực KTX / ĐH</text>' +
        '</svg>'
    };
    return visuals[articleId] || visuals['art-1'];
  }

  function getCaseBannerSvg(caseId) {
    var banners = {
      'cs-ai-tools':
        '<svg viewBox="0 0 360 180" fill="none" aria-hidden="true">' +
        '<rect width="360" height="180" fill="#0A2540"/>' +
        '<circle cx="300" cy="36" r="54" fill="#0D9488" opacity="0.24"/>' +
        '<rect x="28" y="34" width="170" height="112" rx="14" fill="#12365C" stroke="#2DD4BF" stroke-width="1.5"/>' +
        '<rect x="44" y="54" width="106" height="10" rx="5" fill="#5EEAD4"/>' +
        '<rect x="44" y="74" width="136" height="8" rx="4" fill="#94A3B8"/>' +
        '<rect x="44" y="90" width="118" height="8" rx="4" fill="#94A3B8"/>' +
        '<rect x="44" y="112" width="76" height="20" rx="10" fill="#0D9488"/>' +
        '<text x="82" y="126" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="800">AI PROMPT</text>' +
        '<path d="M256 54L264 74L284 82L264 90L256 110L248 90L228 82L248 74L256 54Z" fill="#5EEAD4"/>' +
        '<circle cx="298" cy="116" r="14" fill="#2DD4BF" opacity="0.8"/>' +
        '</svg>',
      'cs-ecommerce':
        '<svg viewBox="0 0 360 180" fill="none" aria-hidden="true">' +
        '<rect width="360" height="180" fill="#F0FDFA"/>' +
        '<rect x="30" y="34" width="110" height="112" rx="14" fill="#FFFFFF" stroke="#0D9488" stroke-width="2"/>' +
        '<path d="M62 66H108L102 114H68L62 66Z" fill="#0A2540"/>' +
        '<path d="M74 66C74 56 96 56 96 66" stroke="#0D9488" stroke-width="3"/>' +
        '<rect x="164" y="38" width="166" height="46" rx="12" fill="#0A2540"/>' +
        '<text x="247" y="66" text-anchor="middle" fill="#5EEAD4" font-size="13" font-weight="800">TikTok Shop • Shopee</text>' +
        '<rect x="164" y="96" width="166" height="50" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>' +
        '<rect x="180" y="114" width="90" height="8" rx="4" fill="#0D9488"/>' +
        '<rect x="282" y="109" width="34" height="18" rx="9" fill="#CCFBF1"/>' +
        '</svg>',
      'cs-wellness':
        '<svg viewBox="0 0 360 180" fill="none" aria-hidden="true">' +
        '<rect width="360" height="180" fill="#ECFDF5"/>' +
        '<circle cx="110" cy="90" r="52" fill="#FFFFFF" stroke="#0D9488" stroke-width="2"/>' +
        '<path d="M88 92C88 74 106 60 128 62C128 84 114 102 88 92Z" fill="#0D9488"/>' +
        '<path d="M110 112C102 96 112 80 130 78" stroke="#0A2540" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="184" y="42" width="144" height="28" rx="14" fill="#0A2540"/>' +
        '<text x="256" y="60" text-anchor="middle" fill="#5EEAD4" font-size="11" font-weight="700">100% Minh bạch Calo</text>' +
        '<rect x="184" y="82" width="144" height="56" rx="12" fill="#FFFFFF" stroke="#A7F3D0"/>' +
        '<rect x="200" y="98" width="110" height="8" rx="4" fill="#0D9488"/>' +
        '<rect x="200" y="114" width="84" height="8" rx="4" fill="#94A3B8"/>' +
        '</svg>',
      'cs-pet-urban':
        '<svg viewBox="0 0 360 180" fill="none" aria-hidden="true">' +
        '<rect width="360" height="180" fill="#F8FAFC"/>' +
        '<rect x="28" y="28" width="304" height="124" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>' +
        '<circle cx="96" cy="98" r="22" fill="#0A2540"/>' +
        '<circle cx="72" cy="70" r="9" fill="#0D9488"/>' +
        '<circle cx="96" cy="60" r="9" fill="#0D9488"/>' +
        '<circle cx="120" cy="70" r="9" fill="#0D9488"/>' +
        '<rect x="152" y="54" width="152" height="28" rx="14" fill="#F0FDFA" stroke="#0D9488"/>' +
        '<text x="228" y="72" text-anchor="middle" fill="#0F766E" font-size="11" font-weight="700">Local Maps • Gần đây</text>' +
        '<rect x="152" y="96" width="144" height="10" rx="5" fill="#0A2540"/>' +
        '<rect x="152" y="114" width="108" height="8" rx="4" fill="#94A3B8"/>' +
        '</svg>',
      'cs-skills-edu':
        '<svg viewBox="0 0 360 180" fill="none" aria-hidden="true">' +
        '<rect width="360" height="180" fill="#0F2F52"/>' +
        '<polygon points="104,48 164,74 104,100 44,74" fill="#2DD4BF"/>' +
        '<path d="M68 86V116C68 124 140 124 140 116V86" stroke="#FFFFFF" stroke-width="3" fill="none"/>' +
        '<rect x="190" y="44" width="136" height="92" rx="12" fill="#FFFFFF"/>' +
        '<rect x="206" y="62" width="104" height="10" rx="5" fill="#0A2540"/>' +
        '<rect x="206" y="82" width="88" height="8" rx="4" fill="#0D9488"/>' +
        '<rect x="206" y="102" width="96" height="18" rx="9" fill="#CCFBF1"/>' +
        '<text x="254" y="115" text-anchor="middle" fill="#0F766E" font-size="10" font-weight="800">HỌC THỬ NGAY</text>' +
        '</svg>',
      'cs-green-eco':
        '<svg viewBox="0 0 360 180" fill="none" aria-hidden="true">' +
        '<rect width="360" height="180" fill="#F0FDF4"/>' +
        '<circle cx="102" cy="90" r="46" fill="#0D9488"/>' +
        '<path d="M84 88L102 64L120 88M120 96L102 120L84 96" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="172" y="42" width="156" height="96" rx="14" fill="#FFFFFF" stroke="#BBF7D0" stroke-width="2"/>' +
        '<rect x="190" y="60" width="120" height="12" rx="6" fill="#0A2540"/>' +
        '<rect x="190" y="82" width="96" height="8" rx="4" fill="#0D9488"/>' +
        '<rect x="190" y="102" width="110" height="18" rx="9" fill="#DCFCE7"/>' +
        '<text x="245" y="115" text-anchor="middle" fill="#166534" font-size="10" font-weight="700">Tái chế &amp; Bền vững</text>' +
        '</svg>',
      'cs-creative-ugc':
        '<svg viewBox="0 0 360 180" fill="none" aria-hidden="true">' +
        '<rect width="360" height="180" fill="#0A2540"/>' +
        '<rect x="34" y="30" width="116" height="120" rx="14" fill="#12365C" stroke="#5EEAD4" stroke-width="2"/>' +
        '<circle cx="92" cy="84" r="22" fill="#0D9488"/>' +
        '<polygon points="86,74 104,84 86,94" fill="#FFFFFF"/>' +
        '<rect x="52" y="122" width="80" height="8" rx="4" fill="#5EEAD4"/>' +
        '<rect x="172" y="36" width="154" height="108" rx="14" fill="#FFFFFF"/>' +
        '<rect x="190" y="54" width="118" height="12" rx="6" fill="#0A2540"/>' +
        '<rect x="190" y="76" width="96" height="8" rx="4" fill="#94A3B8"/>' +
        '<rect x="190" y="98" width="108" height="24" rx="12" fill="#F0FDFA" stroke="#0D9488"/>' +
        '<text x="244" y="114" text-anchor="middle" fill="#0F766E" font-size="10" font-weight="800">UGC • PORTFOLIO</text>' +
        '</svg>',
      'cs-local-travel':
        '<svg viewBox="0 0 360 180" fill="none" aria-hidden="true">' +
        '<rect width="360" height="180" fill="#F0FDFA"/>' +
        '<path d="M24 148L98 78L152 122L214 58L298 148H24Z" fill="#CCFBF1"/>' +
        '<path d="M24 148L98 78L152 122L214 58L298 148" stroke="#0D9488" stroke-width="3" stroke-linejoin="round"/>' +
        '<circle cx="282" cy="48" r="18" fill="#0A2540"/>' +
        '<circle cx="282" cy="48" r="7" fill="#5EEAD4"/>' +
        '<rect x="180" y="114" width="152" height="34" rx="12" fill="#FFFFFF" stroke="#0D9488"/>' +
        '<text x="256" y="135" text-anchor="middle" fill="#0A2540" font-size="11" font-weight="700">Lịch trình &amp; Bản địa</text>' +
        '</svg>'
    };
    return banners[caseId] || banners['cs-ai-tools'];
  }

  function getPackageIconSvg(pkgId) {
    if (pkgId === 'pkg-0') {
      // Kính lúp chẩn đoán khởi đầu
      return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>';
    }
    if (pkgId === 'pkg-1') {
      // Bản đồ lộ trình & tối ưu nền tảng
      return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>';
    }
    // Tên lửa / bệ phóng tăng trưởng toàn diện (pkg-2)
    return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>';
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
      '<div class="article-thumb">' +
      getArticleThumbSvg(art.id) +
      '</div>' +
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

    global.addEventListener('blur', function () {
      marqueeState.isDragging = false;
      marqueeState.didDrag = false;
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
          '<div class="case-banner">' +
          getCaseBannerSvg(cs.id) +
          '</div>' +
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
          '<div class="pkg-icon-badge">' +
          getPackageIconSvg(pkg.id) +
          '</div>' +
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
      var storageMode = typeof FUNNEL.getStorageMode === 'function' ? FUNNEL.getStorageMode() : 'localStorage';
      var storageLabel =
        storageMode === 'localStorage'
          ? 'Đang lưu bền vững trên trình duyệt (localStorage)'
          : storageMode === 'sessionStorage'
          ? 'Đang lưu tạm theo phiên (sessionStorage — trình duyệt đang chặn localStorage)'
          : 'Đang lưu trong bộ nhớ phiên (chế độ ẩn danh / WebView chặn lưu trữ)';

      statsGrid.innerHTML =
        '<div class="funnel-stat-card"><span>1. Lượt xem trang</span><strong>' +
        stats.pageViews +
        '</strong></div>' +
        '<div class="funnel-stat-card"><span>2. Lượt đọc bài / mẫu / Case Study</span><strong>' +
        stats.contentReads +
        '</strong></div>' +
        '<div class="funnel-stat-card"><span>3. Lượt chọn gói / mở form</span><strong>' +
        stats.formEngagements +
        '</strong></div>' +
        '<div class="funnel-stat-card highlight"><span>4. Lượt gửi đăng ký thành công</span><strong>' +
        stats.registrations +
        '</strong></div>' +
        '<div class="funnel-storage-status" style="grid-column:1/-1;font-size:0.79rem;color:#475569;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:8px 12px;">' +
        '<strong>Trạng thái bộ nhớ:</strong> ' +
        escapeHtml(storageLabel) +
        '. <em>Lưu ý: Số liệu phễu lưu cục bộ trên từng trình duyệt/thiết bị; thông báo đăng ký chính thức được gửi trực tiếp về Email qua Web3Forms.</em>' +
        '</div>';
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

  function unlockAdminMode(shouldOpenModal) {
    state.isAdminUnlocked = true;
    var quickBar = document.getElementById('admin-quick-fill-bar');
    if (quickBar) {
      quickBar.hidden = false;
    }
    if (shouldOpenModal) {
      openFunnelModal();
    }
  }

  function fillQuickTestFormData(scrollToForm) {
    var projectInput = document.getElementById('project-name');
    var contactInput = document.getElementById('contact-input');
    var formErrorEl = document.getElementById('form-submit-error');
    var projectError = document.getElementById('project-name-error');

    applySelectionToForm({
      platform: 'TikTok',
      packageId: 'pkg-0',
      need: 'Cả hai',
      contextMessage: 'Chế độ Admin: Đã điền dữ liệu test nhanh cho Gói 0 (0 VNĐ)'
    });

    if (projectInput) {
      projectInput.value = 'Tiệm Ăn Vặt & Trà Sữa KTX Mây Corner (Test)';
    }
    if (contactInput) {
      contactInput.value = '0901234567 / test.seotobeceo@gmail.com';
    }
    if (projectError) projectError.textContent = '';
    if (formErrorEl) formErrorEl.textContent = '';

    if (scrollToForm) {
      var registerSection = document.getElementById('dang-ky');
      if (registerSection) {
        registerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function checkAdminAccessOnLoad() {
    try {
      var params = new URLSearchParams(global.location.search);
      var hashMatches =
        global.location.hash &&
        global.location.hash.indexOf(ADMIN_CONFIG.urlParam + '=' + ADMIN_CONFIG.urlSecret) !== -1;
      if (params.get(ADMIN_CONFIG.urlParam) === ADMIN_CONFIG.urlSecret || hashMatches) {
        unlockAdminMode(false);
        setTimeout(openFunnelModal, 250);
      }
    } catch (e) {
      // Ignore malformed search params
    }
  }

  /* =========================================================
     5. Web3Forms Email Notification + Local Backup
     ========================================================= */
  function sendWeb3FormsSubmission(formDataPayload) {
    var web3Payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: '[SEO to be CEO] Có đăng ký tư vấn mới từ web',
      from_name: 'SEO to be CEO Website',
      ten_du_an: formDataPayload.projectName,
      nen_tang: formDataPayload.platform,
      nhu_cau: formDataPayload.need,
      goi_quan_tam: formDataPayload.packageName + ' (' + formDataPayload.packagePrice + ')',
      lien_he: formDataPayload.contact,
      ma_phieu: formDataPayload.refCode,
      thoi_gian_gui: formDataPayload.submittedAt
    };

    return fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(web3Payload)
    })
      .then(function (res) {
        return res.json().then(function (result) {
          if (!res.ok || !result || result.success !== true) {
            throw new Error((result && result.message) || 'Gửi biểu mẫu không thành công');
          }
          return result;
        });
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
    var formErrorEl = document.getElementById('form-submit-error');
    var confirmCard = document.getElementById('registration-confirmation');
    var deliveryStatusEl = document.getElementById('confirm-delivery-status');
    var confirmGrid = document.getElementById('confirm-summary-grid');
    var btnNewReg = document.getElementById('btn-new-registration');

    if (!form) return;

    packageSelect.addEventListener('change', function () {
      updatePackageHelper();
      syncPricingSelectionVisual(packageSelect.value);
    });

    function markDirectFormEngagement() {
      if (!state.directFormTracked) {
        state.directFormTracked = true;
        FUNNEL.trackFormEngagement('Tương tác trực tiếp form đăng ký');
      }
    }

    form.addEventListener('focusin', markDirectFormEngagement);
    form.addEventListener('pointerdown', markDirectFormEngagement);
    form.addEventListener('touchstart', markDirectFormEngagement, { passive: true });
    form.addEventListener('change', markDirectFormEngagement);

    projectInput.addEventListener('input', function () {
      if (projectInput.value.trim().length >= 2) {
        projectError.textContent = '';
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (formErrorEl) formErrorEl.textContent = '';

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
        submittedAt: new Date().toLocaleString('vi-VN'),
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

      sendWeb3FormsSubmission(payload)
        .then(function () {
          // Lưu dự phòng vào localStorage & ghi nhận sự kiện phễu khi gửi thành công
          FUNNEL.trackRegistration(
            'Đăng ký: ' + selectedPkg.code + ' • ' + selectedPlatform + ' (' + projectName + ')',
            payload
          );

          if (deliveryStatusEl) {
            deliveryStatusEl.textContent =
              'Đăng ký thành công! Thông tin đã được gửi tới đội ngũ SEO to be CEO.';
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

          form.reset();
          populateRegistrationFormSelects();
          syncPricingSelectionVisual(null);
          var contextBanner = document.getElementById('form-context-banner');
          if (contextBanner) contextBanner.hidden = true;
          state.directFormTracked = false;

          form.hidden = true;
          confirmCard.hidden = false;
        })
        .catch(function () {
          if (formErrorEl) {
            formErrorEl.textContent =
              'Không thể gửi đăng ký lúc này do lỗi kết nối hoặc máy chủ. Vui lòng kiểm tra mạng và thử lại.';
          }
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
          }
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

      global.addEventListener('resize', function () {
        if (global.innerWidth > 1060 && !mobileDrawer.hidden) {
          menuToggle.setAttribute('aria-expanded', 'false');
          mobileDrawer.hidden = true;
        }
      });
    }

    // Ghi nhận khi người dùng bấm trực tiếp liên kết Đăng ký trên menu
    document.querySelectorAll('a[href="#dang-ky"]').forEach(function (link) {
      link.addEventListener('click', function () {
        if (!state.directFormTracked) {
          state.directFormTracked = true;
          FUNNEL.trackFormEngagement('Mở mục Đăng ký từ thanh điều hướng');
        }
      });
    });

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
          closeAdminPinModal();
          unlockAdminMode(true);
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

    var adminQuickFillBtn = document.getElementById('admin-quick-fill-btn');
    var funnelQuickFillBtn = document.getElementById('funnel-quick-fill-btn');
    if (adminQuickFillBtn) {
      adminQuickFillBtn.addEventListener('click', function () {
        fillQuickTestFormData(false);
      });
    }
    if (funnelQuickFillBtn) {
      funnelQuickFillBtn.addEventListener('click', function () {
        closeFunnelModal();
        fillQuickTestFormData(true);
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
     8. Initialize (Hỗ trợ cả DOMContentLoaded và mobile bfcache)
     ========================================================= */
  var hasInitialized = false;

  function initApp() {
    if (hasInitialized) return;
    hasInitialized = true;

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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

  global.addEventListener('pageshow', function (e) {
    if (e && e.persisted) {
      FUNNEL.trackPageView();
    }
  });
})(window);
