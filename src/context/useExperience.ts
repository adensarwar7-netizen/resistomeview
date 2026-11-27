import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ViewMode, WorkspaceProgress } from '../types'
import { useWorkspace } from './WorkspaceContext'

export interface Experience {
  viewMode: ViewMode
  isSimple: boolean
  isScientific: boolean
  setViewMode: (mode: ViewMode) => void
  guidanceEnabled: boolean
  setGuidanceEnabled: (value: boolean) => void
  motionEnabled: boolean
  setMotionEnabled: (value: boolean) => void
  reducedMotion: boolean
  /** Motion is only used when the visitor allows it and the OS does not ask to reduce it. */
  animate: boolean
  progress: WorkspaceProgress
  progressFor: (activityId: string) => number
  setProgress: (activityId: string, step: number) => void
}

function readReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useExperience(): Experience {
  const { data, setPreference, setProgress } = useWorkspace()
  const { viewMode, guidanceEnabled, motionEnabled } = data.preferences
  const [reducedMotion, setReducedMotion] = useState(readReducedMotion)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const animate = motionEnabled && !reducedMotion

  useEffect(() => {
    if (typeof document === 'undefined') return
    document.documentElement.dataset.motion = animate ? 'on' : 'off'
  }, [animate])

  const progressFor = useCallback((activityId: string) => data.progress[activityId] ?? 0, [data.progress])

  return useMemo(() => ({
    viewMode,
    isSimple: viewMode === 'simple',
    isScientific: viewMode === 'scientific',
    setViewMode: (mode: ViewMode) => setPreference('viewMode', mode),
    guidanceEnabled,
    setGuidanceEnabled: (value: boolean) => setPreference('guidanceEnabled', value),
    motionEnabled,
    setMotionEnabled: (value: boolean) => setPreference('motionEnabled', value),
    reducedMotion,
    animate,
    progress: data.progress,
    progressFor,
    setProgress,
  }), [viewMode, guidanceEnabled, motionEnabled, reducedMotion, animate, data.progress, progressFor, setPreference, setProgress])
}
