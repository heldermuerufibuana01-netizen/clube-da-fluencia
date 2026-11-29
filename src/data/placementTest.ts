export const CLUB_WHATSAPP_NUMBER = '258862581019';

// Limite de pontuação (P3 a P8, máximo 6):
// 0 a (INTERMEDIATE_MIN_SCORE - 1) => "Iniciante"
// INTERMEDIATE_MIN_SCORE a 6       => "Intermédio"
export const INTERMEDIATE_MIN_SCORE = 3;

// Linhas opcionais para o cartão Intermédio (só aparecem se estiverem preenchidas)
export const GROUP_START_DATE = '';
export const GROUP_SPOTS_LEFT = '';

export type QuizLevel = 'Iniciante' | 'Intermédio';

export interface BaseQuestion {
  id: number;
  kind: 'profile' | 'level';
  englishText?: string;
  promptPt: string;
  options: string[];
  correctOption?: string;
}

export interface SessionQuestion {
  id: number;
  kind: 'profile' | 'level';
  englishText?: string;
  promptPt: string;
  options: string[];
  correctOption?: string;
}

export interface QuizEvaluation {
  score: number;
  maxScore: number;
  level: QuizLevel;
  p1Answer: string;
  p2Answer: string;
  p2Feedback: string;
  whatsappHref: string;
}

const BASE_QUESTIONS: BaseQuestion[] = [
  {
    id: 1,
    kind: 'profile',
    promptPt: 'Para que queres melhorar o teu inglês?',
    options: [
      'Entrevistas e emprego',
      'Reuniões e trabalho do dia a dia',
      'Dia a dia e viagens',
      'Estudos',
    ],
  },
  {
    id: 2,
    kind: 'profile',
    promptPt: 'O que mais te custa hoje?',
    options: [
      'Travo quando tenho de falar',
      'Percebo pouco quando falam',
      'Faltam-me palavras',
      'Escrever e-mails e mensagens',
    ],
  },
  {
    id: 3,
    kind: 'level',
    promptPt: 'Completa a frase:',
    englishText: 'She ___ in a bank.',
    options: ['works', 'work', 'working'],
    correctOption: 'works',
  },
  {
    id: 4,
    kind: 'level',
    promptPt: 'O que quer dizer esta frase?',
    englishText: "I'll get back to you by Friday.",
    options: [
      'Respondo-te até sexta-feira.',
      'Vou ter contigo na sexta-feira.',
      'Volto do trabalho na sexta-feira.',
    ],
    correctOption: 'Respondo-te até sexta-feira.',
  },
  {
    id: 5,
    kind: 'level',
    promptPt: 'Completa a frase:',
    englishText: 'Yesterday I ___ a meeting with my boss.',
    options: ['had', 'have', 'will have'],
    correctOption: 'had',
  },
  {
    id: 6,
    kind: 'level',
    englishText:
      'Hi Ana, the meeting has been moved to Thursday at 10:00. Please confirm if you can attend.',
    promptPt: 'O que deve a Ana fazer?',
    options: [
      'Dizer se pode ir na quinta-feira às 10:00.',
      'Cancelar a reunião.',
      'Ir à reunião sem avisar.',
    ],
    correctOption: 'Dizer se pode ir na quinta-feira às 10:00.',
  },
  {
    id: 7,
    kind: 'level',
    promptPt: 'O teu chefe faz uma pergunta e não ouviste bem. O que dizes?',
    options: [
      'Sorry, could you repeat that, please?',
      'What? Say again.',
      "I don't know, thanks.",
    ],
    correctOption: 'Sorry, could you repeat that, please?',
  },
  {
    id: 8,
    kind: 'level',
    promptPt: 'Completa a frase:',
    englishText: 'I ___ here since 2022.',
    options: ['have worked', 'work', 'worked'],
    correctOption: 'have worked',
  },
];

const P2_FEEDBACK: Record<string, string> = {
  'Travo quando tenho de falar':
    'Dizes que travas quando tens de falar. É isso que o clube treina: falar em grupo, com tempo para preparar e sem ninguém a pôr-te em evidência.',
  'Percebo pouco quando falam':
    'Dizes que percebes pouco quando falam. Nas sessões ouves e respondes em situações reais, num ritmo que o grupo consegue acompanhar.',
  'Faltam-me palavras':
    'Dizes que te faltam palavras. No clube treinas, a falar, as frases que mais se usam no trabalho, em vez de só decorares listas.',
  'Escrever e-mails e mensagens':
    'Dizes que o difícil é escrever e-mails e mensagens. O clube também trata disso, e o foco é saberes dizer o que escreves.',
};

export const INTERMEDIATE_OFFER_ITEMS: string[] = [
  'Pessoas com um nível parecido ao teu',
  '2 sessões por semana: uma situação de trabalho e uma conversa livre',
  'Tarefa de áudio entre sessões, com feedback',
  'Preço: 1 000 MT por mês (4 semanas, 8 sessões)',
  'Pagamento por M-Pesa, e-Mola ou mKesh',
];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createQuizSessionQuestions(): SessionQuestion[] {
  return BASE_QUESTIONS.map((q) => {
    if (q.kind === 'profile') {
      return {
        id: q.id,
        kind: q.kind,
        englishText: q.englishText,
        promptPt: q.promptPt,
        options: [...q.options],
      };
    }

    return {
      id: q.id,
      kind: q.kind,
      englishText: q.englishText,
      promptPt: q.promptPt,
      options: [...shuffleArray(q.options), 'Não sei'],
      correctOption: q.correctOption,
    };
  });
}

export function evaluateQuiz(
  questions: SessionQuestion[],
  answers: Record<number, string>
): QuizEvaluation {
  const levelQuestions = questions.filter((q) => q.kind === 'level');
  const maxScore = levelQuestions.length;

  let score = 0;
  for (const q of levelQuestions) {
    const selected = answers[q.id];
    if (selected && selected !== 'Não sei' && selected === q.correctOption) {
      score += 1;
    }
  }

  const level: QuizLevel = score >= INTERMEDIATE_MIN_SCORE ? 'Intermédio' : 'Iniciante';
  const p1Answer = answers[1] ?? '';
  const p2Answer = answers[2] ?? '';
  const p2Feedback = P2_FEEDBACK[p2Answer] ?? '';

  const message =
    level === 'Intermédio'
      ? `Olá! Fiz o quiz do Clube da Fluência. Nível orientativo: Intermédio. Objetivo: ${p1Answer}. Dificuldade: ${p2Answer}. Quero saber do grupo.`
      : `Olá! Fiz o quiz do Clube da Fluência. Nível orientativo: Iniciante. Objetivo: ${p1Answer}. Dificuldade: ${p2Answer}. Quero entrar na lista de espera.`;

  const whatsappHref = `https://wa.me/${CLUB_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return {
    score,
    maxScore,
    level,
    p1Answer,
    p2Answer,
    p2Feedback,
    whatsappHref,
  };
}
