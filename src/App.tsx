import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Mail,
  MessageCircle,
  MessageSquare,
  RotateCcw,
  Users,
} from 'lucide-react';
import {
  createQuizSessionQuestions,
  evaluateQuiz,
  GROUP_SPOTS_LEFT,
  GROUP_START_DATE,
  INTERMEDIATE_OFFER_ITEMS,
} from './data/placementTest';

type Screen = 'start' | 'quiz' | 'result';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const FULL_LOGO_SRC = '/assets/aistudio/Log_tipo_Clube_da_Flu_ncia_10d2e1a5.png';
const MARK_LOGO_SRC = '/assets/aistudio/Log_tipo_Minimalista_C_e_F_8a783da9.png';

export default function App() {
  const [screen, setScreen] = useState<Screen>('start');
  const [questions, setQuestions] = useState(() => createQuizSessionQuestions());
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [questionError, setQuestionError] = useState<string | null>(null);

  const autoAdvanceRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (autoAdvanceRef.current !== null) {
        window.clearTimeout(autoAdvanceRef.current);
      }
    };
  }, []);

  const clearAutoAdvance = () => {
    if (autoAdvanceRef.current !== null) {
      window.clearTimeout(autoAdvanceRef.current);
      autoAdvanceRef.current = null;
    }
  };

  const evaluation = useMemo(
    () => evaluateQuiz(questions, answers),
    [questions, answers]
  );

  const handleStartTest = () => {
    clearAutoAdvance();
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentQuestion = questions[currentQuestionIdx];
  const selectedOption = answers[currentQuestion.id] ?? null;

  const advanceFromQuestion = (questionIndex: number) => {
    if (questionIndex < questions.length - 1) {
      setCurrentQuestionIdx(questionIndex + 1);
    } else {
      setScreen('result');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (optionText: string) => {
    clearAutoAdvance();
    const activeIdx = currentQuestionIdx;
    const activeQuestionId = currentQuestion.id;

    setAnswers((prev) => ({ ...prev, [activeQuestionId]: optionText }));
    setQuestionError(null);

    autoAdvanceRef.current = window.setTimeout(() => {
      autoAdvanceRef.current = null;
      advanceFromQuestion(activeIdx);
    }, 260);
  };

  const handleNextQuestion = () => {
    clearAutoAdvance();
    if (selectedOption === null) {
      setQuestionError('Escolhe uma opção para continuar.');
      return;
    }
    setQuestionError(null);
    advanceFromQuestion(currentQuestionIdx);
  };

  const handlePrevQuestion = () => {
    clearAutoAdvance();
    setQuestionError(null);
    if (currentQuestionIdx > 0) {
      setCurrentQuestionIdx((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setScreen('start');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleResetTest = () => {
    clearAutoAdvance();
    setQuestions(createQuizSessionQuestions());
    setCurrentQuestionIdx(0);
    setAnswers({});
    setQuestionError(null);
    setScreen('start');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stepProgressPercent = ((currentQuestionIdx + 1) / questions.length) * 100;
  const scoreRatio = evaluation.score / evaluation.maxScore;
  const ringCircumference = 2 * Math.PI * 36;
  const ringOffset = ringCircumference * (1 - scoreRatio);

  return (
    <div className="min-h-screen bg-white bg-[radial-gradient(ellipse_at_top,_rgba(15,61,62,0.045)_0%,_transparent_60%)] text-slate-900 flex flex-col">
      {/* Compact Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              clearAutoAdvance();
              if (screen !== 'start') setScreen('start');
            }}
            className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B2B] rounded-md cursor-pointer"
          >
            <img
              src={MARK_LOGO_SRC}
              alt="Clube da Fluência"
              referrerPolicy="no-referrer"
              className="w-8 h-8 object-contain mix-blend-multiply shrink-0"
            />
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-[#0F3D3E] whitespace-nowrap shrink-0">
              Clube da Fluência
            </span>
          </button>

          <div className="flex items-center gap-3 shrink-0">
            {screen === 'start' && (
              <button
                type="button"
                onClick={handleStartTest}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-[#0F3D3E] hover:bg-[#0A2B2C] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Começar
              </button>
            )}
            {screen === 'quiz' && (
              <span className="text-xs sm:text-sm font-semibold text-[#0F3D3E] tabular-nums whitespace-nowrap">
                Pergunta {currentQuestionIdx + 1} de {questions.length}
              </span>
            )}
            {screen === 'result' && (
              <span className="text-xs sm:text-sm font-semibold text-[#0F3D3E] whitespace-nowrap">
                Resultado
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-7 sm:py-10 lg:py-12">
        {/* ECRÃ 1: INÍCIO */}
        {screen === 'start' && (
          <section
            aria-labelledby="hero-title"
            className="animate-quiz-enter max-w-4xl mx-auto space-y-10 sm:space-y-12"
          >
            <div className="text-center max-w-2xl mx-auto space-y-5">
              <img
                src={FULL_LOGO_SRC}
                alt="Clube da Fluência — Aprenda Inglês"
                referrerPolicy="no-referrer"
                className="h-16 sm:h-20 w-auto mx-auto object-contain mix-blend-multiply"
              />

              <h1
                id="hero-title"
                className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#0F3D3E] leading-[1.14] text-balance"
              >
                Estudaste inglês mas travas ao falar?
              </h1>

              <div className="space-y-2">
                <p className="font-display text-lg sm:text-xl font-semibold text-[#FF6B2B]">
                  Prática guiada em grupo
                </p>
                <p className="text-sm sm:text-base font-medium text-slate-600">
                  Reuniões <span aria-hidden="true" className="mx-1.5 text-slate-300">|</span> Entrevistas <span aria-hidden="true" className="mx-1.5 text-slate-300">|</span> E-mails <span aria-hidden="true" className="mx-1.5 text-slate-300">|</span> Dia a dia
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleStartTest}
                  className="w-full sm:w-auto min-h-[54px] px-9 py-3.5 rounded-xl bg-[#FF6B2B] hover:bg-[#E85A1C] active:scale-[0.98] text-white font-semibold text-base inline-flex items-center justify-center gap-2.5 shadow-[0_10px_24px_-8px_rgba(255,107,43,0.55)] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D3E]"
                >
                  <span>Começar quiz</span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </button>
              </div>
            </div>

            <div className="space-y-5">
              <div className="text-center">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F3D3E]">
                  O que treinas no clube
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 text-center shadow-[0_8px_24px_-16px_rgba(15,61,62,0.12)] flex flex-col items-center">
                  <div className="w-11 h-11 rounded-xl bg-[#0F3D3E] text-[#FF6B2B] flex items-center justify-center mb-3.5">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#0F3D3E]">
                    Reuniões
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Ganha ritmo e segurança para participar e responder sem travar.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 text-center shadow-[0_8px_24px_-16px_rgba(15,61,62,0.12)] flex flex-col items-center">
                  <div className="w-11 h-11 rounded-xl bg-[#0F3D3E] text-[#FF6B2B] flex items-center justify-center mb-3.5">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#0F3D3E]">
                    Entrevistas
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Prepara respostas claras para apresentares a tua experiência.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 text-center shadow-[0_8px_24px_-16px_rgba(15,61,62,0.12)] flex flex-col items-center">
                  <div className="w-11 h-11 rounded-xl bg-[#0F3D3E] text-[#FF6B2B] flex items-center justify-center mb-3.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#0F3D3E]">
                    E-mails
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Passa para a fala o que já sabes escrever no trabalho.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 text-center shadow-[0_8px_24px_-16px_rgba(15,61,62,0.12)] flex flex-col items-center">
                  <div className="w-11 h-11 rounded-xl bg-[#0F3D3E] text-[#FF6B2B] flex items-center justify-center mb-3.5">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#0F3D3E]">
                    Dia a dia
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Conversas reais em grupo, com tempo para praticar.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ECRÃ 2: 8 PERGUNTAS (UMA DE CADA VEZ) */}
        {screen === 'quiz' && (
          <section aria-labelledby="question-heading" className="max-w-2xl mx-auto">
            <div className="mb-5 text-center space-y-2.5">
              <span className="block text-sm sm:text-base font-bold text-[#0F3D3E] tabular-nums">
                Pergunta {currentQuestionIdx + 1} de {questions.length}
              </span>

              <div
                role="progressbar"
                aria-valuenow={currentQuestionIdx + 1}
                aria-valuemin={1}
                aria-valuemax={questions.length}
                aria-label={`Pergunta ${currentQuestionIdx + 1} de ${questions.length}`}
                className="w-full h-2.5 bg-slate-200/90 rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-[#FF6B2B] rounded-full transition-all duration-300"
                  style={{ width: `${stepProgressPercent}%` }}
                />
              </div>
            </div>

            <div
              key={currentQuestion.id}
              className="animate-quiz-enter rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-8 shadow-[0_12px_36px_-16px_rgba(15,61,62,0.12)]"
            >
              {currentQuestion.englishText ? (
                <>
                  <div className="rounded-2xl bg-[#0F3D3E] text-white px-5 py-6 sm:px-7 sm:py-8 text-center">
                    <p className="font-display text-xl sm:text-2xl font-bold tracking-tight leading-snug text-balance">
                      “{currentQuestion.englishText}”
                    </p>
                  </div>

                  <h1
                    id="question-heading"
                    className="mt-5 text-base sm:text-lg font-semibold text-slate-800 text-center"
                  >
                    {currentQuestion.promptPt}
                  </h1>
                </>
              ) : (
                <div className="rounded-2xl bg-[#0F3D3E] text-white px-5 py-6 sm:px-7 sm:py-8 text-center">
                  <h1
                    id="question-heading"
                    className="font-display text-xl sm:text-2xl font-bold tracking-tight leading-snug text-balance"
                  >
                    {currentQuestion.promptPt}
                  </h1>
                </div>
              )}

              <div className="mt-5 space-y-2.5" role="radiogroup" aria-labelledby="question-heading">
                {currentQuestion.options.map((optionText, idx) => {
                  const isSelected = selectedOption === optionText;
                  return (
                    <button
                      key={optionText}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectOption(optionText)}
                      className={`w-full min-h-[56px] px-4 py-3.5 rounded-xl border text-left transition-all active:scale-[0.98] flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B2B] ${
                        isSelected
                          ? 'border-[#FF6B2B] bg-[#FF6B2B]/12 text-[#0F3D3E] shadow-sm'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/80 text-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`w-8 h-8 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-[#FF6B2B] text-white'
                              : 'bg-slate-100 text-[#0F3D3E]'
                          }`}
                        >
                          {OPTION_LETTERS[idx]}
                        </span>
                        <span className="text-sm sm:text-base font-medium leading-snug">
                          {optionText}
                        </span>
                      </div>

                      {isSelected && (
                        <CheckCircle2 className="w-5 h-5 text-[#FF6B2B] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {questionError && (
                <p role="alert" className="mt-4 text-sm text-center font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  {questionError}
                </p>
              )}

              <div className="mt-6 pt-5 border-t border-slate-200/80 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handlePrevQuestion}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-medium text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                  <span>Anterior</span>
                </button>

                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#0F3D3E] hover:bg-[#0A2B2C] active:scale-[0.98] text-white font-semibold text-sm inline-flex items-center gap-2 transition-all cursor-pointer"
                >
                  <span>
                    {currentQuestionIdx < questions.length - 1 ? 'Seguinte' : 'Ver resultado'}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ECRÃ 3: RESULTADO */}
        {screen === 'result' && (
          <section aria-labelledby="result-heading" className="animate-quiz-enter max-w-3xl mx-auto space-y-6">
            {/* Hero Result Banner */}
            <div className="rounded-3xl bg-[#0F3D3E] text-white p-6 sm:p-9 text-center shadow-[0_16px_40px_-16px_rgba(15,61,62,0.35)]">
              {/* Circular Score Gauge */}
              <div className="mb-5 flex justify-center">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <svg className="w-24 h-24 -rotate-90" viewBox="0 0 88 88" aria-hidden="true">
                    <circle
                      cx="44"
                      cy="44"
                      r="36"
                      fill="none"
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth="7"
                    />
                    <circle
                      cx="44"
                      cy="44"
                      r="36"
                      fill="none"
                      stroke="#FF6B2B"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={ringOffset}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-display text-2xl font-bold tabular-nums leading-none">
                      {evaluation.score}/{evaluation.maxScore}
                    </span>
                    <span className="text-[11px] text-white/75 mt-1">acertos</span>
                  </div>
                </div>
              </div>

              <h1 id="result-heading" className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-balance">
                O teu nível orientativo:{' '}
                <span className="text-[#FF6B2B]">{evaluation.level}</span>
              </h1>

              <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl mx-auto mt-3">
                Acertaste {evaluation.score} de {evaluation.maxScore}. Este quiz mede leitura e gramática, não a fala. Por isso confirmamos o teu nível no WhatsApp, com um áudio curto.
              </p>
            </div>

            {/* Frase personalizada conforme P2 (só Intermédio) */}
            {evaluation.level === 'Intermédio' && evaluation.p2Feedback && (
              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 text-center shadow-[0_8px_24px_-16px_rgba(15,61,62,0.1)]">
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl mx-auto">
                  {evaluation.p2Feedback}
                </p>
              </div>
            )}

            {/* Cartão específico de nível */}
            {evaluation.level === 'Intermédio' ? (
              <div className="rounded-3xl border border-slate-200/90 bg-slate-50/70 p-6 sm:p-8 text-center space-y-5">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F3D3E] text-balance">
                  Clube da Fluência: prática guiada em grupo
                </h2>

                <ul className="max-w-lg mx-auto rounded-2xl bg-white border border-slate-200 p-5 space-y-3 text-left text-sm sm:text-base text-slate-700">
                  {INTERMEDIATE_OFFER_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#FF6B2B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                  {GROUP_START_DATE.trim() && (
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#FF6B2B] shrink-0 mt-0.5" />
                      <span>Início: {GROUP_START_DATE.trim()}</span>
                    </li>
                  )}
                  {GROUP_SPOTS_LEFT.trim() && (
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#FF6B2B] shrink-0 mt-0.5" />
                      <span>Vagas: {GROUP_SPOTS_LEFT.trim()}</span>
                    </li>
                  )}
                </ul>

                <div className="max-w-md mx-auto pt-1">
                  <a
                    href={evaluation.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[54px] px-6 py-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] active:scale-[0.98] text-white font-semibold text-base inline-flex items-center justify-center gap-2.5 shadow-[0_10px_24px_-8px_rgba(21,128,61,0.45)] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D3E]"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>Quero uma vaga</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-slate-200/90 bg-slate-50/70 p-6 sm:p-8 text-center space-y-5">
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-xl mx-auto">
                  Ainda estamos a preparar um grupo para quem está a começar. Entra na lista de espera e, enquanto isso, recebes dicas e materiais grátis para ir praticando.
                </p>

                <div className="max-w-md mx-auto pt-1">
                  <a
                    href={evaluation.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[54px] px-6 py-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] active:scale-[0.98] text-white font-semibold text-base inline-flex items-center justify-center gap-2.5 shadow-[0_10px_24px_-8px_rgba(21,128,61,0.45)] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D3E]"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>Entrar na lista de espera</span>
                  </a>
                </div>
              </div>
            )}

            {/* Rodapé do resultado */}
            <div className="text-center space-y-3 pt-2">
              <p className="text-xs sm:text-sm text-slate-600">
                As tuas respostas não ficam guardadas. Só seguem para nós se carregares no botão.
              </p>

              <button
                type="button"
                onClick={handleResetTest}
                className="min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold text-[#0F3D3E] hover:text-[#FF6B2B] underline underline-offset-4 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Refazer o quiz</span>
              </button>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200/80 py-4 px-4 sm:px-6 text-center text-xs text-slate-500">
        Clube da Fluência
      </footer>
    </div>
  );
}
