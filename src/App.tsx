import { useEffect, useMemo, useState } from 'react'
import {
  Apple,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  Github,
  Globe,
  Image as ImageIcon,
  Lock,
  MessageSquareText,
  Mic,
  Monitor,
  Pin,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react'
import { InteractiveShowcase } from './components/InteractiveShowcase'
import { WALLPAPER_PRESETS, type WallpaperId } from './data/showcase'
import {
  detectPlatform,
  FALLBACK_RELEASE,
  fetchLatestRelease,
  formatBytes,
  matchPlatformAssets,
  RELEASES_URL,
  REPO_URL,
  type PlatformKey,
  type ReleaseInfo,
} from './data/release'

type Lang = 'vi' | 'en'

export default function App() {
  const [lang, setLang] = useState<Lang>('vi')
  const [wallpaper, setWallpaper] = useState<WallpaperId>('sapphire')
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE)
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformKey>(() =>
    detectPlatform(),
  )
  const activeWallpaper =
    WALLPAPER_PRESETS.find((w) => w.id === wallpaper) ?? WALLPAPER_PRESETS[0]

  useEffect(() => {
    const controller = new AbortController()
    fetchLatestRelease(controller.signal).then(setRelease)
    return () => controller.abort()
  }, [])

  const assets = useMemo(() => matchPlatformAssets(release.assets), [release.assets])

  const primaryDownload = useMemo(() => {
    if (selectedPlatform === 'windows') {
      return {
        label: lang === 'vi' ? 'Tải ZGlass cho Windows' : 'Download for Windows',
        sub: assets.windows
          ? `${assets.windows.name} (${formatBytes(assets.windows.size)})`
          : 'Windows 10 / 11 · x64 (.exe)',
        href: assets.windows?.browser_download_url ?? release.html_url,
      }
    }
    if (selectedPlatform === 'macos') {
      return {
        label: lang === 'vi' ? 'Tải ZGlass cho macOS' : 'Download for macOS',
        sub: assets.macos
          ? `${assets.macos.name} (${formatBytes(assets.macos.size)})`
          : 'Apple Silicon & Intel (.dmg)',
        href: assets.macos?.browser_download_url ?? release.html_url,
      }
    }
    const linuxPrimary = assets.linuxAppImage ?? assets.linuxDeb ?? assets.linuxRpm
    return {
      label: lang === 'vi' ? 'Tải ZGlass cho Linux' : 'Download for Linux',
      sub: linuxPrimary
        ? `${linuxPrimary.name} (${formatBytes(linuxPrimary.size)})`
        : 'AppImage · .deb · .rpm',
      href: linuxPrimary?.browser_download_url ?? release.html_url,
    }
  }, [assets, lang, release.html_url, selectedPlatform])

  const isVi = lang === 'vi'

  return (
    <div className="page-shell">
      <svg className="sr-svg" aria-hidden="true">
        <filter id="zglass-liquid">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.006 0.01"
            numOctaves="2"
            seed="7"
            result="noise"
          >
            <animate
              attributeName="baseFrequency"
              dur="18s"
              values="0.006 0.01;0.01 0.006;0.006 0.01"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="14"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      <div className="ambient-field" aria-hidden="true">
        <img
          src={activeWallpaper.image}
          alt=""
          className="ambient-wallpaper-photo"
        />
        <div className="ambient-readability-scrim" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <header className="top-nav-wrap">
        <nav className="top-nav glass-pill" aria-label="Main navigation">
          <a href="#top" className="brand-mark">
            <img src="/favicon.svg" alt="" width={28} height={28} />
            <span>ZGlass</span>
            <span className="nav-version mono">{release.tag_name}</span>
          </a>

          <div className="nav-links">
            <a href="#preview">{isVi ? 'Trải nghiệm' : 'Live Demo'}</a>
            <a href="#features">{isVi ? 'Tính năng' : 'Features'}</a>
            <a href="#benchmark">{isVi ? 'Hiệu năng' : 'Performance'}</a>
            <a href="#download">{isVi ? 'Tải xuống' : 'Download'}</a>
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="lang-toggle"
              onClick={() => setLang((l) => (l === 'vi' ? 'en' : 'vi'))}
              aria-label="Switch language"
            >
              <Globe size={14} />
              <span>{lang.toUpperCase()}</span>
            </button>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="icon-link"
              aria-label="GitHub repository"
            >
              <Github size={16} />
            </a>
            <a href="#download" className="btn-primary sm">
              <Download size={14} />
              <span>{isVi ? 'Tải miễn phí' : 'Download'}</span>
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section container">
          <div className="hero-copy">
            <a
              href={release.html_url}
              target="_blank"
              rel="noreferrer"
              className="release-pill"
            >
              <span className="pulse-dot" aria-hidden="true" />
              <span>
                {isVi
                  ? `Phiên bản mới ${release.tag_name} — Hình nền toàn bộ chat & Trợ lý AI`
                  : `Latest ${release.tag_name} — Global Chat Wallpapers & AI Suite`}
              </span>
            </a>

            <h1 className="hero-title">
              {isVi
                ? 'Zalo cho máy tính, viết lại bằng Rust trong hình hài Liquid Glass.'
                : 'Zalo for desktop, rebuilt in Rust with Liquid Glass clarity.'}
            </h1>

            <p className="hero-lead">
              {isVi
                ? 'Tạm biệt ứng dụng Electron ngốn hơn 1 GB RAM. ZGlass chạy mã máy gốc chỉ khoảng 65–140 MB RAM khi dùng thường, mang lại bề mặt kính mờ 60fps, hình nền cho mọi đoạn chat, trợ lý AI toàn cục và đồng bộ hai chiều với điện thoại.'
                : 'Leave 1 GB+ Electron bloat behind. ZGlass runs natively in Rust at ~65–140 MB typical RAM with 60fps Liquid Glass translucency, global chat wallpapers, a full-workspace AI hub, and instant two-way phone sync.'}
            </p>

            <div className="hero-cta-row">
              <a
                href={primaryDownload.href}
                target={primaryDownload.href === RELEASES_URL ? '_blank' : undefined}
                rel={primaryDownload.href === RELEASES_URL ? 'noreferrer' : undefined}
                className="btn-primary lg"
              >
                <Download size={17} />
                <span>{primaryDownload.label}</span>
              </a>
              <a href={REPO_URL} target="_blank" rel="noreferrer" className="btn-glass lg">
                <Github size={17} />
                <span>{isVi ? 'Xem mã nguồn GitHub' : 'View on GitHub'}</span>
              </a>
            </div>

            <div className="hero-meta">
              <span>{primaryDownload.sub}</span>
              <span className="sep" aria-hidden="true" />
              <span>{isVi ? 'Tự động cập nhật trong app' : 'Built-in auto updater'}</span>
              <span className="sep" aria-hidden="true" />
              <span>{isVi ? 'Miễn phí & Mã nguồn mở' : 'Free & Open Source'}</span>
            </div>
          </div>

          <InteractiveShowcase
            lang={lang}
            version={release.tag_name}
            wallpaper={wallpaper}
            onWallpaperChange={setWallpaper}
          />
        </section>

        <section className="wallpaper-strip container" aria-label="Built-in Liquid Glass wallpapers">
          <div className="wallpaper-strip-head">
            <div>
              <h2>
                {isVi
                  ? 'Bộ hình nền Liquid Glass thiết kế riêng, không che chữ.'
                  : 'Curated Liquid Glass wallpapers built for legibility.'}
              </h2>
              <p>
                {isVi
                  ? 'Dải kính khúc xạ uốn nhẹ ở các cạnh và vùng giữa tối dịu để tin nhắn trắng luôn sắc nét. Tích hợp sẵn ngay trong ZGlass hoặc bấm vào từng ảnh để xem thử và tải về.'
                  : 'Sculpted glass waves frame the edges while keeping the center calm and dark so messages stay sharp. Bundled right inside ZGlass or preview and download any wallpaper below.'}
              </p>
            </div>
          </div>
          <div className="wallpaper-gallery">
            {WALLPAPER_PRESETS.map((wp) => {
              const active = wp.id === wallpaper
              return (
                <div
                  key={wp.id}
                  className={`wp-card glass-card ${active ? 'is-active' : ''}`}
                >
                  <button
                    type="button"
                    className="wp-card-preview"
                    onClick={() => setWallpaper(wp.id)}
                    aria-label={isVi ? `Xem thử ${wp.nameVi}` : `Preview ${wp.nameEn}`}
                  >
                    <img src={wp.image} alt={isVi ? wp.nameVi : wp.nameEn} loading="lazy" />
                    <span className="wp-card-pill">
                      {active
                        ? isVi
                          ? 'Đang xem thử'
                          : 'Active'
                        : isVi
                          ? 'Áp dụng thử'
                          : 'Preview'}
                    </span>
                  </button>
                  <div className="wp-card-foot">
                    <strong>{isVi ? wp.nameVi : wp.nameEn}</strong>
                    <a
                      href={wp.image}
                      download={`zglass-wallpaper-${wp.id}.jpg`}
                      className="wp-card-dl"
                    >
                      <Download size={13} />
                      <span>HD</span>
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="features-section container" id="features">
          <div className="section-intro">
            <h2>
              {isVi
                ? 'Mọi thứ bạn cần mỗi ngày trên Zalo, mượt và tinh gọn hơn hẳn.'
                : 'Everything you rely on daily, rebuilt without the weight.'}
            </h2>
            <p>
              {isVi
                ? 'Thiết kế từ đầu bằng Rust (eframe + glow GPU shader) để mỗi khung hình kính mờ, mỗi tin nhắn thoại và thao tác AI đều phản hồi tức thì.'
                : 'Engineered from the ground up with Rust (eframe + glow GPU shaders) so every glass blur, voice note, and AI action responds immediately.'}
            </p>
          </div>

          <div className="bento-layout">
            <article className="bento-card bento-wide glass-card">
              <div className="card-icon blue">
                <ImageIcon size={20} />
              </div>
              <h3>
                {isVi
                  ? 'Liquid Glass thực thụ & Hình nền cho tất cả đoạn chat'
                  : 'True Liquid Glass & Global Chat Wallpapers'}
              </h3>
              <p>
                {isVi
                  ? 'Đặt một hình nền chung cho toàn bộ hội thoại hoặc chọn nền riêng cho từng nhóm ngay trong bảng thông tin. Tùy chỉnh thanh trượt độ phủ làm dịu nền (10%–80%) để chữ luôn sắc nét trên mọi bức ảnh.'
                  : 'Apply one wallpaper across every conversation or customize individual chats right from the info drawer. Fine-tune backdrop dimness (10%–80%) so typography stays effortlessly legible over any photo.'}
              </p>
              <ul className="feature-checks">
                <li>
                  <CheckCircle2 size={15} />
                  <span>
                    {isVi
                      ? 'Đổ bóng khúc xạ GPU 60fps, khung kính liền khối không rườm rà'
                      : '60fps GPU-accelerated unified glass surface'}
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} />
                  <span>
                    {isVi
                      ? 'Xem trước thumbnail, áp dụng đồng loạt 1 chạm từ cài đặt hoặc trình xem ảnh'
                      : 'Live thumbnail preview and 1-click apply from Settings or Image Viewer'}
                  </span>
                </li>
              </ul>
            </article>

            <article className="bento-card bento-wide glass-card">
              <div className="card-icon cyan">
                <Sparkles size={20} />
              </div>
              <h3>
                {isVi
                  ? 'Bộ Trợ lý AI tích hợp ngay khung soạn tin'
                  : 'Built-in AI Assistant right above your composer'}
              </h3>
              <p>
                {isVi
                  ? 'Tóm tắt nhanh nhóm chat hàng trăm tin nhắn, trích xuất danh sách việc cần làm & deadline, gợi ý 3 câu trả lời bấm-là-điền, hỏi đáp trực tiếp về đoạn chat và viết lại/dịch bản nháp theo 5 phong cách.'
                  : 'Summarize busy group threads, extract action items and deadlines, tap 3 context-aware smart replies, ask questions about the thread, or rewrite and translate drafts across 5 tones.'}
              </p>
              <div className="provider-chips">
                <span>Google Gemini</span>
                <span>Claude</span>
                <span>OpenAI</span>
                <span>Groq</span>
                <span>DeepSeek</span>
                <span>OpenRouter</span>
                <span>Ollama Local</span>
              </div>
            </article>

            <article className="bento-card glass-card">
              <div className="card-icon indigo">
                <RefreshCw size={20} />
              </div>
              <h3>
                {isVi ? 'Đồng bộ đầy đủ hai chiều với điện thoại' : 'Full two-way phone sync'}
              </h3>
              <p>
                {isVi
                  ? 'Đồng bộ lịch sử tốc độ cao, trạng thái Đã xem hai chiều giữa điện thoại và PC, phân loại mục Ưu tiên / Khác và tải tự động Tin nhắn đã ghim trên máy chủ Zalo.'
                  : 'Fast parallel history sync, two-way Seen status with mobile, Priority / Other inbox switching, and automatic server-synced Pinned Messages.'}
              </p>
            </article>

            <article className="bento-card glass-card">
              <div className="card-icon sky">
                <Mic size={20} />
              </div>
              <h3>
                {isVi ? 'Ghi âm & nghe Voice trực tiếp trong app' : 'Native voice notes & playback'}
              </h3>
              <p>
                {isVi
                  ? 'Ghi âm trực tiếp bằng micro (hỗ trợ chọn thiết bị + tăng gain), mã hóa Opus và phát ngay trên thanh sóng âm trong khung chat mà không cần mở trình phát ngoài.'
                  : 'Record directly with selectable microphones and input gain, encode via Opus, and play voice waveforms inline without launching external players.'}
              </p>
            </article>

            <article className="bento-card glass-card">
              <div className="card-icon teal">
                <MessageSquareText size={20} />
              </div>
              <h3>
                {isVi ? 'Tag @tên xanh chuẩn & Quản lý nhóm' : 'Native @mentions & Group controls'}
              </h3>
              <p>
                {isVi
                  ? 'Tag @thành viên hoặc @All hiển thị xanh chuẩn Zalo gốc, kèm đầy đủ thao tác duyệt thành viên chờ, bổ nhiệm phó nhóm, chặn và mời ra khỏi nhóm.'
                  : 'Native blue @mentions and @All notifications, alongside member approval queues, deputy admin roles, kicking, and blocking.'}
              </p>
            </article>

            <article className="bento-card glass-card">
              <div className="card-icon rose">
                <Pin size={20} />
              </div>
              <h3>
                {isVi ? 'Nhật ký & Zalo Video chuẩn di động' : 'Mobile-style Diary & Zalo Videos'}
              </h3>
              <p>
                {isVi
                  ? 'Lướt Nhật ký bạn bè, xem ảnh độ phân giải cao và khám phá Zalo Video ngay trong cùng một cửa sổ kính mờ gọn gàng.'
                  : 'Browse your friends’ Diary feed, inspect HD photos, and watch Zalo Videos inside the same cohesive glass workspace.'}
              </p>
            </article>
          </div>
        </section>

        <section className="benchmark-section container" id="benchmark">
          <div className="benchmark-panel glass-slab">
            <div className="benchmark-head">
              <div>
                <h2>
                  {isVi
                    ? 'Nhẹ đến mức bạn quên mất nó đang chạy nền.'
                    : 'So light you forget it is running.'}
                </h2>
                <p>
                  {isVi
                    ? 'Không đóng gói trình duyệt Chromium. ZGlass biên dịch thành một tệp thực thi Rust duy nhất với SQLite cục bộ và đồ họa GPU trực tiếp.'
                    : 'No embedded Chromium runtime. ZGlass compiles into a single native Rust binary backed by local SQLite and direct GPU rendering.'}
                </p>
              </div>
              <div className="stat-callout">
                <span className="stat-big mono">~10–15×</span>
                <span className="stat-label">
                  {isVi ? 'Ít tốn RAM hơn Electron' : 'Lower RAM than Electron'}
                </span>
              </div>
            </div>

            <div className="meter-grid">
              <div className="meter-card">
                <div className="meter-title">
                  <Cpu size={16} />
                  <span>{isVi ? 'Bộ nhớ RAM khi chờ / chat thường' : 'Typical idle & chat RAM'}</span>
                </div>
                <div className="bar-item">
                  <div className="bar-label">
                    <strong>ZGlass (Rust)</strong>
                    <span className="mono accent-text">~65 – 140 MB</span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill zglass" style={{ width: '11%' }} />
                  </div>
                </div>
                <div className="bar-item">
                  <div className="bar-label">
                    <span>{isVi ? 'Ứng dụng nền Electron' : 'Electron desktop client'}</span>
                    <span className="mono muted-text">850 – 1,400 MB</span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill legacy" style={{ width: '92%' }} />
                  </div>
                </div>
              </div>

              <div className="meter-card">
                <div className="meter-title">
                  <Zap size={16} />
                  <span>{isVi ? 'Thời gian khởi động cửa sổ' : 'Cold startup time'}</span>
                </div>
                <div className="bar-item">
                  <div className="bar-label">
                    <strong>ZGlass (Rust)</strong>
                    <span className="mono accent-text">&lt; 0.4 s</span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill zglass" style={{ width: '12%' }} />
                  </div>
                </div>
                <div className="bar-item">
                  <div className="bar-label">
                    <span>{isVi ? 'Ứng dụng nền Electron' : 'Electron desktop client'}</span>
                    <span className="mono muted-text">3.5 – 6.0 s</span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill legacy" style={{ width: '88%' }} />
                  </div>
                </div>
              </div>
            </div>
            <p className="showcase-note">
              {isVi
                ? 'Điều kiện đo tham khảo trên Windows 11 x64 (1 tài khoản, ~50–200 hội thoại, Liquid Glass bật, không bật gọi video/FFmpeg). RAM có thể tăng tạm thời theo cache ảnh/video khi mở nhiều media.'
                : 'Reference measurement on Windows 11 x64 (single account, ~50–200 threads, Liquid Glass enabled, no active video call/FFmpeg). RAM scales temporarily with cached HD images/videos.'}
            </p>
          </div>
        </section>

        <section className="download-section container" id="download">
          <div className="download-panel glass-slab">
            <div className="download-head">
              <div>
                <h2>{isVi ? 'Tải xuống ZGlass' : 'Download ZGlass'}</h2>
                <p>
                  {isVi
                    ? `Bản phát hành mới nhất ${release.tag_name} được đồng bộ trực tiếp từ GitHub Releases cho Windows, macOS và Linux.`
                    : `Latest release ${release.tag_name} synced directly from GitHub Releases for Windows, macOS, and Linux.`}
                </p>
              </div>
              <a
                href={RELEASES_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-glass sm"
              >
                <span>{isVi ? 'Tất cả bản phát hành' : 'All releases'}</span>
                <ExternalLink size={14} />
              </a>
            </div>

            <div className="platform-cards">
              <div
                className={`platform-card ${selectedPlatform === 'windows' ? 'is-recommended' : ''}`}
                onClick={() => setSelectedPlatform('windows')}
              >
                <div className="platform-top">
                  <Monitor size={22} />
                  {selectedPlatform === 'windows' && (
                    <span className="rec-badge">
                      {isVi ? 'Phù hợp máy bạn' : 'Recommended'}
                    </span>
                  )}
                </div>
                <h3>Windows</h3>
                <p>
                  {isVi
                    ? 'Windows 10 / 11 (64-bit). Chạy ngay hoặc cài đặt gọn nhẹ, tự động cập nhật.'
                    : 'Windows 10 / 11 (64-bit). Portable or installer with built-in auto-updater.'}
                </p>
                <a
                  href={assets.windows?.browser_download_url ?? release.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary full"
                >
                  <Download size={15} />
                  <span>
                    {assets.windows
                      ? `${isVi ? 'Tải xuống' : 'Download'} (${formatBytes(assets.windows.size)})`
                      : isVi
                        ? 'Tải bản Windows (.exe)'
                        : 'Get Windows (.exe)'}
                  </span>
                </a>
              </div>

              <div
                className={`platform-card ${selectedPlatform === 'macos' ? 'is-recommended' : ''}`}
                onClick={() => setSelectedPlatform('macos')}
              >
                <div className="platform-top">
                  <Apple size={22} />
                  {selectedPlatform === 'macos' && (
                    <span className="rec-badge">
                      {isVi ? 'Phù hợp máy bạn' : 'Recommended'}
                    </span>
                  )}
                </div>
                <h3>macOS</h3>
                <p>
                  {isVi
                    ? 'Hỗ trợ Apple Silicon (M1–M4) và Intel qua gói đĩa .dmg chuẩn gốc.'
                    : 'Supports Apple Silicon (M1–M4) and Intel via native .dmg disk image.'}
                </p>
                <a
                  href={assets.macos?.browser_download_url ?? release.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glass full"
                >
                  <Download size={15} />
                  <span>
                    {assets.macos
                      ? `${isVi ? 'Tải xuống' : 'Download'} (${formatBytes(assets.macos.size)})`
                      : isVi
                        ? 'Tải bản macOS (.dmg)'
                        : 'Get macOS (.dmg)'}
                  </span>
                </a>
              </div>

              <div
                className={`platform-card ${selectedPlatform === 'linux' ? 'is-recommended' : ''}`}
                onClick={() => setSelectedPlatform('linux')}
              >
                <div className="platform-top">
                  <Terminal size={22} />
                  {selectedPlatform === 'linux' && (
                    <span className="rec-badge">
                      {isVi ? 'Phù hợp máy bạn' : 'Recommended'}
                    </span>
                  )}
                </div>
                <h3>Linux</h3>
                <p>
                  {isVi
                    ? 'Đóng gói đầy đủ AppImage, .deb (Ubuntu/Debian) và .rpm (Fedora).'
                    : 'Full native packages: AppImage, .deb (Ubuntu/Debian), and .rpm (Fedora).'}
                </p>
                <div className="linux-links">
                  <a
                    href={assets.linuxAppImage?.browser_download_url ?? release.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-glass sm"
                  >
                    AppImage
                  </a>
                  <a
                    href={assets.linuxDeb?.browser_download_url ?? release.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-glass sm"
                  >
                    .deb
                  </a>
                  <a
                    href={assets.linuxRpm?.browser_download_url ?? release.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-glass sm"
                  >
                    .rpm
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-section container">
          <div className="trust-grid">
            <div className="trust-item">
              <ShieldCheck size={20} />
              <div>
                <h4>{isVi ? 'Mã nguồn mở minh bạch' : 'Transparent Open Source'}</h4>
                <p>
                  {isVi
                    ? 'Toàn bộ mã nguồn và quy trình biên dịch CI tự động đều công khai trên GitHub để bạn tự kiểm chứng.'
                    : 'All source code and automated CI release builds are publicly auditable on GitHub.'}
                </p>
              </div>
            </div>
            <div className="trust-item">
              <Lock size={20} />
              <div>
                <h4>{isVi ? 'Dữ liệu & API Key ở lại trên máy bạn' : 'Local-first privacy'}</h4>
                <p>
                  {isVi
                    ? 'Tin nhắn lưu SQLite cục bộ, không qua máy chủ trung gian. Khóa AI gọi thẳng tới nhà cung cấp bạn chọn hoặc chạy Ollama offline.'
                    : 'Messages stay in local SQLite with zero middleman servers. AI calls go straight to your chosen provider or offline Ollama.'}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer container">
        <div className="footer-left">
          <img src="/favicon.svg" alt="" width={22} height={22} />
          <span>ZGlass</span>
          <span className="muted-text">
            {isVi
              ? '— Dự án cộng đồng không liên kết chính thức với VNG / Zalo.'
              : '— Community open-source project, not officially affiliated with VNG / Zalo.'}
          </span>
        </div>
        <div className="footer-right">
          <a href={REPO_URL} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={RELEASES_URL} target="_blank" rel="noreferrer">
            Releases
          </a>
          <a href={`${REPO_URL}/issues`} target="_blank" rel="noreferrer">
            {isVi ? 'Báo lỗi / Góp ý' : 'Issues'}
          </a>
        </div>
      </footer>
    </div>
  )
}
