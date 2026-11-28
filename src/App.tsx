import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  MessageCircle,
  Mic,
  RotateCcw,
  Sparkles,
  Target,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import {
  buildWhatsAppLink,
  evaluateTest,
  LEARNING_REASONS,
  TEST_QUESTIONS,
  UserProfile,
  WORK_AREAS,
} from './data/placementTest';

type Screen = 1 | 2 | 3 | 4 | 5;

const INITIAL_PROFILE: UserProfile = {
  name: '',
  area: '',
  customArea: '',
  reason: '',
};

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const FULL_LOGO_SRC = '/assets/aistudio/Log_tipo_Clube_da_Flu_ncia_10d2e1a5.png';
const MARK_LOGO_SRC = '/assets/aistudio/Log_tipo_Minimalista_C_e_F_8a783da9.png';

export default function App() {
  const [screen, setScreen] = useState<Screen>(1);
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [profileError, setProfileError] = useState<string | null>(null);

  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [questionError, setQuestionError] = useState<string | null>(null);

  const [whatsapp, setWhatsapp] = useState('');
  const [step4Error, setStep4Error] = useState<string | null>(null);

  const [showReview, setShowReview] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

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

  const evaluation = useMemo(() => evaluateTest(answers), [answers]);

  const whatsappHref = useMemo(
    () =>
      buildWhatsAppLink({
        profile,
        evaluation,
        whatsappNumber: whatsapp,
      }),
    [profile, evaluation, whatsapp]
  );

  const plainWhatsAppText = useMemo(() => {
    const queryIndex = whatsappHref.indexOf('?text=');
    if (queryIndex === -1) return '';
    return decodeURIComponent(whatsappHref.slice(queryIndex + 6));
  }, [whatsappHref]);

  const handleStartTest = () => {
    clearAutoAdvance();
    setScreen(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile.name.trim()) {
      setProfileError('Escreve o teu nome para avançar.');
      return;
    }
    if (!profile.area) {
      setProfileError('Selecciona a tua área de trabalho.');
      return;
    }
    if (profile.area === 'Outra área' && !profile.customArea.trim()) {
      setProfileError('Indica a tua área profissional.');
      return;
    }
    if (!profile.reason) {
      setProfileError('Escolhe o teu principal objectivo.');
      return;
    }
    setProfileError(null);
    setScreen(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentQuestion = TEST_QUESTIONS[currentQuestionIdx];
  const selectedOption = answers[currentQuestion.id] ?? null;

  const advanceFromQuestion = (questionIndex: number) => {
    if (questionIndex < TEST_QUESTIONS.length - 1) {
      setCurrentQuestionIdx(questionIndex + 1);
    } else {
      setScreen(4);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (optionIdx: number) => {
    clearAutoAdvance();
    const activeIdx = currentQuestionIdx;
    const activeQuestionId = currentQuestion.id;

    setAnswers((prev) => ({ ...prev, [activeQuestionId]: optionIdx }));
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
      setScreen(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmitStep4 = (e: React.FormEvent) => {
    e.preventDefault();
    const digitsOnly = whatsapp.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      setStep4Error('Insere um número de WhatsApp válido (mínimo 9 dígitos).');
      return;
    }
    setStep4Error(null);
    setScreen(5);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetTest = () => {
    clearAutoAdvance();
    setProfile(INITIAL_PROFILE);
    setProfileError(null);
    setCurrentQuestionIdx(0);
    setAnswers({});
    setQuestionError(null);
    setWhatsapp('');
    setStep4Error(null);
    setShowReview(false);
    setCopiedMessage(false);
    setScreen(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(plainWhatsAppText);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted frames
    }
  };

  const stepProgressPercent = ((currentQuestionIdx + 1) / TEST_QUESTIONS.length) * 100;
  const scoreRatio = evaluation.score / evaluation.totalQuestions;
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
              if (screen !== 1) setScreen(1);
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
            {screen === 1 ? (
              <button
                type="button"
                onClick={handleStartTest}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-[#0F3D3E] hover:bg-[#0A2B2C] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Começar
              </button>
            ) : (
              <div className="flex items-center gap-2.5">
                <div className="hidden sm:flex items-center gap-1" aria-hidden="true">
                  {([1, 2, 3, 4, 5] as Screen[]).map((step) => (
                    <span
                      key={step}
                      className={`h-1.5 rounded-full transition-all ${
                        step === screen
                          ? 'w-5 bg-[#FF6B2B]'
                          : step < screen
                          ? 'w-2.5 bg-[#0F3D3E]'
                          : 'w-2.5 bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#0F3D3E] tabular-nums whitespace-nowrap">
                  Etapa {screen} de 5
                </span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-7 sm:py-10 lg:py-12">
        {/* ECRÃ 1: INÍCIO CENTRADO COM BENEFÍCIOS */}
        {screen === 1 && (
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
                Descobre o teu nível de inglês para o trabalho
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto">
                Avalia o teu inglês em situações reais de escritório e recebe a recomendação certa para evoluir com confiança.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleStartTest}
                  className="w-full sm:w-auto min-h-[54px] px-9 py-3.5 rounded-xl bg-[#FF6B2B] hover:bg-[#E85A1C] active:scale-[0.98] text-white font-semibold text-base inline-flex items-center justify-center gap-2.5 shadow-[0_10px_24px_-8px_rgba(255,107,43,0.55)] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D3E]"
                >
                  <span>Começar teste</span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </button>
              </div>
            </div>

            <div className="space-y-5">
              <div className="text-center">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F3D3E]">
                  Benefícios do teste
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 text-center shadow-[0_8px_24px_-16px_rgba(15,61,62,0.12)] flex flex-col items-center">
                  <div className="w-11 h-11 rounded-xl bg-[#0F3D3E] text-[#FF6B2B] flex items-center justify-center mb-3.5">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#0F3D3E]">
                    Inglês de escritório
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Expressões reais de reuniões, e-mails e trabalho diário.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 text-center shadow-[0_8px_24px_-16px_rgba(15,61,62,0.12)] flex flex-col items-center">
                  <div className="w-11 h-11 rounded-xl bg-[#0F3D3E] text-[#FF6B2B] flex items-center justify-center mb-3.5">
                    <Mic className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#0F3D3E]">
                    Avaliação da fala
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Confirmação oral com o professor directamente no WhatsApp.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 text-center shadow-[0_8px_24px_-16px_rgba(15,61,62,0.12)] flex flex-col items-center">
                  <div className="w-11 h-11 rounded-xl bg-[#0F3D3E] text-[#FF6B2B] flex items-center justify-center mb-3.5">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#0F3D3E]">
                    Diagnóstico claro
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Pontos fortes e o que deves melhorar primeiro.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 text-center shadow-[0_8px_24px_-16px_rgba(15,61,62,0.12)] flex flex-col items-center">
                  <div className="w-11 h-11 rounded-xl bg-[#0F3D3E] text-[#FF6B2B] flex items-center justify-center mb-3.5">
                    <CalendarClock className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#0F3D3E]">
                    Turma indicada
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Recomendação imediata do horário e valor do curso.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ECRÃ 2: SOBRE TI (3 PERGUNTAS QUE NÃO CONTAM) */}
        {screen === 2 && (
          <section aria-labelledby="about-title" className="animate-quiz-enter max-w-2xl mx-auto">
            <div className="flex justify-center sm:justify-start mb-3">
              <button
                type="button"
                onClick={() => setScreen(1)}
                className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0F3D3E] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Voltar</span>
              </button>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-8 shadow-[0_12px_36px_-16px_rgba(15,61,62,0.12)]">
              <div className="pb-5 border-b border-slate-200/80 text-center">
                <h1 id="about-title" className="font-display text-2xl sm:text-3xl font-bold text-[#0F3D3E]">
                  Sobre ti
                </h1>
                <p className="text-sm text-slate-600 mt-1.5">
                  Estas 3 perguntas não contam para a tua pontuação.
                </p>
              </div>

              <form onSubmit={handleSubmitProfile} className="mt-6 space-y-6" noValidate>
                <div>
                  <label
                    htmlFor="user-name"
                    className="block text-sm font-semibold text-[#0F3D3E] mb-2 text-center"
                  >
                    1. O teu nome
                  </label>
                  <input
                    id="user-name"
                    type="text"
                    value={profile.name}
                    onChange={(e) => {
                      setProfile((prev) => ({ ...prev, name: e.target.value }));
                      setProfileError(null);
                    }}
                    placeholder="Ex.: António Macuácua"
                    autoComplete="name"
                    className="w-full min-h-[50px] px-4 py-3 rounded-xl border border-slate-300 bg-white text-center text-slate-900 placeholder:text-slate-400 focus:border-[#0F3D3E] focus:ring-2 focus:ring-[#0F3D3E]/15 focus:outline-none text-base"
                  />
                </div>

                <div>
                  <p className="block text-sm font-semibold text-[#0F3D3E] mb-2.5 text-center">
                    2. Área de trabalho
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {WORK_AREAS.map((area) => {
                      const active = profile.area === area;
                      return (
                        <button
                          key={area}
                          type="button"
                          onClick={() => {
                            setProfile((prev) => ({ ...prev, area }));
                            setProfileError(null);
                          }}
                          className={`min-h-[48px] px-4 py-3 rounded-xl border text-center text-sm font-medium transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer ${
                            active
                              ? 'border-[#0F3D3E] bg-[#0F3D3E] text-white shadow-sm'
                              : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-300 hover:bg-slate-100/70'
                          }`}
                        >
                          <span>{area}</span>
                          {active && <Check className="w-4 h-4 text-[#FF6B2B] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {profile.area === 'Outra área' && (
                    <div className="mt-2.5">
                      <input
                        type="text"
                        value={profile.customArea}
                        onChange={(e) => {
                          setProfile((prev) => ({ ...prev, customArea: e.target.value }));
                          setProfileError(null);
                        }}
                        placeholder="Escreve a tua área"
                        className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-slate-300 bg-white text-center text-slate-900 placeholder:text-slate-400 focus:border-[#0F3D3E] focus:ring-2 focus:ring-[#0F3D3E]/15 focus:outline-none text-base"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <p className="block text-sm font-semibold text-[#0F3D3E] mb-2.5 text-center">
                    3. Principal motivo para aprender inglês
                  </p>
                  <div className="space-y-2.5">
                    {LEARNING_REASONS.map((reason) => {
                      const active = profile.reason === reason;
                      return (
                        <button
                          key={reason}
                          type="button"
                          onClick={() => {
                            setProfile((prev) => ({ ...prev, reason }));
                            setProfileError(null);
                          }}
                          className={`w-full min-h-[48px] px-4 py-3 rounded-xl border text-center text-sm font-medium transition-all active:scale-[0.98] flex items-center justify-center gap-2.5 cursor-pointer ${
                            active
                              ? 'border-[#0F3D3E] bg-[#0F3D3E] text-white shadow-sm'
                              : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-300 hover:bg-slate-100/70'
                          }`}
                        >
                          <span>{reason}</span>
                          {active && <Check className="w-4 h-4 text-[#FF6B2B] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {profileError && (
                  <p role="alert" className="text-sm text-center font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                    {profileError}
                  </p>
                )}

                <div className="pt-1 flex justify-center">
                  <button
                    type="submit"
                    className="w-full sm:w-auto min-w-[220px] min-h-[52px] px-8 py-3.5 rounded-xl bg-[#FF6B2B] hover:bg-[#E85A1C] active:scale-[0.98] text-white font-semibold text-base flex items-center justify-center gap-2 shadow-[0_10px_24px_-8px_rgba(255,107,43,0.45)] transition-all cursor-pointer"
                  >
                    <span>Continuar</span>
                    <ArrowRight className="w-5 h-5 shrink-0" />
                  </button>
                </div>
              </form>
            </div>
          </section>
        )}

        {/* ECRÃ 3: 8 PERGUNTAS INTERATIVAS (UMA DE CADA VEZ) */}
        {screen === 3 && (
          <section aria-labelledby="question-heading" className="max-w-2xl mx-auto">
            <div className="mb-5 text-center space-y-2.5">
              <span className="block text-sm sm:text-base font-bold text-[#0F3D3E] tabular-nums">
                Pergunta {currentQuestionIdx + 1} de {TEST_QUESTIONS.length}
              </span>

              <div
                role="progressbar"
                aria-valuenow={currentQuestionIdx + 1}
                aria-valuemin={1}
                aria-valuemax={TEST_QUESTIONS.length}
                aria-label={`Pergunta ${currentQuestionIdx + 1} de ${TEST_QUESTIONS.length}`}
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
              <div className="rounded-2xl bg-[#0F3D3E] text-white px-5 py-6 sm:px-7 sm:py-8 text-center">
                <h1
                  id="question-heading"
                  className="font-display text-xl sm:text-2xl lg:text-[26px] font-bold tracking-tight leading-snug text-balance"
                >
                  “{currentQuestion.englishPhrase}”
                </h1>
              </div>

              <p className="mt-5 text-sm sm:text-base font-semibold text-slate-800 text-center">
                {currentQuestion.promptPt}
              </p>

              <div className="mt-4 space-y-2.5" role="radiogroup" aria-labelledby="question-heading">
                {currentQuestion.options.map((optionText, idx) => {
                  const isSelected = selectedOption === idx;
                  return (
                    <button
                      key={optionText}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectOption(idx)}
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
                    {currentQuestionIdx < TEST_QUESTIONS.length - 1 ? 'Seguinte' : 'Avançar'}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ECRÃ 4: PREPARAÇÃO DO ÁUDIO DE 30s + CAMPO DE WHATSAPP */}
        {screen === 4 && (
          <section aria-labelledby="audio-step-title" className="animate-quiz-enter max-w-2xl mx-auto">
            <div className="flex justify-center sm:justify-start mb-3">
              <button
                type="button"
                onClick={() => {
                  setCurrentQuestionIdx(TEST_QUESTIONS.length - 1);
                  setScreen(3);
                }}
                className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0F3D3E] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Voltar</span>
              </button>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-8 shadow-[0_12px_36px_-16px_rgba(15,61,62,0.12)]">
              <div className="pb-5 border-b border-slate-200/80 text-center">
                <h1 id="audio-step-title" className="font-display text-2xl sm:text-3xl font-bold text-[#0F3D3E]">
                  Último passo: o teu WhatsApp
                </h1>
                <p className="text-sm text-slate-600 mt-1.5">
                  Vais ver o resultado preliminar e confirmar o teu nível com um áudio curto no WhatsApp.
                </p>
              </div>

              <form onSubmit={handleSubmitStep4} className="mt-6 space-y-6" noValidate>
                {/* Tópicos para o áudio de 30s no WhatsApp */}
                <div className="rounded-2xl bg-[#0F3D3E] text-white p-5 sm:p-6 text-center space-y-3.5">
                  <div className="w-11 h-11 rounded-xl bg-white/10 text-[#FF6B2B] flex items-center justify-center mx-auto">
                    <Mic className="w-5 h-5" />
                  </div>
                  <h2 className="font-display text-lg font-bold">
                    Sobre o que falar no áudio (30s)
                  </h2>
                  <ul className="space-y-2 text-xs sm:text-sm text-white/90 max-w-md mx-auto">
                    <li>1. Quem és e o que fazes no teu trabalho</li>
                    <li>2. O que mais precisas de fazer em inglês</li>
                    <li>3. O que queres melhorar nas próximas semanas</li>
                  </ul>
                  <p className="text-xs sm:text-sm font-medium text-white/95 max-w-md mx-auto pt-2 border-t border-white/15">
                    Fala em inglês — mas se não conseguires, deves gravar em português.
                  </p>
                </div>

                {/* Campo de WhatsApp */}
                <div className="max-w-md mx-auto">
                  <label
                    htmlFor="whatsapp-input"
                    className="block text-sm font-semibold text-[#0F3D3E] mb-2 text-center"
                  >
                    O teu número de WhatsApp
                  </label>
                  <div className="flex items-stretch rounded-xl border border-slate-300 bg-white overflow-hidden focus-within:border-[#0F3D3E] focus-within:ring-2 focus-within:ring-[#0F3D3E]/15">
                    <span className="px-4 bg-slate-100 border-r border-slate-200 text-sm font-semibold text-[#0F3D3E] flex items-center select-none tabular-nums">
                      +258
                    </span>
                    <input
                      id="whatsapp-input"
                      type="tel"
                      inputMode="tel"
                      value={whatsapp}
                      onChange={(e) => {
                        setWhatsapp(e.target.value);
                        setStep4Error(null);
                      }}
                      placeholder="Ex.: 84 123 4567"
                      autoComplete="tel"
                      className="flex-1 min-h-[50px] px-4 py-3 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none text-base tabular-nums"
                    />
                  </div>
                </div>

                {step4Error && (
                  <p role="alert" className="text-sm text-center font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                    {step4Error}
                  </p>
                )}

                <div className="pt-1 flex justify-center">
                  <button
                    type="submit"
                    className="w-full sm:w-auto min-w-[230px] min-h-[54px] px-8 py-3.5 rounded-xl bg-[#FF6B2B] hover:bg-[#E85A1C] active:scale-[0.98] text-white font-semibold text-base flex items-center justify-center gap-2 shadow-[0_10px_24px_-8px_rgba(255,107,43,0.5)] transition-all cursor-pointer"
                  >
                    <span>Ver resultado preliminar</span>
                    <ArrowRight className="w-5 h-5 shrink-0" />
                  </button>
                </div>
              </form>
            </div>
          </section>
        )}

        {/* ECRÃ 5: RESULTADO PRELIMINAR + CONFIRMAÇÃO FINAL VIA ÁUDIO NO WHATSAPP */}
        {screen === 5 && (
          <section aria-labelledby="result-heading" className="animate-quiz-enter max-w-4xl mx-auto space-y-6">
            {/* Centered Hero Result Banner */}
            <div className="rounded-3xl bg-[#0F3D3E] text-white p-6 sm:p-9 text-center shadow-[0_16px_40px_-16px_rgba(15,61,62,0.35)]">
              <p className="text-xs sm:text-sm text-white/80">
                {profile.name.trim()}
                <span aria-hidden="true" className="mx-2">·</span>
                Resultado preliminar (parte escrita)
              </p>

              {/* Circular Score Gauge */}
              <div className="my-5 flex justify-center">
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
                      {evaluation.score}/{evaluation.totalQuestions}
                    </span>
                    <span className="text-[11px] text-white/75 mt-1">pontos</span>
                  </div>
                </div>
              </div>

              <h1 id="result-heading" className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                Nível preliminar: <span className="text-[#FF6B2B]">{evaluation.tier.level}</span>
              </h1>

              <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl mx-auto mt-2.5">
                {evaluation.tier.summary}
              </p>
            </div>

            {/* Pontos Fortes & A Melhorar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_8px_24px_-16px_rgba(15,61,62,0.1)]">
                <div className="flex items-center justify-center gap-2 text-[#0F3D3E] mb-4 pb-3 border-b border-slate-100">
                  <Award className="w-5 h-5 text-emerald-600 shrink-0" />
                  <h2 className="font-display text-lg font-bold">Pontos fortes</h2>
                </div>
                <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  {evaluation.strengths.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_8px_24px_-16px_rgba(15,61,62,0.1)]">
                <div className="flex items-center justify-center gap-2 text-[#0F3D3E] mb-4 pb-3 border-b border-slate-100">
                  <Target className="w-5 h-5 text-[#FF6B2B] shrink-0" />
                  <h2 className="font-display text-lg font-bold">Pontos a melhorar</h2>
                </div>
                <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  {evaluation.improvements.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-[#FF6B2B] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Turma Indicada & Veredicto Final no WhatsApp */}
            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/70 p-6 sm:p-8 text-center space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#FF6B2B]">Turma indicada</p>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F3D3E]">
                  {evaluation.tier.className}
                </h2>
              </div>

              <div className="max-w-lg mx-auto rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-xs text-slate-500">Horário</p>
                  <p className="font-semibold text-sm text-[#0F3D3E] mt-0.5">{evaluation.tier.schedule}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Duração</p>
                  <p className="font-semibold text-sm text-[#0F3D3E] mt-0.5">{evaluation.tier.duration}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Preço total</p>
                  <p className="font-display text-lg font-bold text-[#FF6B2B] tabular-nums mt-0.5">
                    {evaluation.tier.totalPrice}
                  </p>
                </div>
              </div>

              {/* Passo claro para confirmar o nível com o áudio */}
              <div className="max-w-md mx-auto rounded-2xl bg-white border border-slate-200 p-4 text-center space-y-1.5">
                <p className="text-sm font-bold text-[#0F3D3E]">
                  Confirma o teu nível final com um áudio
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  1. Toca abaixo para enviar este resultado. 2. Grava um áudio de 30s no WhatsApp em inglês — ou em português, se ainda não conseguires — para confirmarmos a tua turma.
                </p>
              </div>

              <div className="max-w-md mx-auto space-y-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[54px] px-6 py-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] active:scale-[0.98] text-white font-semibold text-base inline-flex items-center justify-center gap-2.5 shadow-[0_10px_24px_-8px_rgba(21,128,61,0.45)] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D3E]"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  <span>Enviar e gravar áudio no WhatsApp</span>
                </a>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span>Copiada</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copiar mensagem</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleResetTest}
                    className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl border border-[#0F3D3E] bg-white hover:bg-[#0F3D3E]/5 text-[#0F3D3E] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Refazer teste</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Collapsible Answer Review */}
            <div className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => setShowReview((prev) => !prev)}
                className="w-full min-h-[52px] px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span className="font-display text-base font-bold text-[#0F3D3E]">
                  Rever respostas
                </span>
                {showReview ? (
                  <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
                )}
              </button>

              {showReview && (
                <div className="border-t border-slate-200 divide-y divide-slate-200">
                  {evaluation.breakdown.map((item) => (
                    <div key={item.question.id} className="p-4 sm:px-5 space-y-1">
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-semibold text-[#0F3D3E]">
                          <span className="tabular-nums mr-1.5">{item.question.id}.</span>
                          {item.question.englishPhrase}
                        </p>
                        {item.isCorrect ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                            <CheckCircle2 className="w-4 h-4" />
                            Certa
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0">
                            <XCircle className="w-4 h-4" />
                            Rever
                          </span>
                        )}
                      </div>
                      {!item.isCorrect && item.selectedIndex !== null && (
                        <p className="text-xs text-slate-600">
                          A tua resposta: <span className="line-through">{item.question.options[item.selectedIndex]}</span>
                        </p>
                      )}
                      <p className="text-xs sm:text-sm text-emerald-800 font-medium">
                        Certa: {item.question.options[item.question.correctIndex]}
                      </p>
                    </div>
                  ))}
                </div>
              )}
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
