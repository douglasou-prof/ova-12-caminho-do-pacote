import { useEffect, useRef, useState } from 'react'
import {
  CheckCircle2,
  CircleHelp,
  Compass,
  Lightbulb,
  MapPin,
  Network,
  Route,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react'
import { Layout } from './components/Layout'
import {
  Card,
  Feedback,
  Progress,
  RestartButton,
  ScorePill,
  SectionTitle,
  StatBox,
} from './components/ui'
import { ovaConfig } from './ova.config'
import { QUIZ, QUIZ_POINTS, ROUTE_POINTS } from './quiz'
import { StageCard } from './StageCard'
import { STAGES } from './stages'
import { Track } from './Track'

const TOTAL_POINTS = QUIZ.length * QUIZ_POINTS + ROUTE_POINTS

const GLOSSARY = [
  {
    termo: 'HTTP',
    definicao: 'Protocolo que define o pedido e a resposta entre navegador e servidor: GET, POST, status 200, 404…',
  },
  {
    termo: 'HTTPS/TLS',
    definicao: 'HTTP protegido por criptografia TLS, que impede a leitura dos dados no caminho (o cadeado da barra).',
  },
  {
    termo: 'DNS',
    definicao: 'Sistema que traduz nomes (www.ifpr.edu.br) em endereços IP. É a lista telefônica da internet.',
  },
  {
    termo: 'IP',
    definicao: 'Endereço único de um dispositivo na rede, como 200.160.2.3. Permite que os pacotes encontrem o destino.',
  },
  {
    termo: 'TCP',
    definicao: 'Divide os dados em segmentos, numera, confirma o recebimento e reenvia o que se perder.',
  },
  {
    termo: 'DHCP',
    definicao: 'Serviço que entrega automaticamente IP, máscara e gateway para cada dispositivo da rede local.',
  },
  {
    termo: 'NAT',
    definicao: 'Tradução que permite vários dispositivos da rede local saírem com um único IP público.',
  },
  {
    termo: 'ISP',
    definicao: 'Provedor de internet: a empresa que conecta sua casa ou escola à internet.',
  },
  {
    termo: 'Cache',
    definicao: 'Cópia temporária de arquivos guardada pelo navegador ou DNS para acelerar as próximas visitas.',
  },
]

const TOOLS = [
  { nome: 'ping', uso: 'Testa se um IP ou nome responde e mede o tempo de ida e volta.' },
  { nome: 'nslookup', uso: 'Consulta o DNS e mostra qual IP corresponde ao nome digitado.' },
  { nome: 'ipconfig /all', uso: 'Mostra IP, gateway e DNS do computador (no Linux, use ifconfig ou ip a).' },
  { nome: 'tracert', uso: 'Mostra o caminho dos roteadores até o destino (no Linux, traceroute).' },
  { nome: 'F12 · aba Rede', uso: 'Lista cada requisição do navegador, com status e tempo de resposta.' },
]

export default function App() {
  const [current, setCurrent] = useState(0)
  const [maxReached, setMaxReached] = useState(0)
  const [failureAt, setFailureAt] = useState<number | null>(null)
  const [answers, setAnswers] = useState<(number | null)[]>(() => QUIZ.map(() => null))
  const [score, setScore] = useState(0)
  const [routeDone, setRouteDone] = useState(false)
  const quizRef = useRef<HTMLDivElement>(null)

  const stage = STAGES[current]
  const blocked = failureAt === current
  const unlocked = maxReached >= STAGES.length - 1
  const answeredCount = answers.filter((value) => value !== null).length
  const correctCount = answers.filter((value, index) => value === QUIZ[index].correta).length

  useEffect(() => {
    if (maxReached >= STAGES.length - 1 && !routeDone) {
      setRouteDone(true)
      setScore((value) => value + ROUTE_POINTS)
    }
  }, [maxReached, routeDone])

  const goTo = (index: number) => {
    const safe = Math.max(0, Math.min(STAGES.length - 1, index))
    setCurrent(safe)
    setMaxReached((value) => Math.max(value, safe))
  }

  const next = () => {
    if (blocked) return
    goTo(current + 1)
  }

  const prev = () => goTo(current - 1)

  const changeFailure = (value: number | null) => {
    setFailureAt(value)
    if (value !== null) goTo(value)
  }

  const answerQuestion = (questionIndex: number, option: number) => {
    if (answers[questionIndex] !== null) return
    setAnswers((prev) => prev.map((value, index) => (index === questionIndex ? option : value)))
    if (option === QUIZ[questionIndex].correta) setScore((value) => value + QUIZ_POINTS)
  }

  const restart = () => {
    setCurrent(0)
    setMaxReached(0)
    setFailureAt(null)
    setAnswers(QUIZ.map(() => null))
    setScore(0)
    setRouteDone(false)
  }

  const goQuiz = () => quizRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <Layout>
      <p className="sr-only" aria-live="polite">
        Etapa {current + 1} de {STAGES.length}: {stage.nome}. {blocked ? 'Falha simulada nesta etapa.' : ''}
      </p>

      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <span className="chip bg-brand-100 text-brand-700">
            <Network size={13} aria-hidden="true" /> Internet e Protocolos
          </span>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">{ovaConfig.tituloCurto}</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">{ovaConfig.subtitulo}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ScorePill score={score} total={TOTAL_POINTS} />
          <span className="chip bg-slate-100 text-slate-700">
            <MapPin size={13} aria-hidden="true" /> Etapa {current + 1}/7
          </span>
          {routeDone ? (
            <span className="chip bg-emerald-50 text-emerald-700">
              <CheckCircle2 size={13} aria-hidden="true" /> Rota completa
            </span>
          ) : null}
          <RestartButton onClick={restart} />
        </div>
      </div>

      <Card>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <SectionTitle
            icon={<Route size={18} />}
            title="A rota da mensagem"
            hint="Siga o pacote do seu dispositivo até o servidor e de volta. Clique em uma etapa para revisitar."
          />
          <span className="chip bg-slate-100 text-slate-600">
            <Compass size={13} aria-hidden="true" /> {stage.nome}
          </span>
        </div>

        <Progress value={maxReached + 1} max={STAGES.length} label="Etapas percorridas" />

        <div className="mt-5">
          <Track
            stages={STAGES}
            current={current}
            maxReached={maxReached}
            failureAt={failureAt}
            onSelect={goTo}
            variant="horizontal"
          />
          <Track
            stages={STAGES}
            current={current}
            maxReached={maxReached}
            failureAt={failureAt}
            onSelect={goTo}
            variant="vertical"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-slate-100 pt-3 text-[10px] font-semibold text-slate-500">
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-500" aria-hidden="true" /> etapa visitada
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-brand-500 bg-white" aria-hidden="true" /> etapa
            atual
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full border border-dashed border-slate-400 bg-slate-100" aria-hidden="true" />{' '}
            ainda não visitada
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500" aria-hidden="true" /> falha simulada
          </span>
        </div>
      </Card>

      <div className="mt-4">
        <StageCard
          stages={STAGES}
          stage={stage}
          index={current}
          failureAt={failureAt}
          onFailureChange={changeFailure}
          onPrev={prev}
          onNext={next}
          onClearFailure={() => setFailureAt(null)}
          onGoQuiz={goQuiz}
        />
      </div>

      <div ref={quizRef} className="mt-4 scroll-mt-24">
        <Card>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <SectionTitle
              icon={<CircleHelp size={18} />}
              title="Diagnóstico: onde está o problema?"
              hint="Três situações reais para você identificar a etapa que falhou."
            />
            <div className="flex flex-wrap gap-2">
              <StatBox label="Acertos" value={`${correctCount}/3`} tone={correctCount === 3 ? 'good' : 'default'} />
              <StatBox label="Quiz" value={`${correctCount * QUIZ_POINTS}/${QUIZ.length * QUIZ_POINTS}`} />
            </div>
          </div>

          {!unlocked ? (
            <div className="mt-2 grid place-items-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-center">
              <Lightbulb size={24} className="text-slate-400" aria-hidden="true" />
              <p className="mt-2 text-sm font-extrabold text-slate-700">Complete a rota até o Navegador</p>
              <p className="mt-1 max-w-md text-xs text-slate-500">
                As três perguntas de diagnóstico são liberadas quando você percorre as sete etapas (sem precisar
                resolver as falhas). Você já visitou {maxReached + 1} de 7.
              </p>
              <div className="mt-3 w-full max-w-xs">
                <Progress value={maxReached + 1} max={STAGES.length} label="Progresso da rota" />
              </div>
            </div>
          ) : (
            <>
              <div className="mt-2 space-y-3">
                {QUIZ.map((question, questionIndex) => {
                  const chosen = answers[questionIndex]
                  const answered = chosen !== null
                  return (
                    <div key={question.id} className="rounded-xl border border-slate-200 bg-white p-3">
                      <p className="text-[10px] font-black uppercase tracking-[0.14em] text-brand-600">
                        {question.contexto}
                      </p>
                      <p className="mt-1 text-sm font-extrabold leading-snug text-slate-800">
                        {questionIndex + 1}. {question.pergunta}
                      </p>
                      <div
                        className="mt-2 grid gap-1.5"
                        role="group"
                        aria-label={`Opções da pergunta ${questionIndex + 1}`}
                      >
                        {question.opcoes.map((option, optionIndex) => {
                          const isCorrect = optionIndex === question.correta
                          const isChosen = chosen === optionIndex
                          const style = !answered
                            ? 'border-slate-200 bg-white hover:border-brand-300 hover:bg-brand-50'
                            : isCorrect
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                              : isChosen
                                ? 'border-rose-300 bg-rose-50 text-rose-900'
                                : 'border-slate-200 bg-white opacity-60'
                          return (
                            <button
                              key={optionIndex}
                              type="button"
                              onClick={() => answerQuestion(questionIndex, optionIndex)}
                              disabled={answered}
                              aria-pressed={isChosen}
                              className={`flex items-start gap-2 rounded-lg border px-2.5 py-2 text-left text-xs font-semibold transition disabled:cursor-default ${style}`}
                            >
                              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-current text-[10px] font-black">
                                {String.fromCharCode(65 + optionIndex)}
                              </span>
                              <span className="flex-1">{option}</span>
                              {answered && isCorrect ? (
                                <CheckCircle2 size={16} className="shrink-0 text-emerald-600" aria-hidden="true" />
                              ) : null}
                              {answered && isChosen && !isCorrect ? (
                                <XCircle size={16} className="shrink-0 text-rose-500" aria-hidden="true" />
                              ) : null}
                            </button>
                          )
                        })}
                      </div>
                      {answered ? (
                        <div className="mt-2">
                          <Feedback
                            status={chosen === question.correta ? 'correct' : 'wrong'}
                            title={
                              chosen === question.correta
                                ? `Correto! +${QUIZ_POINTS} pontos`
                                : 'Ainda não é essa — veja o porquê'
                            }
                          >
                            {question.explicacao}
                          </Feedback>
                        </div>
                      ) : null}
                    </div>
                  )
                })}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="w-full max-w-xs">
                  <Progress value={answeredCount} max={QUIZ.length} label="Perguntas respondidas" />
                </div>
                {answeredCount === QUIZ.length ? (
                  <Feedback
                    status={correctCount === QUIZ.length ? 'correct' : 'info'}
                    title={`Você acertou ${correctCount} de ${QUIZ.length} (+${correctCount * QUIZ_POINTS} pontos)`}
                  >
                    {correctCount === QUIZ.length
                      ? 'Excelente diagnóstico! Para investigar de verdade, use ping, nslookup e a aba Rede do navegador antes de trocar equipamentos.'
                      : 'Releia as explicações de cada pergunta e volte às etapas da rota para comparar os sintomas. Depois use “Reiniciar desafio” para tentar novamente.'}
                  </Feedback>
                ) : (
                  <p className="text-[11px] font-semibold text-slate-500">
                    Responda as três perguntas para fechar o diagnóstico.
                  </p>
                )}
              </div>
            </>
          )}
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <SectionTitle
            icon={<Sparkles size={18} />}
            title="Glossário rápido"
            hint="Os termos que aparecem no caminho da mensagem."
          />
          <dl className="grid gap-2 sm:grid-cols-2">
            {GLOSSARY.map((item) => (
              <div key={item.termo} className="rounded-xl border border-slate-200 bg-slate-50 p-2">
                <dt className="text-[11px] font-black text-slate-800">{item.termo}</dt>
                <dd className="text-[11px] leading-snug text-slate-600">{item.definicao}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card>
          <SectionTitle
            icon={<Trophy size={18} />}
            title="Ferramentas do técnico"
            hint="Como confirmar em qual etapa está o problema."
          />
          <ul className="space-y-2">
            {TOOLS.map((tool) => (
              <li key={tool.nome} className="flex items-start gap-2 rounded-xl border border-slate-200 p-2">
                <span className="kbd shrink-0">{tool.nome}</span>
                <span className="text-[11px] leading-snug text-slate-600">{tool.uso}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 rounded-xl bg-brand-50 p-2.5 text-[11px] leading-snug text-brand-900">
            <strong>Regra de ouro:</strong> um site falhando aponta para DNS ou servidor; todos falhando apontam para a
            conexão (Wi-Fi, roteador ou provedor).
          </div>
        </Card>
      </div>
    </Layout>
  )
}
