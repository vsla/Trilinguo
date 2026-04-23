import type { LanguageConfig } from '../../../types/content';
import { unitFundamentos } from './unit-01-fundamentos/index';
import { unit01 } from './unit-01-greetings';
import { unit02 } from './unit-02-numbers';
import { unit03 } from './unit-03-restaurant';
import { unit04 } from './unit-04-hotel';
import { unit05 } from './unit-05-transport';
import { unit06 } from './unit-06-shopping';
import { unit07 } from './unit-07-emergencies';

export const italianConfig: LanguageConfig = {
  code: 'it',
  name: 'Italiano',
  nativeCode: 'pt-BR',
  targetCode: 'it-IT',
  units: [unitFundamentos, unit01, unit02, unit03, unit04, unit05, unit06, unit07],
};
