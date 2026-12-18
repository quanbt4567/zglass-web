export type WallpaperId = 'sapphire' | 'emerald' | 'dusk' | 'aurora'

export interface WallpaperPreset {
  id: WallpaperId
  nameVi: string
  nameEn: string
  swatch: string
  image: string
  backdropClass: string
}

export const WALLPAPER_PRESETS: WallpaperPreset[] = [
  {
    id: 'sapphire',
    nameVi: 'Biển Đêm',
    nameEn: 'Sapphire Tide',
    swatch: 'linear-gradient(135deg, #0ea5e9 0%, #1d4ed8 55%, #06142e 100%)',
    image: '/wallpapers/sapphire.jpg',
    backdropClass: 'wp-sapphire',
  },
  {
    id: 'aurora',
    nameVi: 'Cực Quang',
    nameEn: 'Glacial Aurora',
    swatch: 'linear-gradient(135deg, #38bdf8 0%, #34d399 48%, #1e1b4b 100%)',
    image: '/wallpapers/aurora.jpg',
    backdropClass: 'wp-aurora',
  },
  {
    id: 'emerald',
    nameVi: 'Rừng Sương',
    nameEn: 'Emerald Mist',
    swatch: 'linear-gradient(135deg, #10b981 0%, #0f766e 55%, #042024 100%)',
    image: '/wallpapers/emerald.jpg',
    backdropClass: 'wp-emerald',
  },
  {
    id: 'dusk',
    nameVi: 'Hoàng Hôn',
    nameEn: 'Tokyo Dusk',
    swatch: 'linear-gradient(135deg, #fb7185 0%, #7c3aed 52%, #111827 100%)',
    image: '/wallpapers/dusk.jpg',
    backdropClass: 'wp-dusk',
  },
]

export interface DemoThread {
  id: string
  name: string
  subtitle: string
  preview: string
  time: string
  unread: number
  pinned?: boolean
  isGroup?: boolean
  avatarGradient: string
  initials: string
}

export const DEMO_THREADS: DemoThread[] = [
  {
    id: 'studio',
    name: 'Nhóm Thiết kế Sản phẩm',
    subtitle: '8 thành viên',
    preview: '@Minh Anh đã gửi bản mẫu mới',
    time: '14:26',
    unread: 0,
    pinned: true,
    isGroup: true,
    avatarGradient: 'linear-gradient(135deg, #38bdf8, #2563eb)',
    initials: 'TK',
  },
  {
    id: 'cloud',
    name: 'Cloud của tôi',
    subtitle: 'Lưu trữ đám mây cá nhân',
    preview: 'Tóm tắt AI: Kế hoạch ra mắt v0.3.6',
    time: '13:45',
    unread: 0,
    pinned: true,
    avatarGradient: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
    initials: 'CL',
  },
  {
    id: 'minhanh',
    name: 'Minh Anh',
    subtitle: 'Vừa truy cập',
    preview: 'Bản kính mờ mới nhìn đã mắt thật sự!',
    time: '12:18',
    unread: 2,
    avatarGradient: 'linear-gradient(135deg, #f472b6, #8b5cf6)',
    initials: 'MA',
  },
  {
    id: 'dev',
    name: 'Rust Core Việt Nam',
    subtitle: '42 thành viên',
    preview: 'RAM lúc chạy nền chỉ còn ~44 MB',
    time: 'Hôm qua',
    unread: 0,
    isGroup: true,
    avatarGradient: 'linear-gradient(135deg, #34d399, #0d9488)',
    initials: 'RS',
  },
  {
    id: 'hoangnam',
    name: 'Hoàng Nam',
    subtitle: 'Hoạt động 15 phút trước',
    preview: 'Chiều 4h họp chốt slide nhé',
    time: 'Hôm qua',
    unread: 0,
    avatarGradient: 'linear-gradient(135deg, #fbbf24, #ea580c)',
    initials: 'HN',
  },
]

export interface DemoMessage {
  id: string
  sender: string
  outgoing: boolean
  mention?: string
  text: string
  time: string
  seen?: boolean
  voiceDuration?: string
}

export const INITIAL_MESSAGES: DemoMessage[] = [
  {
    id: 'm1',
    sender: 'Minh Anh',
    outgoing: false,
    mention: '@All',
    text: 'Mình vừa đẩy xong bộ icon và ảnh nền mới cho bản release tuần này, mọi người xem thử trước 16h nhé.',
    time: '14:20',
  },
  {
    id: 'm2',
    sender: 'Hoàng Nam',
    outgoing: false,
    text: 'Tin nhắn thoại',
    voiceDuration: '0:18',
    time: '14:22',
  },
  {
    id: 'm3',
    sender: 'Bạn',
    outgoing: true,
    mention: '@Minh Anh',
    text: 'Đã xem trên điện thoại lẫn ZGlass rồi nha, độ mờ kính + nền chung nhìn siêu sạch. Để mình chạy AI tóm tắt các đầu việc luôn.',
    time: '14:26',
    seen: true,
  },
]

export type AiDemoMode = 'summarize' | 'tasks' | 'replies' | 'rewrite'

export const AI_DEMO_OUTPUTS: Record<
  AiDemoMode,
  {
    titleVi: string
    titleEn: string
    badge: string
    bodyVi: string
    bodyEn: string
    suggestionsVi?: string[]
    suggestionsEn?: string[]
  }
> = {
  summarize: {
    titleVi: 'Tóm tắt 30 tin nhắn gần nhất',
    titleEn: 'Summary of last 30 messages',
    badge: 'Gemini 2.5 Flash · 340 ms',
    bodyVi:
      '• Minh Anh đã hoàn thiện bộ icon và hình nền mới cho bản phát hành tuần này.\n• Hoàng Nam gửi voice góp ý chỉnh nhẹ độ tương phản thanh tiêu đề.\n• Cả nhóm thống nhất chốt giao diện trước 16:00 hôm nay và cập nhật thẳng qua GitHub Release.',
    bodyEn:
      '• Minh Anh finished the refreshed icon set and wallpapers for this week’s release.\n• Hoang Nam shared a voice note suggesting slightly higher header contrast.\n• Team agreed to lock the build before 4:00 PM today and ship via GitHub Release.',
  },
  tasks: {
    titleVi: 'Việc cần làm & Deadline trích xuất',
    titleEn: 'Extracted tasks & deadlines',
    badge: 'Gemini 2.5 Flash · 390 ms',
    bodyVi:
      '☐ Kiểm tra độ rõ chữ trên ảnh nền sáng — Phụ trách: Minh Anh (trước 15:30)\n☐ Kiểm thử đồng bộ tin nhắn đã ghim hai chiều — Phụ trách: Hoàng Nam (trước 16:00)\n☐ Xuất bản bản cập nhật mới — Phụ trách: Bạn (16:30 hôm nay)',
    bodyEn:
      '☐ Verify text contrast on bright wallpapers — Owner: Minh Anh (by 3:30 PM)\n☐ Verify two-way pinned message sync — Owner: Hoang Nam (by 4:00 PM)\n☐ Publish release build — Owner: You (4:30 PM today)',
  },
  replies: {
    titleVi: 'Gợi ý 3 câu trả lời nhanh',
    titleEn: '3 smart reply suggestions',
    badge: 'Groq Llama 3.3 · 210 ms',
    bodyVi: 'Chọn nhanh một câu bên dưới để điền thẳng vào khung soạn tin:',
    bodyEn: 'Click any chip below to insert it directly into the chat composer:',
    suggestionsVi: [
      'Mình đã kiểm tra xong, giao diện ổn rồi — chốt 16h nhé!',
      '@Minh Anh ảnh nền mới rất hợp Liquid Glass, cảm ơn bạn nhiều nha.',
      'Để mình lưu phần tóm tắt vào Cloud của tôi rồi gửi link tải lên nhóm.',
    ],
    suggestionsEn: [
      'Reviewed and looks clean — let’s lock it at 4:00 PM!',
      '@Minh Anh the new wallpaper looks great with Liquid Glass, thanks!',
      'Saving the summary to My Cloud and sharing the release link shortly.',
    ],
  },
  rewrite: {
    titleVi: 'Viết lại lịch sự & chuyên nghiệp',
    titleEn: 'Polite & professional rewrite',
    badge: 'Claude Sonnet 4.6 · 480 ms',
    bodyVi:
      'Chào mọi người, mình đã kiểm tra kỹ bộ giao diện và hình nền mới — hiệu ứng kính mờ hiển thị rất mượt. Nhờ mọi người rà soát lần cuối trước 16:00 để nhóm mình tiến hành phát hành đúng kế hoạch nhé!',
    bodyEn:
      'Hi everyone, I reviewed the updated UI and global wallpapers — the frosted glass renders cleanly. Please share any final feedback before 4:00 PM so we can ship on schedule.',
  },
}

export interface DiaryPost {
  id: string
  author: string
  initials: string
  avatarGradient: string
  time: string
  captionVi: string
  captionEn: string
  mediaGradient: string
  tagVi: string
  tagEn: string
  likes: number
  comments: number
}

export const DIARY_POSTS: DiaryPost[] = [
  {
    id: 'd1',
    author: 'Minh Anh',
    initials: 'MA',
    avatarGradient: 'linear-gradient(135deg, #f472b6, #8b5cf6)',
    time: '18 phút trước',
    captionVi: 'Chuyển hẳn sang ZGlass trên laptop, mở 40 tab Chrome mà Zalo vẫn chỉ ăn 44 MB RAM ✨',
    captionEn: 'Switched fully to ZGlass on my laptop — 40 browser tabs open and chat still uses 44 MB RAM ✨',
    mediaGradient: 'linear-gradient(135deg, #0ea5e9 0%, #1e3a8a 52%, #0f172a 100%)',
    tagVi: 'Nhật ký · Ảnh HD',
    tagEn: 'Diary · HD Photo',
    likes: 28,
    comments: 6,
  },
  {
    id: 'd2',
    author: 'Zalo Video · Khám phá',
    initials: 'ZV',
    avatarGradient: 'linear-gradient(135deg, #38bdf8, #0284c7)',
    time: '1 giờ trước',
    captionVi: 'Mẹo thiết lập Trợ lý AI miễn phí với Gemini & Ollama ngay trong ZGlass chỉ trong 30 giây.',
    captionEn: 'Set up free built-in AI with Gemini or local Ollama inside ZGlass in 30 seconds.',
    mediaGradient: 'linear-gradient(135deg, #10b981 0%, #0f766e 50%, #042f2e 100%)',
    tagVi: 'Zalo Video · 0:42',
    tagEn: 'Zalo Video · 0:42',
    likes: 142,
    comments: 19,
  },
]
