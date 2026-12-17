export const radioTracks = [
  { id: 'mAR8giOH5NY', label: 'Rainy library', title: 'Rainy Library — Jazz & Animal Crossing Ambience', artist: 'Leafeey' },
  { id: 'E2vONfzoyRI', label: 'Jazz lofi', title: 'Jazz lofi radio — beats to chill/study to', artist: 'Lofi Girl' },
  { id: 'JD-kMIpDfnY', label: 'Sleep & chill', title: 'Lofi hip hop radio — beats to sleep/chill to', artist: 'Lofi Girl' }
]

export function youtubeVideoId(input) {
  const value = input.trim()
  if (/^[\w-]{11}$/.test(value)) return value
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`)
    if (!['https:', 'http:'].includes(url.protocol)) return null
    const host = url.hostname.replace(/^(www\.|m\.)/, '')
    let id
    if (host === 'youtu.be') id = url.pathname.split('/')[1]
    else if (['youtube.com', 'music.youtube.com', 'youtube-nocookie.com'].includes(host)) {
      id = url.searchParams.get('v') || url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)\/?$/)?.[1]
    }
    return id && /^[\w-]{11}$/.test(id) ? id : null
  } catch {
    return null
  }
}
