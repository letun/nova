import { FC } from 'react';
import { RichText } from '@wordpress/block-editor';
import classNames from 'classnames';

import { CardSaveAttributes } from './types.ts';

import { ButtonSave } from '@shared/ui/interactive/Button/index.ts';

export const CardSave: FC<CardSaveAttributes> = ({
  title,
  description,
  buttonText,
  buttonHref,
  className,
}) => {
  return (
    <div className={classNames('cards__item', 'card', className)}>
      <div className="card__body">
        <RichText.Content
          tagName="div"
          value={title}
          className={classNames('h3', 'card__title')}
        />
        {description && (
          <RichText.Content
            tagName="div"
            value={description}
            className="card__description"
          />
        )}
      </div>
      <div className="card__action">
        {buttonText && (
          <ButtonSave
            text={buttonText}
            href={buttonHref}
            className="btn--secondary"
          />
        )}
      </div>
    </div>
  );
};
