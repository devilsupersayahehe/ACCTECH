import { Translation } from './types';

export const translations: Record<string, Translation> = {
  vi: {
    nav: {
      home: 'Trang Chủ',
      features: 'Công Nghệ',
      services: 'Dịch Vụ',
      products: 'Sản Phẩm',
      process: 'Quy Trình',
      news: 'Tin Tức',
      contact: 'Liên Hệ',
      login: 'Đăng Nhập',
      stats: 'Thống Kê',
      utilities: 'Tiện Ích',
      premium: 'Premium',
    },
    hero: {
      badge_states: ['SYSTEM V.2.0.25', 'HỆ THỐNG ONLINE', 'BẢO MẬT V.3.0', 'ĐÃ TỐI ƯU HÓA'],
      title1: 'GENESIS OF',
      title2: 'TECHNOLOGY ERA',
      subtitle: 'Kích hoạt tiềm năng vô hạn của doanh nghiệp với hệ sinh thái công nghệ lõi: AI Neural, Quantum Security & Hyper-Cloud.',
      cta: 'TRUY CẬP HỆ THỐNG',
      demo: 'XEM MÔ PHỎNG',
      stat_speed: 'TỐC ĐỘ XỬ LÝ',
      stat_security: 'AN NINH MẠNG',
      stat_users: 'NGƯỜI DÙNG',
      stat_partners: 'ĐỐI TÁC',
    },
    features: {
      section_sub: 'CORE SYSTEM',
      section_title: 'CÔNG NGHỆ LÕI',
      card1_title: 'AI Neural Engine',
      card1_desc: 'Mạng nơ-ron nhân tạo tự học, tối ưu hóa quyết định kinh doanh với độ chính xác 99.9%.',
      card2_title: 'Quantum Shield',
      card2_desc: 'Mã hóa lượng tử đa chiều, tạo lá chắn bất khả xâm phạm cho dữ liệu Big Data.',
      card3_title: 'Global Mesh',
      card3_desc: 'Mạng lưới kết nối tơ nhện toàn cầu, độ trễ tiệm cận bằng không.',
      card4_title: 'Hyper Processing',
      card4_desc: 'Điện toán biên (Edge Computing) xử lý dữ liệu ngay tại nguồn phát.',
      card5_title: 'Omni Platform',
      card5_desc: 'Đồng bộ hóa trải nghiệm đa vũ trụ ảo trên mọi thiết bị.',
      card6_title: 'Infinite Cloud',
      card6_desc: 'Không gian lưu trữ vô cực, mở rộng tự động theo nhu cầu thực tế.',
      view_more: 'CHI TIẾT',
    },
    products: {
      title: 'HỆ SINH THÁI',
      subtitle: 'Các sản phẩm công nghệ đột phá',
      view_all: 'Xem tất cả',
      items: [
        {
          id: 1,
          name: "ACC-AI Core",
          category: "Trí Tuệ Nhân Tạo",
          image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
          desc: "Nền tảng AI xử lý ngôn ngữ tự nhiên hàng đầu."
        },
        {
          id: 2,
          name: "Cyber Wall",
          category: "Bảo Mật",
          image: "https://images.unsplash.com/photo-1558494949-efc5e60dc19f?q=80&w=1000&auto=format&fit=crop",
          desc: "Tường lửa lượng tử bảo vệ dữ liệu 24/7."
        },
        {
          id: 3,
          name: "Cloud Nexus",
          category: "Hạ Tầng",
          image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
          desc: "Hạ tầng đám mây vô cực."
        }
      ],
      transactions: [
        "TRIỂN KHAI: Nexus Corp kích hoạt AI Core v2",
        "GIAO DỊCH: CyberWall gia hạn bởi Bank of Tech",
        "HỆ THỐNG: Node 492 online tại khu vực Singapore",
        "CẢNH BÁO: Đã chặn 1,000,000+ mối đe dọa trong giờ qua",
        "CẬP NHẬT: Cloud Nexus mở rộng dung lượng lên 50PB"
      ]
    },
    contact: {
      title: 'KẾT NỐI NGAY',
      subtitle: 'Gửi yêu cầu hỗ trợ hoặc hợp tác',
      name: 'Họ và tên',
      email: 'Địa chỉ Email',
      message: 'Nội dung tin nhắn',
      submit: 'GỬI DỮ LIỆU',
      info_title: 'THÔNG TIN LIÊN HỆ',
    },
    services: {
      title: 'DỊCH VỤ CAO CẤP',
      subtitle: 'Giải pháp toàn diện cho doanh nghiệp số',
      s1_title: 'Tư Vấn Chuyển Đổi Số',
      s1_desc: 'Xây dựng lộ trình số hóa toàn diện, từ vận hành đến quản trị.',
      s2_title: 'Phát Triển Phần Mềm',
      s2_desc: 'Kiến tạo ứng dụng đa nền tảng với công nghệ React & Native mới nhất.',
      s3_title: 'An Ninh Mạng & Cloud',
      s3_desc: 'Thiết lập hạ tầng bảo mật cấp cao và di chuyển dữ liệu lên đám mây.',
      features: {
        s1: ['Chiến lược dữ liệu', 'Tự động hóa quy trình', 'Đào tạo nhân sự số'],
        s2: ['Web App / Mobile App', 'Blockchain / Web3', 'IoT Systems'],
        s3: ['Penetration Testing', 'Cloud Migration', '24/7 Monitoring'],
      }
    },
    process: {
      title: 'LỘ TRÌNH TRIỂN KHAI',
      subtitle: 'Quy trình chuẩn hóa quốc tế 4 bước',
      step1_title: 'KẾT NỐI & TƯ VẤN',
      step1_desc: 'Tiếp nhận yêu cầu, phân tích bài toán và đề xuất giải pháp sơ bộ.',
      step2_title: 'THIẾT KẾ HỆ THỐNG',
      step2_desc: 'Phác thảo kiến trúc, giao diện UI/UX và luồng dữ liệu chi tiết.',
      step3_title: 'LẬP TRÌNH CORE',
      step3_desc: 'Xây dựng mã nguồn, tích hợp API và kiểm thử tự động.',
      step4_title: 'VẬN HÀNH & NÂNG CẤP',
      step4_desc: 'Triển khai thực tế, đào tạo sử dụng và bảo trì hệ thống liên tục.',
    },
    testimonials: {
      title: 'ĐỐI TÁC NÓI GÌ?',
      subtitle: 'Sự hài lòng của khách hàng là thước đo thành công',
      items: [
        { name: "Alex Chen", role: "CTO", company: "Nexus Corp", content: "Sự tích hợp AI do ACC Tech cung cấp đã hoàn toàn cách mạng hóa quy trình làm việc của chúng tôi. Thời gian xử lý giảm 60%." },
        { name: "Sarah Miller", role: "Giám Đốc", company: "CyberSystems", content: "Bảo mật là ưu tiên hàng đầu và Quantum Shield của ACC là giải pháp duy nhất chúng tôi tin tưởng cho dữ liệu mật." },
        { name: "Trần Minh", role: "Founder", company: "Orbital", content: "Một sự hợp tác thực sự. Đội ngũ của họ không chỉ xây dựng phần mềm; họ xây dựng toàn bộ hạ tầng kỹ thuật số của chúng tôi." },
        { name: "Emily Trang", role: "CEO", company: "VinaTech", content: "Giao diện và trải nghiệm người dùng mà ACC Tech mang lại thực sự đẳng cấp quốc tế. Khách hàng của chúng tôi rất ấn tượng." }
      ]
    },
    stats: {
      title_pre: 'DỮ LIỆU',
      title_highlight: 'THỜI GIAN THỰC',
      description: 'Hệ thống giám sát Real-time Monitor cho thấy sự ổn định tuyệt đối của hạ tầng ACC Tech.',
      box1_label: 'UPTIME CAM KẾT',
      box2_label: 'ĐỘ TRỄ TRUNG BÌNH',
      chart_title: 'TĂNG TRƯỞNG',
      live_label: 'LUỒNG DỮ LIỆU LIVE'
    },
    news: {
      title: 'DỮ LIỆU CẬP NHẬT',
      subtitle: 'Bản tin công nghệ từ trạm thông tin ACC',
      read_more: 'TRUY CẬP',
      breaking_label: 'TIN NÓNG',
      breaking_items: [
        "ACC Tech ra mắt siêu máy tính lượng tử thế hệ mới.",
        "Hợp tác chiến lược với tập đoàn công nghệ hàng đầu Silicon Valley.",
        "Đạt chứng chỉ bảo mật quốc tế ISO 27001 cấp độ cao nhất.",
        "AI Core v2.0 chính thức vượt qua bài kiểm tra Turing."
      ],
      items: [
        {
          id: 1,
          image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800',
          category: 'Công Nghệ AI',
          date: '12/05/2024',
          title: 'Kỷ nguyên mới của Trí tuệ nhân tạo GenAI',
          excerpt: 'Khám phá cách GenAI đang định hình lại tương lai của ngành công nghiệp phần mềm.'
        },
        {
          id: 2,
          image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
          category: 'An Ninh Mạng',
          date: '10/05/2024',
          title: 'Bảo mật lượng tử: Lá chắn thép cho dữ liệu',
          excerpt: 'Giải pháp bảo mật mới giúp doanh nghiệp chống lại các cuộc tấn công mạng quy mô lớn.'
        },
        {
          id: 3,
          image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800',
          category: 'Điện Toán Đám Mây',
          date: '08/05/2024',
          title: 'Điện toán đám mây và xu hướng Serverless',
          excerpt: 'Tối ưu hóa chi phí và hiệu năng với kiến trúc Serverless thế hệ mới.'
        }
      ]
    },
    newsletter: {
      title: 'KẾT NỐI VỚI CHÚNG TÔI',
      subtitle: 'Nhận thông tin mật về các dự án sắp ra mắt.',
      placeholder: 'Nhập định danh email...',
      button: 'GỬI TÍN HIỆU',
      success: 'ĐÃ TIẾP NHẬN!',
      note: '*Dữ liệu được mã hóa đầu cuối.',
    },
    footer: {
      desc: 'ACC Tech - Định hình tương lai công nghệ. Chúng tôi không dự đoán tương lai, chúng tôi kiến tạo nó.',
      quick_links_title: 'LIÊN KẾT NHANH',
      quick_links: ['Về Chúng Tôi', 'Dịch Vụ', 'Dự Án', 'Blog Công Nghệ', 'Tuyển Dụng'],
      legal_title: 'PHÁP LÝ',
      legal_links: ['Điều Khoản Sử Dụng', 'Chính Sách Bảo Mật', 'Cam Kết Dịch Vụ', 'Hỗ Trợ Khách Hàng'],
      contact_title: 'LIÊN HỆ',
      address: 'Tầng 18, Tòa nhà ACC Tower, Quận 1, TP. Hồ Chí Minh',
      rights: '© 2024 ACC Tech Industries. All rights reserved.',
      design_by: 'Thiết kế bởi'
    },
    utilities: {
      title: 'TIỆN ÍCH HỆ THỐNG',
      subtitle: 'Bộ công cụ xử lý dữ liệu và bảo mật',
      
      tool1_name: 'Crypto Vault',
      tool1_desc: 'Tạo mã băm (Hash) một chiều và xác thực dữ liệu.',
      tool1_input_ph: 'Nhập dữ liệu cần băm...',
      tool1_compare_ph: 'Dán mã hash để đối chiếu...',
      tool1_action: 'TẠO MÃ HASH',
      
      tool2_name: 'Dịch Giả Dữ Liệu',
      tool2_desc: 'Chuyển đổi văn bản sang Binary hoặc Base64 (Hỗ trợ UTF-8).',
      tool2_input_ph: 'Nhập văn bản hoặc mã...',
      tool2_action_enc: 'MÃ HÓA (ENCODE)',
      tool2_action_dec: 'GIẢI MÃ (DECODE)',

      tool3_name: 'Dev Toolkit',
      tool3_desc: 'Tạo UUID ngẫu nhiên và định dạng JSON tự động.',
      tool3_input_ph: 'Dán chuỗi JSON vào đây...',
      tool3_action_uuid: 'TẠO UUID MỚI',
      tool3_action_json: 'FORMAT JSON',
      
      copy: 'SAO CHÉP',
      copied: 'ĐÃ CHÉP',
      match: 'TRÙNG KHỚP',
      no_match: 'KHÔNG KHỚP',
    },
    premium: {
      title: 'TIỆN ÍCH PREMIUM',
      subtitle: 'Giải pháp bảo mật chuyên sâu & Phân tích AI',
      tab1: 'Metadata Scanner',
      tab2: 'AI Security Analyzer',
      tab3: 'Crypto Lab',
      
      meta_title: 'QUÉT THÔNG TIN ẨN (METADATA)',
      meta_desc: 'Phát hiện và loại bỏ dữ liệu rò rỉ vô ý trong file.',
      meta_drop: 'Click để chọn file hoặc Kéo thả',
      meta_scanning: 'ĐANG PHÂN TÍCH BITMAP...',
      meta_risk: 'RỦI RO BẢO MẬT',
      meta_safe: 'AN TOÀN',
      meta_clean: 'LÀM SẠCH & XUẤT FILE',
      
      ai_title: 'AI PHÁT HIỆN LỖ HỔNG (NEURAL ENGINE)',
      ai_desc: 'Sử dụng Neural Engine AI để tìm API Keys, Passwords, PII trong code/log.',
      ai_placeholder: 'Dán Source Code, Log hoặc Config file vào đây...',
      ai_analyze: 'PHÂN TÍCH VỚI AI',
      ai_detect: 'ĐÃ PHÁT HIỆN',

      crypto_title: 'PHÒNG THÍ NGHIỆM MÃ HÓA',
      crypto_desc: 'Môi trường thực hành thuật toán Hash, AES, RSA, Chữ ký số.',
      crypto_input: 'Dữ liệu đầu vào',
      crypto_output: 'Kết quả mã hóa',
      crypto_mode: 'Chế độ',

      gate_title: 'PHÁT HIỆN FILE LỚN',
      gate_desc: 'Phân tích miễn phí giới hạn cho file dưới 2MB. Nâng cấp lên ACC Premium để mở khóa kích thước không giới hạn, quét hàng loạt và phân tích pháp y sâu.',
      gate_btn: 'NÂNG CẤP PREMIUM',
      gate_link: 'Thử file nhỏ hơn',

      safe_title: 'HỆ THỐNG AN TOÀN',
      safe_desc: 'Không phát hiện lỗ hổng nghiêm trọng nào trong đoạn mã được gửi.',
      safe_verified: 'Đã xác minh bởi Neural Engine'
    }
  },
  en: {
    nav: {
      home: 'Home',
      features: 'Technology',
      services: 'Services',
      products: 'Products',
      process: 'Roadmap',
      news: 'News',
      contact: 'Contact',
      login: 'Login',
      stats: 'Stats',
      utilities: 'Tools',
      premium: 'Premium',
    },
    hero: {
      badge_states: ['SYSTEM V.2.0.25', 'SYSTEM ONLINE', 'SECURE V.3.0', 'OPTIMIZED'],
      title1: 'GENESIS OF',
      title2: 'DIGITAL ERA',
      subtitle: 'Activate limitless potential with our core ecosystem: AI Neural, Quantum Security & Hyper-Cloud solutions.',
      cta: 'ACCESS SYSTEM',
      demo: 'SIMULATION',
      stat_speed: 'PROCESS SPEED',
      stat_security: 'CYBER SECURITY',
      stat_users: 'ACTIVE USERS',
      stat_partners: 'PARTNERS',
    },
    features: {
      section_sub: 'CORE SYSTEM',
      section_title: 'CORE TECHNOLOGIES',
      card1_title: 'AI NEURAL ENGINE',
      card1_desc: 'Self-learning artificial neural networks optimizing business decisions with 99.9% accuracy.',
      card2_title: 'QUANTUM SHIELD',
      card2_desc: 'Multi-dimensional quantum encryption creating an impenetrable shield for Big Data.',
      card3_title: 'GLOBAL MESH',
      card3_desc: 'Global spider-web connection network with near-zero latency.',
      card4_title: 'HYPER PROCESSING',
      card4_desc: 'Edge Computing processing data right at the source.',
      card5_title: 'OMNI PLATFORM',
      card5_desc: 'Synchronized virtual multiverse experience across all devices.',
      card6_title: 'INFINITE CLOUD',
      card6_desc: 'Infinite storage space, expanding automatically based on real demand.',
      view_more: 'ANALYZE',
    },
    products: {
      title: 'ECOSYSTEM',
      subtitle: 'Breakthrough Tech Products',
      view_all: 'View All',
      items: [
        {
          id: 1,
          name: "ACC-AI Core",
          category: "Artificial Intelligence",
          image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
          desc: "Leading natural language processing AI platform."
        },
        {
          id: 2,
          name: "Cyber Wall",
          category: "Security",
          image: "https://images.unsplash.com/photo-1558494949-efc5e60dc19f?q=80&w=1000&auto=format&fit=crop",
          desc: "Quantum firewall protecting data 24/7."
        },
        {
          id: 3,
          name: "Cloud Nexus",
          category: "Infrastructure",
          image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
          desc: "Infinite cloud infrastructure."
        }
      ],
      transactions: [
        "DEPLOYMENT: Nexus Corp initialized AI Core v2",
        "TRANSACTION: CyberWall License renewed by Bank of Tech",
        "SYSTEM: Node 492 online in Singapore region",
        "ALERT: 1,000,000+ threats blocked in last hour",
        "UPDATE: Cloud Nexus capacity expanded to 50PB"
      ]
    },
    contact: {
      title: 'CONNECT NOW',
      subtitle: 'Request support or partnership',
      name: 'Full Name',
      email: 'Email Address',
      message: 'Message Content',
      submit: 'SEND DATA',
      info_title: 'CONTACT INFO',
    },
    services: {
      title: 'PREMIUM SERVICES',
      subtitle: 'Comprehensive solutions for digital enterprise',
      s1_title: 'Digital Transformation',
      s1_desc: 'Building comprehensive digitization roadmaps, from operations to management.',
      s2_title: 'Software Development',
      s2_desc: 'Architecting multi-platform apps with latest React & Native tech.',
      s3_title: 'Security & Cloud',
      s3_desc: 'Establishing high-level security infrastructure and cloud migration.',
      features: {
        s1: ['Data Strategy', 'Process Automation', 'Digital Training'],
        s2: ['Web App / Mobile App', 'Blockchain / Web3', 'IoT Systems'],
        s3: ['Penetration Testing', 'Cloud Migration', '24/7 Monitoring'],
      }
    },
    process: {
      title: 'DEPLOYMENT ROADMAP',
      subtitle: 'International standard 4-step process',
      step1_title: 'CONNECT & CONSULT',
      step1_desc: 'Receive requirements, analyze problems and propose preliminary solutions.',
      step2_title: 'SYSTEM DESIGN',
      step2_desc: 'Draft architecture, UI/UX interface and detailed data flows.',
      step3_title: 'CORE CODING',
      step3_desc: 'Build source code, integrate APIs and automated testing.',
      step4_title: 'OPERATION & UPGRADE',
      step4_desc: 'Real-world deployment, usage training and continuous maintenance.',
    },
    testimonials: {
      title: 'CLIENT INTELLIGENCE',
      subtitle: 'Customer satisfaction is our metric of success',
      items: [
        { name: "Alex Chen", role: "CTO", company: "Nexus Corp", content: "The AI integration provided by ACC Tech completely revolutionized our workflow. Processing time cut by 60%." },
        { name: "Sarah Miller", role: "Director", company: "CyberSystems", content: "Security is our top priority, and ACC's Quantum Shield is the only solution we trust for our classified data." },
        { name: "James Wilson", role: "Founder", company: "Orbital", content: "A true partnership. Their team didn't just build software; they built our entire digital infrastructure." },
        { name: "Emily Trang", role: "CEO", company: "VinaTech", content: "The interface and user experience ACC Tech delivered is truly world-class. Our customers are very impressed." }
      ]
    },
    stats: {
      title_pre: 'DATA',
      title_highlight: 'REAL-TIME',
      description: 'Real-time Monitor system shows absolute stability of ACC Tech infrastructure.',
      box1_label: 'UPTIME GUARANTEED',
      box2_label: 'AVG LATENCY',
      chart_title: 'GROWTH CHART',
      live_label: 'LIVE DATA STREAM'
    },
    news: {
      title: 'DATA FEED',
      subtitle: 'Tech news from ACC Information Station',
      read_more: 'ACCESS',
      breaking_label: 'BREAKING',
      breaking_items: [
        "ACC Tech launches next-gen quantum supercomputer.",
        "Strategic partnership with top Silicon Valley tech giant.",
        "Achieved highest level ISO 27001 international security certification.",
        "AI Core v2.0 officially passes Turing test."
      ],
      items: [
        {
          id: 1,
          image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800',
          category: 'AI Technology',
          date: '12/05/2024',
          title: 'New Era of GenAI Artificial Intelligence',
          excerpt: 'Discover how GenAI is reshaping the future of the software industry.'
        },
        {
          id: 2,
          image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
          category: 'Cyber Security',
          date: '10/05/2024',
          title: 'Quantum Security: Steel Shield for Data',
          excerpt: 'New security solutions help businesses defend against large-scale cyber attacks.'
        },
        {
          id: 3,
          image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800',
          category: 'Cloud Computing',
          date: '08/05/2024',
          title: 'Cloud Computing and Serverless Trends',
          excerpt: 'Optimize costs and performance with next-generation Serverless architecture.'
        }
      ]
    },
    newsletter: {
      title: 'ESTABLISH UPLINK',
      subtitle: 'Receive classified info on upcoming projects.',
      placeholder: 'Enter email identifier...',
      button: 'SEND SIGNAL',
      success: 'RECEIVED!',
      note: '*Data is end-to-end encrypted.',
    },
    footer: {
      desc: 'ACC Tech - Shaping the tech future. We don\'t predict the future, we build it.',
      quick_links_title: 'NAVIGATION',
      quick_links: ['About Us', 'Services', 'Projects', 'Tech Blog', 'Careers'],
      legal_title: 'LEGAL',
      legal_links: ['Terms of Use', 'Privacy Policy', 'Service Commitment', 'Support'],
      contact_title: 'COMM STATION',
      address: 'Level 18, ACC Tower, District 1, HCMC',
      rights: '© 2024 ACC Tech Industries. All rights reserved.',
      design_by: 'Designed by'
    },
    utilities: {
      title: 'SYSTEM UTILITIES',
      subtitle: 'Data processing & Security suite',
      tool1_name: 'Crypto Vault',
      tool1_desc: 'One-way hash generation and data verification.',
      tool1_input_ph: 'Enter data to hash...',
      tool1_compare_ph: 'Paste hash to compare...',
      tool1_action: 'GENERATE HASH',
      tool2_name: 'Data Translator',
      tool2_desc: 'Convert text to Binary or Base64 (UTF-8 Supported).',
      tool2_input_ph: 'Enter text or code...',
      tool2_action_enc: 'ENCODE',
      tool2_action_dec: 'DECODE',
      tool3_name: 'Dev Toolkit',
      tool3_desc: 'Random UUID generator and JSON formatter.',
      tool3_input_ph: 'Paste JSON here...',
      tool3_action_uuid: 'NEW UUID',
      tool3_action_json: 'FORMAT JSON',
      copy: 'COPY',
      copied: 'COPIED',
      match: 'MATCH',
      no_match: 'NO MATCH',
    },
    premium: {
      title: 'PREMIUM UTILITIES',
      subtitle: 'Enterprise Security Solutions & AI Analysis',
      tab1: 'Metadata Scanner',
      tab2: 'AI Security Analyzer',
      tab3: 'Crypto Lab',
      
      meta_title: 'METADATA SCANNER (NEURAL)',
      meta_desc: 'Detect and remove unintentional data leaks in PDF, DOCX, Images.',
      meta_drop: 'Click to upload or Drag & Drop file',
      meta_scanning: 'ANALYZING FILE BITMAP...',
      meta_risk: 'SECURITY RISK',
      meta_safe: 'SAFE',
      meta_clean: 'CLEAN & EXPORT',
      
      ai_title: 'AI VULNERABILITY DETECTION',
      ai_desc: 'Use Neural Engine AI to find API Keys, Passwords, PII in code/logs.',
      ai_placeholder: 'Paste Source Code, Log or Config file here...',
      ai_analyze: 'ANALYZE WITH AI',
      ai_detect: 'DETECTED',

      crypto_title: 'CRYPTOGRAPHY LAB',
      crypto_desc: 'Advanced environment for Hash, AES, RSA, Digital Signatures.',
      crypto_input: 'Input Data',
      crypto_output: 'Encrypted Output',
      crypto_mode: 'Mode',

      gate_title: 'LARGE FILE DETECTED',
      gate_desc: 'Free analysis is limited to files under 2MB. Upgrade to ACC Premium to unlock unlimited file size, batch scanning, and deep-layer forensic analysis.',
      gate_btn: 'UPGRADE TO PREMIUM',
      gate_link: 'Try a smaller file',

      safe_title: 'SYSTEM SECURE',
      safe_desc: 'No critical vulnerabilities detected in the submitted snippet.',
      safe_verified: 'Neural Engine Verified'
    }
  }
};