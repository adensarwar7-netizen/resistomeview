import { DialogueLine } from '../game-engine/types';

export const ARRIVAL_DIALOGUE: DialogueLine[] = [
  {
    id: 'arr_1',
    speaker: 'narrator',
    expression: 'neutral',
    textKey: 'story.arrival.line1',
  },
  {
    id: 'arr_2',
    speaker: 'narrator',
    expression: 'neutral',
    textKey: 'story.arrival.line2',
  },
  {
    id: 'arr_3',
    speaker: 'nova',
    expression: 'happy',
    textKey: 'story.arrival.line3',
  },
];

export const BRIEFING_DIALOGUE: DialogueLine[] = [
  {
    id: 'brf_1',
    speaker: 'nova',
    expression: 'happy',
    textKey: 'story.briefing.line1',
  },
  {
    id: 'brf_2',
    speaker: 'nova',
    expression: 'curious',
    textKey: 'story.briefing.line2',
  },
  {
    id: 'brf_3',
    speaker: 'rovi',
    expression: 'thinking',
    textKey: 'story.briefing.line3',
  },
  {
    id: 'brf_4',
    speaker: 'rovi',
    expression: 'neutral',
    textKey: 'story.briefing.line4',
  },
  {
    id: 'brf_5',
    speaker: 'nova',
    expression: 'proud',
    textKey: 'story.briefing.line5',
  },
];
