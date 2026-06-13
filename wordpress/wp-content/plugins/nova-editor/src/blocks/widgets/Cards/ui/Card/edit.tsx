import React from 'react';
import { RichText } from '@wordpress/block-editor';

import classNames from 'classnames';

import type { CardEditAttributes } from './types.ts';

import { useBlockContext } from '@shared/context/BlockContext.tsx';
import { useBlockAttribute } from '@shared/hooks/useBlockAttribute.ts';

import CardRemoveEdit from '../CardRemoveButton/edit.tsx';

import { TextEdit } from '@/shared/ui/typography/index.ts';
import { ButtonEdit } from '@/shared/ui/interactive/index.ts';

export const CardEdit: React.FC<CardEditAttributes> = ({
  titleAttributeName = '',
  descriptionAttributeName = '',
  buttonTextAttributeName = '',
  buttonHrefAttributeName = '',
  arrayKey,
  parentAttributeName = '',
  onRemove,
  className,
}) => {
  const {
    value: title,
    setValue: setTitle,
    componentId: titleId,
  } = useBlockAttribute({
    name: titleAttributeName,
    key: arrayKey,
    parentName: parentAttributeName,
  });

  const { setSelectedComponent } = useBlockContext();

  return (
    <div className={classNames('card', className)}>
      <CardRemoveEdit className="card__remove" onRemove={onRemove} />
      <div className="card__body">
        <RichText
          identifier={titleId}
          tagName="div"
          value={title}
          onChange={setTitle}
          onFocus={() => setSelectedComponent(titleId)}
          placeholder="Card title..."
          className="card__title"
          allowedFormats={[]}
        />
        <TextEdit
          parentAttributeName={parentAttributeName}
          arrayKey={arrayKey}
          attributeName={descriptionAttributeName}
        />
      </div>
      <div className="card__action">
        <ButtonEdit
          parentAttributeName={parentAttributeName}
          attributeName={buttonTextAttributeName}
          hrefAttributeName={buttonHrefAttributeName}
          arrayKey={arrayKey}
          className="btn--secondary"
        />
      </div>
    </div>
  );
};
