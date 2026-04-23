import type { Section } from '../../../../types/content';

export const section01: Section = {
  id: 'fund_s01',
  unitId: 'it_u01_fund',
  title: 'Primeiras Palavras',
  description: 'Saudações e cortesia essencial',
  emoji: '👋',
  subsections: [
    // ── SubSection A: Saudações ───────────────────────────────────────────
    {
      id: 'fund_s01_ss1',
      sectionId: 'fund_s01',
      unitId: 'it_u01_fund',
      title: 'Saudações',
      description: 'Como cumprimentar em italiano',
      emoji: '🌅',
      days: [
        // Day 1 — Salve + Buongiorno (FIRST WORDS EVER)
        {
          id: 'fund_s01_ss1_d1',
          sectionId: 'fund_s01',
          subsectionId: 'fund_s01_ss1',
          unitId: 'it_u01_fund',
          day: 1,
          title: 'Olá e Bom Dia',
          description: 'As primeiras palavras em italiano',
          type: 'vocab',
          xpReward: 15,
          estimatedMinutes: 5,
          vocabItems: [
            {
              id: 'fund_salve',
              targetText: 'Salve',
              nativeText: 'Olá',
              pronunciation: 'SAL-ve',
              tags: ['greeting', 'neutral'],
              imageEmoji: '🙏',
              example: {
                id: 'ex_fund_salve',
                words: [
                  { text: 'Salve!', translation: 'Olá!', partOfSpeech: 'interjection', isNew: true },
                  { text: 'Come', translation: 'Como' },
                  { text: 'sta?', translation: 'o senhor está?' },
                ],
                fullNativeText: 'Olá! Como o senhor está?',
              },
            },
            {
              id: 'fund_buongiorno',
              targetText: 'Buongiorno',
              nativeText: 'Bom dia',
              pronunciation: 'buon-JOR-no',
              tags: ['greeting', 'formal', 'morning'],
              imageEmoji: '🌅',
              example: {
                id: 'ex_fund_buongiorno',
                words: [
                  { text: 'Buongiorno!', translation: 'Bom dia!', partOfSpeech: 'interjection', isNew: true },
                  { text: 'Benvenuto!', translation: 'Bem-vindo!' },
                ],
                fullNativeText: 'Bom dia! Bem-vindo!',
              },
            },
          ],
          keySentences: [
            {
              id: 'ks_s01_ss1_d1_a',
              words: [
                { text: 'Salve!', translation: 'Olá!', partOfSpeech: 'interjection', isNew: true },
                { text: 'Come', translation: 'Como' },
                { text: 'sta?', translation: 'o senhor está?' },
              ],
              fullNativeText: 'Olá! Como o senhor está?',
            },
            {
              id: 'ks_s01_ss1_d1_b',
              words: [
                { text: 'Buongiorno!', translation: 'Bom dia!', partOfSpeech: 'interjection', isNew: true },
                { text: 'Benvenuto!', translation: 'Bem-vindo!' },
              ],
              fullNativeText: 'Bom dia! Bem-vindo!',
            },
          ],
        },

        // Day 2 — Buonasera + Arrivederci
        {
          id: 'fund_s01_ss1_d2',
          sectionId: 'fund_s01',
          subsectionId: 'fund_s01_ss1',
          unitId: 'it_u01_fund',
          day: 2,
          title: 'Boa Tarde e Até Logo',
          description: 'Mais saudações e despedidas',
          type: 'vocab',
          xpReward: 15,
          estimatedMinutes: 6,
          vocabItems: [
            {
              id: 'fund_buonasera',
              targetText: 'Buonasera',
              nativeText: 'Boa tarde',
              pronunciation: 'buo-na-SE-ra',
              tags: ['greeting', 'formal', 'evening'],
              imageEmoji: '🌆',
              example: {
                id: 'ex_fund_buonasera',
                words: [
                  { text: 'Buonasera!', translation: 'Boa tarde!', partOfSpeech: 'interjection', isNew: true },
                  { text: 'Come', translation: 'Como' },
                  { text: 'sta?', translation: 'o senhor está?' },
                ],
                fullNativeText: 'Boa tarde! Como vai?',
              },
            },
            {
              id: 'fund_arrivederci',
              targetText: 'Arrivederci',
              nativeText: 'Até logo',
              pronunciation: 'a-ri-ve-DER-chi',
              tags: ['farewell', 'formal'],
              imageEmoji: '🤝',
              example: {
                id: 'ex_fund_arrivederci',
                words: [
                  { text: 'Arrivederci!', translation: 'Até logo!', partOfSpeech: 'interjection', isNew: true },
                  { text: 'Buona', translation: 'Boa' },
                  { text: 'giornata!', translation: 'jornada!' },
                ],
                fullNativeText: 'Até logo! Tenha um bom dia!',
              },
            },
          ],
          keySentences: [
            {
              id: 'ks_s01_ss1_d2_a',
              words: [
                { text: 'Salve!', translation: 'Olá!', partOfSpeech: 'interjection' },
                { text: 'Buongiorno!', translation: 'Bom dia!', partOfSpeech: 'interjection' },
              ],
              fullNativeText: 'Olá! Bom dia!',
            },
            {
              id: 'ks_s01_ss1_d2_b',
              words: [
                { text: 'Buonasera!', translation: 'Boa tarde!', partOfSpeech: 'interjection', isNew: true },
                { text: 'Arrivederci!', translation: 'Até logo!', partOfSpeech: 'interjection', isNew: true },
              ],
              fullNativeText: 'Boa tarde! Até logo!',
            },
          ],
        },

        // Day 3 — Buonanotte + all in phrases (production focus)
        {
          id: 'fund_s01_ss1_d3',
          sectionId: 'fund_s01',
          subsectionId: 'fund_s01_ss1',
          unitId: 'it_u01_fund',
          day: 3,
          title: 'Boa Noite e Prática',
          description: 'Use todas as saudações em frases',
          type: 'vocab',
          xpReward: 15,
          estimatedMinutes: 7,
          vocabItems: [
            {
              id: 'fund_buonanotte',
              targetText: 'Buonanotte',
              nativeText: 'Boa noite',
              pronunciation: 'buo-na-NOT-te',
              tags: ['farewell', 'night'],
              imageEmoji: '🌙',
              example: {
                id: 'ex_fund_buonanotte',
                words: [
                  { text: 'Buonanotte!', translation: 'Boa noite!', partOfSpeech: 'interjection', isNew: true },
                  { text: 'Arrivederci!', translation: 'Até logo!' },
                ],
                fullNativeText: 'Boa noite! Até logo!',
              },
            },
          ],
          keySentences: [
            {
              id: 'ks_s01_ss1_d3_a',
              words: [
                { text: 'Buonasera!', translation: 'Boa tarde!' },
                { text: 'Benvenuto!', translation: 'Bem-vindo!' },
                { text: 'Salve!', translation: 'Olá!' },
              ],
              fullNativeText: 'Boa tarde! Bem-vindo! Olá!',
            },
            {
              id: 'ks_s01_ss1_d3_b',
              words: [
                { text: 'Buonanotte!', translation: 'Boa noite!', isNew: true },
                { text: 'Arrivederci!', translation: 'Até logo!' },
              ],
              fullNativeText: 'Boa noite! Até logo!',
            },
            {
              id: 'ks_s01_ss1_d3_c',
              words: [
                { text: 'Buongiorno!', translation: 'Bom dia!' },
                { text: 'Come', translation: 'Como' },
                { text: 'sta?', translation: 'vai?' },
              ],
              fullNativeText: 'Bom dia! Como vai?',
            },
          ],
        },

        // Day 4 — Full review + hotel dialogue
        {
          id: 'fund_s01_ss1_d4',
          sectionId: 'fund_s01',
          subsectionId: 'fund_s01_ss1',
          unitId: 'it_u01_fund',
          day: 4,
          title: 'Revisão: No Hotel',
          description: 'Teste tudo + conversa num hotel',
          type: 'review',
          xpReward: 20,
          estimatedMinutes: 10,
          vocabItems: [],
          keySentences: [
            {
              id: 'ks_s01_ss1_d4_a',
              words: [
                { text: 'Buonasera!', translation: 'Boa tarde!', partOfSpeech: 'interjection' },
                { text: 'Benvenuto!', translation: 'Bem-vindo!' },
              ],
              fullNativeText: 'Boa tarde! Bem-vindo!',
            },
            {
              id: 'ks_s01_ss1_d4_b',
              words: [
                { text: 'Buonanotte!', translation: 'Boa noite!', partOfSpeech: 'interjection' },
                { text: 'Arrivederci!', translation: 'Até logo!' },
              ],
              fullNativeText: 'Boa noite! Até logo!',
            },
          ],
          dialogue: [
            { speaker: 'local', italian: 'Buonasera! Benvenuto!', portuguese: 'Boa tarde! Bem-vindo!' },
            {
              speaker: 'user',
              italian: 'Buonasera, grazie!',
              portuguese: 'Boa tarde, obrigado!',
              options: ['Buonasera, grazie!', 'Buonanotte!', 'Arrivederci!'],
            },
            { speaker: 'local', italian: 'Come si chiama?', portuguese: 'Como o senhor se chama?' },
            {
              speaker: 'user',
              italian: 'Salve! Mi chiamo Victor.',
              portuguese: 'Olá! Me chamo Victor.',
              options: ['Salve! Mi chiamo Victor.', 'Buongiorno!', 'Non capisco.'],
            },
            { speaker: 'local', italian: 'Prego! Buonanotte!', portuguese: 'De nada! Boa noite!' },
            {
              speaker: 'user',
              italian: 'Buonanotte! Arrivederci!',
              portuguese: 'Boa noite! Até logo!',
              options: ['Buonanotte! Arrivederci!', 'Buongiorno!', 'Salve!'],
            },
          ],
        },
      ],
    },

    // ── SubSection B: Cortesia Básica ────────────────────────────────────
    {
      id: 'fund_s01_ss2',
      sectionId: 'fund_s01',
      unitId: 'it_u01_fund',
      title: 'Cortesia Básica',
      description: 'Sim, não, por favor e obrigado',
      emoji: '🙏',
      days: [
        // Day 1 — Sì, No, Per favore
        {
          id: 'fund_s01_ss2_d1',
          sectionId: 'fund_s01',
          subsectionId: 'fund_s01_ss2',
          unitId: 'it_u01_fund',
          day: 1,
          title: 'Sim, Não e Por Favor',
          description: 'Palavras básicas de educação',
          type: 'vocab',
          xpReward: 15,
          estimatedMinutes: 5,
          vocabItems: [
            {
              id: 'fund_si',
              targetText: 'Sì',
              nativeText: 'Sim',
              pronunciation: 'SI',
              tags: ['basic', 'answer'],
              imageEmoji: '✅',
              example: {
                id: 'ex_fund_si',
                words: [
                  { text: 'Sì,', translation: 'Sim,', isNew: true },
                  { text: 'grazie!', translation: 'obrigado!' },
                ],
                fullNativeText: 'Sim, obrigado!',
              },
            },
            {
              id: 'fund_no',
              targetText: 'No',
              nativeText: 'Não',
              pronunciation: 'NO',
              tags: ['basic', 'answer'],
              imageEmoji: '❌',
              example: {
                id: 'ex_fund_no',
                words: [
                  { text: 'No,', translation: 'Não,', isNew: true },
                  { text: 'grazie.', translation: 'obrigado.' },
                ],
                fullNativeText: 'Não, obrigado.',
              },
            },
            {
              id: 'fund_per_favore',
              targetText: 'Per favore',
              nativeText: 'Por favor',
              pronunciation: 'per fa-VO-re',
              tags: ['courtesy', 'essential'],
              imageEmoji: '🙏',
              example: {
                id: 'ex_fund_per_favore',
                words: [
                  { text: 'Un', translation: 'Um', partOfSpeech: 'article' },
                  { text: 'caffè,', translation: 'café,' },
                  { text: 'per', translation: 'por', partOfSpeech: 'preposition', isNew: true },
                  { text: 'favore.', translation: 'favor.', isNew: true },
                ],
                fullNativeText: 'Um café, por favor.',
              },
            },
          ],
          keySentences: [
            {
              id: 'ks_s01_ss2_d1_a',
              words: [
                { text: 'Sì,', translation: 'Sim,', isNew: true },
                { text: 'per', translation: 'por', partOfSpeech: 'preposition', isNew: true },
                { text: 'favore!', translation: 'favor!', isNew: true },
              ],
              fullNativeText: 'Sim, por favor!',
            },
            {
              id: 'ks_s01_ss2_d1_b',
              words: [
                { text: 'No,', translation: 'Não,', isNew: true },
                { text: 'grazie.', translation: 'obrigado.' },
              ],
              fullNativeText: 'Não, obrigado.',
            },
          ],
        },

        // Day 2 — Grazie + Prego
        {
          id: 'fund_s01_ss2_d2',
          sectionId: 'fund_s01',
          subsectionId: 'fund_s01_ss2',
          unitId: 'it_u01_fund',
          day: 2,
          title: 'Obrigado e De Nada',
          description: 'Grazie, prego e mais cortesia',
          type: 'vocab',
          xpReward: 15,
          estimatedMinutes: 6,
          vocabItems: [
            {
              id: 'fund_grazie',
              targetText: 'Grazie',
              nativeText: 'Obrigado',
              pronunciation: 'GRA-tsie',
              tags: ['courtesy', 'essential'],
              imageEmoji: '😊',
              example: {
                id: 'ex_fund_grazie',
                words: [
                  { text: 'Grazie', translation: 'Obrigado', isNew: true },
                  { text: 'mille!', translation: 'mil vezes!' },
                ],
                fullNativeText: 'Muito obrigado!',
              },
            },
            {
              id: 'fund_prego',
              targetText: 'Prego',
              nativeText: 'De nada',
              pronunciation: 'PRE-go',
              tags: ['courtesy', 'essential'],
              imageEmoji: '😌',
              example: {
                id: 'ex_fund_prego',
                words: [
                  { text: 'Grazie!', translation: 'Obrigado!' },
                  { text: '—', translation: '—' },
                  { text: 'Prego!', translation: 'De nada!', isNew: true },
                ],
                fullNativeText: 'Obrigado! — De nada!',
              },
            },
          ],
          keySentences: [
            {
              id: 'ks_s01_ss2_d2_a',
              words: [
                { text: 'Grazie', translation: 'Obrigado', isNew: true },
                { text: 'mille!', translation: 'mil vezes!' },
                { text: '—', translation: '—' },
                { text: 'Prego!', translation: 'De nada!', isNew: true },
              ],
              fullNativeText: 'Muito obrigado! — De nada!',
            },
            {
              id: 'ks_s01_ss2_d2_b',
              words: [
                { text: 'Sì,', translation: 'Sim,' },
                { text: 'per', translation: 'por', partOfSpeech: 'preposition' },
                { text: 'favore!', translation: 'favor!' },
                { text: 'Grazie!', translation: 'Obrigado!', isNew: true },
              ],
              fullNativeText: 'Sim, por favor! Obrigado!',
            },
          ],
        },

        // Day 3 — Scusi + Mi dispiace (production focus)
        {
          id: 'fund_s01_ss2_d3',
          sectionId: 'fund_s01',
          subsectionId: 'fund_s01_ss2',
          unitId: 'it_u01_fund',
          day: 3,
          title: 'Com Licença e Desculpe',
          description: 'Scusi, mi dispiace e prática geral',
          type: 'vocab',
          xpReward: 15,
          estimatedMinutes: 7,
          vocabItems: [
            {
              id: 'fund_scusi',
              targetText: 'Scusi',
              nativeText: 'Com licença',
              pronunciation: 'SKU-zi',
              tags: ['courtesy', 'formal'],
              imageEmoji: '🤷',
              example: {
                id: 'ex_fund_scusi',
                words: [
                  { text: 'Scusi,', translation: 'Com licença,', isNew: true },
                  { text: 'dov\'è', translation: 'onde é' },
                  { text: 'il', translation: 'o', partOfSpeech: 'article' },
                  { text: 'bagno?', translation: 'banheiro?' },
                ],
                fullNativeText: 'Com licença, onde é o banheiro?',
              },
            },
            {
              id: 'fund_mi_dispiace',
              targetText: 'Mi dispiace',
              nativeText: 'Desculpe',
              pronunciation: 'mi dis-PIA-che',
              tags: ['courtesy', 'apology'],
              imageEmoji: '😔',
              example: {
                id: 'ex_fund_mi_dispiace',
                words: [
                  { text: 'Mi', translation: 'Me', partOfSpeech: 'pronoun', isNew: true },
                  { text: 'dispiace,', translation: 'desculpe,', isNew: true },
                  { text: 'non', translation: 'não', partOfSpeech: 'connector' },
                  { text: 'capisco.', translation: 'entendo.' },
                ],
                fullNativeText: 'Sinto muito, não entendo.',
              },
            },
          ],
          keySentences: [
            {
              id: 'ks_s01_ss2_d3_a',
              words: [
                { text: 'Scusi,', translation: 'Com licença,', isNew: true },
                { text: 'non', translation: 'não', partOfSpeech: 'connector' },
                { text: 'capisco.', translation: 'entendo.' },
              ],
              fullNativeText: 'Com licença, não entendo.',
            },
            {
              id: 'ks_s01_ss2_d3_b',
              words: [
                { text: 'Mi', translation: 'Me', partOfSpeech: 'pronoun' },
                { text: 'dispiace,', translation: 'desculpe,' },
                { text: 'grazie', translation: 'obrigado' },
                { text: 'mille!', translation: 'mil vezes!' },
              ],
              fullNativeText: 'Desculpe, muito obrigado!',
            },
            {
              id: 'ks_s01_ss2_d3_c',
              words: [
                { text: 'No,', translation: 'Não,' },
                { text: 'grazie,', translation: 'obrigado,' },
                { text: 'prego.', translation: 'de nada.' },
              ],
              fullNativeText: 'Não, obrigado, de nada.',
            },
          ],
        },

        // Day 4 — Full cortesia review + mini dialogue
        {
          id: 'fund_s01_ss2_d4',
          sectionId: 'fund_s01',
          subsectionId: 'fund_s01_ss2',
          unitId: 'it_u01_fund',
          day: 4,
          title: 'Revisão: Cortesia',
          description: 'Teste completo de cortesia',
          type: 'review',
          xpReward: 20,
          estimatedMinutes: 8,
          vocabItems: [],
          keySentences: [
            {
              id: 'ks_s01_ss2_d4_a',
              words: [
                { text: 'Sì,', translation: 'Sim,' },
                { text: 'per', translation: 'por', partOfSpeech: 'preposition' },
                { text: 'favore!', translation: 'favor!' },
                { text: 'Grazie!', translation: 'Obrigado!' },
              ],
              fullNativeText: 'Sim, por favor! Obrigado!',
            },
            {
              id: 'ks_s01_ss2_d4_b',
              words: [
                { text: 'Scusi,', translation: 'Com licença,' },
                { text: 'mi', translation: 'me', partOfSpeech: 'pronoun' },
                { text: 'dispiace.', translation: 'desculpe.' },
              ],
              fullNativeText: 'Com licença, desculpe.',
            },
          ],
          dialogue: [
            { speaker: 'local', italian: 'Buongiorno! Posso aiutarla?', portuguese: 'Bom dia! Posso ajudá-lo?' },
            {
              speaker: 'user',
              italian: 'Sì, per favore!',
              portuguese: 'Sim, por favor!',
              options: ['Sì, per favore!', 'No, grazie.', 'Mi dispiace.'],
            },
            { speaker: 'local', italian: 'Prego! Ecco a lei.', portuguese: 'De nada! Aqui está.' },
            {
              speaker: 'user',
              italian: 'Grazie mille!',
              portuguese: 'Muito obrigado!',
              options: ['Grazie mille!', 'Scusi!', 'No, grazie.'],
            },
            { speaker: 'local', italian: 'Prego! Arrivederci!', portuguese: 'De nada! Até logo!' },
            {
              speaker: 'user',
              italian: 'Arrivederci! Buonanotte!',
              portuguese: 'Até logo! Boa noite!',
              options: ['Arrivederci! Buonanotte!', 'Mi dispiace.', 'Sì!'],
            },
          ],
        },
      ],
    },
  ],
};
