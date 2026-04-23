import type { Unit } from '../../../../types/content';
import { section01 } from './section-01';
import { section02 } from './section-02';
import { section03 } from './section-03';
import { section04 } from './section-04';
import { section05 } from './section-05';
import { section06 } from './section-06';
import { section07 } from './section-07';

export const unitFundamentos: Unit = {
  id: 'it_u01_fund',
  targetLanguage: 'it',
  title: 'Fundamentos',
  description: 'Do zero às frases essenciais para a viagem',
  emoji: '🌱',
  sections: [section01, section02, section03, section04, section05, section06, section07],
};
