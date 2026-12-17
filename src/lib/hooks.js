import { useEffect, useState } from 'react'

function useMedia(query, fallback = false) {
  const [matches, setMatches] = useState(() =>
    typeof window === 'undefined' ? fallback : window.matchMedia(query).matches
  )

  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setMatches(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])

  return matches
}

// A mouse or trackpad. The cursor ring and magnetic buttons only turn on for these.
export function useFinePointer() {
  return useMedia('(hover: hover) and (pointer: fine)')
}

// Wide enough for the pinned horizontal gallery.
export function useWide() {
  return useMedia('(min-width: 1024px)')
}

// Local time in Yangon, refreshed every 20 seconds.
export function useClock(timeZone) {
  const format = () =>
    new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone,
    }).format(new Date())

  const [time, setTime] = useState(format)

  useEffect(() => {
    const id = setInterval(() => setTime(format()), 20000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone])

  return time
}
