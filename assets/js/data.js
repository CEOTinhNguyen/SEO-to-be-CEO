/**
 * SEO to be CEO — Central Data Store (Single Source of Truth)
 * Toàn bộ gói dịch vụ, 6 mẫu chẩn đoán đa ngành, 10 bài viết kiến thức SEO,
 * nền tảng và quy trình được quản lý tập trung tại đây để đồng bộ 100%.
 */
(function (global) {
  'use strict';

  var PACKAGES = [
    {
      id: 'pkg-0',
      code: 'Gói 0',
      name: 'Gói 0 – Chẩn đoán & tối ưu mẫu thử nghiệm',
      shortName: 'Chẩn đoán & tối ưu mẫu thử nghiệm',
      priceNumber: 0,
      priceLabel: '0 VNĐ',
      unitLabel: 'Trải nghiệm thử',
      badge: 'Giới hạn 10 suất/tuần',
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
      name: 'Gói 1 – Tư vấn định hướng & hỗ trợ cơ bản',
      shortName: 'Tư vấn định hướng & hỗ trợ cơ bản',
      priceNumber: 149000,
      priceLabel: '149.000 VNĐ',
      unitLabel: '/gói',
      badge: 'Tiết kiệm cho nhóm mới',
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
      name: 'Gói 2 – Tư vấn chuyên sâu & hỗ trợ SEO thực thi',
      shortName: 'Tư vấn chuyên sâu & hỗ trợ SEO thực thi',
      priceNumber: 399000,
      priceLabel: '399.000 VNĐ',
      unitLabel: '/gói',
      badge: 'Đồng hành thực thi',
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
      id: 'sample-tiktok-food',
      tabLabel: 'TikTok • Đồ ăn vặt / Đồ uống',
      shortTitle: 'TikTok bán đồ ăn vặt / đồ uống sinh viên',
      contextBadge: 'Ngành F&B Sinh viên • Chưa có Website',
      targetPlatform: 'TikTok',
      recommendedPackageId: 'pkg-0',
      recommendedNeed: 'Cả hai',
      scenarioName: 'Kênh TikTok bán đồ ăn vặt & trà sữa đóng chai khu KTX (Chưa có Web)',
      currentStatus:
        'Kênh đã đăng 18 video quay món ăn và đóng đơn nhưng lượt xem tự nhiên chỉ quanh 150–300 view/video, gần như không có khách đặt qua tìm kiếm TikTok.',
      errors: [
        {
          title: 'Điểm nghẽn 1: Tên hiển thị & Bio thiếu từ khóa món ăn + khu vực',
          detail:
            'Đặt tên kênh theo biệt danh ("Mây Corner") khiến sinh viên tìm "đồ ăn vặt KTX" hoặc "trà sữa chai giá sinh viên" không thấy kênh xuất hiện.'
        },
        {
          title: 'Điểm nghẽn 2: Chữ trên khung hình mở đầu & Caption thiếu ý định tìm kiếm',
          detail:
            '3 giây đầu để câu cảm xúc ("Gói đơn cùng tụi mình"), caption chỉ gắn #fyp #xuhuong mà không có từ khóa sản phẩm và địa điểm giao.'
        },
        {
          title: 'Điểm nghẽn 3: Không phân nhóm Danh sách phát (Playlist) theo nhu cầu mua',
          detail:
            'Video đăng lẫn lộn hậu trường và menu, không gom theo nhóm "Combo ăn đêm", "Món dưới 35k", làm giảm tỷ lệ xem tiếp và chuyển đổi.'
        }
      ],
      keywords: [
        'đồ ăn vặt ký túc xá giá sinh viên',
        'combo ăn đêm sinh viên dưới 50k',
        'trà sữa đóng chai giao nhanh ktx',
        'bánh tráng trộn sạch giá sinh viên',
        'ăn vặt giao tận phòng khu đại học'
      ],
      sampleOptimization: {
        title: 'Hạng mục tối ưu mẫu (SEO to be CEO chỉnh sửa trực tiếp)',
        items: [
          {
            label: 'Chuẩn hóa Tên kênh & Bio chứa từ khóa sản phẩm + khu vực',
            before: 'Mây Corner ✨ | Order đi chờ chi | Direct đặt hàng',
            after:
              'Mây Corner – Đồ Ăn Vặt & Trà Sữa KTX | Combo từ 29K • Giao nhanh khu ĐHQG trong 20 phút • Menu & đặt món ở link 👇'
          },
          {
            label: 'Tối ưu Hook Text trên khung hình & 2 dòng đầu Caption',
            before: 'Video gói hàng chill cuối tuần #xuhuong #fyp',
            after:
              'Hook Text: "Combo ăn vặt KTX 4 món chỉ 49K ship tận cổng" | Caption: Gợi ý combo ăn đêm tiết kiệm cho sinh viên ôn thi... #doanvatsinhvien #anvatktx #combogiare'
          }
        ]
      },
      selfMaintainSteps: [
        'Tạo 3 Playlist chuẩn từ khóa: Combo ăn đêm KTX, Trà sữa đóng chai, Feedback sinh viên.',
        'Mỗi tuần đăng 3 video giữ nguyên công thức: 1 từ khóa chính trên khung hình + đọc rõ tên món trong 5 giây đầu + gắn 3–4 hashtag ngách.',
        'Kiểm tra tab Lưu lượng truy cập trong TikTok Analytics mỗi Chủ nhật để nhân bản chủ đề có lượt tìm kiếm cao.'
      ],
      ctaLabel: 'Dùng mẫu này làm gợi ý & Đăng ký'
    },
    {
      id: 'sample-fb-service',
      tabLabel: 'Facebook • Gia sư / Thiết kế',
      shortTitle: 'Fanpage Facebook dịch vụ gia sư / thiết kế',
      contextBadge: 'Ngành Dịch vụ Sinh viên • Chưa có Website',
      targetPlatform: 'Facebook',
      recommendedPackageId: 'pkg-1',
      recommendedNeed: 'Cả hai',
      scenarioName: 'Fanpage nhận Gia sư 1-1 & Thiết kế Slide/CV cho sinh viên (Chưa có Web)',
      currentStatus:
        'Fanpage có hơn 25 bài đăng nhưng tiếp cận tự nhiên dưới 80 người/bài; khách hàng tìm dịch vụ trên thanh tìm kiếm Facebook và các Group trường không thấy Page.',
      errors: [
        {
          title: 'Điểm nghẽn 1: Tên Fanpage chung chung, không khớp cụm từ khách hay gõ',
          detail:
            'Tên Page "Tâm An Team" không chứa ngành nghề ("Gia sư Tiếng Anh", "Thiết kế Slide thuyết trình"), nên thuật toán tìm kiếm Facebook bỏ qua.'
        },
        {
          title: 'Điểm nghẽn 2: Phần Giới thiệu (About) & Bài ghim thiếu bảng giá và phạm vi',
          detail:
            'Khách sinh viên muốn biết nhanh chi phí, thời gian hoàn thành và cam kết sửa bài nhưng phải nhắn tin hỏi từng bước, dẫn đến rơi rụng.'
        },
        {
          title: 'Điểm nghẽn 3: Hình ảnh bài đăng không có chữ phân loại & thiếu cấu trúc đoạn mở đầu',
          detail:
            'Dòng đầu bài viết mở bằng lời chào dài thay vì đánh thẳng vào nhu cầu ("Nhận thiết kế Slide bảo vệ đồ án chuẩn học thuật trong 24h").'
        }
      ],
      keywords: [
        'thiết kế slide thuyết trình giá sinh viên',
        'nhận làm slide đồ án tốt nghiệp gấp',
        'gia sư tiếng anh giao tiếp 1-1 sinh viên',
        'chỉnh sửa cv xin thực tập chuẩn ngành',
        'dịch vụ hỗ trợ học tập uy tín cho sinh viên'
      ],
      sampleOptimization: {
        title: 'Hạng mục tối ưu mẫu (Chuẩn hóa Fanpage & Bài ghim chuyển đổi)',
        items: [
          {
            label: 'Tối ưu Tên phụ Fanpage & Đoạn Giới thiệu ngắn (Bio)',
            before: 'Tâm An Team — Đồng hành cùng tuổi trẻ năng động.',
            after:
              'Tâm An – Thiết Kế Slide Đồ Án & Gia Sư Sinh Viên | Trả bản nháp sau 24h • Chỉnh sửa đến khi duyệt • Inbox nhận mẫu tham khảo.'
          },
          {
            label: 'Cấu trúc 3 dòng đầu Bài ghim (Pin Post) chuẩn tìm kiếm',
            before: 'Chào các bạn, sắp vào mùa thi rồi, team mình nhận hỗ trợ các bạn nhé...',
            after:
              'NHẬN THIẾT KẾ SLIDE ĐỒ ÁN & CHỈNH CV THỰC TẬP GIÁ SINH VIÊN (TỪ 59K) — Bố cục rõ ràng, đúng chuẩn giảng viên yêu cầu, hoàn thành trong 24h.'
          }
        ]
      },
      selfMaintainSteps: [
        'Cập nhật định kỳ 2 bài/tuần theo công thức: Case study trước–sau khi sửa Slide/CV + 3 từ khóa dịch vụ ở 2 dòng đầu.',
        'Gom các mẫu sản phẩm vào Album riêng ("Mẫu Slide Kinh tế", "Mẫu Slide Kỹ thuật", "Feedback Học viên").',
        'Chia sẻ bài viết có kèm liên kết Fanpage vào đúng 2–3 Group sinh viên cho phép đăng dịch vụ để tăng tín hiệu tìm kiếm tự nhiên.'
      ],
      ctaLabel: 'Dùng mẫu này làm gợi ý & Đăng ký'
    },
    {
      id: 'sample-ig-handmade',
      tabLabel: 'Instagram • Thời trang / Handmade',
      shortTitle: 'Instagram thời trang / phụ kiện handmade',
      contextBadge: 'Ngành Thời trang & Quà tặng • Chưa có Web',
      targetPlatform: 'Instagram',
      recommendedPackageId: 'pkg-0',
      recommendedNeed: 'Cả hai',
      scenarioName: 'Shop Instagram phụ kiện len móc, vòng tay & túi tote handmade sinh viên',
      currentStatus:
        'Hình ảnh chụp đẹp nhưng lượt tiếp cận từ ngoài tệp follower gần như bằng 0; người tìm "túi tote handmade" hay "quà tặng sinh nhật nữ" trên Instagram Explore không tìm thấy shop.',
      errors: [
        {
          title: 'Điểm nghẽn 1: Dòng Name trong Profile Instagram để trống hoặc lặp lại @username',
          detail:
            'Instagram lập chỉ mục tìm kiếm mạnh nhất qua trường "Name" (Tên hiển thị), nhưng shop lại chỉ ghi lại tên tiếng Anh khó nhớ.'
        },
        {
          title: 'Điểm nghẽn 2: Caption chỉ có emoji, thiếu mô tả ngữ cảnh sử dụng & Alt Text ảnh',
          detail:
            'Không mô tả chất liệu, kích thước, dịp tặng và không thêm Alt Text cho ảnh khiến AI phân loại hình ảnh của Instagram không nhận diện được sản phẩm.'
        },
        {
          title: 'Điểm nghẽn 3: Highlight Story lộn xộn, thiếu phân loại theo mức giá',
          detail:
            'Sinh viên vào trang cá nhân không thấy ngay mục "Dưới 100K", "Cách đặt theo yêu cầu" và "Feedback thật" nên thoát ra nhanh.'
        }
      ],
      keywords: [
        'phụ kiện len móc handmade giá sinh viên',
        'vòng tay handmade tặng bạn thân',
        'túi tote vẽ tay đi học đại học',
        'quà tặng handmade dưới 100k',
        'móc khóa len theo yêu cầu hcm'
      ],
      sampleOptimization: {
        title: 'Hạng mục tối ưu mẫu (Profile Instagram & Caption Reels/Post)',
        items: [
          {
            label: 'Tối ưu trường Name (Tên tìm kiếm) & 3 dòng Bio Instagram',
            before: 'Name: @lennhamoo | Bio: Handmade with love 🧶 DM to order',
            after:
              'Name: Len Nhà Mơ • Quà Handmade Sinh Viên | Bio: 🧶 Móc khóa, túi tote & hoa len từ 35K • 🎁 Gói quà tặng kèm thiệp miễn phí • 👇 Bấm link xem bảng mẫu'
          },
          {
            label: 'Chuẩn hóa Caption bài đăng & Alt Text mô tả sản phẩm',
            before: 'Em bé gấu mới ra lò nè cả nhà 🧸💛',
            after:
              'Caption: Hoa len & móc khóa gấu handmade tặng sinh nhật dưới 99K — Nhận phối màu theo yêu cầu, giao nhanh trong 2 ngày... | Alt Text: Bó hoa len handmade màu pastel gói giấy kraft làm quà tặng sinh viên.'
          }
        ]
      },
      selfMaintainSteps: [
        'Bật Cài đặt nâng cao -> Viết Alt Text ngắn gọn chứa tên sản phẩm cho mọi ảnh Carousel đăng mới.',
        'Duy trì 4 Highlight cố định: Bảng giá dưới 100K, Mẫu bán chạy, Hướng dẫn đặt, Feedback.',
        'Đăng xen kẽ 2 Reels ngắn quay quá trình làm sản phẩm + gắn từ khóa nhu cầu ngay trên bìa Reels.'
      ],
      ctaLabel: 'Dùng mẫu này làm gợi ý & Đăng ký'
    },
    {
      id: 'sample-web-edtech',
      tabLabel: 'Website • Công nghệ / Học tập',
      shortTitle: 'Website / Landing Page dự án công nghệ / học tập',
      contextBadge: 'Ngành EdTech & Học tập • Đã có Website',
      targetPlatform: 'Website',
      recommendedPackageId: 'pkg-1',
      recommendedNeed: 'Cả hai',
      scenarioName: 'Website chia sẻ lộ trình học Tiếng Anh & Công cụ ôn thi cho sinh viên',
      currentStatus:
        'Nhóm đã dựng website Landing Page và 10 bài blog nhưng sau 2 tháng lượng truy cập tự nhiên từ Google Search rất thấp vì cấu trúc trang chưa chuẩn SEO.',
      errors: [
        {
          title: 'Điểm nghẽn 1: Thẻ H1 & Title trang chủ chỉ ghi tên thương hiệu trừu tượng',
          detail:
            'H1 ghi "Chào mừng đến với BrightStudy" khiến Google không xác định được trang giải quyết vấn đề gì cho người tìm kiếm.'
        },
        {
          title: 'Điểm nghẽn 2: Meta Description và đoạn mở đầu lan man, không trúng câu hỏi',
          detail:
            'Đoạn giới thiệu nói chung về tầm nhìn startup thay vì nêu rõ: ôn thi gì, lộ trình mấy tuần, phù hợp trình độ nào.'
        },
        {
          title: 'Điểm nghẽn 3: Bài blog đứng cô lập, thiếu liên kết nội bộ (Internal Link)',
          detail:
            'Các bài chia sẻ mẹo học có người đọc nhưng không dẫn link ngữ cảnh về trang Lộ trình hoặc Form đăng ký dùng thử.'
        }
      ],
      keywords: [
        'lộ trình tự học tiếng anh giao tiếp 3 tháng',
        'web ôn thi toeic 600+ miễn phí cho sinh viên',
        'luyện nói tiếng anh cho sinh viên mất gốc',
        'tổng hợp đề thi thử toeic có giải thích',
        'công cụ luyện từ vựng tiếng anh theo chuyên ngành'
      ],
      sampleOptimization: {
        title: 'Hạng mục tối ưu mẫu (Chuẩn hóa cấu trúc H1–H2, Intro & Internal Link)',
        items: [
          {
            label: 'Tối ưu Title Tag, H1 và cấu trúc H2 trang dịch vụ chính',
            before: 'H1: Chào mừng đến với BrightStudy | H2: Về chúng tôi | H2: Tính năng',
            after:
              'H1: Nền tảng Ôn thi TOEIC 600+ & Luyện Giao tiếp Cho Sinh viên Mất Gốc | H2: Lộ trình tự học 8 tuần theo mục tiêu điểm | H2: Bộ đề thi thử & chấm chữa chi tiết'
          },
          {
            label: 'Viết lại đoạn mở đầu & gắn Liên kết nội bộ tự nhiên',
            before: 'Chúng tôi là nhóm sinh viên đam mê công nghệ giáo dục mong muốn mang lại tri thức...',
            after:
              'Cải thiện kỹ năng nghe – đọc và đạt mục tiêu TOEIC 600+ với lộ trình cá nhân hóa 25 phút/ngày. Khám phá [Lộ trình 8 tuần cho người mất gốc] hoặc [Làm bài test đầu vào 10 phút].'
          }
        ]
      },
      selfMaintainSteps: [
        'Kiểm tra Google Search Console 1 lần/tuần để xem truy vấn nào đang có nhiều lượt hiển thị (Impressions) nhưng tỷ lệ nhấp (CTR) thấp để sửa lại Title hấp dẫn hơn.',
        'Mỗi bài blog mới bắt buộc có: 1 thẻ H1 duy nhất, các mục H2/H3 rõ ràng, và ít nhất 2 liên kết nội bộ trỏ về trang đích.',
        'Nén ảnh dưới 150KB trước khi tải lên web để giữ tốc độ tải trang nhanh trên điện thoại.'
      ],
      ctaLabel: 'Dùng mẫu này làm gợi ý & Đăng ký'
    },
    {
      id: 'sample-2hand-books',
      tabLabel: 'Đa kênh • Second-hand / Sách cũ',
      shortTitle: 'Kênh bán đồ second-hand / sách cũ sinh viên',
      contextBadge: 'Ngành Tái sử dụng & Sách cũ • Chưa có Web',
      targetPlatform: 'Facebook',
      recommendedPackageId: 'pkg-1',
      recommendedNeed: 'Tư vấn định hướng',
      scenarioName: 'Dự án thu mua & bán lại giáo trình cũ, đồ gia dụng phòng trọ sinh viên',
      currentStatus:
        'Dự án có nguồn hàng giá rất tốt đầu mỗi học kỳ nhưng chỉ bán quanh bạn bè quen; đăng bài rải rác lên nhiều nền tảng cùng lúc nên bị quá tải và ít đơn từ tìm kiếm.',
      errors: [
        {
          title: 'Điểm nghẽn 1: Mô tả sản phẩm thiếu tên môn học, mã học phần & tình trạng thực tế',
          detail:
            'Chỉ đăng "Thanh lý giáo trình đại cương giá rẻ", trong khi tân sinh viên luôn gõ tên chính xác từng môn ("Giáo trình Kinh tế vi mô UEH cũ").'
        },
        {
          title: 'Điểm nghẽn 2: Làm dàn trải 4 nền tảng nhưng không kênh nào cập nhật tồn kho rõ ràng',
          detail:
            'Khách tìm thấy bài đăng từ 2 tháng trước nhắn hỏi mua nhưng món đồ đã bán hết, gây mất uy tín và giảm tỷ lệ quay lại.'
        },
        {
          title: 'Điểm nghẽn 3: Thiếu cụm từ khóa theo mùa vụ & khu vực ký túc xá / trường học',
          detail:
            'Không tối ưu theo các từ khóa thời điểm như "mua đồ phòng trọ tân sinh viên" hay "thanh lý quạt bàn sinh viên gần Làng Đại học".'
        }
      ],
      keywords: [
        'mua giáo trình đại cương cũ giá rẻ',
        'sách ôn thi đại học & chuyên ngành thanh lý',
        'đồ gia dụng phòng trọ cũ cho sinh viên',
        'thanh lý bàn học gấp gọn sinh viên',
        'tiệm sách cũ sinh viên giao tận trường'
      ],
      sampleOptimization: {
        title: 'Hạng mục tối ưu mẫu (Cấu trúc bài đăng tìm kiếm & Danh mục tồn kho)',
        items: [
          {
            label: 'Chuẩn hóa mẫu tiêu đề bài đăng bán giáo trình / đồ phòng trọ',
            before: 'Thanh lý ít sách cũ với đồ dùng phòng trọ ạ, ai cần ib nha.',
            after:
              '[CÒN HÀNG] Thanh lý Giáo trình Kinh tế Vĩ mô + Nguyên lý Kế toán (Mới 90%, không gạch bút) — Giá 35K/cuốn • Nhận trực tiếp tại cổng trường hoặc ship KTX.'
          },
          {
            label: 'Gắn bộ từ khóa khu vực & Danh mục cập nhật theo tuần',
            before: 'Không có phân loại danh mục, để trôi bài theo thời gian.',
            after:
              'Tạo 1 bài ghim "Kho Sách & Đồ Trọ Còn Hàng Tuần Này" chia rõ 3 mục: Giáo trình theo ngành / Đồ điện phòng trọ / Bàn ghế học tập.'
          }
        ]
      },
      selfMaintainSteps: [
        'Tập trung 1 kênh chính là Facebook (Fanpage + Group trường) thay vì ôm đồm nhiều nơi; chỉ dùng TikTok để quay clip "100K mua được gì cho phòng trọ".',
        'Cập nhật chữ [ĐÃ BÁN] hoặc [CÒN HÀNG] ngay ở đầu bài đăng để giữ độ tin cậy khi khách tìm lại bài cũ.',
        'Lên lịch đăng nội dung theo chu kỳ học kỳ: đầu kỳ đẩy từ khóa "giáo trình cũ, đồ phòng trọ", cuối kỳ đẩy từ khóa "thu mua sách cũ tận phòng".'
      ],
      ctaLabel: 'Dùng mẫu này làm gợi ý & Đăng ký'
    },
    {
      id: 'sample-web-printing',
      tabLabel: 'Website • In ấn / Quà CLB',
      shortTitle: 'Website dịch vụ in ấn / quà tặng CLB sinh viên',
      contextBadge: 'Ngành Dịch vụ In ấn & Sự kiện • Đã có Web',
      targetPlatform: 'Website',
      recommendedPackageId: 'pkg-2',
      recommendedNeed: 'Cả hai',
      scenarioName: 'Website nhận in ấn áo lớp, dây đeo thẻ, sticker & ấn phẩm sự kiện CLB',
      currentStatus:
        'Website có giao diện đẹp nhưng toàn bộ trang dịch vụ chỉ để ảnh mẫu mà thiếu văn bản mô tả chi tiết, dẫn đến Google không xếp hạng cho các từ khóa đặt in số lượng ít.',
      errors: [
        {
          title: 'Điểm nghẽn 1: Trang báo giá chỉ dùng 1 file ảnh tĩnh thay vì bảng chữ HTML',
          detail:
            'Công cụ tìm kiếm không đọc được nội dung bên trong ảnh bảng giá, làm mất cơ hội hiển thị cho truy vấn "bảng giá in sticker số lượng ít".'
        },
        {
          title: 'Điểm nghẽn 2: Gộp chung tất cả sản phẩm vào 1 trang "Dịch vụ" duy nhất',
          detail:
            'Áo CLB, dây đeo thẻ, standee và sticker nằm chung 1 URL khiến không từ khóa cụ thể nào đủ độ liên quan để lên top.'
        },
        {
          title: 'Điểm nghẽn 3: Thiếu phần Câu hỏi thường gặp (FAQ) sát nỗi lo của ban tổ chức CLB',
          detail:
            'Sinh viên phụ trách sự kiện thường tìm "in gấp trong 2 ngày có kịp không", "nhận in từ mấy cái" nhưng website chưa trả lời.'
        }
      ],
      keywords: [
        'in áo clb sinh viên số lượng ít giá rẻ',
        'in sticker sự kiện sinh viên lấy liền',
        'làm dây đeo thẻ clb theo yêu cầu',
        'in standee giá sinh viên giao tận trường',
        'bảng giá in ấn ấn phẩm sự kiện đại học'
      ],
      sampleOptimization: {
        title: 'Hạng mục tối ưu mẫu (Tách trang dịch vụ & Chuyển bảng giá sang HTML)',
        items: [
          {
            label: 'Tách cấu trúc URL & Tiêu đề riêng cho từng nhóm sản phẩm chủ lực',
            before: 'domain.vn/dich-vu (gom chung áo, sticker, dây đeo thẻ)',
            after:
              '/in-ao-clb-sinh-vien (H1: In Áo CLB & Áo Lớp Giá Sinh Viên Từ 10 Chiếc) | /in-sticker-su-kien (H1: In Sticker & Dây Đeo Thẻ Sự Kiện Lấy Nhanh)'
          },
          {
            label: 'Bổ sung khối FAQ chuẩn ý định tìm kiếm ngay dưới bảng giá',
            before: 'Chỉ có nút "Liên hệ báo giá" ở cuối trang.',
            after:
              'Thêm 4 câu hỏi FAQ bằng HTML: Nhận in tối thiểu bao nhiêu sản phẩm? Thời gian giao hàng gấp 48h? Có hỗ trợ chỉnh file thiết kế miễn phí cho CLB không?'
          }
        ]
      },
      selfMaintainSteps: [
        'Sau mỗi sự kiện CLB thực hiện, viết 1 bài Case Study ngắn (300–400 chữ) gắn ảnh thực tế có Alt Text và trỏ link về đúng trang dịch vụ tương ứng.',
        'Cập nhật bảng giá HTML và thời gian xử lý đơn hàng định kỳ mỗi đầu học kỳ.',
        'Theo dõi số lượng yêu cầu báo giá đến từ từng trang sản phẩm qua UTM hoặc form đăng ký để ưu tiên mở rộng nội dung cho dịch vụ bán chạy nhất.'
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
    },
    {
      id: 'art-5',
      category: 'Người mới',
      tags: ['Người mới', 'Social SEO', 'Web SEO'],
      readTime: '4 phút đọc',
      title:
        'Cách chọn từ khóa ngách ít cạnh tranh cho dự án sinh viên (Không đối đầu ông lớn)',
      excerpt:
        'Từ khóa ngắn có hàng nghìn đối thủ lớn chiếm chỗ. Học công thức ghép 3 yếu tố để tìm ra bộ từ khóa ngách dễ lên top và sát khách mua.',
      recommendedPlatform: 'TikTok',
      sections: [
        {
          heading: '1. Vì sao từ khóa ngắn dễ khiến sinh viên "nản chí"?',
          paragraphs: [
            'Nếu bạn làm web hoặc kênh bán đồ ăn vặt mà cố nhắm vào từ khóa "đồ ăn vặt" hay "quà tặng", bạn sẽ phải cạnh tranh trực diện với các sàn thương mại điện tử và chuỗi thương hiệu lớn có ngân sách khổng lồ.',
            'Ngược lại, sinh viên có lợi thế cực lớn ở sự am hiểu ngách nhỏ: khu vực ký túc xá, mức giá phù hợp túi tiền, hoặc nhu cầu đặc thù theo mùa thi.'
          ]
        },
        {
          heading: '2. Công thức 3 lớp: Sản phẩm + Đối tượng/Ngân sách + Khu vực/Dịp dùng',
          paragraphs: [
            '• Lớp 1 (Sản phẩm): Hộp quà handmade, Gia sư tiếng Anh, In ấn sticker.',
            '• Lớp 2 (Đối tượng / Giá): cho sinh viên mất gốc, dưới 100k, số lượng ít.',
            '• Lớp 3 (Khu vực / Dịp): khu Làng Đại học, bảo vệ đồ án, dịp tốt nghiệp.'
          ]
        },
        {
          heading: '3. Ví dụ thực tế ghép từ khóa ngách',
          example:
            'Thay vì từ khóa "gia sư tiếng Anh" quá rộng, hãy dùng "gia sư tiếng anh giao tiếp 1-1 cho sinh viên năm nhất" hoặc "in áo clb sinh viên số lượng ít dưới 20 cái". Lượng tìm kiếm tuy nhỏ hơn nhưng tỷ lệ nhắn tin đặt dịch vụ cao gấp 3–4 lần.'
        }
      ],
      takeaway:
        'Đừng tranh từ khóa chung chung; hãy đánh trúng từ khóa dài 4–7 chữ mô tả đúng hoàn cảnh của khách hàng sinh viên.'
    },
    {
      id: 'art-6',
      category: 'Web SEO',
      tags: ['Web SEO', 'Social SEO'],
      readTime: '5 phút đọc',
      title:
        'Tối ưu Tiêu đề & Mô tả chuẩn Ý định tìm kiếm (Search Intent) để tăng lượt bấm',
      excerpt:
        'Hiển thị trên kết quả tìm kiếm nhưng không ai bấm vào? Nguyên nhân nằm ở việc tiêu đề và mô tả chưa khớp với thứ người tìm muốn giải quyết ngay lúc đó.',
      recommendedPlatform: 'Website',
      sections: [
        {
          heading: '1. Search Intent là gì và vì sao nó quyết định lượt nhấp (CTR)?',
          paragraphs: [
            'Ý định tìm kiếm (Search Intent) là mục đích ẩn sau mỗi lần gõ phím: người dùng đang muốn tìm hiểu thông tin ("cách làm..."), so sánh lựa chọn ("review...", "top 5..."), hay muốn mua/đặt dịch vụ ngay ("bảng giá...", "đặt mua...").',
            'Nếu người dùng đang tìm "bảng giá in áo lớp" mà tiêu đề bài của bạn lại là "Lịch sử phát triển của ngành dệt may", dù có hiện lên cũng không ai bấm.'
          ]
        },
        {
          heading: '2. Công thức viết Tiêu đề (Title / Hook) & Mô tả (Meta / Caption) hút click',
          paragraphs: [
            '• Đặt từ khóa chính ở 3–5 chữ đầu tiên để người đọc quét mắt thấy ngay.',
            '• Nêu 1 con số hoặc lợi ích cụ thể: mức giá, thời gian hoàn thành, phạm vi giao hàng.',
            '• Đoạn mô tả mở đầu (140–155 ký tự trên Web hoặc 2 dòng đầu trên Social) đóng vai trò lời hứa ngắn gọn thúc đẩy hành động bấm xem.'
          ]
        },
        {
          heading: '3. Ví dụ thực tế sửa Tiêu đề & Mô tả',
          example:
            'Trước: "Dịch vụ sửa laptop uy tín tại nhà". Sau: "Sửa & Vệ sinh Laptop Sinh viên Lấy Liền 45 Phút (Từ 99K) – Bảo hành 6 tháng, kiểm tra lỗi miễn phí ngay tại khu trọ Thủ Đức."'
        }
      ],
      takeaway:
        'Mỗi tiêu đề và dòng mô tả phải trả lời thẳng câu hỏi: "Trang hoặc video này giải quyết đúng nhu cầu nào của người đang tìm?"'
    },
    {
      id: 'art-7',
      category: 'Web SEO',
      tags: ['Web SEO', 'Người mới'],
      readTime: '5 phút đọc',
      title:
        'Cấu trúc bài viết chuẩn H1–H2–H3 trên Website & Blog giúp Google đọc hiểu nhanh',
      excerpt:
        'Viết bài dài nhưng lộn xộn khiến cả người đọc lẫn Google bot bỏ đi sớm. Nắm vững bộ khung thẻ tiêu đề H1–H2–H3 chỉ trong 5 phút.',
      recommendedPlatform: 'Website',
      sections: [
        {
          heading: '1. Quy tắc vàng về thẻ H1, H2, H3 trên một trang web',
          paragraphs: [
            'Hãy hình dung bài viết trên website như mục lục một cuốn sách: H1 là Tên cuốn sách (mỗi trang chỉ có duy nhất 1 thẻ H1 chứa từ khóa chính); H2 là tên các Chương lớn; H3 là các Mục nhỏ nằm bên trong mỗi chương.',
            'Không dùng thẻ H1/H2 chỉ để phóng to chữ cho đẹp mắt ở các nút hoặc footer, vì điều đó làm nhiễu cấu trúc ngữ nghĩa của trang.'
          ]
        },
        {
          heading: '2. Cách chia đoạn để sinh viên đọc lướt trên điện thoại vẫn nắm ý',
          paragraphs: [
            'Hơn 75% lưu lượng truy cập từ sinh viên đến từ màn hình điện thoại. Mỗi đoạn văn chỉ nên dài 2–4 dòng, xen kẽ danh sách gạch đầu dòng (bullet points), bảng so sánh hoặc khung ví dụ thực tế.',
            'Khoảng cách giữa các H2 nên có nội dung giải quyết trọn vẹn một câu hỏi phụ của người tìm.'
          ]
        },
        {
          heading: '3. Ví dụ bộ khung H1–H2–H3 cho bài viết dự án học tập',
          example:
            'H1: Lộ trình tự học IELTS 6.5 trong 4 tháng cho sinh viên -> H2: Đánh giá trình độ đầu vào trước khi học -> H2: Kế hoạch từng tháng (H3: Tháng 1 – Củng cố phát âm & từ vựng; H3: Tháng 2 – Luyện đề Nghe Đọc) -> H2: Tài liệu miễn phí nên dùng.'
        }
      ],
      takeaway:
        'Cấu trúc H1–H2–H3 mạch lạc giúp người đọc lướt nhanh trên điện thoại và giúp Google đánh giá bài viết có giá trị tham khảo cao.'
    },
    {
      id: 'art-8',
      category: 'Social SEO',
      tags: ['Social SEO', 'Web SEO'],
      readTime: '4 phút đọc',
      title:
        'Tối ưu Hình ảnh, Tên file, Alt Text và Chữ trên khung hình Video (Web & Social SEO)',
      excerpt:
        'Công cụ tìm kiếm ngày càng thông minh nhưng vẫn cần bạn "gọi tên" hình ảnh và video đúng cách để đẩy nội dung lên top tìm kiếm.',
      recommendedPlatform: 'Instagram',
      sections: [
        {
          heading: '1. Trên Website: Đừng tải ảnh tên IMG_20260412.jpg lên trang',
          paragraphs: [
            'Google Images là nguồn traffic miễn phí rất tốt cho các sản phẩm trực quan như quà tặng, thời trang, đồ ăn, mẫu thiết kế. Trước khi upload ảnh lên web, hãy đổi tên file không dấu có gạch nối (ví dụ: hop-qua-sinh-vien-duoi-100k.jpg) và nén dung lượng dưới 150KB.',
            'Luôn điền thẻ Alt Text mô tả ngắn gọn bức ảnh đang thể hiện gì, có chèn tự nhiên từ khóa chính.'
          ]
        },
        {
          heading: '2. Trên TikTok, Reels & Instagram: Chữ trên khung hình là "thẻ H1" của video',
          paragraphs: [
            'AI của TikTok và Instagram quét trực tiếp dòng chữ (text overlay) xuất hiện ở 3 giây đầu tiên và giọng nói trong video để hiểu chủ đề.',
            'Vì vậy, ngoài caption, hãy đặt tiêu đề rõ từ khóa ngay trên ảnh bìa video với cỡ chữ dễ đọc, không bị che bởi thanh mô tả ở dưới.'
          ]
        },
        {
          heading: '3. Ví dụ áp dụng thực tế cho shop phụ kiện / ăn vặt',
          example:
            'Một video quay cảnh gói set quà 8/3 nếu không có chữ trên màn hình rất dễ bị xếp nhầm vào video giải trí. Khi thêm dòng chữ đầu video: "Gợi ý hộp quà tặng bạn gái sinh viên dưới 120K" và đọc rõ cụm này, video lập tức xuất hiện khi người dùng gõ tìm kiếm từ khóa tương ứng.'
        }
      ],
      takeaway:
        'Trên Web hãy chuẩn hóa tên file + Alt Text; trên Social hãy đặt từ khóa vào chữ trên khung hình đầu video và lời thoại.'
    },
    {
      id: 'art-9',
      category: 'Web SEO',
      tags: ['Web SEO', 'Social SEO', 'Người mới'],
      readTime: '5 phút đọc',
      title:
        'Cách đọc & theo dõi chỉ số Tìm kiếm Tự nhiên miễn phí (Search Console & Analytics)',
      excerpt:
        'Không cần mua phần mềm SEO đắt tiền. Sinh viên chỉ cần theo dõi đúng 4 chỉ số miễn phí này mỗi tuần để biết nội dung nào đang kéo khách.',
      recommendedPlatform: 'Website',
      sections: [
        {
          heading: '1. Bộ đôi công cụ miễn phí cho Website: Google Search Console & GA4',
          paragraphs: [
            'Google Search Console (GSC) cho bạn biết chính xác người dùng đã gõ từ khóa nào trên Google để thấy trang web của bạn, số lần hiển thị (Impressions), số lượt nhấp (Clicks) và vị trí trung bình.',
            'Nếu một từ khóa có nhiều lượt hiển thị nhưng lượt nhấp thấp, bạn chỉ cần viết lại Title và Meta Description hấp dẫn hơn là có thể tăng traffic ngay mà không cần viết bài mới.'
          ]
        },
        {
          heading: '2. Theo dõi chỉ số tìm kiếm trên TikTok & Facebook Insights',
          paragraphs: [
            'Trong TikTok Analytics của từng video, hãy mở mục "Nguồn lưu lượng" (Traffic Source) và chú ý tỷ lệ đến từ "Tìm kiếm" (Search). Nếu tỷ lệ Search đạt từ 15% trở lên, chứng tỏ bộ từ khóa trong caption và khung hình video đang đi đúng hướng.',
            'Ngoài ra, hãy ghi chú lại danh sách các câu hỏi khách nhắn tin hỏi nhiều nhất mỗi tuần — đó chính là nguồn từ khóa chuẩn xác nhất cho bài đăng tiếp theo.'
          ]
        },
        {
          heading: '3. Thói quen kiểm tra 15 phút mỗi Chủ nhật',
          example:
            'Thay vì nhìn tổng lượt xem chung chung, nhóm 3 sinh viên lập một bảng tính nhỏ ghi lại 4 cột mỗi tuần: Từ khóa được tìm nhiều nhất – Kênh mang về tin nhắn nhiều nhất – Nội dung hiệu quả nhất – Hạng mục cần sửa tuần sau.'
        }
      ],
      takeaway:
        'Đo lường đúng giúp bạn không làm SEO theo cảm tính: giữ lại dạng nội dung có traffic tìm kiếm cao và loại bỏ những chủ đề không ai tìm.'
    },
    {
      id: 'art-10',
      category: 'Social SEO',
      tags: ['Social SEO', 'Người mới'],
      readTime: '4 phút đọc',
      title:
        'Local SEO & Từ khóa Khu vực Trường học / Ký túc xá cho dự án bán tại chỗ',
      excerpt:
        'Khách hàng ở ngay quanh trường đại học và ký túc xá? Đây là cách chiếm lĩnh tìm kiếm khu vực giúp giao hàng nhanh, tiết kiệm phí ship.',
      recommendedPlatform: 'TikTok',
      sections: [
        {
          heading: '1. Lợi thế sân nhà của dự án khởi nghiệp sinh viên',
          paragraphs: [
            'Nhiều dịch vụ sinh viên như đồ ăn vặt, giặt sấy, sửa laptop, cho thuê đồ, gia sư offline có phạm vi phục vụ tốt nhất trong bán kính 3–5km quanh cụm trường đại học hoặc ký túc xá.',
            'Khi bạn gắn tên khu vực vào từ khóa (Local SEO), bạn vừa lọc đúng khách dễ chốt đơn giao nhanh, vừa tránh cạnh tranh với các đơn vị ở xa.'
          ]
        },
        {
          heading: '2. Gắn tín hiệu địa phương vào đúng 4 vị trí',
          paragraphs: [
            '1) Tên kênh/Fanpage hoặc Title trang web (VD: "Giặt sấy lấy liền KTX Khu B").',
            '2) Phần Bio/Mô tả nêu rõ các trường hoặc quận phục vụ miễn phí ship.',
            '3) Vị trí check-in / Tag địa điểm khi đăng bài Facebook, Instagram, TikTok.',
            '4) Google Business Profile (nếu có điểm bán hoặc quầy nhận hàng cố định).'
          ]
        },
        {
          heading: '3. Ví dụ thực tế cho dịch vụ khu vực đại học',
          example:
            'Một nhóm mở tiệm sửa giày vệ sinh sneaker cho sinh viên ở khu Làng Đại học Thủ Đức sau khi bổ sung cụm "vệ sinh giày sinh viên Làng Đại học" vào Bio, tên Fanpage và 3 bài hướng dẫn chăm giày, lượng khách tự tìm đến qua Google và TikTok tăng gấp đôi trong tháng đầu học kỳ.'
        }
      ],
      takeaway:
        'Đánh chiếm tìm kiếm quanh cụm trường học và ký túc xá là con đường ngắn nhất để dự án sinh viên ra đơn đều với chi phí thấp.'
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

  var CASE_STUDIES = [
    {
      id: 'cs-ai-tools',
      industryNumber: '01',
      industryName: 'Ứng dụng AI & Công cụ số',
      simulationLabel: 'Tình huống mẫu theo ngành (Mô phỏng kiểm chứng)',
      title: 'Công cụ AI & Tiện ích số hỗ trợ học tập, làm việc, sáng tạo nội dung',
      recommendedPlatform: 'Website',
      platforms: ['Google Search', 'TikTok', 'YouTube'],
      searchBehavior: {
        summary:
          'Sinh viên và người đi làm trẻ gõ thẳng vấn đề cần giải quyết tức thì ("AI tóm tắt file PDF tiếng Việt", "prompt viết báo cáo thực tập", "công cụ tạo slide tự động") trên Google và TikTok.',
        detail:
          'Người tìm kiếm trong ngành AI ít tìm theo tên ứng dụng mới lạ mà tìm theo "tác vụ + miễn phí/nhanh" (như: tóm tắt giáo trình, tách nền ảnh, chuyển giọng nói thành văn bản). Trên TikTok, họ chuộng video demo kết quả trong 15 giây đầu; trên Google, họ tìm trang dùng thử ngay hoặc bài so sánh các công cụ.'
      },
      industryBottleneck: {
        summary:
          'Các nhóm công nghệ thường nói quá sâu về thuật toán/tính năng kỹ thuật thay vì tác vụ đời thực, khiến người dùng phổ thông tìm kiếm không hiểu công cụ giúp gì cho mình.',
        detail:
          'Điểm nghẽn lớn nhất là dùng thuật ngữ chuyên môn ("LLM", "API", "tự động hóa quy trình") làm tiêu đề và mô tả. Ngoài ra, nhiều dự án chỉ khoe giao diện mà thiếu trang hướng dẫn theo từng tình huống cụ thể (dùng cho tiểu luận, dùng cho marketing, dùng cho thuyết trình).'
      },
      seoApproach: {
        summary:
          'Xây cụm từ khóa theo từng bài toán cụ thể ("cách dùng AI để + [tác vụ]") kết hợp trang dùng thử nhanh trên Web và video ngắn demo màn hình trên TikTok.',
        detail:
          'Chiến lược hiệu quả nhất là đánh từ khóa theo tình huống sử dụng (Use-case SEO): mỗi tính năng tách thành 1 bài/trang hướng dẫn ngắn có kèm mẫu câu lệnh (prompt) copy dùng ngay. Bài học cốt lõi: trong ngành công cụ số, người dùng tìm giải pháp cho đầu việc của họ chứ không tìm công nghệ của bạn.'
      }
    },
    {
      id: 'cs-ecommerce',
      industryNumber: '02',
      industryName: 'Thương mại điện tử & Đa kênh',
      simulationLabel: 'Tình huống mẫu theo ngành (Mô phỏng kiểm chứng)',
      title: 'Gian hàng Thương mại điện tử & Bán hàng đa kênh (Shopee, TikTok Shop, Social)',
      recommendedPlatform: 'TikTok',
      platforms: ['TikTok', 'Shopee Search', 'Facebook'],
      searchBehavior: {
        summary:
          'Khách hàng tìm kiếm song song: xem video review/unbox thực tế trên TikTok rồi gõ lại đúng tên sản phẩm + "giá rẻ / review thật" trên thanh tìm kiếm Shopee hoặc Google.',
        detail:
          'Hành vi mua hàng đa kênh của người trẻ có tính kiểm chứng chéo rất cao. Họ thường bắt đầu từ nhu cầu trang bị ("đèn bàn học chống cận", "kệ đỡ laptop tản nhiệt cho sinh viên"), xem video ngắn so sánh độ bền/ánh sáng thực tế rồi mới bấm vào giỏ hàng hoặc tìm mã giảm giá.'
      },
      industryBottleneck: {
        summary:
          'Đặt tên sản phẩm nhồi nhét từ khóa máy móc hoặc copy mô tả từ nhà cung cấp khiến gian hàng bị đánh giá trùng lặp và không tạo được niềm tin khi khách kiểm tra chéo.',
        detail:
          'Nhiều nhóm bán đa kênh chỉ chạy theo flash sale hoặc gắn link giỏ hàng đại trà nhưng bỏ quên tối ưu tìm kiếm tự nhiên (tiêu đề video review, tên sản phẩm chuẩn thuộc tính: công dụng + chất liệu + đối tượng) nên hết khuyến mãi là đơn hàng sụt giảm ngay.'
      },
      seoApproach: {
        summary:
          'Đồng bộ bộ từ khóa thuộc tính giữa tiêu đề sản phẩm Shopee/TikTok Shop với nội dung video test sản phẩm thật trên Social.',
        detail:
          'Ưu tiên xây chuỗi nội dung "Test thực tế / So sánh 2 phân khúc giá" bám sát từ khóa thuộc tính sản phẩm. Bài học ngành: SEO thương mại điện tử hiện đại là tạo sự nhất quán từ thanh tìm kiếm Social đến trang sản phẩm để khách kiểm chứng là chốt đơn.'
      }
    },
    {
      id: 'cs-wellness',
      industryNumber: '03',
      industryName: 'Sức khỏe chủ động & Dinh dưỡng',
      simulationLabel: 'Tình huống mẫu theo ngành (Mô phỏng kiểm chứng)',
      title: 'Chăm sóc sức khỏe chủ động, dinh dưỡng lành mạnh & lối sống cân bằng',
      recommendedPlatform: 'Instagram',
      platforms: ['Google Search', 'TikTok', 'Instagram'],
      searchBehavior: {
        summary:
          'Người trẻ tìm theo triệu chứng và mục tiêu hằng ngày ("bữa sáng healthy 5 phút cho sinh viên", "trà thảo mộc dễ ngủ", "granola ít đường giá tốt") trên TikTok, Instagram và Google.',
        detail:
          'Khách hàng ngành sức khỏe và dinh dưỡng không mua ngay ở lần chạm đầu tiên: họ tìm hiểu thành phần, lượng calo, cách chế biến nhanh trong phòng trọ/ký túc xá và xem phản hồi sử dụng thật từ 7–14 ngày trước khi đặt mua.'
      },
      industryBottleneck: {
        summary:
          'Nội dung quá giống quảng cáo thực phẩm chức năng hoặc hứa hẹn công dụng quá đà làm giảm độ tin cậy và dễ vi phạm chính sách nền tảng.',
        detail:
          'Sai lầm phổ biến là chỉ đăng ảnh sản phẩm kèm chữ "tốt cho sức khỏe", "giảm cân nhanh" — vừa bị người dùng cảnh giác, vừa trượt khỏi các truy vấn tìm kiếm thực tế về thói quen ăn uống cân bằng và bảng thành phần minh bạch.'
      },
      seoApproach: {
        summary:
          'Phát triển nội dung giáo dục nhẹ nhàng ("công thức bữa ăn", "cách đọc nhãn dinh dưỡng") kết hợp từ khóa minh bạch thành phần trên Instagram, TikTok và Blog.',
        detail:
          'Tập trung vào bộ từ khóa câu hỏi ("nên ăn gì buổi tối không nặng bụng", "cách pha trà giữ tỉnh táo ôn thi") và nêu rõ định lượng dinh dưỡng trung thực. Bài học ngành: trong lĩnh vực sức khỏe, sự minh bạch thành phần và tính ứng dụng hằng ngày chính là đòn bẩy SEO bền vững nhất.'
      }
    },
    {
      id: 'cs-pet-urban',
      industryNumber: '04',
      industryName: 'Thú cưng & Tiện ích đô thị',
      simulationLabel: 'Tình huống mẫu theo ngành (Mô phỏng kiểm chứng)',
      title: 'Dịch vụ chăm sóc thú cưng & tiện ích đời sống đô thị (spa, phụ kiện, tiện ích nhanh)',
      recommendedPlatform: 'Facebook',
      platforms: ['Google Maps', 'Facebook', 'TikTok'],
      searchBehavior: {
        summary:
          'Khách hàng tìm kiếm cực kỳ gấp và gắn chặt với vị trí gần nơi ở ("spa tắm chó mèo quận Bình Thạnh", "giặt giày lấy liền gần đây", "cát vệ sinh mèo giao nhanh 1h").',
        detail:
          'Ngành thú cưng và tiện ích đô thị mang tính địa phương (hyper-local) và lặp lại cao. Người dùng trẻ thường tìm trên Google Maps, tìm trong hội nhóm cư dân/sinh viên trên Facebook, hoặc xem video quy trình vệ sinh sạch sẽ trên TikTok để yên tâm giao thú cưng hay đồ dùng cá nhân.'
      },
      industryBottleneck: {
        summary:
          'Bỏ trống thông tin khu vực phục vụ, giờ mở cửa và quy trình an toàn khiến khách ở ngay gần đó tìm không ra hoặc ngại đặt lịch.',
        detail:
          'Nhiều nhóm chỉ đăng ảnh dễ thương hoặc bảng giá chung chung mà không tối ưu từ khóa theo tên quận/phường, tuyến đường, chung cư, khu trọ và không thể hiện quy trình thực tế (khử khuẩn, không gian tách biệt).'
      },
      seoApproach: {
        summary:
          'Kết hợp Local SEO (tên quận/khu vực + dịch vụ) trên Google/Facebook với chuỗi video ngắn ghi lại quy trình làm việc minh bạch, tận tâm.',
        detail:
          'Gắn tên khu vực phục vụ vào tên trang, bài ghim, thẻ địa điểm và tiêu đề nội dung; đồng thời tạo cụm nội dung giải đáp nỗi lo của chủ nuôi/khách đô thị ("lần đầu đưa mèo đi spa cần chuẩn bị gì"). Bài học ngành: dịch vụ đô thị thắng nhờ tìm thấy đúng bán kính gần và sự an tâm qua hình ảnh thật.'
      }
    },
    {
      id: 'cs-skills-edu',
      industryNumber: '05',
      industryName: 'Giáo dục kỹ năng & Đào tạo ngắn',
      simulationLabel: 'Tình huống mẫu theo ngành (Mô phỏng kiểm chứng)',
      title: 'Giáo dục kỹ năng thực chiến, ngoại ngữ ứng dụng & workshop đào tạo ngắn hạn',
      recommendedPlatform: 'Website',
      platforms: ['Google Search', 'Facebook', 'TikTok'],
      searchBehavior: {
        summary:
          'Sinh viên và người mới đi làm tìm kiếm theo đầu ra nghề nghiệp hoặc kỹ năng cụ thể ("học Excel làm báo cáo từ đầu", "workshop kỹ năng phỏng vấn tiếng Anh", "luyện phát âm giao tiếp 6 tuần").',
        detail:
          'Người tìm kiếm trong ngành đào tạo kỹ năng thường gõ câu hỏi về thời lượng, mức độ thực hành ("học xong làm được gì") và chi phí phù hợp sinh viên trên Google, đồng thời tìm các mẹo học 60 giây trên TikTok/Facebook để kiểm tra phong cách giảng dạy của người hướng dẫn.'
      },
      industryBottleneck: {
        summary:
          'Mô tả khóa học trừu tượng ("nâng tầm tư duy", "bứt phá bản thân") khiến người học tìm kỹ năng cụ thể không nhận ra khóa học giải quyết bài toán gì.',
        detail:
          'Rất nhiều dự án giáo dục sinh viên chỉ đăng poster tuyển sinh có chữ trên ảnh mà thiếu văn bản mô tả chi tiết giáo trình, sản phẩm đầu ra và bài chia sẻ kiến thức mẫu để người học trải nghiệm trước.'
      },
      seoApproach: {
        summary:
          'Triển khai Content SEO dạng "Học thử 1 kỹ năng nhỏ miễn phí" dẫn về trang đề cương rõ đầu ra trên Website hoặc bài viết chi tiết trên Facebook.',
        detail:
          'Chia bộ từ khóa theo từng kỹ năng thực chiến và cấp độ người học (mất gốc, chuẩn bị thực tập, nâng cao), gắn liên kết từ bài hướng dẫn mẹo nhanh sang trang lịch khai giảng/workshop. Bài học ngành: người học tìm người giải thích dễ hiểu trước khi tìm khóa học.'
      }
    },
    {
      id: 'cs-green-eco',
      industryNumber: '06',
      industryName: 'Kinh tế xanh & Tái chế bền vững',
      simulationLabel: 'Tình huống mẫu theo ngành (Mô phỏng kiểm chứng)',
      title: 'Kinh tế xanh, sản phẩm thân thiện môi trường & tái chế sáng tạo bền vững',
      recommendedPlatform: 'Instagram',
      platforms: ['Instagram', 'TikTok', 'Google Search'],
      searchBehavior: {
        summary:
          'Người tiêu dùng trẻ tìm kiếm các giải pháp thay thế đồ nhựa dùng một lần và lối sống xanh thiết thực ("bình giữ nhiệt tái chế", "trạm refill nước giặt sinh học", "quà tặng doanh nghiệp thân thiện môi trường").',
        detail:
          'Nhóm khách hàng quan tâm kinh tế xanh thường tìm hiểu kỹ nguồn gốc vật liệu, vòng đời tái chế và tính thẩm mỹ/tiện dụng trong sinh hoạt hằng ngày qua Instagram, TikTok và các bài phân tích chuyên sâu trên Google.'
      },
      industryBottleneck: {
        summary:
          'Nói quá nhiều khẩu hiệu "bảo vệ trái đất" chung chung nhưng thiếu từ khóa mô tả công năng sản phẩm và quy trình tái chế minh bạch.',
        detail:
          'Nhiều dự án xanh của sinh viên rơi vào bẫy chỉ thu hút người thích thông điệp cộng đồng chứ không chạm tới người đang thực sự tìm mua một sản phẩm thay thế bền đẹp, giá hợp lý.'
      },
      seoApproach: {
        summary:
          'Gắn từ khóa công năng thực tế của sản phẩm đi kèm yếu tố xanh ("sổ tay giấy tái chế chống lem", "túi vải bạt tái chế đi làm") và kể chuyện minh bạch quy trình sản xuất.',
        detail:
          'Kết hợp SEO theo dòng sản phẩm thực dụng với chuỗi nội dung hậu trường "1 món đồ tái chế được tạo ra như thế nào". Bài học ngành: sản phẩm xanh chỉ tăng trưởng tự nhiên khi thắng ở nhu cầu sử dụng thật trước, rồi mới cộng điểm bằng giá trị bền vững.'
      }
    },
    {
      id: 'cs-creative-ugc',
      industryNumber: '07',
      industryName: 'Thiết kế & Sản xuất Short-form / UGC',
      simulationLabel: 'Tình huống mẫu theo ngành (Mô phỏng kiểm chứng)',
      title: 'Thiết kế đồ họa, sản xuất video ngắn (Short-form / UGC) & nhận diện thương hiệu',
      recommendedPlatform: 'TikTok',
      platforms: ['TikTok', 'Instagram', 'Website'],
      searchBehavior: {
        summary:
          'Chủ shop trẻ và các local brand tìm kiếm dịch vụ qua từ khóa sản phẩm truyền thông ("quay video UGC cho mỹ phẩm", "thiết kế bao bì trà sữa", "dựng clip TikTok bán hàng trọn gói").',
        detail:
          'Khách hàng B2B nhỏ và các startup bạn bè không tìm "agency sáng tạo hàng đầu" mà tìm xem Portfolio mẫu theo đúng ngành của họ: bố cục thiết kế trước–sau, kịch bản quay dựng giữ chân người xem và mức giá theo gói quay.'
      },
      industryBottleneck: {
        summary:
          'Trang cá nhân hoặc Website chỉ đăng tác phẩm đẹp mà không đặt tên bài theo ngành hàng khách cần, khiến chủ shop tìm kiếm mẫu tham khảo không thấy.',
        detail:
          'Các nhóm sáng tạo sinh viên thường để caption ngắn gọn như "Project #04", "New Logo" thay vì ghi rõ bài toán thương hiệu đã giải quyết (VD: thiết kế nhận diện cho tiệm bánh thủ công).'
      },
      seoApproach: {
        summary:
          'Tối ưu Portfolio theo từ khóa ngành hàng khách mục tiêu ("thiết kế nhận diện cho [ngành]", "mẫu video UGC cho [sản phẩm]") trên TikTok, Instagram và Landing Page.',
        detail:
          'Mỗi sản phẩm đăng lên cần kèm mô tả ngắn: Bối cảnh dự án – Ý tưởng giải quyết – Kết quả trực quan, kết hợp từ khóa định dạng (Reels, TikTok Ads, Packaging). Bài học ngành: trong ngành sáng tạo, cách bạn đặt tên và mô tả Portfolio chính là phễu tìm kiếm khách hàng tốt nhất.'
      }
    },
    {
      id: 'cs-local-travel',
      industryNumber: '08',
      industryName: 'Du lịch trải nghiệm & Ẩm thực bản địa',
      simulationLabel: 'Tình huống mẫu theo ngành (Mô phỏng kiểm chứng)',
      title: 'Du lịch trải nghiệm, check-in bản địa & dịch vụ lưu trú / ẩm thực địa phương',
      recommendedPlatform: 'TikTok',
      platforms: ['TikTok', 'Google Search', 'Instagram'],
      searchBehavior: {
        summary:
          'Giới trẻ lên kế hoạch đi chơi theo lịch trình ngắn và ngân sách rõ ràng ("lịch trình đi Đà Lạt 2N1Đ dưới 1 triệu", "quán ăn bản địa người dân hay ăn ở Huế", "workshop làm gốm cuối tuần").',
        detail:
          'Hành vi tìm kiếm du lịch trải nghiệm kết hợp chặt chẽ giữa cảm hứng thị giác (TikTok/Instagram Reels tìm góc check-in, không khí quán) và tra cứu chi tiết (Google tìm giờ mở cửa, đường đi, chi phí dự kiến, review không PR lố).'
      },
      industryBottleneck: {
        summary:
          'Nội dung check-in bị trùng lặp với hàng loạt kênh review đại trà, thiếu thông tin thực tế về chi phí, di chuyển và nét riêng bản địa nên khó giữ chân người tìm.',
        detail:
          'Nhiều dự án du lịch/ẩm thực địa phương của sinh viên chỉ dùng tiêu đề giật tít ("quán ngon nức tiếng", "góc sống ảo cực chill") mà bỏ quên tên địa danh, mức giá trung bình và bối cảnh đi cùng ai (nhóm bạn, cặp đôi, đi một mình).'
      },
      seoApproach: {
        summary:
          'Tổ chức nội dung theo cụm "Địa điểm + Ngân sách + Trải nghiệm bản địa" và đồng bộ bản đồ chỉ dẫn ngắn gọn giữa TikTok, Instagram và bài viết tổng hợp.',
        detail:
          'Xây bộ từ khóa ngách theo trải nghiệm thật ("food tour hẻm nhỏ sinh viên", "trải nghiệm làng nghề cuối tuần gần Sài Gòn") kèm thông tin minh bạch về giá và thời điểm đẹp nhất. Bài học ngành: du lịch trải nghiệm lên top tìm kiếm tự nhiên nhờ độ chi tiết chân thực và tính hữu ích cho chuyến đi.'
      }
    }
  ];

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
      { label: 'Case Study', href: '#case-study' },
      { label: 'Bảng giá', href: '#bang-gia' },
      { label: 'Quy trình', href: '#quy-trinh' },
      { label: 'Đăng ký', href: '#dang-ky' }
    ],
    packages: PACKAGES,
    platforms: PLATFORMS,
    needs: NEEDS,
    diagnosticSamples: DIAGNOSTIC_SAMPLES,
    caseStudies: CASE_STUDIES,
    articles: ARTICLES,
    painPoints: PAIN_POINTS,
    processSteps: PROCESS_STEPS,
    commitments: COMMITMENTS,
    getPackageById: function (id) {
      return (
        PACKAGES.find(function (pkg) {
          return pkg.id === id;
        }) || PACKAGES[0]
      );
    },
    getArticleById: function (id) {
      return ARTICLES.find(function (art) {
        return art.id === id;
      });
    },
    getSampleById: function (id) {
      return (
        DIAGNOSTIC_SAMPLES.find(function (sample) {
          return sample.id === id;
        }) || DIAGNOSTIC_SAMPLES[0]
      );
    },
    getCaseStudyById: function (id) {
      return (
        CASE_STUDIES.find(function (cs) {
          return cs.id === id;
        }) || CASE_STUDIES[0]
      );
    }
  };
})(window);
