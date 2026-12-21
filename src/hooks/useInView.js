import { useEffect, useRef, useState } from 'react'

function useInView(options = { threshold: 0.15 }) {
  const targetRef = useRef(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    if (!targetRef.current) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true)
        observer.disconnect()
      }
    }, options)

    observer.observe(targetRef.current)

    return () => {
      observer.disconnect()
    }
  }, [options])

  return { targetRef, isInView }
}

export default useInView
