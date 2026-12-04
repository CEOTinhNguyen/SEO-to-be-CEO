/**
 * SEO to be CEO — Central Data Store (Single Source of Truth)
 * Toàn bộ gói dịch vụ, mẫu chẩn đoán, bài viết kiến thức SEO, nền tảng và quy trình
 * được quản lý tập trung tại đây để đồng bộ 100% tên gọi, mức giá, liên kết và phễu chuyển đổi.
 */
(function (global) {
  'use strict';

  var PACKAGES = [
    {
      id: 'pkg-0',
      code: 'Gói 0',
      name: 'Gói 0 – Chẩn đoán & Tối ưu mẫu',
      shortName: 'Chẩn đoán & Tối ưu mẫu',
      priceNumber: 0,
      priceLabel: '0 VNĐ',
      unitLabel: 'Trải nghiệm thử',
      badge: 'Giới hạn 10 suất/tuần',
      featured: false,
      defaultNeed: 'Cả hai',
      summary:
        'Dành cho dự án sinh viên muốn kiểm tra nhanh điểm nghẽn hiển thị và xem trực tiếp hiệu quả tối ưu mẫu trước khi đầu tư.',
      features: [
        'Rà soát nhanh 3 điểm nghẽn tìm kiếm & hiển thị trên kênh hoặc web',
        'Gợi ý 5 từ khóa có nhu cầu tìm kiếm thật sát với sản phẩm sinh viên',
        'Hỗ trợ tối ưu minh họa trực tiếp 1 hạng mục mẫu (Bio, tiêu đề hoặc đoạn mở đầu)',
        'Đề xuất bước triển khai tiếp theo gọn nhẹ, tự làm được ngay'
      ],
      ctaLabel: 'Chọn gói này'
    },
    {
      id: 'pkg-1',
      code: 'Gói 1',
      name: 'Gói 1 – Tư vấn Lộ trình & Hỗ trợ cơ bản',
      shortName: 'Tư vấn Lộ trình & Hỗ trợ cơ bản',
      priceNumber: 149000,
      priceLabel: '149.000 VNĐ',
      unitLabel: '/gói',
      badge: 'Phổ biến nhất',
      featured: true,
      defaultNeed: 'Cả hai',
      summary:
        'Phù hợp với đội nhóm sinh viên đã có sản phẩm/dịch vụ và muốn có bản đồ từ khóa chuẩn kèm hỗ trợ tối ưu nền tảng ban đầu.',
      features: [
        'Tư vấn định hướng 1-1 (45 phút): chọn kênh trọng tâm & phân tích tệp tìm kiếm',
        'Lập bộ từ khóa ngách & lộ trình tối ưu Web hoặc Social SEO trong 4 tuần',
        'Hỗ trợ tối ưu trực tiếp hồ sơ kênh (Bio/Mô tả) hoặc 1–2 nội dung/trang mẫu',
        'Checklist tự kiểm tra chuẩn SEO trước khi đăng bài/video mới'
      ],
      ctaLabel: 'Chọn gói này'
    },
    {
      id: 'pkg-2',
      code: 'Gói 2',
      name: 'Gói 2 – Tư vấn Chuyên sâu & Hỗ trợ SEO thực thi',
      shortName: 'Tư vấn Chuyên sâu & Hỗ trợ SEO thực thi',
      priceNumber: 399000,
      priceLabel: '399.000 VNĐ',
      unitLabel: '/gói',
      badge: 'Thực thi toàn diện',
      featured: false,
      defaultNeed: 'Hỗ trợ tối ưu thực thi',
      summary:
        'Dành cho dự án khởi nghiệp sinh viên cần đồng hành thực thi bài bản để chuẩn hóa đồng bộ nền tảng và bộ nội dung ra mắt.',
      features: [
        'Đánh giá toàn diện hiện trạng tìm kiếm trên Web & hệ sinh thái Social',
        'Xây dựng lộ trình SEO chi tiết theo giai đoạn tăng trưởng & nguồn lực nhóm',
        'Hỗ trợ tối ưu trực tiếp các hạng mục nền tảng cơ bản (cấu trúc kênh/web, điều hướng)',
        'Chuẩn hóa bộ nội dung/bài đăng/kịch bản video mẫu theo gói + hướng dẫn duy trì'
      ],
      ctaLabel: 'Chọn gói này'
    }
  ];

  var PLATFORMS = [
    { value: 'TikTok', label: 'TikTok (Social SEO)' },
    { value: 'Facebook', label: 'Facebook (Fanpage / Group)' },
    { value: 'Instagram', label: 'Instagram' },
    { value: 'Website', label: 'Website / Landing Page' },
    { value: 'Chưa có kênh', label: 'Chưa có kênh (Mới có ý tưởng)' }
  ];

  var NEEDS = [
    { value: 'Tư vấn định hướng', label: 'Tư vấn định hướng' },
    { value: 'Hỗ trợ tối ưu thực thi', label: 'Hỗ trợ tối ưu thực thi' },
    { value: 'Cả hai', label: 'Cả hai (Định hướng + Hỗ trợ tối ưu)' }
  ];

  var DIAGNOSTIC_SAMPLES = [
    {
      id: 'sample-social',
      tabLabel: 'Tab 1 – Kênh TikTok / Social',
      shortTitle: 'Kênh TikTok / Social',
      contextBadge: 'Dự án đồ ăn vặt / quà tặng sinh viên chưa có web',
      targetPlatform: 'TikTok',
      recommendedPackageId: 'pkg-0',
      recommendedNeed: 'Cả hai',
      scenarioName: 'Tiệm Ăn Vặt Ký Túc Xá & Hộp Quà Sinh Viên (Chưa có Website)',
      currentStatus:
        'Kênh đã đăng 18 video review món ăn & gói quà thủ công nhưng lượt xem tự nhiên lẹt đẹt (150–300 view/video), gần như không có khách từ thanh tìm kiếm TikTok.',
      errors: [
        {
          title: 'Lỗi 1: Hồ sơ (Bio & Tên hiển thị) thiếu từ khóa tìm kiếm',
          detail:
            'Tên kênh đặt theo biệt danh cá nhân ("Mây Corner"), Bio chỉ ghi icon và câu slogan chung chung nên người tìm "đồ ăn vặt ký túc xá" hay "quà tặng sinh viên giá rẻ" không thấy kênh.'
        },
        {
          title: 'Lỗi 2: Chữ trên khung hình mở đầu & Caption không khớp ý định tìm kiếm',
          detail:
            '3 giây đầu video chỉ để tiêu đề cảm xúc ("Hôm nay gói đơn cùng mình nha"), caption chỉ gắn hashtag trào lưu (#xuhuong, #fyp) mà thiếu từ khóa sản phẩm và khu vực.'
        },
        {
          title: 'Lỗi 3: Chia chủ đề nội dung rời rạc, không gom thành cụm tìm kiếm',
          detail:
            'Không phân chia Danh sách phát (Playlist) theo nhu cầu mua (Quà 20/11, Combo ăn đêm, Quà dưới 100k), khiến người xem khó tìm lại và thuật toán khó phân loại kênh.'
        }
      ],
      keywords: [
        'đồ ăn vặt ký túc xá giá sinh viên',
        'hộp quà tặng sinh viên dưới 100k',
        'set quà handmade tặng bạn thân',
        'combo ăn vặt giao nhanh khu đại học',
        'gợi ý quà sinh nhật ý nghĩa cho nữ'
      ],
      sampleOptimization: {
        title: 'Hạng mục hỗ trợ tối ưu mẫu (SEO to be CEO thực hiện minh họa)',
        items: [
          {
            label: 'Viết lại Bio & Tên kênh chứa từ khóa chính',
            before: 'Mây Corner ✨ | Order đi chờ chi | Direct đặt hàng',
            after:
              'Mây Corner – Đồ Ăn Vặt & Quà Tặng Sinh Viên | Set quà từ 59K • Giao nhanh KTX & TP.HCM • Nhấn link chọn combo 👇'
          },
          {
            label: 'Chuẩn hóa chữ trên khung hình mở đầu (Hook Text) & Caption',
            before: 'Video gói hàng chill cuối tuần #xuhuong #fyp',
            after:
              'Hook: "3 mẫu hộp quà tặng sinh viên dưới 99K gói sẵn cực xinh" | Caption: Gợi ý set quà sinh nhật, quà tốt nghiệp giá sinh viên... #quatangsinhvien #hopquagiare #doanvatsinhvien'
          }
        ]
      },
      nextSteps: [
        'Tạo 3 Danh sách phát (Playlist) chuẩn từ khóa: Combo ăn vặt KTX, Quà dưới 100K, Feedback giao hàng.',
        'Áp dụng mẫu Hook Text + 3 dòng đầu Caption cho 5 video tiếp theo và theo dõi nguồn traffic từ "Tìm kiếm" trong TikTok Analytics.'
      ],
      ctaLabel: 'Dùng mẫu này làm gợi ý & Đăng ký'
    },
    {
      id: 'sample-web',
      tabLabel: 'Tab 2 – Website / Trang giới thiệu',
      shortTitle: 'Website / Trang giới thiệu',
      contextBadge: 'Dự án dịch vụ / học tập / bán hàng đã có web',
      targetPlatform: 'Website',
      recommendedPackageId: 'pkg-1',
      recommendedNeed: 'Cả hai',
      scenarioName: 'Nền tảng Gia sư Tiếng Anh Giao tiếp & Tài liệu Ôn thi (Đã có Website)',
      currentStatus:
        'Nhóm đã dựng xong website giới thiệu khóa học/tài liệu bằng landing page và blog nhưng sau 2 tháng gần như chưa có lượt truy cập tự nhiên từ Google Search.',
      errors: [
        {
          title: 'Lỗi 1: Thẻ tiêu đề (Title / H1) chỉ ghi tên thương hiệu hoặc lời chào chung',
          detail:
            'Trang chủ để H1 là "Chào mừng đến với BrightStudy", thiếu cụm từ khóa mô tả đúng dịch vụ ("Luyện nói tiếng Anh 1-1 cho sinh viên mất gốc") khiến Google không hiểu trang giải quyết nhu cầu gì.'
        },
        {
          title: 'Lỗi 2: Đoạn mô tả mở đầu (Intro & Meta Description) lan man, không trúng câu hỏi người tìm',
          detail:
            'Phần mở đầu kể dài dòng về sứ mệnh nhóm thay vì trả lời thẳng: học gì, cho ai, lịch học linh hoạt ra sao và chi phí tối ưu thế nào cho sinh viên.'
        },
        {
          title: 'Lỗi 3: Thiếu liên kết nội bộ (Internal Link) giữa bài chia sẻ và trang chuyển đổi',
          detail:
            'Các bài blog chia sẻ mẹo học đứng cô lập, không trỏ link ngữ cảnh về trang lộ trình khóa học hoặc trang đăng ký học thử.'
        }
      ],
      keywords: [
        'luyện nói tiếng anh cho sinh viên mất gốc',
        'gia sư tiếng anh giao tiếp giá sinh viên',
        'lộ trình tự học tiếng anh giao tiếp 3 tháng',
        'tài liệu ôn thi toeic 600+ cho sinh viên',
        'học thử tiếng anh giao tiếp 1-1 online'
      ],
      sampleOptimization: {
        title: 'Hạng mục hỗ trợ tối ưu mẫu (Tối ưu cấu trúc trang & nội dung mở đầu)',
        items: [
          {
            label: 'Chuẩn hóa cấu trúc Tiêu đề trang (H1) & Tiêu đề mục (H2)',
            before: 'H1: Chào mừng đến với BrightStudy | H2: Về chúng tôi | H2: Dịch vụ',
            after:
              'H1: Luyện Tiếng Anh Giao Tiếp 1-1 Cho Sinh Viên Mất Gốc | H2: Lộ trình 8 tuần phản xạ tự nhiên | H2: Học phí minh bạch cho sinh viên'
          },
          {
            label: 'Tối ưu đoạn mô tả mở đầu & Liên kết nội bộ cơ bản',
            before: 'Chúng tôi là nhóm sinh viên đam mê giáo dục mong muốn mang lại tri thức...',
            after:
              'Cải thiện phát âm và phản xạ giao tiếp tiếng Anh chỉ với 3 buổi/tuần cùng mentor sinh viên 8.0 IELTS. Xem ngay [Lộ trình 8 tuần] hoặc [Đăng ký test trình độ miễn phí].'
          }
        ]
      },
      nextSteps: [
        'Rà soát lại Title Tag và cấu trúc H1–H2–H3 cho 3 trang quan trọng nhất: Trang chủ, Trang dịch vụ chính, Trang đăng ký.',
        'Gắn tối thiểu 2 liên kết nội bộ từ mỗi bài viết kiến thức về đúng trang dịch vụ/lộ trình tương ứng.'
      ],
      ctaLabel: 'Dùng mẫu này làm gợi ý & Đăng ký'
    }
  ];

  var ARTICLES = [
    {
      id: 'art-1',
      category: 'Người mới',
      tags: ['Người mới', 'Social SEO', 'Web SEO'],
      readTime: '4 phút đọc',
      title:
        'SEO là gì? Vì sao sinh viên khởi nghiệp nên bắt đầu từ tìm kiếm tự nhiên trước khi đổ tiền Ads?',
      excerpt:
        'Hiểu đúng bản chất tìm kiếm tự nhiên trên Google và Social để thu hút khách hàng có nhu cầu thật mà không "đốt" sạch tiền vốn ít ỏi vào quảng cáo.',
      recommendedPlatform: 'Chưa có kênh',
      sections: [
        {
          heading: '1. SEO dưới góc nhìn thực tế của sinh viên khởi nghiệp',
          paragraphs: [
            'Nhiều bạn sinh viên nghe đến SEO thường nghĩ ngay tới kỹ thuật lập trình phức tạp hoặc phải tốn hàng triệu đồng thuê công ty làm web. Thực tế, SEO (Tối ưu hóa công cụ tìm kiếm) đơn giản là cách bạn sắp xếp tên kênh, từ khóa, tiêu đề và nội dung để khi khách hàng gõ đúng thứ họ cần, dự án của bạn hiện ra một cách tự nhiên.',
            'Khác với quảng cáo trả phí (Ads) — vốn dừng nạp tiền là lập tức mất khách — nội dung chuẩn SEO giống như một "mặt bằng số" làm một lần nhưng có thể mang về người xem có nhu cầu thật trong nhiều tuần, nhiều tháng.'
          ]
        },
        {
          heading: '2. Vì sao không nên vội chạy Ads khi mới bắt đầu?',
          paragraphs: [
            'Với dự án sinh viên có ngân sách chỉ từ vài trăm nghìn đến vài triệu đồng, chạy Ads khi chưa tối ưu hồ sơ và nội dung chẳng khác nào "đổ nước vào chiếc xô thủng": khách bấm vào xem nhưng không hiểu bạn bán gì, giá ra sao, độ tin cậy thế nào rồi thoát ra ngay.',
            'Làm SEO nền tảng trước giúp bạn kiểm chứng xem thị trường có thực sự tìm kiếm sản phẩm đó không, khách hàng dùng từ ngữ gì để mô tả vấn đề của họ.'
          ]
        },
        {
          heading: '3. Ví dụ thực tế cho dự án sinh viên',
          example:
            'Một nhóm bán sổ tay kế hoạch học tập tự thiết kế ban đầu chi 500.000đ chạy quảng cáo nhưng chỉ chốt được 2 đơn vì nhắm sai tệp. Sau khi chuyển sang tối ưu tên kênh TikTok, Bio và tiêu đề video theo các cụm như "sổ planner cho sinh viên năm nhất", "cách ghi chép ôn thi đại học", nhóm thu về hơn 40 tin nhắn hỏi mua tự nhiên trong 3 tuần với chi phí 0đ.'
        }
      ],
      takeaway:
        'Bắt đầu từ tìm kiếm tự nhiên giúp sinh viên giữ vốn, hiểu đúng ngôn ngữ khách hàng và tạo dòng khách bền vững trước khi cân nhắc chạy quảng cáo.'
    },
    {
      id: 'art-2',
      category: 'Social SEO',
      tags: ['Social SEO', 'Người mới'],
      readTime: '5 phút đọc',
      title:
        'Social SEO (TikTok, Facebook, Instagram) khác gì Google SEO khi chưa có website?',
      excerpt:
        'Không cần chờ có website mới làm được SEO. Khám phá cách thuật toán tìm kiếm trên TikTok, Facebook và Instagram đọc nội dung của bạn.',
      recommendedPlatform: 'TikTok',
      sections: [
        {
          heading: '1. Chưa có website vẫn làm SEO bình thường',
          paragraphs: [
            'Thói quen tìm kiếm của Gen Z và sinh viên đã thay đổi mạnh: thay vì chỉ lên Google, người dùng tìm quán ăn, mẫu quà tặng, review khóa học trực tiếp trên thanh tìm kiếm của TikTok, Facebook và Instagram.',
            'Social SEO chính là việc tối ưu hồ sơ kênh, tên Fanpage, chữ hiển thị trên video/ảnh, mô tả (caption) và hashtag để nội dung xuất hiện ngay khi người dùng tìm kiếm trên mạng xã hội.'
          ]
        },
        {
          heading: '2. Điểm khác biệt cốt lõi giữa Social SEO và Google SEO',
          paragraphs: [
            'Google SEO ưu tiên cấu trúc website, tốc độ tải trang, tiêu đề bài viết dài sâu (H1, H2, Meta Description) và độ uy tín tên miền. Google phù hợp khi khách hàng tìm thông tin chi tiết, so sánh dịch vụ hoặc tìm kiếm mang tính lâu dài.',
            'Social SEO lại đánh giá mạnh tốc độ giữ chân người xem trong 3 giây đầu, từ khóa xuất hiện trên khung hình video, lời nói (âm thanh được AI nhận diện) và ngữ cảnh caption. Khách hàng trên Social thường ra quyết định nhanh với sản phẩm trực quan, giá vừa túi tiền.'
          ]
        },
        {
          heading: '3. Ví dụ thực tế cho sinh viên chưa có Web',
          example:
            'Dự án dịch vụ chụp ảnh kỷ yếu nhóm nhỏ chưa có web vẫn có thể đứng top tìm kiếm Facebook và TikTok tại khu vực khi đặt tên Fanpage là "Chụp Kỷ Yếu Giá Sinh Viên Hà Nội – Studio X" và gắn cụm từ khóa "gói chụp kỷ yếu nhóm 5 người" vào phần mở đầu mỗi bài đăng.'
        }
      ],
      takeaway:
        'Nếu chưa có website, hãy làm Social SEO ngay trên TikTok/Facebook/Instagram bằng cách chuẩn hóa Tên kênh – Bio – Chữ trên ảnh/video – Caption.'
    },
    {
      id: 'art-3',
      category: 'Người mới',
      tags: ['Người mới', 'Social SEO', 'Web SEO'],
      readTime: '4 phút đọc',
      title:
        'Cách chọn nền tảng ưu tiên cho dự án sinh viên: Đừng làm dàn trải khi nguồn lực còn ít',
      excerpt:
        'Sai lầm lớn nhất của team 2–4 người là mở cùng lúc Website, TikTok, Facebook, Instagram, Shopee rồi bỏ dở. Đây là công thức chọn 1–2 kênh trọng tâm.',
      recommendedPlatform: 'Facebook',
      sections: [
        {
          heading: '1. Cái bẫy "có mặt ở mọi nơi" của nhóm khởi nghiệp nhỏ',
          paragraphs: [
            'Khi mới lên ý tưởng, nhiều nhóm sinh viên lập đủ 4–5 kênh cùng lúc. Nhưng chỉ sau 2 tuần chạy deadline đồ án và thi giữa kỳ, không ai đủ thời gian quay video lẫn viết bài blog, khiến kênh nào cũng bỏ trống và thuật toán đánh giá kém hoạt động.'
          ]
        },
        {
          heading: '2. Chọn nền tảng theo hành vi mua và sản phẩm của bạn',
          paragraphs: [
            '• Chọn TikTok / Instagram làm kênh chính nếu sản phẩm mang tính trực quan, dễ quay quá trình làm hoặc thử đồ: đồ ăn vặt, phụ kiện, thời trang, quà tặng handmade.',
            '• Chọn Facebook (Fanpage + Group sinh viên) nếu dịch vụ cần trao đổi tin nhắn, tư vấn theo khu vực trường học: chuyển trọ, in ấn, tìm gia sư, đồ gia dụng phòng trọ.',
            '• Chọn Website (Landing page + Blog) nếu dự án thiên về dịch vụ giáo dục, công nghệ, sản phẩm cần sự tin cậy cao hoặc cần bảng thông số, báo giá rõ ràng để người dùng tìm trên Google.'
          ]
        },
        {
          heading: '3. Nguyên tắc 1 Kênh Chính + 1 Kênh Bổ Trợ',
          example:
            'Một dự án bán cây cảnh mini để bàn cho sinh viên chỉ nên tập trung 80% sức lực làm TikTok SEO (video chăm cây, gợi ý cây hợp bàn học) và dùng Instagram hoặc một Landing Page gọn nhẹ làm nơi xem bảng giá chi tiết.'
        }
      ],
      takeaway:
        'Nguồn lực ít thì phải tập trung: chọn đúng 1 nền tảng nơi khách hàng hay tìm kiếm bạn nhất, tối ưu chuẩn trước rồi mới mở rộng.'
    },
    {
      id: 'art-4',
      category: 'Web SEO',
      tags: ['Web SEO', 'Social SEO'],
      readTime: '6 phút đọc',
      title:
        '5 hạng mục tối ưu nền tảng cơ bản nên làm trước khi đăng nội dung đều đặn',
      excerpt:
        'Đừng vội đăng 30 bài viết hay 30 video khi "ngôi nhà số" chưa gọn gàng. Rà soát ngay 5 hạng mục nền tảng này để mỗi nội dung đăng lên đều có lực đẩy.',
      recommendedPlatform: 'Website',
      sections: [
        {
          heading: '1. Tên hiển thị & Tiêu đề chính (H1 / Profile Name) rõ ngách',
          paragraphs: [
            'Dù là Website hay Kênh Social, người lạ nhìn vào phải mất dưới 3 giây để hiểu bạn bán gì và dành cho ai. Hãy kết hợp Tên thương hiệu + Từ khóa ngành hàng cốt lõi.'
          ]
        },
        {
          heading: '2. Phần giới thiệu / Meta Description trả lời thẳng giá trị',
          paragraphs: [
            'Trên Web là thẻ Meta Description và đoạn mô tả đầu trang (Hero); trên Social là 2–3 dòng Bio. Hãy nêu rõ: Sản phẩm/dịch vụ + Lợi thế nổi bật (giá sinh viên, giao nhanh, bảo hành) + Lời kêu gọi hành động.'
          ]
        },
        {
          heading: '3. Bộ 5–10 từ khóa ngách bám sát nhu cầu thật',
          paragraphs: [
            'Thay vì tranh từ khóa quá rộng như "tiếng Anh" hay "quà tặng", sinh viên nên đánh vào từ khóa dài có ý định mua rõ ràng như "hộp quà tốt nghiệp dưới 150k" hoặc "sửa laptop sinh viên quận Thủ Đức".'
          ]
        },
        {
          heading: '4. Cấu trúc phân mục rõ ràng (Heading H2/H3 hoặc Playlist/Album)',
          paragraphs: [
            'Trên Website cần phân cấp H1 -> H2 -> H3 mạch lạc; trên TikTok/Facebook cần gom nội dung vào Danh sách phát hoặc Album để cả người dùng lẫn thuật toán hiểu cấu trúc chủ đề.'
          ]
        },
        {
          heading: '5. Đường dẫn chuyển đổi & Liên kết nội bộ mượt mà',
          paragraphs: [
            'Mọi trang bài viết hay video đều cần chỉ rõ bước tiếp theo: bấm xem bảng giá, nhắn tin nhận tư vấn, hoặc liên kết sang nội dung liên quan để giữ chân người xem ở lại lâu hơn.'
          ]
        }
      ],
      takeaway:
        'Chuẩn hóa 5 hạng mục nền tảng ngay từ đầu giúp bạn tiết kiệm một nửa công sức làm nội dung về sau.'
    }
  ];

  var PAIN_POINTS = [
    {
      id: 'pain-1',
      icon: 'wallet',
      title: 'Ngân sách Ads hạn hẹp',
      description:
        'Vốn khởi nghiệp của sinh viên thường rất mỏng. Chạy quảng cáo dễ đội chi phí trên mỗi đơn hàng, và hễ ngưng nạp tiền là lượng khách mới lập tức bằng 0.'
    },
    {
      id: 'pain-2',
      icon: 'search',
      title: 'Đăng đều nhưng ít người tìm thấy',
      description:
        'Chăm chỉ quay video, viết bài theo cảm tính nhưng thiếu từ khóa tìm kiếm thực tế, khiến người đang có nhu cầu thật gõ tìm trên Google hay TikTok không thấy dự án của bạn.'
    },
    {
      id: 'pain-3',
      icon: 'clock',
      title: 'Thiếu kỹ năng & thời gian tự tối ưu',
      description:
        'Vừa cân bằng lịch học vừa vận hành dự án; biết SEO quan trọng nhưng không biết bắt đầu sửa Bio, cấu trúc tiêu đề, nội dung web hay chọn từ khóa từ đâu cho đúng.'
    }
  ];

  var PROCESS_STEPS = [
    {
      step: '01',
      title: 'Tiếp nhận hiện trạng & mục tiêu',
      description:
        'Nhóm gửi thông tin ý tưởng hoặc link kênh/website hiện có cùng mục tiêu khách hàng trong form đăng ký gọn nhẹ.'
    },
    {
      step: '02',
      title: 'Chẩn đoán & đề xuất hạng mục tối ưu',
      description:
        'SEO to be CEO rà soát điểm nghẽn hiển thị, chọn lọc từ khóa nhu cầu thật và khoanh vùng hạng mục cần ưu tiên trước.'
    },
    {
      step: '03',
      title: 'Tư vấn & hỗ trợ thực thi theo gói',
      description:
        'Tư vấn định hướng 1-1 rõ ràng và trực tiếp hỗ trợ tối ưu hồ sơ, tiêu đề, mô tả hoặc bộ nội dung mẫu đúng phạm vi gói đã chọn.'
    },
    {
      step: '04',
      title: 'Bàn giao, hướng dẫn duy trì & hỏi đáp',
      description:
        'Bàn giao tài liệu từ khóa, bản chỉnh sửa mẫu kèm checklist ngắn gọn để đội ngũ sinh viên tự tin duy trì tăng trưởng bền vững.'
    }
  ];

  var COMMITMENTS = {
    doList: [
      'Minh bạch từng đầu mục bàn giao theo đúng gói 0đ, 149.000đ hoặc 399.000đ.',
      'Tư vấn trung thực theo giai đoạn: chưa cần website sẽ ưu tiên Social SEO để tiết kiệm chi phí.',
      'Giải thích dễ hiểu, hướng dẫn nhóm tự vận hành và tiếp tục tạo nội dung chuẩn SEO sau bàn giao.'
    ],
    dontList: [
      'Không hứa hẹn "lên Top 1 thần tốc" hoặc cam kết thứ hạng ảo phi thực tế.',
      'Không sử dụng traffic ảo, seeding giả mạo hay thủ thuật spam gây hại kênh về lâu dài.',
      'Không ép sinh viên nâng cấp lên gói cao khi nhu cầu thực tế chỉ cần tối ưu nền tảng cơ bản.'
    ]
  };

  global.SEO_DATA = {
    brand: {
      name: 'SEO to be CEO',
      tagline: 'Nền tảng Tư vấn, Định hướng & Hỗ trợ SEO cho Dự án Sinh viên',
      courseInfo: 'Dự án học phần Khởi nghiệp & Đổi mới sáng tạo'
    },
    navLinks: [
      { label: 'SEO & Định hướng', href: '#dinh-huong' },
      { label: 'Giải pháp', href: '#giai-phap' },
      { label: 'Kiến thức SEO', href: '#kien-thuc' },
      { label: 'Mẫu chẩn đoán', href: '#mau-chan-doan' },
      { label: 'Bảng giá', href: '#bang-gia' },
      { label: 'Quy trình', href: '#quy-trinh' },
      { label: 'Đăng ký', href: '#dang-ky' }
    ],
    packages: PACKAGES,
    platforms: PLATFORMS,
    needs: NEEDS,
    diagnosticSamples: DIAGNOSTIC_SAMPLES,
    articles: ARTICLES,
    painPoints: PAIN_POINTS,
    processSteps: PROCESS_STEPS,
    commitments: COMMITMENTS,
    getPackageById: function (id) {
      return PACKAGES.find(function (pkg) {
        return pkg.id === id;
      }) || PACKAGES[0];
    },
    getArticleById: function (id) {
      return ARTICLES.find(function (art) {
        return art.id === id;
      });
    },
    getSampleById: function (id) {
      return DIAGNOSTIC_SAMPLES.find(function (sample) {
        return sample.id === id;
      }) || DIAGNOSTIC_SAMPLES[0];
    }
  };
})(window);
