import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/motion'

const GOLD = [242, 181, 58]

/*
  A field of eight-point zellige stars. Stars near the pointer turn, grow and light up;
  a slow wave keeps the field breathing when nobody is pointing. Drawn on a 2D canvas.
*/
export default function ZelligeCanvas({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext?.('2d')
    if (!ctx) return
    const reduced = prefersReducedMotion()
    let w = 0
    let h = 0
    let cell = 64
    let raf = 0
    let visible = true
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, power: 0, target: 0 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      cell = w < 640 ? 46 : 64
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (reduced) draw(0)
    }

    const star = (x, y, size, angle) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(angle)
      ctx.strokeRect(-size, -size, size * 2, size * 2)
      ctx.rotate(Math.PI / 4)
      ctx.strokeRect(-size, -size, size * 2, size * 2)
      ctx.restore()
    }

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      pointer.x += (pointer.tx - pointer.x) * 0.12
      pointer.y += (pointer.ty - pointer.y) * 0.12
      pointer.power += (pointer.target - pointer.power) * 0.06
      const radius = Math.max(220, w * 0.2)
      const cols = Math.ceil(w / cell) + 1
      const rows = Math.ceil(h / cell) + 1
      ctx.lineWidth = 1.2
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * cell + (r % 2 ? cell / 2 : 0)
          const y = r * cell
          const d = Math.hypot(x - pointer.x, y - pointer.y)
          const near = Math.max(0, 1 - d / radius) * pointer.power
          const wave = (Math.sin(x * 0.012 + y * 0.009 + t * 0.0009) + 1) / 2
          const alpha = 0.07 + wave * 0.08 + near * 0.85
          const size = cell * (0.2 + wave * 0.04 + near * 0.16)
          const angle = t * 0.00015 + wave * 0.4 + near * (Math.PI / 4)
          ctx.strokeStyle = `rgba(${GOLD[0]},${GOLD[1]},${GOLD[2]},${alpha})`
          star(x, y, size, angle)
          if (near > 0.55) {
            ctx.fillStyle = `rgba(${GOLD[0]},${GOLD[1]},${GOLD[2]},${(near - 0.55) * 1.6})`
            ctx.beginPath()
            ctx.arc(x, y, size * 0.35, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }
    }

    const loop = (t) => {
      if (visible && !document.hidden) draw(t)
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      pointer.tx = e.clientX - rect.left
      pointer.ty = e.clientY - rect.top
      if (pointer.x < -1000) {
        pointer.x = pointer.tx
        pointer.y = pointer.ty
      }
      pointer.target = 1
    }
    const onLeave = () => (pointer.target = 0)

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    if (reduced) return () => ro.disconnect()

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    io.observe(canvas)
    const host = canvas.parentElement
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 size-full ${className}`} />
}
