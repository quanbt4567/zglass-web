import { useEffect, useState } from 'react'
import {
  Check,
  CheckCheck,
  Cloud,
  Copy,
  Download,
  Image as ImageIcon,
  MessageSquare,
  Mic,
  Newspaper,
  Pause,
  Pin,
  Play,
  Search,
  Send,
  Sparkles,
  Users,
  Video,
  X,
} from 'lucide-react'
import {
  AI_DEMO_OUTPUTS,
  DEMO_THREADS,
  DIARY_POSTS,
  INITIAL_MESSAGES,
  WALLPAPER_PRESETS,
  type AiDemoMode,
  type DemoMessage,
  type WallpaperId,
} from '../data/showcase'

interface InteractiveShowcaseProps {
  lang: 'vi' | 'en'
  version: string
  wallpaper: WallpaperId
  onWallpaperChange: (id: WallpaperId) => void
}

type RailTab = 'chat' | 'diary'

const WAVE_BARS = [24, 52, 74, 38, 90, 62, 48, 86, 94, 56, 40, 78, 66, 88, 44, 70, 54, 34, 62, 42]

export function InteractiveShowcase({
  lang,
  version,
  wallpaper,
  onWallpaperChange,
}: InteractiveShowcaseProps) {
  const [dimLevel, setDimLevel] = useState<number>(36)
  const [railTab, setRailTab] = useState<RailTab>('chat')
  const [activeThreadId, setActiveThreadId] = useState<string>('studio')
  const [threadFilter, setThreadFilter] = useState<'priority' | 'other'>('priority')
  const [messages, setMessages] = useState<DemoMessage[]>(INITIAL_MESSAGES)
  const [draft, setDraft] = useState<string>('')
  const [aiOpen, setAiOpen] = useState<boolean>(true)
  const [aiMode, setAiMode] = useState<AiDemoMode>('replies')
  const [copiedAi, setCopiedAi] = useState<boolean>(false)
  const [voicePlaying, setVoicePlaying] = useState<boolean>(false)
  const [voiceStep, setVoiceStep] = useState<number>(6)

  const activePreset =
    WALLPAPER_PRESETS.find((w) => w.id === wallpaper) ?? WALLPAPER_PRESETS[0]
  const activeThread =
    DEMO_THREADS.find((t) => t.id === activeThreadId) ?? DEMO_THREADS[0]
  const aiContent = AI_DEMO_OUTPUTS[aiMode]

  useEffect(() => {
    if (!voicePlaying) return
    const timer = window.setInterval(() => {
      setVoiceStep((prev) => {
        if (prev >= WAVE_BARS.length) {
          setVoicePlaying(false)
          return 0
        }
        return prev + 1
      })
    }, 240)
    return () => window.clearInterval(timer)
  }, [voicePlaying])

  const handleSend = () => {
    const clean = draft.trim()
    if (!clean) return
    const now = new Date()
    const hh = String(now.getHours()).padStart(2, '0')
    const mm = String(now.getMinutes()).padStart(2, '0')
    setMessages((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        sender: lang === 'vi' ? 'Bạn' : 'You',
        outgoing: true,
        text: clean,
        time: `${hh}:${mm}`,
        seen: true,
      },
    ])
    setDraft('')
  }

  const handleCopyAi = () => {
    const text = lang === 'vi' ? aiContent.bodyVi : aiContent.bodyEn
    navigator.clipboard?.writeText(text).catch(() => undefined)
    setCopiedAi(true)
    window.setTimeout(() => setCopiedAi(false), 1600)
  }

  return (
    <div className="showcase-wrap" id="preview">
      <div className="showcase-controls">
        <div className="control-group" role="group" aria-label="Wallpaper presets">
          <span className="control-label">
            <ImageIcon size={14} aria-hidden="true" />
            {lang === 'vi' ? 'Hình nền tất cả đoạn chat' : 'Global chat wallpaper'}
          </span>
          <div className="swatch-row">
            {WALLPAPER_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`swatch-btn ${wallpaper === preset.id ? 'is-active' : ''}`}
                onClick={() => onWallpaperChange(preset.id)}
              >
                <img
                  className="swatch-thumb"
                  src={preset.image}
                  alt=""
                  width={22}
                  height={14}
                />
                <span>{lang === 'vi' ? preset.nameVi : preset.nameEn}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="control-right">
          <label className="dim-control">
            <span>
              {lang === 'vi' ? 'Độ dịu nền' : 'Backdrop scrim'}{' '}
              <strong className="mono">{dimLevel}%</strong>
            </span>
            <input
              type="range"
              min={15}
              max={70}
              step={5}
              value={dimLevel}
              onChange={(e) => setDimLevel(Number(e.target.value))}
            />
          </label>
          <a
            href={activePreset.image}
            download={`zglass-wallpaper-${activePreset.id}.jpg`}
            className="wp-dl-btn"
            title={lang === 'vi' ? 'Tải hình nền HD này' : 'Download this HD wallpaper'}
          >
            <Download size={13} />
            <span>{lang === 'vi' ? 'Tải ảnh nền' : 'Save wallpaper'}</span>
          </a>
        </div>
      </div>

      <div className={`window-stage ${activePreset.backdropClass}`}>
        <img
          src={activePreset.image}
          alt=""
          className="window-stage-photo"
          aria-hidden="true"
        />
        <div
          className="window-backdrop-scrim"
          style={{
            background: `radial-gradient(ellipse at 50% 48%, rgba(5, 9, 20, ${Math.min(
              0.85,
              dimLevel / 100 + 0.14,
            )}) 0%, rgba(5, 9, 20, ${dimLevel / 100}) 100%)`,
          }}
          aria-hidden="true"
        />

        <div className="zglass-window glass-slab">
          <div className="window-titlebar">
            <div className="window-brand">
              <span className="window-logo-pill" aria-hidden="true">
                Z
              </span>
              <span className="window-title">ZGlass</span>
              <span className="window-ver mono">{version}</span>
              <span className="window-ram mono" title="Native Rust memory footprint">
                44 MB RAM
              </span>
            </div>
            <div className="window-lights" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="window-body">
            <aside className="app-rail" aria-label="Primary navigation">
              <div className="rail-avatar" title="Demo workspace">
                ZG
              </div>
              <button
                type="button"
                className={`rail-btn ${railTab === 'chat' ? 'is-active' : ''}`}
                onClick={() => setRailTab('chat')}
                title={lang === 'vi' ? 'Tin nhắn' : 'Messages'}
              >
                <MessageSquare size={18} />
              </button>
              <button
                type="button"
                className="rail-btn"
                onClick={() => {
                  setRailTab('chat')
                  setActiveThreadId('cloud')
                }}
                title={lang === 'vi' ? 'Cloud của tôi' : 'My Cloud'}
              >
                <Cloud size={18} />
              </button>
              <button
                type="button"
                className={`rail-btn ${railTab === 'diary' ? 'is-active' : ''}`}
                onClick={() => setRailTab('diary')}
                title={lang === 'vi' ? 'Nhật ký & Video' : 'Diary & Videos'}
              >
                <Newspaper size={18} />
              </button>
              <button
                type="button"
                className={`rail-btn rail-ai-trigger ${aiOpen && railTab === 'chat' ? 'is-active' : ''}`}
                onClick={() => {
                  setRailTab('chat')
                  setAiOpen((open) => !open)
                }}
                title={lang === 'vi' ? 'Trợ lý AI' : 'AI Assistant'}
              >
                <Sparkles size={18} />
              </button>
            </aside>

            <section className="thread-pane" aria-label="Conversation list">
              <div className="thread-search">
                <Search size={14} aria-hidden="true" />
                <span>{lang === 'vi' ? 'Tìm kiếm hội thoại...' : 'Search chats...'}</span>
              </div>
              <div className="thread-tabs">
                <button
                  type="button"
                  className={threadFilter === 'priority' ? 'is-active' : ''}
                  onClick={() => setThreadFilter('priority')}
                >
                  {lang === 'vi' ? 'Ưu tiên' : 'Priority'}
                </button>
                <button
                  type="button"
                  className={threadFilter === 'other' ? 'is-active' : ''}
                  onClick={() => setThreadFilter('other')}
                >
                  {lang === 'vi' ? 'Khác' : 'Other'}
                </button>
              </div>
              <div className="thread-list">
                {DEMO_THREADS.filter((t) =>
                  threadFilter === 'priority' ? true : !t.pinned,
                ).map((thread) => (
                  <button
                    key={thread.id}
                    type="button"
                    className={`thread-row ${
                      railTab === 'chat' && activeThreadId === thread.id ? 'is-selected' : ''
                    }`}
                    onClick={() => {
                      setRailTab('chat')
                      setActiveThreadId(thread.id)
                    }}
                  >
                    <span
                      className="thread-avatar"
                      style={{ background: thread.avatarGradient }}
                      aria-hidden="true"
                    >
                      {thread.initials}
                    </span>
                    <span className="thread-meta">
                      <span className="thread-top">
                        <strong className="thread-name">{thread.name}</strong>
                        <span className="thread-time">{thread.time}</span>
                      </span>
                      <span className="thread-bottom">
                        <span className="thread-preview">{thread.preview}</span>
                        {thread.unread > 0 && (
                          <span className="thread-badge">{thread.unread}</span>
                        )}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {railTab === 'diary' ? (
              <section className="chat-pane diary-pane" aria-label="Diary and Zalo Video preview">
                <header className="chat-header">
                  <div>
                    <div className="chat-title">
                      {lang === 'vi' ? 'Nhật ký & Zalo Video' : 'Diary & Zalo Videos'}
                    </div>
                    <div className="chat-sub">
                      {lang === 'vi'
                        ? 'Giao diện thẻ dọc chuẩn di động ngay trên PC'
                        : 'Mobile-grade timeline and short videos natively on desktop'}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="pill-action"
                    onClick={() => setRailTab('chat')}
                  >
                    {lang === 'vi' ? 'Quay lại Chat' : 'Back to Chat'}
                  </button>
                </header>
                <div className="diary-grid">
                  {DIARY_POSTS.map((post) => (
                    <article key={post.id} className="diary-card">
                      <div className="diary-head">
                        <span
                          className="thread-avatar sm"
                          style={{ background: post.avatarGradient }}
                          aria-hidden="true"
                        >
                          {post.initials}
                        </span>
                        <div>
                          <div className="diary-author">{post.author}</div>
                          <div className="diary-time">{post.time}</div>
                        </div>
                        <span className="diary-tag">
                          {lang === 'vi' ? post.tagVi : post.tagEn}
                        </span>
                      </div>
                      <p className="diary-caption">
                        {lang === 'vi' ? post.captionVi : post.captionEn}
                      </p>
                      <div
                        className="diary-media"
                        style={{ background: post.mediaGradient }}
                      >
                        <span className="diary-media-badge">
                          {post.id === 'd2' ? <Video size={14} /> : <ImageIcon size={14} />}
                          {lang === 'vi' ? post.tagVi : post.tagEn}
                        </span>
                      </div>
                      <div className="diary-stats">
                        <span>{post.likes} lượt thích</span>
                        <span>{post.comments} bình luận</span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ) : (
              <section className="chat-pane" aria-label="Active chat preview">
                <header className="chat-header">
                  <div className="chat-header-id">
                    <span
                      className="thread-avatar sm"
                      style={{ background: activeThread.avatarGradient }}
                      aria-hidden="true"
                    >
                      {activeThread.initials}
                    </span>
                    <div>
                      <div className="chat-title">{activeThread.name}</div>
                      <div className="chat-sub">
                        {activeThread.isGroup && <Users size={12} aria-hidden="true" />}
                        <span>{activeThread.subtitle}</span>
                      </div>
                    </div>
                  </div>
                  <div className="chat-header-tools">
                    <button
                      type="button"
                      className={`pill-action ${aiOpen ? 'is-active' : ''}`}
                      onClick={() => setAiOpen((v) => !v)}
                    >
                      <Sparkles size={13} />
                      <span>{lang === 'vi' ? 'Trợ lý AI' : 'AI Assist'}</span>
                    </button>
                  </div>
                </header>

                <div className="pinned-bar">
                  <Pin size={13} className="pin-icon" aria-hidden="true" />
                  <span className="pin-label">
                    {lang === 'vi' ? 'Tin nhắn đã ghim:' : 'Pinned:'}
                  </span>
                  <span className="pin-text">
                    {lang === 'vi'
                      ? 'Lịch phát hành ZGlass v0.3.6 — Kiểm tra hình nền chung & Trợ lý AI trước 16:00'
                      : 'ZGlass v0.3.6 release checklist — Verify global wallpapers & AI Assistant by 4:00 PM'}
                  </span>
                </div>

                <div className="messages-stream">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`msg-row ${msg.outgoing ? 'is-outgoing' : 'is-incoming'}`}
                    >
                      {!msg.outgoing && (
                        <div className="msg-sender">{msg.sender}</div>
                      )}
                      <div className="msg-bubble">
                        {msg.voiceDuration ? (
                          <div className="voice-player">
                            <button
                              type="button"
                              className="voice-play-btn"
                              onClick={() => {
                                if (voiceStep >= WAVE_BARS.length) setVoiceStep(0)
                                setVoicePlaying((p) => !p)
                              }}
                              aria-label={voicePlaying ? 'Pause voice' : 'Play voice'}
                            >
                              {voicePlaying ? <Pause size={13} /> : <Play size={13} />}
                            </button>
                            <div className="voice-bars" aria-hidden="true">
                              {WAVE_BARS.map((h, idx) => (
                                <span
                                  key={idx}
                                  className={idx < voiceStep ? 'is-played' : ''}
                                  style={{ height: `${Math.max(22, h)}%` }}
                                />
                              ))}
                            </div>
                            <span className="voice-dur mono">{msg.voiceDuration}</span>
                          </div>
                        ) : (
                          <p>
                            {msg.mention && (
                              <span className="mention-tag">{msg.mention} </span>
                            )}
                            {msg.text}
                          </p>
                        )}
                        <div className="msg-meta">
                          <span>{msg.time}</span>
                          {msg.outgoing && msg.seen && (
                            <span className="seen-pill">
                              <CheckCheck size={12} aria-hidden="true" />
                              {lang === 'vi' ? 'Đã xem' : 'Seen'}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {aiOpen && (
                  <div className="ai-drawer">
                    <div className="ai-drawer-head">
                      <div className="ai-drawer-title">
                        <Sparkles size={14} aria-hidden="true" />
                        <strong>
                          {lang === 'vi' ? aiContent.titleVi : aiContent.titleEn}
                        </strong>
                        <span className="ai-badge mono">{aiContent.badge}</span>
                      </div>
                      <div className="ai-drawer-actions">
                        <button
                          type="button"
                          className="ai-icon-btn"
                          onClick={handleCopyAi}
                          title={lang === 'vi' ? 'Sao chép' : 'Copy'}
                        >
                          {copiedAi ? <Check size={13} /> : <Copy size={13} />}
                        </button>
                        <button
                          type="button"
                          className="ai-icon-btn"
                          onClick={() => setAiOpen(false)}
                          title={lang === 'vi' ? 'Đóng' : 'Close'}
                        >
                          <X size={13} />
                        </button>
                      </div>
                    </div>

                    <div className="ai-mode-row">
                      {(
                        [
                          ['summarize', lang === 'vi' ? 'Tóm tắt' : 'Summarize'],
                          ['tasks', lang === 'vi' ? 'Việc cần làm' : 'Tasks'],
                          ['replies', lang === 'vi' ? 'Gợi ý trả lời' : 'Smart replies'],
                          ['rewrite', lang === 'vi' ? 'Viết lại lịch sự' : 'Polite rewrite'],
                        ] as const
                      ).map(([mode, label]) => (
                        <button
                          key={mode}
                          type="button"
                          className={`ai-mode-chip ${aiMode === mode ? 'is-active' : ''}`}
                          onClick={() => setAiMode(mode)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    <div className="ai-drawer-body">
                      <p className="ai-text">
                        {lang === 'vi' ? aiContent.bodyVi : aiContent.bodyEn}
                      </p>
                      {aiMode === 'replies' && (
                        <div className="smart-replies">
                          {(lang === 'vi'
                            ? aiContent.suggestionsVi
                            : aiContent.suggestionsEn
                          )?.map((reply) => (
                            <button
                              key={reply}
                              type="button"
                              className="smart-reply-chip"
                              onClick={() => setDraft(reply)}
                            >
                              {reply}
                            </button>
                          ))}
                        </div>
                      )}
                      {aiMode === 'rewrite' && (
                        <button
                          type="button"
                          className="insert-draft-btn"
                          onClick={() =>
                            setDraft(lang === 'vi' ? aiContent.bodyVi : aiContent.bodyEn)
                          }
                        >
                          {lang === 'vi' ? 'Chèn vào ô chat' : 'Insert into composer'}
                        </button>
                      )}
                    </div>
                  </div>
                )}

                <form
                  className="composer"
                  onSubmit={(e) => {
                    e.preventDefault()
                    handleSend()
                  }}
                >
                  <button
                    type="button"
                    className={`composer-tool ${aiOpen ? 'is-active' : ''}`}
                    onClick={() => setAiOpen((v) => !v)}
                    title={lang === 'vi' ? 'Mở Trợ lý AI' : 'Toggle AI Assistant'}
                  >
                    <Sparkles size={15} />
                    <span>AI</span>
                  </button>
                  <button
                    type="button"
                    className="composer-tool icon-only"
                    onClick={() => setVoicePlaying((p) => !p)}
                    title={lang === 'vi' ? 'Ghi âm giọng nói' : 'Voice note'}
                  >
                    <Mic size={15} />
                  </button>
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={
                      lang === 'vi'
                        ? `Nhắn tin tới ${activeThread.name} (hoặc bấm chip AI phía trên)...`
                        : `Message ${activeThread.name} (or click an AI reply above)...`
                    }
                  />
                  <button type="submit" className="send-btn" aria-label="Send message">
                    <Send size={15} />
                  </button>
                </form>
              </section>
            )}
          </div>
        </div>
      </div>

      <p className="showcase-note">
        {lang === 'vi'
          ? 'Bản mô phỏng tương tác trực tiếp bằng dữ liệu mẫu hoàn toàn ẩn danh — thử đổi hình nền, kéo thanh độ dịu nền, nghe thử voice hoặc bấm chip AI để chèn tin nhắn.'
          : 'Interactive live preview with clean placeholder conversations — switch global wallpapers, adjust backdrop dimness, play the voice note, or insert an AI smart reply.'}
      </p>
    </div>
  )
}
