import { FC } from 'react';
import { RichText } from '@wordpress/block-editor';
import classnames from 'classnames';

import { ButtonSaveAttributes } from './types.ts';

export const ButtonSave: FC<ButtonSaveAttributes> = ({
  text,
  href,
  className,
}) => {
  return (
    text && (
      <RichText.Content
        tagName="a"
        value={text}
        className={classnames('btn', className)}
        href={href}
      />
    )
  );
};
