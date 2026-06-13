import { FC } from 'react';
import { RichText } from '@wordpress/block-editor';

import classNames from 'classnames';

import { TextSaveAttributes } from './types.ts';

export const TextSave: FC<TextSaveAttributes> = ({ text, className }) => {
  return (
    <>
      {text && (
        <RichText.Content
          tagName="div"
          value={text}
          multiline="p"
          className={classNames('nova-content', className)}
        />
      )}
    </>
  );
};
