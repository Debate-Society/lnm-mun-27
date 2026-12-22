import { useEffect, useRef } from 'react'

// Adds .seen once the element scrolls into the lower part of the viewport; CSS does the rest.
export default function useSeen() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('seen')
      observer.disconnect()
    }, { rootMargin: '0px 0px -18%' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return ref
}
