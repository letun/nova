import { FC } from 'react';
import { RichText } from '@wordpress/block-editor';

import { HeadingSaveAttributes, HeadingLevel } from './types.ts';

export const HeadingSave: FC<HeadingSaveAttributes> = ({
  title,
  titleLevel,
  className,
}) => {
  const currentTitleLevel = titleLevel || (2 as HeadingLevel);
  const titleTagName = `h${currentTitleLevel}` as keyof HTMLElementTagNameMap;

  return (
    <RichText.Content
      tagName={titleTagName}
      {...(titleLevel && { 'data-level': titleLevel })}
      value={title}
      className={className}
    />
  );
};
