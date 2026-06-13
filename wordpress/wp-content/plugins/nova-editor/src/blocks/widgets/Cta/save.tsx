import { BlockSaveProps } from '@wordpress/blocks';

import { CtaSaveAttributes } from './types.ts';

import classNames from 'classnames';

import { SectionSave } from '@shared/ui/layout/index.ts';
import { HeadingSave, TextSave } from '@shared/ui/typography/index.ts';
import { ButtonSave } from '@shared/ui/interactive/index.ts';

export const CtaSave: React.ComponentType<
  BlockSaveProps<CtaSaveAttributes>
> = ({ attributes }) => {
  const { title, titleLevel, text, buttonText, buttonHref, background } =
    attributes;

  return (
    <SectionSave className="cta-block" {...(background && { background })}>
      <div className="container">
        <div className="row">
          <div
            className={classNames(
              'col-12',
              'col-xl-8',
              'col-lg-10',
              'offset-xl-2',
              'offset-lg-1',
              'text-center',
              'section__heading',
              'section__heading--center'
            )}
          >
            <HeadingSave title={title} titleLevel={titleLevel} />
            <TextSave text={text} />
            <ButtonSave text={buttonText} href={buttonHref} />
          </div>
        </div>
      </div>
    </SectionSave>
  );
};
