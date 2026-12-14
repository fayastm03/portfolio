import { useLayoutEffect, useRef } from 'react'
import { experience } from '../data/portfolio'

export function ExperienceRoute() {
  const root = useRef<HTMLDivElement>(null)
  const track = useRef<SVGPathElement>(null)
  const trace = useRef<SVGPathElement>(null)

  useLayoutEffect(() => {
    const container = root.current!
    const stops = Array.from(container.querySelectorAll<HTMLElement>('.route-stop'))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    function updateProgress() {
      frame = 0
      if (reduced.matches) return
      const cutoff = innerHeight * 0.55 - container.getBoundingClientRect().top
      container.style.setProperty('--trace-depth', Math.max(0, cutoff) + 'px')
    }

    function scheduleProgress() {
      if (!frame && !reduced.matches) frame = requestAnimationFrame(updateProgress)
    }

    function measure() {
      const origin = container.getBoundingClientRect()
      const points = stops.map(stop => {
        const rect = stop.getBoundingClientRect()
        return { x: rect.left + rect.width / 2 - origin.left, y: rect.top + rect.height / 2 - origin.top }
      })
      let path = `M ${points[0].x} ${points[0].y}`
      for (let i = 1; i < points.length; i++) {
        const previous = points[i - 1]
        const next = points[i]
        const mid = (previous.y + next.y) / 2
        path += ` V ${mid - 16} C ${previous.x} ${mid}, ${next.x} ${mid}, ${next.x} ${mid + 16} V ${next.y}`
      }
      track.current?.setAttribute('d', path)
      trace.current?.setAttribute('d', path)
      scheduleProgress()
    }

    const resize = new ResizeObserver(measure)
    resize.observe(container)
    for (const role of container.querySelectorAll('.route-group, .route-role')) resize.observe(role)
    measure()
    window.addEventListener('scroll', scheduleProgress, { passive: true })
    window.addEventListener('resize', measure)
    reduced.addEventListener('change', scheduleProgress)
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', scheduleProgress)
      window.removeEventListener('resize', measure)
      reduced.removeEventListener('change', scheduleProgress)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <div className="experience-route" ref={root}>
    <svg className="route-lines" aria-hidden="true" focusable="false">
      <path ref={track} className="route-track" />
      <path ref={trace} className="route-trace" />
    </svg>
    <ol className="timeline">{experience.map(group => <li key={group.organization} className="route-group">
      <h3>{group.organization}</h3>
      {group.arrangement && <span className="arrangement">{group.arrangement}</span>}
      <ol className="roles">{group.roles.map(role => <li key={role.title} className="route-role" aria-current={role.current ? 'step' : undefined}>
        <span className="route-stop" aria-hidden="true" />
        <small>{role.period}</small><h4>{role.title}</h4><p>{role.location}</p>
        {role.note && <p className="role-note">{role.note}</p>}
      </li>)}</ol>
    </li>)}</ol>
  </div>
}
