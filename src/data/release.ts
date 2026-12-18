export interface ReleaseAsset {
  name: string
  browser_download_url: string
  size: number
  download_count: number
}

export interface ReleaseInfo {
  tag_name: string
  name: string
  published_at: string
  html_url: string
  body: string
  assets: ReleaseAsset[]
  isFallback?: boolean
}

export type PlatformKey = 'windows' | 'macos' | 'linux'

export const REPO_OWNER = 'quanbt4567'
export const REPO_NAME = 'zglass'
export const REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`
export const RELEASES_URL = `${REPO_URL}/releases`
export const LATEST_RELEASE_API = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases/latest`

export const FALLBACK_RELEASE: ReleaseInfo = {
  tag_name: 'v0.3.6',
  name: 'ZGlass v0.3.6',
  published_at: '2026-12-18T09:30:00Z',
  html_url: RELEASES_URL,
  body: 'Hình nền cho tất cả đoạn chat, Trợ lý AI tích hợp (Gemini, Claude, GPT, Ollama), Tin nhắn đã ghim đồng bộ từ điện thoại và hiệu ứng Liquid Glass thế hệ mới.',
  assets: [],
  isFallback: true,
}

export function detectPlatform(): PlatformKey {
  if (typeof navigator === 'undefined') return 'windows'
  const ua = `${navigator.userAgent} ${navigator.platform}`.toLowerCase()
  if (ua.includes('mac')) return 'macos'
  if (ua.includes('linux') && !ua.includes('android')) return 'linux'
  return 'windows'
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return ''
  const mb = bytes / (1024 * 1024)
  if (mb >= 1) return `${mb.toFixed(1)} MB`
  return `${Math.round(bytes / 1024)} KB`
}

export interface PlatformDownloads {
  windows: ReleaseAsset | null
  macos: ReleaseAsset | null
  linuxAppImage: ReleaseAsset | null
  linuxDeb: ReleaseAsset | null
  linuxRpm: ReleaseAsset | null
}

export function matchPlatformAssets(assets: ReleaseAsset[]): PlatformDownloads {
  const lower = (a: ReleaseAsset) => a.name.toLowerCase()
  const windows =
    assets.find((a) => lower(a).endsWith('.exe') && !lower(a).includes('sha256')) ??
    assets.find((a) => lower(a).includes('windows') && lower(a).endsWith('.zip')) ??
    null
  const macos =
    assets.find((a) => lower(a).endsWith('.dmg')) ??
    assets.find((a) => lower(a).includes('macos') && lower(a).endsWith('.tar.gz')) ??
    null
  const linuxAppImage = assets.find((a) => lower(a).endsWith('.appimage')) ?? null
  const linuxDeb = assets.find((a) => lower(a).endsWith('.deb')) ?? null
  const linuxRpm = assets.find((a) => lower(a).endsWith('.rpm')) ?? null
  return { windows, macos, linuxAppImage, linuxDeb, linuxRpm }
}

export async function fetchLatestRelease(signal?: AbortSignal): Promise<ReleaseInfo> {
  try {
    const res = await fetch(LATEST_RELEASE_API, {
      signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
    if (!res.ok) return FALLBACK_RELEASE
    const data = (await res.json()) as Partial<ReleaseInfo>
    if (!data.tag_name) return FALLBACK_RELEASE
    return {
      tag_name: data.tag_name,
      name: data.name || `ZGlass ${data.tag_name}`,
      published_at: data.published_at || FALLBACK_RELEASE.published_at,
      html_url: data.html_url || RELEASES_URL,
      body: data.body || FALLBACK_RELEASE.body,
      assets: Array.isArray(data.assets) ? data.assets : [],
      isFallback: false,
    }
  } catch {
    return FALLBACK_RELEASE
  }
}
