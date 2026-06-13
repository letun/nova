import { WithPrefix } from '@shared/lib/helpers/with-prefix.ts';

import { ButtonAttributes } from '@shared/ui/interactive/Button/types.ts';
import { ImageAttributes } from '@shared/ui/media/Image/types.ts';

type CardButtonAttributes = WithPrefix<'button', ButtonAttributes>;

export interface CardAttributes extends CardButtonAttributes {
  title?: string;
  description?: string;
}

export interface CardSaveAttributes extends CardAttributes {
  className?: string;
}

export interface CardEditAttributes {
  titleAttributeName: string;
  descriptionAttributeName?: string;
  buttonTextAttributeName?: string;
  buttonHrefAttributeName?: string;
  className?: string;
  arrayKey?: string | number;
  parentAttributeName?: string;
  onRemove?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}
