import { VocabCard } from '../types';
import { ADVANCED_VOCAB } from './vocabAdvanced';
import { BEGINNER_VOCAB } from './vocabBeginner';
import { INTERMEDIATE_VOCAB } from './vocabIntermediate';

export const VOCAB_CARDS: VocabCard[] = [
  ...BEGINNER_VOCAB,
  ...INTERMEDIATE_VOCAB,
  ...ADVANCED_VOCAB,
];
