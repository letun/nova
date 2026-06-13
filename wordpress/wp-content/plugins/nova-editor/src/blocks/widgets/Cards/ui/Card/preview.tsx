import { FC } from 'react';
import classNames from 'classnames';

import { CardSaveAttributes } from './types.ts';

import Heading from '@shared/ui/typography/Heading/preview.tsx';
import Text from '@shared/ui/typography/Text/preview.tsx';
import Button from '@shared/ui/interactive/Button/preview.tsx';

const Card: FC<CardSaveAttributes> = ({
  title,
  description,
  buttonText,
  buttonHref,
  className,
}) => {
  return (
    <div className={classNames('card', className)}>
      <div className="card__body">
        <Heading title={title} titleLevel={2} />
        {description && <Text text={description} />}
      </div>
      {buttonText && (
        <div className="card__action">
          <Button
            text={buttonText}
            href={buttonHref}
            className="btn--secondary"
          />
        </div>
      )}
    </div>
  );
};

export default Card;
