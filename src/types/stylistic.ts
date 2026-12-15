import type { StylisticCustomizeOptions } from '@stylistic/eslint-plugin'

import type { OptionOverrides } from '../types'

export interface PartialStylisticOptions extends Pick<StylisticCustomizeOptions, 'quotes' | 'jsx' | 'semi'> {
  indent?: number | 'tab';
}

export interface OptionStylistic {
  stylistic?: boolean | PartialStylisticOptions;
}

export interface StylisticOptions extends PartialStylisticOptions, OptionOverrides {}
