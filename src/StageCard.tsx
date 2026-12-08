import {
  ArrowLeft,
  ArrowRight,
  CircleHelp,
  Lightbulb,
  TriangleAlert,
  Wrench,
} from 'lucide-react'
import { Card, GhostButton, Hint, PrimaryButton } from './components/ui'
import { SITE, type Stage } from './stages'

type Props = {
  stages: Stage[]
  stage: Stage
  index: number
  failureAt: number | null
  onFailureChange: (value: number | null) => void
  onPrev: () => void
  onNext: () => void
  onClearFailure: () => void
  onGoQuiz: () => void
}

function BrowserMock({ stage, failure }: { stage: Stage; failure: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-soft">
      <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-2 py-1.5">
        <span className="h-2 w-2 rounded-full bg-rose-400" aria-hidden="true" />
        <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
        <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
        <span className="ml-1 flex-1 truncate rounded-md bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-500">
          https://{SITE}
        </span>
      </div>

      <div className="min-h-[168px] p-3">
        {failure ? (
          <div className="flex flex-col items-center text-center">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-rose-100 text-rose-600">
              <TriangleAlert size={20} aria-hidden="true" />
            </span>
            <p className="mt-2 text-xs font-black text-slate-800">{stage.falha.titulo}</p>
            <p className="mt-0.5 font-mono text-[10px] font-semibold text-rose-600">{stage.falha.codigo}</p>
            <p className="mt-1 text-[10px] leading-snug text-slate-500">{stage.falha.efeito}</p>
            <span className="mt-2 rounded-md bg-slate-200 px-2 py-1 text-[10px] font-bold text-slate-600">
              Recarregar
            </span>
          </div>
        ) : stage.tela.tipo === 'loading' ? (
          <div>
            <div className="flex items-center gap-2">
              <span
                className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-brand-500 border-t-transparent"
                aria-hidden="true"
              />
              <p className="text-xs font-black text-slate-700">{stage.tela.titulo}</p>
            </div>
            <p className="mt-1 text-[10px] text-slate-500">{stage.tela.detalhe}</p>
            <div className="mt-3 space-y-1.5">
              <div className="h-3 w-2/3 animate-pulse rounded bg-slate-200" />
              <div className="h-3 w-full animate-pulse rounded bg-slate-100" />
              <div className="h-3 w-5/6 animate-pulse rounded bg-slate-100" />
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                <div className="h-10 animate-pulse rounded bg-slate-100" />
                <div className="h-10 animate-pulse rounded bg-slate-100" />
                <div className="h-10 animate-pulse rounded bg-slate-100" />
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between rounded-md bg-brand-600 px-2 py-1 text-[9px] font-black text-white">
              <span>IFPR</span>
              <span className="flex gap-1" aria-hidden="true">
                <span className="h-1 w-4 rounded bg-white/60" />
                <span className="h-1 w-4 rounded bg-white/60" />
                <span className="h-1 w-4 rounded bg-white/60" />
              </span>
            </div>
            <p className="mt-2 text-xs font-black text-slate-800">{stage.tela.titulo}</p>
            <p className="text-[10px] text-slate-500">{stage.tela.detalhe}</p>
            <div className="mt-2 space-y-1.5">
              <div className="h-2.5 w-3/4 rounded bg-slate-300" />
              <div className="h-2.5 w-full rounded bg-slate-200" />
              <div className="h-2.5 w-5/6 rounded bg-slate-200" />
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                <div className="h-9 rounded bg-emerald-100" />
                <div className="h-9 rounded bg-sky-100" />
                <div className="h-9 rounded bg-amber-100" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export function StageCard({
  stages,
  stage,
  index,
  failureAt,
  onFailureChange,
  onPrev,
  onNext,
  onClearFailure,
  onGoQuiz,
}: Props) {
  const Icon = stage.icone
  const failure = failureAt === index
  const isLast = index === stages.length - 1
  const failureElsewhere = failureAt !== null && failureAt !== index

  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${stage.accent.bg} ${stage.accent.text}`}>
            <Icon size={22} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
              Etapa {index + 1} de {stages.length}
            </p>
            <h2 className="text-lg font-black leading-tight text-slate-900">
              {stage.nome} <span className="font-bold text-slate-500">— {stage.subtitulo}</span>
            </h2>
            <span className="chip mt-1 bg-slate-100 text-[10px] text-slate-600">{stage.protocolo}</span>
          </div>
        </div>

        <div className="flex flex-col items-start gap-1">
          <label htmlFor="falha" className="flex items-center gap-1 text-[10px] font-black uppercase tracking-wide text-slate-500">
            <TriangleAlert size={12} className="text-rose-500" aria-hidden="true" /> Simular falha nesta etapa
          </label>
          <select
            id="falha"
            value={failureAt === null ? '' : String(failureAt)}
            onChange={(event) => onFailureChange(event.target.value === '' ? null : Number(event.target.value))}
            className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs font-bold text-slate-700"
          >
            <option value="">Sem falha</option>
            {stages.map((item, itemIndex) => (
              <option key={item.id} value={itemIndex}>
                {itemIndex + 1}. {item.nome}
              </option>
            ))}
          </select>
        </div>
      </div>

      {failureElsewhere ? (
        <p className="mt-3 rounded-lg bg-amber-50 px-3 py-1.5 text-[11px] font-bold text-amber-800">
          Falha simulada na etapa {(failureAt ?? 0) + 1} ({stages[failureAt ?? 0].nome}). Ela será exibida quando você
          chegar lá.
        </p>
      ) : null}

      {failure ? (
        <div className="animate-pop mt-3 rounded-xl border-2 border-rose-200 bg-rose-50 p-3" role="alert">
          <p className="flex items-center gap-2 text-sm font-black text-rose-800">
            <TriangleAlert size={16} aria-hidden="true" /> Falha simulada nesta etapa: {stage.falha.titulo}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-rose-900/90">{stage.falha.efeito}</p>
          <p className="mt-2 rounded-lg bg-white/70 p-2 text-[11px] leading-relaxed text-rose-900">
            <strong>Como investigar:</strong> {stage.falha.investigar}
          </p>
          <button
            type="button"
            onClick={onClearFailure}
            className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-rose-700 active:scale-[0.98]"
          >
            <Wrench size={13} aria-hidden="true" /> Corrigir falha e continuar
          </button>
        </div>
      ) : null}

      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_300px]">
        <div className="space-y-3">
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-500">O que acontece</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">{stage.oQueAcontece}</p>
          </div>

          <Hint>
            <strong>Analogia:</strong> {stage.analogia}
          </Hint>

          <div className="overflow-x-auto rounded-xl bg-slate-900 px-3 py-2 font-mono text-[11px] leading-relaxed text-emerald-300">
            <span className="text-slate-400">pacote → </span>
            {stage.pacote}
          </div>

          <p className="flex items-start gap-2 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs text-sky-900">
            <Lightbulb size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              <strong>Dica de investigação:</strong> {stage.dica}
            </span>
          </p>
        </div>

        <div>
          <BrowserMock stage={stage} failure={failure} />
          <p className="mt-1.5 text-center text-[10px] font-semibold text-slate-500">
            O que você vê no navegador nesta etapa
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
        <GhostButton onClick={onPrev} disabled={index === 0}>
          <ArrowLeft size={16} aria-hidden="true" /> Anterior
        </GhostButton>
        {isLast ? (
          <PrimaryButton onClick={onGoQuiz}>
            <CircleHelp size={16} aria-hidden="true" /> Ir para o diagnóstico
          </PrimaryButton>
        ) : (
          <PrimaryButton onClick={onNext} disabled={failure}>
            <ArrowRight size={16} aria-hidden="true" /> Próximo passo
          </PrimaryButton>
        )}
        {failure ? (
          <span className="text-[11px] font-bold text-rose-600">Remova a falha para seguir adiante.</span>
        ) : (
          <span className="text-[11px] font-semibold text-slate-500">
            Use os botões ou clique em uma etapa da linha do tempo.
          </span>
        )}
      </div>
    </Card>
  )
}
