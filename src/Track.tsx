import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Check, Package, TriangleAlert } from 'lucide-react'
import type { Stage } from './stages'

type Point = { x: number; y: number }

type Props = {
  stages: Stage[]
  current: number
  maxReached: number
  failureAt: number | null
  onSelect: (index: number) => void
  variant: 'horizontal' | 'vertical'
}

const toPolyline = (points: Point[]) => points.map((point) => `${point.x},${point.y}`).join(' ')

export function Track({ stages, current, maxReached, failureAt, onSelect, variant }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const dotRefs = useRef<(HTMLDivElement | null)[]>([])
  const [points, setPoints] = useState<Point[]>([])
  const [size, setSize] = useState({ w: 0, h: 0 })

  const measure = useCallback(() => {
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const next: Point[] = dotRefs.current.map((dot) => {
      if (!dot) return { x: 0, y: 0 }
      const dotRect = dot.getBoundingClientRect()
      return {
        x: dotRect.left - rect.left + dotRect.width / 2,
        y: dotRect.top - rect.top + dotRect.height / 2,
      }
    })
    setPoints(next)
    setSize({ w: rect.width, h: rect.height })
  }, [])

  useLayoutEffect(() => {
    measure()
    const id = window.setTimeout(measure, 120)
    return () => window.clearTimeout(id)
  }, [measure, variant])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const observer = new ResizeObserver(() => measure())
    observer.observe(container)
    dotRefs.current.forEach((dot) => {
      if (dot) observer.observe(dot)
    })
    window.addEventListener('resize', measure)
    if (document.fonts) {
      document.fonts.ready.then(() => measure()).catch(() => undefined)
    }
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [measure, variant])

  const nodeClasses = (index: number) => {
    const failed = failureAt === index
    if (index === current) {
      return failed
        ? 'border-rose-500 bg-rose-50 shadow-lift'
        : 'border-brand-500 bg-white shadow-lift'
    }
    if (index <= maxReached) {
      return failed ? 'border-rose-300 bg-white' : 'border-slate-200 bg-white hover:border-brand-300'
    }
    return 'border-dashed border-slate-200 bg-slate-50/80'
  }

  const iconClasses = (index: number) => {
    const stage = stages[index]
    if (index <= maxReached) return `${stage.accent.bg} ${stage.accent.text}`
    return 'bg-slate-100 text-slate-400'
  }

  const dotClasses = (index: number) => {
    if (failureAt === index) return 'bg-rose-500'
    if (index <= maxReached) return 'bg-brand-500'
    return 'bg-slate-300'
  }

  const setDotRef = (index: number) => (element: HTMLDivElement | null) => {
    dotRefs.current[index] = element
  }

  const failedHere = failureAt === current
  const packetPoint = points[current]
  const ready = points.length === stages.length && size.w > 0

  return (
    <div className={variant === 'horizontal' ? 'hidden lg:block' : 'lg:hidden'}>
      <div ref={containerRef} className={`relative ${variant === 'horizontal' ? 'pb-6' : 'pl-1'}`}>
        {variant === 'horizontal' ? (
          <div className="grid grid-cols-7 gap-2">
            {stages.map((stage, index) => {
              const Icon = stage.icone
              return (
                <div key={stage.id} className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => onSelect(index)}
                    aria-current={index === current ? 'step' : undefined}
                    aria-label={`Etapa ${index + 1}: ${stage.nome} — ${stage.subtitulo}${
                      failureAt === index ? ' (falha simulada)' : ''
                    }`}
                    className={`relative flex min-h-[96px] w-full flex-col items-center rounded-xl border-2 p-2 text-center transition hover:-translate-y-0.5 ${nodeClasses(
                      index,
                    )}`}
                  >
                    <span className={`grid h-8 w-8 place-items-center rounded-full ${iconClasses(index)}`}>
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <span
                      className={`mt-1 block text-[10px] font-black leading-tight ${
                        index <= maxReached ? 'text-slate-800' : 'text-slate-400'
                      }`}
                    >
                      {stage.nome}
                    </span>
                    <span className="mt-auto block text-[9px] font-semibold text-slate-500">
                      {index + 1} · {stage.protocolo.split(' · ')[0]}
                    </span>
                    {failureAt === index ? (
                      <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-rose-500 text-white shadow">
                        <TriangleAlert size={11} aria-hidden="true" />
                      </span>
                    ) : index <= maxReached && index !== current ? (
                      <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-emerald-500 text-white shadow">
                        <Check size={11} strokeWidth={3} aria-hidden="true" />
                      </span>
                    ) : null}
                  </button>
                  <span className="mt-1.5 h-4 w-px bg-slate-300" aria-hidden="true" />
                  <div
                    ref={setDotRef(index)}
                    className={`h-3 w-3 rounded-full ring-4 ring-white ${dotClasses(index)}`}
                    aria-hidden="true"
                  />
                </div>
              )
            })}
          </div>
        ) : (
          <div className="space-y-1.5">
            {stages.map((stage, index) => {
              const Icon = stage.icone
              return (
                <div key={stage.id} className="flex items-center gap-3">
                  <div className="flex w-8 shrink-0 justify-center">
                    <div
                      ref={setDotRef(index)}
                      className={`h-3 w-3 rounded-full ring-4 ring-white ${dotClasses(index)}`}
                      aria-hidden="true"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelect(index)}
                    aria-current={index === current ? 'step' : undefined}
                    aria-label={`Etapa ${index + 1}: ${stage.nome} — ${stage.subtitulo}${
                      failureAt === index ? ' (falha simulada)' : ''
                    }`}
                    className={`flex flex-1 items-center gap-3 rounded-xl border-2 px-2.5 py-2 text-left transition ${nodeClasses(
                      index,
                    )}`}
                  >
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${iconClasses(index)}`}>
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block text-xs font-extrabold ${
                          index <= maxReached ? 'text-slate-800' : 'text-slate-400'
                        }`}
                      >
                        {stage.nome}
                      </span>
                      <span className="block truncate text-[10px] font-semibold text-slate-500">
                        Etapa {index + 1} · {stage.subtitulo}
                      </span>
                    </span>
                    {failureAt === index ? (
                      <TriangleAlert size={16} className="shrink-0 text-rose-500" aria-hidden="true" />
                    ) : index === current ? (
                      <span className="chip shrink-0 bg-brand-600 px-1.5 py-0 text-[9px] text-white">agora</span>
                    ) : index <= maxReached ? (
                      <Check size={16} className="shrink-0 text-emerald-500" aria-hidden="true" />
                    ) : null}
                  </button>
                </div>
              )
            })}
          </div>
        )}

        {ready ? (
          <svg
            className="pointer-events-none absolute inset-0 z-10"
            width={size.w}
            height={size.h}
            viewBox={`0 0 ${size.w} ${size.h}`}
            aria-hidden="true"
          >
            <polyline
              points={toPolyline(points)}
              fill="none"
              stroke="#cbd5e1"
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="2 8"
            />
            {current > 0 ? (
              <polyline
                points={toPolyline(points.slice(0, current + 1))}
                fill="none"
                stroke={failureAt !== null && failureAt <= current ? '#f43f5e' : '#6366f1'}
                strokeWidth={4}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : null}
          </svg>
        ) : null}

        {ready && packetPoint ? (
          <div
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2 transition-[left,top] duration-500 ease-out"
            style={{ left: packetPoint.x, top: packetPoint.y }}
            aria-hidden="true"
          >
            <span
              className={`relative grid h-9 w-9 place-items-center rounded-xl text-white shadow-lift ${
                failedHere ? 'bg-rose-500' : 'bg-gradient-to-br from-brand-600 to-fuchsia-500'
              }`}
            >
              <span
                className={`absolute inset-0 animate-ping rounded-xl opacity-30 ${
                  failedHere ? 'bg-rose-400' : 'bg-brand-400'
                }`}
              />
              {failedHere ? <TriangleAlert size={17} /> : <Package size={17} />}
            </span>
          </div>
        ) : null}
      </div>
    </div>
  )
}
