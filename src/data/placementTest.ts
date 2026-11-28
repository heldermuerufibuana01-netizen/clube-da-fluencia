export type SkillArea = 'reunioes' | 'emails' | 'expressao';

export interface Question {
  id: number;
  englishPhrase: string;
  promptPt: string;
  options: string[];
  correctIndex: number;
  category: SkillArea;
  explanationPt: string;
}

export interface UserProfile {
  name: string;
  area: string;
  customArea: string;
  reason: string;
}

export interface CourseTier {
  level: 'Iniciante' | 'Intermédio';
  scoreRange: string;
  className: string;
  schedule: string;
  duration: string;
  totalPrice: string;
  summary: string;
}

export interface TestEvaluation {
  score: number;
  totalQuestions: number;
  tier: CourseTier;
  strengths: string[];
  improvements: string[];
  breakdown: {
    question: Question;
    selectedIndex: number | null;
    isCorrect: boolean;
  }[];
}

export const WORK_AREAS: string[] = [
  'Administração e Finanças',
  'Tecnologia e Sistemas (TI)',
  'Vendas, Marketing e Atendimento',
  'Recursos Humanos',
  'Engenharia, Logística e Operações',
  'Saúde, Educação ou ONG',
  'Outra área',
];

export const LEARNING_REASONS: string[] = [
  'Participar em reuniões e apresentações em inglês',
  'Escrever e-mails e relatórios profissionais com segurança',
  'Conseguir um novo emprego ou crescer na empresa',
  'Atender clientes e parceiros internacionais',
];

export const TEST_QUESTIONS: Question[] = [
  {
    id: 1,
    englishPhrase: 'Can we move the meeting to Friday?',
    promptPt: 'O que significa esta frase numa conversa de trabalho?',
    options: [
      'Cancelar a reunião desta semana',
      'Mudar para sexta',
      'Confirmar a reunião para hoje à tarde',
      'Enviar a acta da reunião por e-mail',
    ],
    correctIndex: 1,
    category: 'reunioes',
    explanationPt: '«Move the meeting to Friday» significa remarcar ou mudar a reunião para sexta-feira.',
  },
  {
    id: 2,
    englishPhrase: 'I agree with you',
    promptPt: 'Qual é o significado correcto desta expressão?',
    options: [
      'Concordo contigo',
      'Não tenho a certeza disso',
      'Preciso que me ajudes agora',
      'Discordo da tua proposta',
    ],
    correctIndex: 0,
    category: 'expressao',
    explanationPt: '«I agree with you» usa-se para dizer «Concordo contigo» numa discussão ou reunião.',
  },
  {
    id: 3,
    englishPhrase: 'Please find attached',
    promptPt: 'Num e-mail profissional com um relatório, esta expressão significa:',
    options: [
      'Por favor, imprime este documento',
      'O ficheiro não abriu correctamente',
      'Encontra o relatório em anexo',
      'Envia o documento até ao fim do dia',
    ],
    correctIndex: 2,
    category: 'emails',
    explanationPt: '«Please find attached» é a fórmula padrão em e-mails para indicar que o ficheiro ou relatório segue em anexo.',
  },
  {
    id: 4,
    englishPhrase: "Let's touch base",
    promptPt: 'Quando um colega diz «Let\'s touch base», o que quer dizer?',
    options: [
      'Encerrar o projecto esta semana',
      'Falar de novo / ponto de situação',
      'Marcar uma viagem de serviço',
      'Mudar as metas da equipa',
    ],
    correctIndex: 1,
    category: 'expressao',
    explanationPt: '«Let\'s touch base» é muito comum no trabalho para combinar voltar a falar e fazer um ponto de situação.',
  },
  {
    id: 5,
    englishPhrase: 'I think we should try a different approach',
    promptPt: 'O que está a propor a pessoa que diz esta frase?',
    options: [
      'Manter exactamente o mesmo plano',
      'Adiar a decisão para o próximo mês',
      'Aprovar o orçamento sem alterações',
      'Tentar uma abordagem diferente',
    ],
    correctIndex: 3,
    category: 'expressao',
    explanationPt: '«Try a different approach» significa experimentar ou tentar uma abordagem diferente para resolver o assunto.',
  },
  {
    id: 6,
    englishPhrase: 'Could you send me the file, please?',
    promptPt: 'Qual é o pedido feito nesta mensagem?',
    options: [
      'Podes enviar-me o ficheiro, por favor?',
      'Já assinaste o contrato hoje?',
      'Onde está guardada a pasta física?',
      'Podes ligar ao cliente mais tarde?',
    ],
    correctIndex: 0,
    category: 'emails',
    explanationPt: '«Could you send me the file, please?» é uma forma educada de pedir que te enviem um ficheiro.',
  },
  {
    id: 7,
    englishPhrase: 'Good morning, Mr. Silva,',
    promptPt: 'Como se interpreta esta abertura num e-mail ou chamada?',
    options: [
      'Despedida no final do dia de trabalho',
      'Pedido de desculpas por um atraso',
      'Cumprimento formal de manhã (Bom dia, Sr. Silva)',
      'Agradecimento por uma entrega recebida',
    ],
    correctIndex: 2,
    category: 'emails',
    explanationPt: '«Good morning, Mr. Silva,» é um cumprimento formal usado no início da manhã.',
  },
  {
    id: 8,
    englishPhrase: 'Sorry, could you repeat that, please?',
    promptPt: 'Em que situação de trabalho usarias esta frase?',
    options: [
      'Para encerrar uma chamada rapidamente',
      'Quando não percebeste bem e pedes para repetirem',
      'Para confirmar que já recebeste o pagamento',
      'Para apresentar um novo colega à equipa',
    ],
    correctIndex: 1,
    category: 'reunioes',
    explanationPt: '«Sorry, could you repeat that, please?» serve para pedir educadamente que alguém repita o que disse.',
  },
];

export const COURSE_TIERS: Record<'Iniciante' | 'Intermédio', CourseTier> = {
  Iniciante: {
    level: 'Iniciante',
    scoreRange: '0 a 3 pontos',
    className: 'Turma Iniciante — Inglês para o Trabalho',
    schedule: 'Terças e Sextas às 20h',
    duration: '8 semanas',
    totalPrice: '3.500 MT',
    summary:
      'Construída para quem está a dar os primeiros passos ou precisa de ganhar base sólida nas expressões essenciais do escritório, e-mails simples e compreensão oral.',
  },
  Intermédio: {
    level: 'Intermédio',
    scoreRange: '4 a 8 pontos',
    className: 'Turma Intermédia — Inglês para o Trabalho',
    schedule: 'Segundas e Quintas às 20h',
    duration: '8 semanas',
    totalPrice: '4.500 MT',
    summary:
      'Pensada para quem já reconhece o vocabulário base e quer destravar a fala em reuniões, negociar prazos, responder a e-mails com fluidez e soar mais natural.',
  },
};

export function evaluateTest(answers: Record<number, number>): TestEvaluation {
  const breakdown = TEST_QUESTIONS.map((question) => {
    const selectedIndex = answers[question.id] ?? null;
    const isCorrect = selectedIndex === question.correctIndex;
    return { question, selectedIndex, isCorrect };
  });

  const score = breakdown.filter((item) => item.isCorrect).length;
  const tier = score <= 3 ? COURSE_TIERS.Iniciante : COURSE_TIERS.Intermédio;

  const categoryTotals: Record<SkillArea, { correct: number; total: number }> = {
    reunioes: { correct: 0, total: 0 },
    emails: { correct: 0, total: 0 },
    expressao: { correct: 0, total: 0 },
  };

  for (const item of breakdown) {
    categoryTotals[item.question.category].total += 1;
    if (item.isCorrect) {
      categoryTotals[item.question.category].correct += 1;
    }
  }

  const strengths: string[] = [];
  const improvements: string[] = [];

  if (categoryTotals.emails.correct >= 2) {
    strengths.push('Boa leitura de expressões comuns em e-mails e pedidos de ficheiros.');
  } else {
    improvements.push('Praticar fórmulas de abertura, anexos e pedidos formais por e-mail.');
  }

  if (categoryTotals.reunioes.correct >= 1) {
    strengths.push('Capacidade de identificar pedidos de remarcação e esclarecimento em reuniões.');
  } else {
    improvements.push('Ganhar segurança para pedir esclarecimentos e remarcar reuniões ao vivo.');
  }

  if (categoryTotals.expressao.correct >= 2) {
    strengths.push('Compreensão sólida de expressões corporativas do dia-a-dia.');
  } else {
    improvements.push('Expandir expressões de trabalho como «touch base» e formas de dar opinião.');
  }

  if (score === 0) {
    strengths.length = 0;
    strengths.push('Iniciativa clara em avaliar o ponto de partida para evoluir no trabalho.');
    strengths.push('Contacto inicial com expressões reais utilizadas em empresas.');
  }

  improvements.push('Confirmar a tua expressão oral com o áudio de 30s no WhatsApp.');

  return {
    score,
    totalQuestions: TEST_QUESTIONS.length,
    tier,
    strengths,
    improvements,
    breakdown,
  };
}

export const CLUB_WHATSAPP_NUMBER = '258862581019';

export function buildWhatsAppLink(params: {
  profile: UserProfile;
  evaluation: TestEvaluation;
  whatsappNumber: string;
}): string {
  const areaLabel =
    params.profile.area === 'Outra área' && params.profile.customArea.trim()
      ? params.profile.customArea.trim()
      : params.profile.area;

  const message = [
    'Olá Clube da Fluência! Acabei de concluir o teste de nível de inglês para o trabalho.',
    '',
    `Nome: ${params.profile.name.trim()}`,
    `Nível preliminar (parte escrita): ${params.evaluation.tier.level} (${params.evaluation.score}/${params.evaluation.totalQuestions} certas)`,
    `Área: ${areaLabel}`,
    `Objectivo: ${params.profile.reason}`,
    `Turma provável: ${params.evaluation.tier.className} (${params.evaluation.tier.schedule} — ${params.evaluation.tier.totalPrice} / ${params.evaluation.tier.duration})`,
    `WhatsApp: ${params.whatsappNumber.trim()}`,
    '',
    'Vou gravar agora o meu áudio de 30s (em inglês, ou em português se ainda não conseguir) para confirmarmos o meu nível final!',
  ].join('\n');

  return `https://wa.me/${CLUB_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
