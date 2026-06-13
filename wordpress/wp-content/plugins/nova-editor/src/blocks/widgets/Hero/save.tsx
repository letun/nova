import { RichText } from '@wordpress/block-editor';
import { BlockSaveProps } from '@wordpress/blocks';

import classNames from 'classnames';

import { HeroSaveAttributes } from './types.ts';

import { SectionSave } from '@shared/ui/layout/index.ts';
import { HeadingSave, TextSave } from '@shared/ui/typography/index.ts';
import { ButtonSave } from '@shared/ui/interactive/index.ts';
import { ImageSave } from '@shared/ui/media/index.ts';

export const HeroSave: React.ComponentType<
  BlockSaveProps<HeroSaveAttributes>
> = ({ attributes }) => {
  const {
    title,
    titleLevel,
    text,
    mainButtonText,
    mainButtonHref,
    secondaryButtonText,
    secondaryButtonHref,
    mediaId,
    mediaSrc,
    mediaAlt,
    mediaWidth,
    mediaHeight,
    background,
    className,
  } = attributes;

  return (
    <SectionSave className={className} {...(background && { background })}>
      <div className="container">
        <div className="row">
          <div
            className={classNames(
              'col-12',
              'offset-xl-1',
              'col-xl-4',
              'col-md-6',
              'offset-md-0',
              'align-center',
              'text-left',
              'section__heading',
              'section__heading--middle'
            )}
          >
            <HeadingSave title={title} titleLevel={titleLevel} />
            <TextSave text={text} />
            <div className="nova-actions">
              <ButtonSave
                text={mainButtonText}
                href={mainButtonHref}
                className="btn--main"
              />
              <ButtonSave
                text={secondaryButtonText}
                href={secondaryButtonHref}
                className="btn--secondary"
              />
            </div>
          </div>
          <div className="col-12 col-md-6 offset-md-0 text-center align-center">
            <ImageSave
              id={mediaId}
              src={mediaSrc}
              alt={mediaAlt}
              width={mediaWidth}
              height={mediaHeight}
            />
          </div>
        </div>
      </div>
    </SectionSave>
  );
};
