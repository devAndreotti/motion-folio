/** The TV of Memory Apartment's card: two channels of the game site's TV, the teaser (03) and the hall camera (17). */
export type TvKind = 'teaser' | 'cam';

export interface TvChannel {
  /** Shown on the 7-segment display and the on-screen text. */
  num: string;
  kind: TvKind;
  /** The clock of the screen's bottom corner. */
  time: string;
}

export const TV_CHANNELS: TvChannel[] = [
  { num: '03', kind: 'teaser', time: '00:03:17' },
  { num: '17', kind: 'cam', time: '03:17' },
];

/** Degrees the knob turns per channel (it is a dial: it keeps going the same way). */
export const KNOB_STEP = 72;
