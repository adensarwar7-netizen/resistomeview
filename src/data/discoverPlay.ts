export type DiscoverVideoId =
  | 'understanding-amr'
  | 'beta-lactamase'
  | 'efflux-pump'
  | 'horizontal-gene-transfer'
  | 'one-health'

export interface DiscoverVideo {
  id: DiscoverVideoId
  src: string
  poster: string
  type: 'video/mp4'
  duration: number
  width: number
  height: number
}

export const discoverVideoById: Record<DiscoverVideoId, DiscoverVideo> = {
  'understanding-amr': {
    id: 'understanding-amr',
    src: '/videos/01-understanding-amr.mp4',
    poster: '/posters/01-understanding-amr.png',
    type: 'video/mp4',
    duration: 8.042667,
    width: 1280,
    height: 720,
  },
  'beta-lactamase': {
    id: 'beta-lactamase',
    src: '/videos/02-beta-lactamase.mp4',
    poster: '/posters/02-beta-lactamase.png',
    type: 'video/mp4',
    duration: 7.93,
    width: 1920,
    height: 1080,
  },
  'efflux-pump': {
    id: 'efflux-pump',
    src: '/videos/03-efflux-pump.mp4',
    poster: '/posters/03-efflux-pump.png',
    type: 'video/mp4',
    duration: 15.04,
    width: 1280,
    height: 720,
  },
  'horizontal-gene-transfer': {
    id: 'horizontal-gene-transfer',
    src: '/videos/04-horizontal-gene-transfer.mp4',
    poster: '/posters/04-horizontal-gene-transfer.png',
    type: 'video/mp4',
    duration: 7.93,
    width: 1920,
    height: 1080,
  },
  'one-health': {
    id: 'one-health',
    src: '/videos/05-one-health.mp4',
    poster: '/posters/05-one-health.png',
    type: 'video/mp4',
    duration: 14.93,
    width: 1920,
    height: 1080,
  },
}

export const discoverVideos = Object.values(discoverVideoById)

const mechanismVideos: Partial<Record<string, DiscoverVideoId>> = {
  'enzymatic-inactivation': 'beta-lactamase',
  'active-efflux': 'efflux-pump',
}

export function videoForMechanism(mechanismId: string): DiscoverVideo | undefined {
  const videoId = mechanismVideos[mechanismId]
  return videoId ? discoverVideoById[videoId] : undefined
}
