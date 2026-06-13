import { WithPrefix } from '@shared/lib/helpers/with-prefix.ts';

import { SectionAttributes } from '@shared/ui/layout/Section/types.ts';

import { HeadingAttributes } from '@shared/ui/typography/Heading/types.ts';
import { TextAttributes } from '@shared/ui/typography/Text/types.ts';
import { ButtonAttributes } from '@shared/ui/interactive/Button/types.ts';

import { CardAttributes } from './ui/Card/types.ts';

type CardsSectionAttributes = Pick<SectionAttributes, 'background'>;

type CardsButtonAttributes = WithPrefix<'button', ButtonAttributes>;

type Cards = CardAttributes[] | [];

export interface CardsAttributes
  extends CardsSectionAttributes,
    HeadingAttributes,
    TextAttributes,
    CardsButtonAttributes {
  cards: Cards;
}

export interface CardsSaveAttributes extends CardsAttributes {
  className?: string;
}

export interface CardsEditAttributes {
  attributes: CardsSaveAttributes;
  setAttributes: (attributes: Partial<CardsAttributes>) => void;
}
